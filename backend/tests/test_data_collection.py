"""
Test agricultural data collection, privacy-preserving metadata handling, and expert verification.
"""
import io
import sys
from pathlib import Path
from PIL import Image
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app

client = TestClient(app)

def create_sample_leaf_bytes(color=(34, 139, 34), size=(100, 100)) -> bytes:
    buf = io.BytesIO()
    img = Image.new("RGB", size, color=color)
    img.save(buf, format="JPEG")
    return buf.getvalue()

def test_farmer_collect_sample():
    img_bytes = create_sample_leaf_bytes(color=(45, 150, 40))
    files = {"file": ("farmer_leaf.jpg", img_bytes, "image/jpeg")}
    data = {
        "farmer_reported_label": "Leaf Rust",
        "district": "Mandya",
        "mulberry_variety": "V1",
        "weather_condition": "Sunny, 26C",
        "image_source": "Farmer Mobile Camera",
        "consent_given": "true"
    }

    response = client.post("/api/v1/farmer/collect-sample", files=files, data=data)
    assert response.status_code == 200
    res = response.json()

    assert res["success"] is True
    assert res["sample_id"].startswith("SMPL_")
    rec = res["record"]
    assert rec["district"] == "Mandya"
    assert rec["mulberry_variety"] == "V1"
    assert rec["farmer_reported_label"] == "Leaf Rust"
    assert rec["expert_verification_status"] == "pending_review"

def test_expert_verification_workflow():
    # 1. Submit sample with Tukra-associated symptoms
    img_bytes = create_sample_leaf_bytes(color=(30, 120, 35))
    files = {"file": ("tukra_leaf.jpg", img_bytes, "image/jpeg")}
    data = {
        "farmer_reported_label": "Tukra-associated symptoms",
        "district": "Ramanagara",
        "mulberry_variety": "Kanva-2",
        "weather_condition": "Humid",
        "image_source": "Extension Survey",
        "consent_given": "true"
    }

    sub_res = client.post("/api/v1/farmer/collect-sample", files=files, data=data)
    assert sub_res.status_code == 200
    sample_id = sub_res.json()["sample_id"]

    # 2. Expert reviews sample
    verify_payload = {
        "sample_id": sample_id,
        "expert_id": "SEO_RAMANAGARA_04",
        "verified_label": "Tukra-associated symptoms",
        "expert_notes": "Confirmed curling of apical leaves and flattening of petiole characteristic of Maconellicoccus hirsutus mealybug infestation.",
        "status": "verified_by_expert"
    }

    ver_res = client.post("/api/v1/expert/verify-sample", json=verify_payload)
    assert ver_res.status_code == 200
    res_data = ver_res.json()

    assert res_data["success"] is True
    assert res_data["updated_record"]["expert_verification_status"] == "verified_by_expert"
    assert res_data["updated_record"]["verified_label"] == "Tukra-associated symptoms"
    assert res_data["updated_record"]["expert_id"] == "SEO_RAMANAGARA_04"

def test_list_samples_filter():
    response = client.get("/api/v1/expert/samples")
    assert response.status_code == 200
    samples = response.json()
    assert isinstance(samples, list)
    assert len(samples) >= 1
