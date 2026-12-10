"""
SILKMITRA AI — Production Database Backup & Disaster Recovery Utility
Implements non-blocking, online SQLite backup using SQLite's native backup API.
Safe to execute while the application is receiving live farmer traffic.
"""
import sqlite3
import hashlib
import shutil
import logging
from datetime import datetime
from pathlib import Path
from typing import Dict, Any, Optional

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("silkmitra-backup")

CURRENT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = CURRENT_DIR.parent.parent
DEFAULT_DB_PATH = BACKEND_DIR / "app" / "data" / "silkmitra.db"
DEFAULT_BACKUP_DIR = BACKEND_DIR / "app" / "data" / "backups"

def compute_sha256(filepath: Path) -> str:
    """Computes SHA-256 checksum of a file."""
    h = hashlib.sha256()
    with open(filepath, "rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()

def backup_database(
    db_path: Optional[Path] = None, 
    backup_dir: Optional[Path] = None
) -> Dict[str, Any]:
    """
    Creates an online, point-in-time snapshot of the SQLite database.
    Uses SQLite's native backup API to copy pages safely under WAL mode without blocking writers.
    """
    src_path = Path(db_path) if db_path else DEFAULT_DB_PATH
    dest_dir = Path(backup_dir) if backup_dir else DEFAULT_BACKUP_DIR
    dest_dir.mkdir(parents=True, exist_ok=True)

    if not src_path.exists():
        raise FileNotFoundError(f"Source database not found at: {src_path}")

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_filename = f"silkmitra_backup_{timestamp}.db"
    dest_path = dest_dir / backup_filename

    logger.info(f"Initiating online backup from {src_path} -> {dest_path}")

    # Use SQLite's native online backup API
    src_conn = sqlite3.connect(str(src_path), timeout=10.0)
    dest_conn = sqlite3.connect(str(dest_path))

    try:
        # Perform online page-by-page copy
        src_conn.backup(dest_conn, pages=-1)
        dest_conn.commit()
    finally:
        dest_conn.close()
        src_conn.close()

    # Integrity verification
    verify_conn = sqlite3.connect(str(dest_path))
    try:
        cur = verify_conn.execute("PRAGMA integrity_check;")
        check_result = cur.fetchone()[0]
        if check_result != "ok":
            raise ValueError(f"Integrity check failed on backup file: {check_result}")

        # Count records
        cur = verify_conn.execute("SELECT COUNT(*) FROM collected_samples;")
        sample_count = cur.fetchone()[0]

        cur = verify_conn.execute("SELECT COUNT(*) FROM farmer_sessions;")
        session_count = cur.fetchone()[0]
    finally:
        verify_conn.close()

    checksum = compute_sha256(dest_path)
    file_size_bytes = dest_path.stat().st_size

    logger.info(f"Backup completed successfully: {dest_path.name} ({file_size_bytes} bytes, SHA256: {checksum[:12]}...)")
    logger.info(f"Verified Records: {sample_count} collected samples, {session_count} farmer sessions.")

    return {
        "status": "SUCCESS",
        "backup_path": str(dest_path),
        "backup_filename": backup_filename,
        "timestamp": timestamp,
        "file_size_bytes": file_size_bytes,
        "sha256": checksum,
        "integrity_check": "ok",
        "collected_samples_count": sample_count,
        "farmer_sessions_count": session_count
    }

def restore_database(
    backup_path: Path, 
    target_path: Optional[Path] = None,
    create_safety_snapshot: bool = True
) -> Dict[str, Any]:
    """
    Restores the SQLite database from a verified backup.
    Automatically creates a safety backup of the active target before performing restoration.
    """
    src_backup = Path(backup_path)
    dest_target = Path(target_path) if target_path else DEFAULT_DB_PATH

    if not src_backup.exists():
        raise FileNotFoundError(f"Backup file not found at: {src_backup}")

    # Verify integrity of backup before doing anything
    verify_conn = sqlite3.connect(str(src_backup))
    try:
        cur = verify_conn.execute("PRAGMA integrity_check;")
        res = cur.fetchone()[0]
        if res != "ok":
            raise ValueError(f"Cannot restore from corrupt backup: {res}")
    finally:
        verify_conn.close()

    # Create safety backup of existing active database if present
    safety_backup_path = None
    if create_safety_snapshot and dest_target.exists():
        safety_name = f"safety_pre_restore_{datetime.now().strftime('%Y%m%d_%H%M%S')}.db"
        safety_backup_path = dest_target.parent / safety_name
        logger.info(f"Creating pre-restore safety copy: {safety_backup_path}")
        shutil.copy2(dest_target, safety_backup_path)

    logger.info(f"Restoring database from {src_backup} -> {dest_target}")

    # Use SQLite's native backup API to restore cleanly into target
    dest_target.parent.mkdir(parents=True, exist_ok=True)
    src_conn = sqlite3.connect(str(src_backup))
    dest_conn = sqlite3.connect(str(dest_target), timeout=10.0)

    try:
        src_conn.backup(dest_conn, pages=-1)
        dest_conn.execute("PRAGMA journal_mode = WAL;")
        dest_conn.execute("PRAGMA synchronous = NORMAL;")
        dest_conn.execute("PRAGMA busy_timeout = 5000;")
        dest_conn.commit()

        cur = dest_conn.execute("SELECT COUNT(*) FROM collected_samples;")
        restored_samples = cur.fetchone()[0]
        cur = dest_conn.execute("SELECT COUNT(*) FROM farmer_sessions;")
        restored_sessions = cur.fetchone()[0]
    finally:
        dest_conn.close()
        src_conn.close()

    logger.info(f"Database restoration verified: {restored_samples} samples, {restored_sessions} sessions.")

    return {
        "status": "SUCCESS",
        "target_path": str(dest_target),
        "restored_from": str(src_backup),
        "safety_backup_created": str(safety_backup_path) if safety_backup_path else None,
        "integrity_check": "ok",
        "restored_samples_count": restored_samples,
        "restored_sessions_count": restored_sessions
    }

if __name__ == "__main__":
    result = backup_database()
    print("Backup Result:", result)
