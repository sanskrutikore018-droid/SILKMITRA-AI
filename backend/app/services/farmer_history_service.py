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
from app.schemas import FarmerSessionRecord, FarmerHistoryResponse, SessionComparisonResponse
from app.db import get_db_connection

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
    Saves an anonymous farmer session record using thread-safe SQLite persistence with JSON backup.
    """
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

    # 1. Primary: Thread-safe ACID SQLite insert
    try:
        conn = get_db_connection()
        with conn:
            conn.execute("""
                INSERT INTO farmer_sessions (session_id, timestamp, session_type, inputs_summary, outcome_summary, notes)
                VALUES (?, ?, ?, ?, ?, ?)
            """, (
                session_id,
                timestamp,
                session_type,
                json.dumps(inputs_summary),
                json.dumps(outcome_summary),
                notes
            ))
        conn.close()
    except Exception as e:
        logger.error(f"Failed SQLite insert for session {session_id}: {e}", exc_info=True)

    # 2. Secondary: Maintain legacy JSON sync
    try:
        _ensure_history_storage()
        with open(HISTORY_FILE, "r", encoding="utf-8") as f:
            records = json.load(f)
        records.insert(0, record.model_dump())
        if len(records) > 100:
            records = records[:100]
        with open(HISTORY_FILE, "w", encoding="utf-8") as f:
            json.dump(records, f, indent=2)
    except Exception as e:
        logger.warning(f"Secondary JSON sync notice: {e}")

    return record

def get_history(limit: int = 50, session_type: Optional[str] = None) -> FarmerHistoryResponse:
    """
    Retrieves recent anonymous sessions from SQLite database.
    """
    try:
        conn = get_db_connection()
        if session_type:
            cursor = conn.execute("""
                SELECT session_id, timestamp, session_type, inputs_summary, outcome_summary, notes
                FROM farmer_sessions
                WHERE session_type = ?
                ORDER BY created_at DESC LIMIT ?
            """, (session_type, limit))
        else:
            cursor = conn.execute("""
                SELECT session_id, timestamp, session_type, inputs_summary, outcome_summary, notes
                FROM farmer_sessions
                ORDER BY created_at DESC LIMIT ?
            """, (limit,))
        
        rows = cursor.fetchall()
        conn.close()

        records = []
        for r in rows:
            try:
                inp = json.loads(r["inputs_summary"]) if isinstance(r["inputs_summary"], str) else r["inputs_summary"]
            except Exception:
                inp = {"raw": r["inputs_summary"]}
            try:
                out = json.loads(r["outcome_summary"]) if isinstance(r["outcome_summary"], str) else r["outcome_summary"]
            except Exception:
                out = {"raw": r["outcome_summary"]}

            records.append(FarmerSessionRecord(
                session_id=r["session_id"],
                timestamp=r["timestamp"],
                session_type=r["session_type"],
                inputs_summary=inp,
                outcome_summary=out,
                notes=r["notes"]
            ))

        return FarmerHistoryResponse(total_records=len(records), sessions=records)
    except Exception as e:
        logger.error(f"Database read failed, falling back to JSON: {e}", exc_info=True)
        # Fallback to JSON
        _ensure_history_storage()
        try:
            with open(HISTORY_FILE, "r", encoding="utf-8") as f:
                raw_records = json.load(f)
                if session_type:
                    raw_records = [r for r in raw_records if r.get("session_type") == session_type]
                records = [FarmerSessionRecord(**r) for r in raw_records[:limit]]
                return FarmerHistoryResponse(total_records=len(records), sessions=records)
        except Exception:
            return FarmerHistoryResponse(total_records=0, sessions=[])

def get_session_by_id(session_id: str) -> Optional[FarmerSessionRecord]:
    """Retrieves a single session by session_id from SQLite."""
    try:
        conn = get_db_connection()
        cur = conn.execute("""
            SELECT session_id, timestamp, session_type, inputs_summary, outcome_summary, notes
            FROM farmer_sessions WHERE session_id = ?
        """, (session_id,))
        r = cur.fetchone()
        conn.close()
        if r:
            try:
                inp = json.loads(r["inputs_summary"]) if isinstance(r["inputs_summary"], str) else r["inputs_summary"]
            except Exception:
                inp = {"raw": r["inputs_summary"]}
            try:
                out = json.loads(r["outcome_summary"]) if isinstance(r["outcome_summary"], str) else r["outcome_summary"]
            except Exception:
                out = {"raw": r["outcome_summary"]}

            return FarmerSessionRecord(
                session_id=r["session_id"],
                timestamp=r["timestamp"],
                session_type=r["session_type"],
                inputs_summary=inp,
                outcome_summary=out,
                notes=r["notes"]
            )
    except Exception as e:
        logger.warning(f"Database query failed for {session_id}: {e}")

    # Fallback to JSON
    _ensure_history_storage()
    try:
        with open(HISTORY_FILE, "r", encoding="utf-8") as f:
            raw_records = json.load(f)
            for r in raw_records:
                if r.get("session_id") == session_id:
                    return FarmerSessionRecord(**r)
    except Exception as e:
        logger.error(f"Failed to find session {session_id}: {e}")
    return None

def compare_sessions(session_id_1: str, session_id_2: str) -> Optional[SessionComparisonResponse]:
    """
    Compares two historical farmer sessions and calculates parameter trajectories.
    Clearly distinguishes farmer inputs from AI inferences and external data.
    """
    s1 = get_session_by_id(session_id_1)
    s2 = get_session_by_id(session_id_2)
    if not s1 or not s2:
        return None

    in1 = s1.inputs_summary or {}
    in2 = s2.inputs_summary or {}
    out1 = s1.outcome_summary or {}
    out2 = s2.outcome_summary or {}

    diffs = {
        "date_interval": f"{s1.timestamp} -> {s2.timestamp}",
        "session_type": {"s1": s1.session_type, "s2": s2.session_type},
        "inputs_comparison": {
            "leaf_quantity_kg": {"s1": in1.get("leaf_quantity_kg"), "s2": in2.get("leaf_quantity_kg")},
            "rearing_space_sqft": {"s1": in1.get("rearing_space_sqft"), "s2": in2.get("rearing_space_sqft")},
            "breed": {"s1": in1.get("silkworm_breed"), "s2": in2.get("silkworm_breed")}
        },
        "leaf_health_comparison": {
            "condition": {"s1": out1.get("leaf_condition", "N/A"), "s2": out2.get("leaf_condition", "N/A")},
            "confidence": {"s1": out1.get("leaf_confidence", "N/A"), "s2": out2.get("leaf_confidence", "N/A")}
        },
        "climate_comparison": {
            "temperature_c": {"s1": out1.get("temperature_c"), "s2": out2.get("temperature_c")},
            "humidity_pct": {"s1": out1.get("humidity_pct"), "s2": out2.get("humidity_pct")},
            "suitability": {"s1": out1.get("climate_suitability"), "s2": out2.get("climate_suitability")}
        },
        "rearing_comparison": {
            "recommended_dfls": {"s1": out1.get("recommended_dfls"), "s2": out2.get("recommended_dfls")},
            "bottleneck": {"s1": out1.get("primary_bottleneck"), "s2": out2.get("primary_bottleneck")}
        },
        "rearing_capacity_prediction_comparison": {
            "recommended_silkworms_count": {
                "s1": out1.get("recommended_silkworms_count"),
                "s2": out2.get("recommended_silkworms_count")
            },
            "limiting_resource": {
                "s1": out1.get("limiting_resource"),
                "s2": out2.get("limiting_resource")
            }
        },
        "yield_comparison": {
            "legacy_archive_only": True,
            "estimated_cocoon_kg": {"s1": out1.get("cocoon_yield_kg"), "s2": out2.get("cocoon_yield_kg")}
        }
    }

    # Synthesize trajectory summary
    trajectory_points = []
    c1 = out1.get("leaf_condition", "")
    c2 = out2.get("leaf_condition", "")
    if c1 and c2:
        if c1 != c2:
            trajectory_points.append(f"Leaf health changed from '{c1}' to '{c2}'")
        else:
            trajectory_points.append(f"Leaf health remained stable ('{c1}')")

    dfl1 = out1.get("recommended_dfls")
    dfl2 = out2.get("recommended_dfls")
    if dfl1 is not None and dfl2 is not None:
        delta_dfl = dfl2 - dfl1
        if delta_dfl > 0:
            trajectory_points.append(f"Recommended capacity increased by +{delta_dfl} DFLs")
        elif delta_dfl < 0:
            trajectory_points.append(f"Recommended capacity decreased by {delta_dfl} DFLs")

    sw1 = out1.get("recommended_silkworms_count")
    sw2 = out2.get("recommended_silkworms_count")
    if sw1 is not None and sw2 is not None:
        delta_sw = sw2 - sw1
        trajectory_points.append(f"Recommended rearing capacity changed by {delta_sw:+,} silkworms")

    y1 = out1.get("cocoon_yield_kg")
    y2 = out2.get("cocoon_yield_kg")
    if y1 is not None and y2 is not None and sw1 is None and sw2 is None:
        delta_y = y2 - y1
        trajectory_points.append(f"Legacy archived cocoon yield shifted by {delta_y:+.1f} kg")

    summary = "; ".join(trajectory_points) if trajectory_points else "Comparison complete; record parameters inspected."

    return SessionComparisonResponse(
        success=True,
        session_1=s1,
        session_2=s2,
        differences=diffs,
        summary_trajectory=summary
    )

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
