"""
SILKMITRA AI — Production Database Architecture
Provides ACID-compliant, thread-safe persistence using SQLite (WAL mode) with automated JSON migration.
Designed for high-concurrency public cloud deployment without loss of existing history or samples.
"""
import sqlite3
import json
import logging
from pathlib import Path
from typing import Dict, Any, List, Optional
from app.config import settings

logger = logging.getLogger("silkmitra-db")
DB_PATH = settings.data_dir / "silkmitra.db"

def get_db_connection():
    """Returns a SQLite connection configured for concurrent read/write (WAL mode)."""
    settings.data_dir.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(DB_PATH), check_same_thread=False, timeout=5.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode = WAL;")
    conn.execute("PRAGMA synchronous = NORMAL;")
    conn.execute("PRAGMA busy_timeout = 5000;")
    return conn

def init_db():
    """Initializes tables and migrates legacy JSON records on startup."""
    conn = get_db_connection()
    try:
        with conn:
            conn.execute("""
            CREATE TABLE IF NOT EXISTS farmer_sessions (
                session_id TEXT PRIMARY KEY,
                timestamp TEXT NOT NULL,
                session_type TEXT NOT NULL,
                inputs_summary TEXT NOT NULL,
                outcome_summary TEXT NOT NULL,
                notes TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
            """)

            conn.execute("""
            CREATE TABLE IF NOT EXISTS collected_samples (
                sample_id TEXT PRIMARY KEY,
                filename TEXT NOT NULL,
                farmer_reported_label TEXT NOT NULL,
                district TEXT NOT NULL,
                mulberry_variety TEXT,
                collection_date TEXT,
                weather_condition TEXT,
                image_source TEXT,
                consent_given INTEGER NOT NULL,
                expert_verification_status TEXT NOT NULL,
                verified_label TEXT,
                expert_id TEXT,
                expert_notes TEXT,
                verification_date TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
            """)

            # Add collection_date column if not present in existing table
            try:
                conn.execute("ALTER TABLE collected_samples ADD COLUMN collection_date TEXT;")
            except Exception:
                pass

            conn.execute("CREATE INDEX IF NOT EXISTS idx_sessions_type ON farmer_sessions(session_type);")
            conn.execute("CREATE INDEX IF NOT EXISTS idx_samples_status ON collected_samples(expert_verification_status);")
            conn.execute("CREATE INDEX IF NOT EXISTS idx_samples_district ON collected_samples(district);")

        _migrate_legacy_json(conn)
    finally:
        conn.close()

def _migrate_legacy_json(conn):
    """Safely migrates existing sessions.json and manifest.json into SQLite."""
    # 1. Migrate Farmer Sessions
    sessions_file = settings.data_dir / "farmer_history" / "sessions.json"
    if sessions_file.exists():
        try:
            with open(sessions_file, "r", encoding="utf-8") as f:
                sessions = json.load(f)
            migrated_count = 0
            with conn:
                for s in sessions:
                    sid = s.get("session_id")
                    if not sid:
                        continue
                    cur = conn.execute("SELECT 1 FROM farmer_sessions WHERE session_id = ?", (sid,))
                    if not cur.fetchone():
                        conn.execute("""
                            INSERT INTO farmer_sessions (session_id, timestamp, session_type, inputs_summary, outcome_summary, notes)
                            VALUES (?, ?, ?, ?, ?, ?)
                        """, (
                            sid,
                            s.get("timestamp", ""),
                            s.get("session_type", "general"),
                            json.dumps(s.get("inputs_summary", {})),
                            json.dumps(s.get("outcome_summary", {})),
                            s.get("notes")
                        ))
                        migrated_count += 1
            if migrated_count > 0:
                logger.info(f"Successfully migrated {migrated_count} legacy farmer sessions to SQLite database.")
        except Exception as e:
            logger.warning(f"Legacy sessions migration notice: {e}")

    # 2. Migrate Collected Samples
    manifest_file = settings.data_dir / "collected_samples" / "manifest.json"
    if manifest_file.exists():
        try:
            with open(manifest_file, "r", encoding="utf-8") as f:
                samples = json.load(f)
            migrated_samples = 0
            with conn:
                for s in samples:
                    sid = s.get("sample_id")
                    if not sid:
                        continue
                    cur = conn.execute("SELECT 1 FROM collected_samples WHERE sample_id = ?", (sid,))
                    if not cur.fetchone():
                        conn.execute("""
                            INSERT INTO collected_samples (
                                sample_id, filename, farmer_reported_label, district, mulberry_variety,
                                collection_date, weather_condition, image_source, consent_given, expert_verification_status,
                                verified_label, expert_id, expert_notes, verification_date
                            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """, (
                            sid,
                            s.get("filename", f"{sid}.jpg"),
                            s.get("farmer_reported_label", "Unknown"),
                            s.get("district", "Unknown"),
                            s.get("mulberry_variety", "Unknown"),
                            s.get("collection_date", ""),
                            s.get("weather_condition"),
                            s.get("image_source", "Farmer Mobile Camera"),
                            1 if s.get("consent_given", True) else 0,
                            s.get("expert_verification_status", "pending_review"),
                            s.get("verified_label"),
                            s.get("expert_id"),
                            s.get("expert_notes"),
                            s.get("verification_date")
                        ))
                        migrated_samples += 1
            if migrated_samples > 0:
                logger.info(f"Successfully migrated {migrated_samples} legacy collected samples to SQLite database.")
        except Exception as e:
            logger.warning(f"Legacy manifest migration notice: {e}")

# Call init_db on module import
init_db()
