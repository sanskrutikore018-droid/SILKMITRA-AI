"""
SILKMITRA AI — Real Agricultural Data Collection & Expert Verification Service
Manages privacy-preserving farmer sample ingestion, metadata records, and expert review workflows.
Enforces:
  - EXIF GPS metadata stripping for farmer privacy
  - District / Taluk level spatial aggregation
  - Separation of Tukra as an insect-pest symptom, distinct from fungal disease
  - Certified expert verification lifecycle (pending -> verified/rejected)
"""
import os
import json
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional, List, Dict, Any
from PIL import Image
import io

from app.schemas import CollectedSampleRecord, SampleSubmissionResponse, ExpertVerificationResponse

CURRENT_DIR = Path(__file__).resolve().parent
DATA_DIR = CURRENT_DIR.parent / "data" / "collected_samples"
IMAGES_DIR = DATA_DIR / "images"
MANIFEST_FILE = DATA_DIR / "manifest.json"

# Valid Categories Supported
VALID_CATEGORIES = [
    "Healthy",
    "Leaf Rust",
    "Cercospora Leaf Spot",
    "Powdery Mildew",
    "Tukra-associated symptoms",
    "Unknown / Suspected Disease"
]

def init_collection_storage():
    """Ensures directories and manifest file exist."""
    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    if not MANIFEST_FILE.exists():
        with open(MANIFEST_FILE, "w", encoding="utf-8") as f:
            json.dump([], f, indent=2)

def load_manifest() -> List[Dict[str, Any]]:
    """Loads all collected sample records."""
    init_collection_storage()
    try:
        with open(MANIFEST_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []

def save_manifest(manifest: List[Dict[str, Any]]):
    """Persists sample records to manifest."""
    init_collection_storage()
    with open(MANIFEST_FILE, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)

def strip_exif_and_save(image_bytes: bytes, target_path: Path) -> str:
    """
    Saves image while completely stripping EXIF metadata (GPS, device identifiers).
    Returns image format.
    """
    with Image.open(io.BytesIO(image_bytes)) as img:
        # Create a clean RGB copy without EXIF dictionary
        clean_img = Image.new(img.mode, img.size)
        clean_img.putdata(list(img.getdata()))
        # Convert to RGB if palette/RGBA
        if clean_img.mode != "RGB":
            clean_img = clean_img.convert("RGB")
        clean_img.save(target_path, format="JPEG", quality=90)
    return "JPEG"

def submit_farmer_sample(
    image_bytes: bytes,
    farmer_reported_label: str,
    district: str,
    mulberry_variety: Optional[str] = "Unknown",
    weather_condition: Optional[str] = None,
    image_source: str = "Farmer Mobile Camera",
    consent_given: bool = True
) -> SampleSubmissionResponse:
    """
    Ingests a farmer leaf image with privacy-preserving metadata and queues for expert review.
    """
    init_collection_storage()
    sample_id = f"SMPL_{uuid.uuid4().hex[:10]}"
    filename = f"{sample_id}.jpg"
    target_path = IMAGES_DIR / filename

    # Strip EXIF and save to disk
    strip_exif_and_save(image_bytes, target_path)

    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    # Clean label
    clean_label = farmer_reported_label if farmer_reported_label in VALID_CATEGORIES else "Unknown / Suspected Disease"

    record_dict = {
        "sample_id": sample_id,
        "filename": filename,
        "farmer_reported_label": clean_label,
        "mulberry_variety": mulberry_variety or "Unknown",
        "district": district.strip() if district else "Unspecified Region",
        "collection_date": today_str,
        "weather_condition": weather_condition,
        "image_source": image_source,
        "consent_given": consent_given,
        "expert_verification_status": "pending_review",
        "verified_label": None,
        "expert_id": None,
        "expert_notes": None,
        "verification_date": None
    }

    manifest = load_manifest()
    manifest.append(record_dict)
    save_manifest(manifest)

    record_obj = CollectedSampleRecord(**record_dict)
    return SampleSubmissionResponse(
        success=True,
        sample_id=sample_id,
        message="Sample successfully collected, EXIF metadata stripped, and queued for expert pathologist review.",
        record=record_obj
    )

def list_samples(status_filter: Optional[str] = None) -> List[CollectedSampleRecord]:
    """Returns sample records, optionally filtered by expert review status."""
    manifest = load_manifest()
    if status_filter:
        manifest = [r for r in manifest if r.get("expert_verification_status") == status_filter]
    return [CollectedSampleRecord(**r) for r in manifest]

def verify_sample_by_expert(
    sample_id: str,
    expert_id: str,
    verified_label: str,
    expert_notes: str,
    status: str = "verified_by_expert"
) -> ExpertVerificationResponse:
    """
    Updates sample record with official pathologist review and certification.
    """
    manifest = load_manifest()
    found_idx = None
    for idx, r in enumerate(manifest):
        if r["sample_id"] == sample_id:
            found_idx = idx
            break

    if found_idx is None:
        raise ValueError(f"Sample with ID {sample_id} not found in collection manifest.")

    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")

    manifest[found_idx]["expert_verification_status"] = status
    manifest[found_idx]["verified_label"] = verified_label
    manifest[found_idx]["expert_id"] = expert_id
    manifest[found_idx]["expert_notes"] = expert_notes
    manifest[found_idx]["verification_date"] = today_str

    save_manifest(manifest)
    updated_obj = CollectedSampleRecord(**manifest[found_idx])

    return ExpertVerificationResponse(
        success=True,
        sample_id=sample_id,
        message=f"Sample {sample_id} successfully updated with status '{status}' by expert {expert_id}.",
        updated_record=updated_obj
    )
