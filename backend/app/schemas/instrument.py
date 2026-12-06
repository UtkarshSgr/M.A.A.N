from typing import Literal, Optional
from pydantic import BaseModel


class InstrumentEventRequest(BaseModel):
    event: Literal["DISMANTLED", "RELOCATED", "REPAIRED", "ADJUSTED"]
    notes: Optional[str] = None


class InstrumentEventResponse(BaseModel):
    instrument_id: int
    event: str
    statutory_rule: str
    new_status: str
    certificates_revoked: int
