from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import update
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload

from app.core.database import get_db
from app.models.entities import Certificate, Instrument, Trader
from app.schemas.instrument import InstrumentEventRequest, InstrumentEventResponse
from app.schemas.trader import InstrumentCreate, InstrumentResponse, TraderCreate, TraderResponse

traders_router = APIRouter()
instruments_router = APIRouter()

EVENT_RULES = {
    "DISMANTLED": ("INVALIDATED_DISMANTLED", "Rule 27(3)"),
    "RELOCATED": ("INVALIDATED_RELOCATION", "Rule 27(3)"),
    "REPAIRED": ("INVALIDATED_REPAIR", "Rule 27(4)"),
    "ADJUSTED": ("INVALIDATED_REPAIR", "Rule 27(4)"),
}


@traders_router.post(
    "/",
    response_model=TraderResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Register New Trader",
)
async def create_trader(payload: TraderCreate, db: AsyncSession = Depends(get_db)):
    res = await db.execute(select(Trader).filter(Trader.trade_license_no == payload.trade_license_no))
    existing = res.scalars().first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Trader with license {payload.trade_license_no} already exists.",
        )

    trader = Trader(
        business_name=payload.business_name,
        trade_license_no=payload.trade_license_no,
        gstin=payload.gstin,
        contact_person=payload.contact_person,
        phone=payload.phone,
        email=payload.email,
        address=payload.address,
    )
    db.add(trader)
    await db.commit()
    await db.refresh(trader)
    return trader


@traders_router.get(
    "/{trader_id}",
    response_model=TraderResponse,
    summary="Get Trader Details & Registered Instruments",
)
async def get_trader(trader_id: int, db: AsyncSession = Depends(get_db)):
    stmt = (
        select(Trader)
        .filter(Trader.id == trader_id)
        .options(selectinload(Trader.instruments))
    )
    res = await db.execute(stmt)
    trader = res.scalars().first()
    if not trader:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Trader with id {trader_id} not found.",
        )
    return trader


@traders_router.post(
    "/{trader_id}/instruments",
    response_model=InstrumentResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Register Instrument",
)
async def register_instrument(trader_id: int, payload: InstrumentCreate, db: AsyncSession = Depends(get_db)):
    res = await db.execute(select(Trader).filter(Trader.id == trader_id))
    trader = res.scalars().first()
    if not trader:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Trader with id {trader_id} not found.",
        )

    instrument = Instrument(
        trader_id=trader_id,
        serial_no=payload.serial_no,
        hologram_id=payload.hologram_id,
        eeprom_counter=payload.eeprom_counter,
        model_name=payload.model_name,
        manufacturer=payload.manufacturer,
        accuracy_class=payload.accuracy_class,
        category=payload.category,
        capacity_kg=payload.capacity_kg,
        scale_interval_e_kg=payload.scale_interval_e_kg,
        status="PENDING_INSPECTION",
    )
    db.add(instrument)
    await db.commit()
    await db.refresh(instrument)
    return instrument


@instruments_router.post(
    "/{instrument_id}/events",
    response_model=InstrumentEventResponse,
    summary="Report dismantling, relocation or repair (Rule 27(3)/(4))",
)
async def report_event(instrument_id: int, payload: InstrumentEventRequest, db: AsyncSession = Depends(get_db)):
    res = await db.execute(select(Instrument).filter(Instrument.id == instrument_id))
    instrument = res.scalars().first()
    if not instrument:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Instrument {instrument_id} not found.",
        )

    new_status, rule = EVENT_RULES[payload.event]
    revoked = await db.execute(
        update(Certificate)
        .where(Certificate.instrument_id == instrument_id, Certificate.status == "ACTIVE")
        .values(status=new_status)
    )
    instrument.status = new_status
    await db.commit()

    return InstrumentEventResponse(
        instrument_id=instrument_id,
        event=payload.event,
        statutory_rule=rule,
        new_status=new_status,
        certificates_revoked=revoked.rowcount,
    )
