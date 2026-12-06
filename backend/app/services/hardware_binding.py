"""
3-Layer Anti-Fraud Hardware Binding & Field Inspection Service.

Evaluates hardware identity (chassis serial, hologram ID, EEPROM counter, wire seal),
server-side Seventh Schedule MPE turning-point compliance, evidence upload persistence,
and Rule 27 digital certificate issuance.
"""

import datetime
import json
from pathlib import Path
from typing import Any, Dict, List, Optional

from fastapi import HTTPException, UploadFile
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.core.config import settings
from app.core.security import (
    generate_trade_license_no,
    generate_verification_token,
    save_evidence_upload,
)
from app.models.entities import Certificate, InspectionRecord, Instrument, Trader
from app.schemas.inspection import InspectionUploadResponse
from app.services.mpe_engine import InspectionType, MPEToleranceEngine
from app.services.rule27_fsm import InstrumentCategory, Rule27StateMachine


class HardwareBindingService:
    """Service orchestrating 3-layer hardware verification and field inspection recording."""

    @staticmethod
    def verify_three_layer_binding(
        instrument: Instrument,
        chassis_serial_observed: str,
        hologram_id_affixed: str,
        eeprom_counter_sync: str,
        wire_seal_intact: bool,
    ) -> bool:
        """Compare observed chassis serial, foil hologram, EEPROM counter, and wire seal."""
        serial_match = instrument.serial_no.strip().upper() == chassis_serial_observed.strip().upper()
        hologram_match = instrument.hologram_id.strip().upper() == hologram_id_affixed.strip().upper()
        eeprom_match = instrument.eeprom_counter.strip().upper() == eeprom_counter_sync.strip().upper()
        return serial_match and hologram_match and eeprom_match and wire_seal_intact

    @staticmethod
    def evaluate_turning_point_results(
        accuracy_class: str,
        turning_point_results: Optional[str],
    ) -> bool:
        """Parse and evaluate MPE turning-point test loads on the server."""
        if not turning_point_results:
            raise HTTPException(status_code=422, detail="turning_point_results is required")
        try:
            parsed_tests: Any = json.loads(turning_point_results)
        except json.JSONDecodeError:
            raise HTTPException(status_code=422, detail="turning_point_results must be valid JSON")

        if not isinstance(parsed_tests, list) or not parsed_tests:
            raise HTTPException(status_code=422, detail="turning_point_results must be a non-empty list")

        mpe_pass = True
        required = ("load_mass", "indicated_mass", "scale_interval_e")

        for test in parsed_tests:
            if not isinstance(test, dict) or not all(k in test for k in required):
                raise HTTPException(status_code=422, detail=f"Each test needs: {', '.join(required)}")
            try:
                scale_e = float(test["scale_interval_e"])
                delta_l_val = float(test.get("delta_l", 0.0))
                load_val = float(test["load_mass"])

                # Normalize gram inputs when load is in kg
                if scale_e < 0.1 and delta_l_val >= 0.1:
                    delta_l_val = delta_l_val / 1000.0
                if load_val >= 1.0 and scale_e >= 1.0:
                    scale_e = scale_e / 1000.0
                    delta_l_val = delta_l_val / 1000.0

                eval_res = MPEToleranceEngine.evaluate_turning_point_load(
                    accuracy_class=accuracy_class,
                    load_mass=load_val,
                    indicated_mass=float(test["indicated_mass"]),
                    delta_l=delta_l_val,
                    scale_interval_e=scale_e,
                    inspection_type=InspectionType.IN_SERVICE,
                    zero_error=float(test.get("zero_error", 0.0)),
                )
            except (ValueError, TypeError) as exc:
                raise HTTPException(status_code=422, detail=f"Invalid test data: {exc}")

            if not eval_res["is_compliant"]:
                mpe_pass = False

        return mpe_pass

    @staticmethod
    async def get_or_register_instrument(
        db: AsyncSession,
        instrument_id: int,
        chassis_serial_observed: str,
        hologram_id_affixed: str,
        eeprom_counter_sync: str,
        latitude: Optional[float],
        longitude: Optional[float],
    ) -> Instrument:
        """Fetch an existing instrument or auto-register a default trader/instrument record."""
        result = await db.execute(
            select(Instrument).filter(
                (Instrument.id == instrument_id) | (Instrument.serial_no == chassis_serial_observed)
            )
        )
        instrument = result.scalars().first()
        if instrument:
            return instrument

        trader_res = await db.execute(select(Trader).filter(Trader.id == 1))
        trader = trader_res.scalars().first()
        if not trader:
            trader = Trader(
                business_name="Mahalaxmi Provisions & Spices",
                trade_license_no=generate_trade_license_no(),
                gstin="32AAAAA0000A1Z5",
                contact_person="K. R. Nambiar",
                phone="+91 98470 12345",
                address="Shop 14, Central Market, Kozhikode, Kerala - 673001",
                latitude=latitude or 11.2588,
                longitude=longitude or 75.7804,
            )
            db.add(trader)
            await db.flush()

        instrument = Instrument(
            trader_id=trader.id,
            serial_no=chassis_serial_observed,
            hologram_id=hologram_id_affixed,
            eeprom_counter=eeprom_counter_sync,
            model_name="Electronic Weighing Scale",
            manufacturer="Certified Manufacturer",
            accuracy_class="III",
            category="GENERAL_COMMERCIAL",
            capacity_kg=30.0,
            scale_interval_e_kg=0.005,
            status="ACTIVE",
        )
        db.add(instrument)
        await db.flush()
        return instrument

    @classmethod
    async def process_field_inspection(
        cls,
        db: AsyncSession,
        *,
        instrument_id: int,
        lmo_id: str,
        inspection_type: str,
        chassis_serial_observed: str,
        hologram_id_affixed: str,
        eeprom_counter_sync: str,
        latitude: Optional[float],
        longitude: Optional[float],
        geotag_timestamp: Optional[str],
        wire_seal_intact: bool,
        turning_point_results: Optional[str],
        remarks: Optional[str],
        legacy_certificate_no: Optional[str],
        chassis_photo: Optional[UploadFile],
        wire_seal_photo: Optional[UploadFile],
        hologram_photo: Optional[UploadFile],
        legacy_cert_photo: Optional[UploadFile],
    ) -> InspectionUploadResponse:
        """Validate inspection payload, persist evidence, and issue a Rule 27 certificate on pass."""
        instrument = await cls.get_or_register_instrument(
            db=db,
            instrument_id=instrument_id,
            chassis_serial_observed=chassis_serial_observed,
            hologram_id_affixed=hologram_id_affixed,
            eeprom_counter_sync=eeprom_counter_sync,
            latitude=latitude,
            longitude=longitude,
        )

        binding_ok = cls.verify_three_layer_binding(
            instrument=instrument,
            chassis_serial_observed=chassis_serial_observed,
            hologram_id_affixed=hologram_id_affixed,
            eeprom_counter_sync=eeprom_counter_sync,
            wire_seal_intact=wire_seal_intact,
        )

        # Evaluate MPE BEFORE saving files so rejected requests leave nothing on disk.
        mpe_pass = cls.evaluate_turning_point_results(
            accuracy_class=instrument.accuracy_class,
            turning_point_results=turning_point_results,
        )

        upload_dir = Path(settings.UPLOAD_DIR)
        upload_dir.mkdir(parents=True, exist_ok=True)

        chassis_photo_url = await save_evidence_upload(chassis_photo, upload_dir, "chassis", instrument.id)
        wire_seal_photo_url = await save_evidence_upload(wire_seal_photo, upload_dir, "wire_seal", instrument.id)
        hologram_photo_url = await save_evidence_upload(hologram_photo, upload_dir, "hologram", instrument.id)
        legacy_cert_photo_url = await save_evidence_upload(legacy_cert_photo, upload_dir, "legacy_cert", instrument.id)

        is_passed = binding_ok and mpe_pass
        combined_notes = remarks or ""
        if latitude and longitude:
            combined_notes = f"[GPS: {latitude}, {longitude} | Timestamp: {geotag_timestamp}] {combined_notes}"

        inspection = InspectionRecord(
            instrument_id=instrument.id,
            lmo_id=lmo_id,
            inspection_type=inspection_type,
            chassis_photo_url=chassis_photo_url,
            wire_seal_photo_url=wire_seal_photo_url,
            hologram_photo_url=hologram_photo_url,
            legacy_cert_photo_url=legacy_cert_photo_url,
            ocr_serial_detected=chassis_serial_observed,
            hologram_id_affixed=hologram_id_affixed,
            eeprom_counter_sync=eeprom_counter_sync,
            latitude=latitude,
            longitude=longitude,
            wire_seal_intact=wire_seal_intact,
            turning_point_data=turning_point_results,
            is_passed=is_passed,
            remarks=combined_notes,
        )
        db.add(inspection)
        await db.flush()

        cert_token = None
        if is_passed:
            cert_token = generate_verification_token()
            now = datetime.datetime.utcnow()
            cat_enum = getattr(InstrumentCategory, instrument.category, InstrumentCategory.GENERAL_COMMERCIAL)
            expiry = Rule27StateMachine.calculate_statutory_expiry(now, cat_enum)

            certificate = Certificate(
                certificate_no=f"CERT-{now.year}-{1000 + inspection.id}",
                verification_token=cert_token,
                instrument_id=instrument.id,
                trader_id=instrument.trader_id,
                lmo_id=lmo_id,
                issue_date=now,
                expiry_date=expiry,
                status="ACTIVE",
                data_source="LEGACY_MIGRATED" if legacy_certificate_no else "PORTAL_NEW",
                wire_seal_intact=wire_seal_intact,
                latitude=latitude,
                longitude=longitude,
                chassis_photo_url=chassis_photo_url,
                wire_seal_photo_url=wire_seal_photo_url,
            )
            db.add(certificate)
            instrument.status = "ACTIVE"
        else:
            instrument.status = "INSPECTION_FAILED" if not mpe_pass else "SUSPENDED_TAMPERED"

        await db.commit()
        await db.refresh(inspection)

        return InspectionUploadResponse(
            inspection_id=inspection.id,
            instrument_id=instrument.id,
            lmo_id=lmo_id,
            is_passed=is_passed,
            status="PASS" if is_passed else "FAIL",
            hardware_binding_matched=binding_ok,
            chassis_photo_url=chassis_photo_url,
            wire_seal_photo_url=wire_seal_photo_url,
            hologram_photo_url=hologram_photo_url,
            legacy_cert_photo_url=legacy_cert_photo_url,
            latitude=latitude,
            longitude=longitude,
            certificate_token=cert_token,
            timestamp=inspection.created_at,
        )
