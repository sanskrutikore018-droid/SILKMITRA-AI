"""
Tests verifying backward-compatible /api/v1/yield-prediction route delegates
cleanly to the centralized user-defined silkworm rearing capacity formula.
"""
import sys
from pathlib import Path
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app

client = TestClient(app)


def test_valid_rearing_capacity_via_legacy_route():
    payload = {
        "mulberry_leaf_quantity_kg": 1000.0,
        "rearing_space_sqft": 450.0,
        "silkworm_breed": "Crossbreed (PM x CSR2)"
    }

    response = client.post("/api/v1/yield-prediction", json=payload)
    assert response.status_code == 200
    data = response.json()

    assert data["success"] is True
    # floor(min((1000 / 1100) * 50000, (450 / 400) * 50000)) = floor(45454.545...) = 45454
    assert data["recommended_silkworm_count"] == 45454
    assert data["leaf_limited_capacity"] == 45454
    assert data["space_limited_capacity"] == 56250
    assert data["limiting_factor"] == "Mulberry Leaf Harvest"
    assert data["calculation_metadata"]["is_ml_trained"] is False


def test_missing_space_rejected_no_silent_inference():
    response = client.post("/api/v1/yield-prediction", json={"mulberry_leaf_quantity_kg": 1100.0})
    assert response.status_code == 422


def test_invalid_negative_leaf_quantity():
    response = client.post("/api/v1/yield-prediction", json={"mulberry_leaf_quantity_kg": -50.0, "rearing_space_sqft": 400.0})
    assert response.status_code == 422
