"""
SILKMITRA AI — Anonymous Farmer History Tracking Service
Allows local persistence of anonymous farmer inquiries (leaf scans, rearing guidance, yield checks).
Strictly privacy-preserving: No PII, no mobile numbers, no GPS coordinates.
"""
import json
import logging
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Any, List, Optional
from app.schemas import FarmerSessionRecord, FarmerHistoryResponse

logger = logging.getLogger("silkmitra-history")

HISTORY_DIR = Path(__file__).resolve().parent.parent / "data" / "farmer_history"
HISTORY_FILE = HISTORY_DIR / "sessions.json"

def _ensure_history_storage():
    """Ensures storage directory and manifest exist."""
    HISTORY_DIR.mkdir(parents=True, exist_ok=True)
    if not HISTORY_FILE.exists():
        with open(HISTORY_FILE, "w", encoding="utf-8") as f:
            json.dump([], f, indent=2)

def save_session(
    session_type: str,
    inputs_summary: Dict[str, Any],
    outcome_summary: Dict[str, Any],
    notes: Optional[str] = None
) -> FarmerSessionRecord:
    """
    Saves an anonymous farmer session record.
    """
    _ensure_history_storage()
    session_id = f"SES_{uuid.uuid4().hex[:10]}"
    timestamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    record = FarmerSessionRecord(
        session_id=session_id,
        timestamp=timestamp,
        session_type=session_type,
        inputs_summary=inputs_summary,
        outcome_summary=outcome_summary,
        notes=notes
    )

    try:
        with open(HISTORY_FILE, "r", encoding="utf-8") as f:
            records = json.load(f)
        records.insert(0, record.model_dump())
        # Cap local storage at 100 recent sessions
        if len(records) > 100:
            records = records[:100]
        with open(HISTORY_FILE, "w", encoding="utf-8") as f:
            json.dump(records, f, indent=2)
    except Exception as e:
        logger.error(f"Failed to persist farmer history: {e}", exc_info=True)

    return record

def get_history(limit: int = 50, session_type: Optional[str] = None) -> FarmerHistoryResponse:
    """
    Retrieves recent anonymous sessions.
    """
    _ensure_history_storage()
    try:
        with open(HISTORY_FILE, "r", encoding="utf-8") as f:
            raw_records = json.load(f)
            if session_type:
                raw_records = [r for r in raw_records if r.get("session_type") == session_type]
            records = [FarmerSessionRecord(**r) for r in raw_records[:limit]]
            return FarmerHistoryResponse(total_records=len(records), sessions=records)
    except Exception as e:
        logger.error(f"Failed to read farmer history: {e}", exc_info=True)
        return FarmerHistoryResponse(total_records=0, sessions=[])

def clear_history() -> bool:
    """Clears anonymous history records."""
    _ensure_history_storage()
    try:
        with open(HISTORY_FILE, "w", encoding="utf-8") as f:
            json.dump([], f, indent=2)
        return True
    except Exception as e:
        logger.error(f"Failed to clear history: {e}")
        return False
