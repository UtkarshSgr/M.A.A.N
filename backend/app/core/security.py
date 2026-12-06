import uuid
from pathlib import Path
from typing import Optional
from fastapi import UploadFile


def generate_verification_token() -> str:
    """Generate a unique public QR verification token for a stamped certificate."""
    return f"maan-{uuid.uuid4().hex[:16]}"


def generate_trade_license_no() -> str:
    """Generate a fallback trade license identifier for auto-registered traders."""
    return f"LM-TR-{uuid.uuid4().hex[:6].upper()}"


async def save_evidence_upload(
    upload_file: Optional[UploadFile],
    upload_dir: Path,
    prefix: str,
    instrument_id: int,
) -> Optional[str]:
    """Persist an uploaded inspection evidence photo and return its public /uploads path."""
    if not upload_file:
        return None
    file_ext = Path(upload_file.filename or "").suffix or ".jpg"
    filename = f"{prefix}_{instrument_id}_{uuid.uuid4().hex[:8]}{file_ext}"
    filepath = upload_dir / filename
    content = await upload_file.read()
    with open(filepath, "wb") as f:
        f.write(content)
    return f"/uploads/{filename}"
