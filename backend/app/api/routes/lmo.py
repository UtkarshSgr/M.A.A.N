from typing import Optional
from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.schemas.inspection import InspectionUploadResponse
from app.schemas.mpe import (
    ClassificationValidationRequest,
    ClassificationValidationResponse,
    FeeCalculationRequest,
    FeeCalculationResponse,
    MPECalculationRequest,
    MPECalculationResponse,
    TurningPointEvaluationRequest,
    TurningPointEvaluationResponse,
)
from app.services.hardware_binding import HardwareBindingService
from app.services.mpe_engine import MPEToleranceEngine

inspections_router = APIRouter()
mpe_router = APIRouter()


@inspections_router.post(
    "/upload",
    response_model=InspectionUploadResponse,
    summary="Upload Field Inspection with Chassis Photo, Wire Seal & Hologram Evidence",
)
async def upload_inspection(
    instrument_id: int = Form(1),
    lmo_id: str = Form("LMO-KL-442"),
    inspection_type: str = Form("IN_SERVICE"),
    chassis_serial_observed: str = Form(...),
    hologram_id_affixed: str = Form(...),
    eeprom_counter_sync: str = Form("0x0001"),
    latitude: Optional[float] = Form(None),
    longitude: Optional[float] = Form(None),
    geotag_timestamp: Optional[str] = Form(None),
    wire_seal_intact: bool = Form(True),
    turning_point_results: Optional[str] = Form(None),
    remarks: Optional[str] = Form(None),
    legacy_certificate_no: Optional[str] = Form(None),
    chassis_photo: Optional[UploadFile] = File(None),
    wire_seal_photo: Optional[UploadFile] = File(None),
    hologram_photo: Optional[UploadFile] = File(None),
    legacy_cert_photo: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db),
):
    """
    Field inspector submission endpoint:
    - Evaluates 3-layer anti-fraud hardware binding (Chassis Serial, Foil Hologram, EEPROM, Wire Seal)
    - Evaluates on-device MPE tolerance continuous rounding results
    - Persists inspection evidence and issues an active Rule 27 Certificate on pass
    """
    return await HardwareBindingService.process_field_inspection(
        db=db,
        instrument_id=instrument_id,
        lmo_id=lmo_id,
        inspection_type=inspection_type,
        chassis_serial_observed=chassis_serial_observed,
        hologram_id_affixed=hologram_id_affixed,
        eeprom_counter_sync=eeprom_counter_sync,
        latitude=latitude,
        longitude=longitude,
        geotag_timestamp=geotag_timestamp,
        wire_seal_intact=wire_seal_intact,
        turning_point_results=turning_point_results,
        remarks=remarks,
        legacy_certificate_no=legacy_certificate_no,
        chassis_photo=chassis_photo,
        wire_seal_photo=wire_seal_photo,
        hologram_photo=hologram_photo,
        legacy_cert_photo=legacy_cert_photo,
    )


@mpe_router.post(
    "/calculate",
    response_model=MPECalculationResponse,
    summary="Compute Statutory Seventh Schedule MPE",
)
async def calculate_mpe(payload: MPECalculationRequest):
    """
    Computes statutory Maximum Permissible Error (MPE) for Non-Automatic Weighing Instruments
    under the Legal Metrology (General) Rules, 2011 (Seventh Schedule, Heading A, Part II, Table 20).
    """
    try:
        return MPEToleranceEngine.calculate_statutory_mpe(
            accuracy_class=payload.accuracy_class,
            load_mass=payload.load_mass,
            scale_interval_e=payload.scale_interval_e,
            inspection_type=payload.inspection_type,
        )
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))


@mpe_router.post(
    "/evaluate",
    response_model=TurningPointEvaluationResponse,
    summary="Evaluate Turning-Point Error Load Test",
)
async def evaluate_turning_point(payload: TurningPointEvaluationRequest):
    """
    Evaluates field pre-rounding error using continuous rounding via turning points:
    P = I + 0.5e - ΔL, E = P - L, Status = PASS if |E| <= MPE else FAIL.
    """
    try:
        return MPEToleranceEngine.evaluate_turning_point_load(
            accuracy_class=payload.accuracy_class,
            load_mass=payload.load_mass,
            indicated_mass=payload.indicated_mass,
            delta_l=payload.delta_l,
            scale_interval_e=payload.scale_interval_e,
            inspection_type=payload.inspection_type,
            zero_error=payload.zero_error,
        )
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))


@mpe_router.post(
    "/validate-criteria",
    response_model=ClassificationValidationResponse,
    summary="Validate NAWI Classification Criteria",
)
async def validate_criteria(payload: ClassificationValidationRequest):
    """
    Validates verification scale interval 'e' and resolution n = Max/e against statutory classification bounds.
    """
    try:
        return MPEToleranceEngine.validate_classification_criteria(
            accuracy_class=payload.accuracy_class,
            scale_interval_e_grams=payload.scale_interval_e_grams,
            capacity_max_grams=payload.capacity_max_grams,
        )
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))


@mpe_router.post(
    "/fee/calculate",
    response_model=FeeCalculationResponse,
    summary="Calculate Twelfth Schedule Verification Fee & In-Situ Surcharge",
)
async def calculate_statutory_fee(payload: FeeCalculationRequest):
    """
    Calculates Twelfth Schedule statutory fee with Section 4.2 enforcement rules:
    Total Statutory Billing = Base Verification Fee + In-Situ Surcharge (50%) + T&H Cost (min Rs 100) + Late Penalty (50%/quarter).
    Exempts non-movable instruments (weighbridges, fuel dispensers, platform scales, tanks).
    """
    try:
        return MPEToleranceEngine.calculate_statutory_fee(
            fee_category=payload.category,
            capacity_or_param=payload.capacity_or_param,
            unit=payload.unit,
            quantity=payload.quantity,
            sub_type=payload.sub_type,
            instrument_designation=payload.instrument_designation or payload.sub_type or "",
            is_user_requested_onsite=payload.is_user_requested_onsite,
            is_licensed_premises=payload.is_licensed_premises,
            delay_quarters=payload.delay_quarters,
        )
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
