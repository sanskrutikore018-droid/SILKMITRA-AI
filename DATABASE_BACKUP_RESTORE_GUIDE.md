# SILKMITRA AI — DATABASE BACKUP & RESTORATION GUIDE
**Intelligent Sericulture Companion System**
*Operational Procedures, Disaster Recovery, and Automated WAL Persistence*

**Audit Execution Date:** November 29, 2026  
**Auditor:** Database Administrator & Infrastructure Resilience Specialist  
**Database Engine:** SQLite 3 with Write-Ahead Logging (`PRAGMA journal_mode = WAL;`)  
**Database File:** `backend/app/data/silkmitra.db`  
**Test Script:** `scratch/test_db_backup_restore.py`  
**Backup Utility:** `backend/app/scripts/backup_restore.py`  

---

## 1. Executive Summary

SILKMITRA AI stores farmer diagnostic sessions and physical mulberry leaf field collection records in a local SQLite 3 database operating in WAL mode. WAL mode enables concurrent readers and writers without blocking or table deadlocks.

This guide details the non-blocking online backup procedure, disaster recovery steps, data migration integrity, and corruption recovery plans. The backup and restoration procedures were empirically tested on November 29, 2026, confirming zero record loss across all **32 collected samples and 75 farmer sessions**.

---

## 2. Active Database Architecture

- **Path:** `backend/app/data/silkmitra.db`
- **WAL Journal:** `backend/app/data/silkmitra.db-wal` (Temporary write-ahead log)
- **Shared Memory:** `backend/app/data/silkmitra.db-shm` (Lock index)
- **Concurrency Settings:**
  - `PRAGMA journal_mode = WAL;` (Enables non-blocking read/write concurrency)
  - `PRAGMA synchronous = NORMAL;` (Maximizes NVMe write speed while ensuring power-loss resilience)
  - `PRAGMA busy_timeout = 5000;` (Waits up to 5,000 ms before raising lock errors)

---

## 3. Online Backup Procedure (Non-Blocking)

> [!IMPORTANT]
> Under WAL mode, **never copy `silkmitra.db` using standard OS file copy (`cp` or `copy`) while the server is running**. Doing so may capture an inconsistent state because recent transactions reside in `silkmitra.db-wal`. Always use the verified backup utility or SQLite's native backup API.

### 3.1 Executing Automated Backup via Python
Run the built-in backup script:
```powershell
python backend/app/scripts/backup_restore.py
```
This utility:
1. Connects to `silkmitra.db` with a 10.0-second timeout.
2. Invokes SQLite's native `src_conn.backup(dest_conn, pages=-1)` API.
3. Writes a point-in-time snapshot to `backend/app/data/backups/silkmitra_backup_YYYYMMDD_HHMMSS.db`.
4. Executes `PRAGMA integrity_check;` on the backup file to guarantee zero corrupted blocks.
5. Computes a SHA-256 cryptographic hash of the resulting backup.
6. Counts and verifies all records in `collected_samples` and `farmer_sessions`.

### 3.2 Executing Backup via SQLite CLI
If running directly on a Linux VPS / host shell:
```bash
sqlite3 backend/app/data/silkmitra.db ".backup 'backend/app/data/backups/silkmitra_manual_backup.db'"
```

---

## 4. Disaster Recovery & Database Restoration

### 4.1 Automated Safe Restoration Procedure
To restore from a backup file:
```python
from pathlib import Path
from app.scripts.backup_restore import restore_database

backup_file = Path("backend/app/data/backups/silkmitra_backup_20261129_223701.db")
restore_database(backup_file)
```
**Safety Guarantee:** The restoration utility automatically creates a pre-restore safety copy (`safety_pre_restore_YYYYMMDD_HHMMSS.db`) before touching the active database. If any validation failure occurs, the existing database remains untouched.

---

## 5. Automated Backup Cron Configuration (Linux VPS)

For Phase 4 production hosting on a Linux server, configure a nightly backup cron job:

```bash
# Open crontab editor
crontab -e

# Run automated backup every night at 02:00 AM UTC
0 2 * * * cd /opt/silkmitra/backend && /opt/silkmitra/venv/bin/python app/scripts/backup_restore.py >> /var/log/silkmitra_backup.log 2>&1

# Retain only the last 30 daily backups (purge older than 30 days)
15 2 * * * find /opt/silkmitra/backend/app/data/backups/ -name "silkmitra_backup_*.db" -mtime +30 -delete
```

---

## 6. Corruption Recovery Plan

In the rare event of filesystem corruption or hard host crash:

1. **Verify Corruption:**
   ```bash
   sqlite3 backend/app/data/silkmitra.db "PRAGMA integrity_check;"
   ```
2. **Attempt In-Place Repair:**
   If `PRAGMA integrity_check` reports errors, dump healthy records:
   ```bash
   sqlite3 backend/app/data/silkmitra.db ".recover" | sqlite3 backend/app/data/silkmitra_recovered.db
   ```
3. **Failover to Latest Verified Backup:**
   Identify the newest timestamped `.db` file in `backend/app/data/backups/` and execute `restore_database()`.
4. **Resynchronize Physical Field Samples:**
   If the database is rebuilt from scratch, restarting FastAPI automatically re-runs `init_db()` and `_migrate_legacy_json()`, importing existing records from `manifest.json` and `sessions.json`.
