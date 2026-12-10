"""
Phase 4: Real-Farm Cocoon Yield Data Schema & Quality Validator.

Validates incoming farm harvest datasets for:
  - Required biological & management columns
  - Strict data_source provenance classification (real_farm vs synthetic_benchmark)
  - Missing values, invalid data types, and exact duplicates
  - Physically/biologically plausible unit ranges (CSB sericulture bounds)
"""

import csv
import json
from dataclasses import dataclass, asdict
from pathlib import Path
from typing import Any, Dict, List, Optional


REQUIRED_COLUMNS = [
    "mulberry_leaf_quantity_kg",
    "rearing_space_sqft",
    "leaf_freshness_index",
    "temperature_c",
    "humidity_pct",
    "breed_bivoltine",
    "cocoon_yield_kg",
]

PROVENANCE_ALLOWED = {
    "verified_farmer_record",
    "csb_csrti_trial_record",
    "synthetic_benchmark",
    "unverified",
}

# Physically and biologically reasonable single-batch bounds
BOUNDS = {
    "mulberry_leaf_quantity_kg": (10.0, 20000.0),
    "rearing_space_sqft": (10.0, 10000.0),
    "leaf_freshness_index": (0.0, 1.0),
    "temperature_c": (10.0, 45.0),
    "humidity_pct": (20.0, 100.0),
    "breed_bivoltine": (0.0, 1.0),
    "cocoon_yield_kg": (0.5, 2500.0),
}


@dataclass
class ValidationIssue:
    row_index: int
    severity: str  # "ERROR" | "WARNING"
    column: str
    message: str


def validate_yield_csv(csv_path: Path) -> Dict[str, Any]:
    if not csv_path.exists():
        return {"exists": False, "path": str(csv_path), "valid_for_real_training": False}

    with open(csv_path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        columns = list(reader.fieldnames or [])
        rows = list(reader)

    issues: List[ValidationIssue] = []
    missing_cols = [c for c in REQUIRED_COLUMNS if c not in columns]
    has_provenance_col = "data_source" in columns
    if not has_provenance_col:
        issues.append(ValidationIssue(
            row_index=-1,
            severity="WARNING",
            column="data_source",
            message="Missing 'data_source' provenance column; rows cannot be verified as authentic real-farm harvests.",
        ))

    if missing_cols:
        issues.append(ValidationIssue(
            row_index=-1,
            severity="ERROR",
            column=",".join(missing_cols),
            message=f"Missing required columns: {missing_cols}",
        ))
        return {
            "exists": True,
            "path": str(csv_path),
            "total_rows": len(rows),
            "columns": columns,
            "missing_required_columns": missing_cols,
            "issues": [asdict(i) for i in issues],
            "real_farm_rows": 0,
            "synthetic_or_unverified_rows": len(rows),
            "valid_for_real_training": False,
        }

    seen_signatures = {}
    duplicate_rows = 0
    real_farm_rows = 0
    synthetic_or_unverified_rows = 0
    implausible_ratio_warnings = 0

    for idx, row in enumerate(rows):
        parsed = {}
        row_ok = True
        for col in REQUIRED_COLUMNS:
            raw = row.get(col, "")
            if raw is None or str(raw).strip() == "":
                issues.append(ValidationIssue(idx, "ERROR", col, "Missing value"))
                row_ok = False
                continue
            try:
                val = float(raw)
            except ValueError:
                issues.append(ValidationIssue(idx, "ERROR", col, f"Non-numeric value: {raw!r}"))
                row_ok = False
                continue
            lo, hi = BOUNDS[col]
            if not (lo <= val <= hi):
                issues.append(ValidationIssue(idx, "ERROR", col, f"Out of valid range [{lo}, {hi}]: {val}"))
                row_ok = False
            if col == "breed_bivoltine" and val not in (0.0, 1.0):
                issues.append(ValidationIssue(idx, "ERROR", col, f"Expected binary 0 or 1, got {val}"))
                row_ok = False
            parsed[col] = val

        src = (row.get("data_source") or "").strip().lower()
        if src in ("verified_farmer_record", "csb_csrti_trial_record"):
            real_farm_rows += 1
        else:
            synthetic_or_unverified_rows += 1

        if row_ok:
            sig = tuple(parsed[c] for c in REQUIRED_COLUMNS)
            if sig in seen_signatures:
                duplicate_rows += 1
                issues.append(ValidationIssue(
                    idx, "WARNING", "row",
                    f"Exact feature/target duplicate of row {seen_signatures[sig]}",
                ))
            else:
                seen_signatures[sig] = idx

            # Biological conversion sanity: fresh green cocoon yield cannot plausibly exceed ~12% of leaf biomass
            leaf = parsed["mulberry_leaf_quantity_kg"]
            cocoon = parsed["cocoon_yield_kg"]
            ratio = cocoon / leaf
            if ratio > 0.12 or ratio < 0.01:
                implausible_ratio_warnings += 1
                issues.append(ValidationIssue(
                    idx, "WARNING", "cocoon_yield_kg/mulberry_leaf_quantity_kg",
                    f"Unusual leaf-to-cocoon conversion ratio {ratio:.4f} (expected 0.01–0.12)",
                ))

    error_count = sum(1 for i in issues if i.severity == "ERROR")
    return {
        "exists": True,
        "path": str(csv_path),
        "total_rows": len(rows),
        "columns": columns,
        "has_data_source_column": has_provenance_col,
        "real_farm_rows": real_farm_rows,
        "synthetic_or_unverified_rows": synthetic_or_unverified_rows,
        "duplicate_rows": duplicate_rows,
        "error_count": error_count,
        "warning_count": sum(1 for i in issues if i.severity == "WARNING"),
        "implausible_ratio_warnings": implausible_ratio_warnings,
        "valid_for_real_training": (error_count == 0 and real_farm_rows >= 30),
        "issues_preview": [asdict(i) for i in issues[:20]],
    }


if __name__ == "__main__":
    base = Path(__file__).resolve().parents[3]
    report = validate_yield_csv(base / "backend" / "app" / "data" / "sample_yield_data.csv")
    print(json.dumps(report, indent=2))
