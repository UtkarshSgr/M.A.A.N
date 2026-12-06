from fastapi import APIRouter

from app.api.routes import audit, lmo, merchant

api_router = APIRouter()

api_router.include_router(lmo.mpe_router, prefix="/mpe", tags=["Seventh Schedule MPE Engine"])
api_router.include_router(lmo.inspections_router, prefix="/inspections", tags=["Field Inspections"])
api_router.include_router(audit.router, prefix="/certificates", tags=["Certificates & Public Verification"])
api_router.include_router(merchant.traders_router, prefix="/traders", tags=["Traders & Instruments"])
api_router.include_router(merchant.instruments_router, prefix="/instruments", tags=["Instrument Lifecycle (Rule 27)"])
