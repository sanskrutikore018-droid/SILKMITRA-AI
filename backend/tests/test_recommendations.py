"""
Tests verifying /api/v1/recommendations delegates capacity calculation cleanly
to the centralized user-defined formula while preserving missing-input and climate advisories.
"""
import sys
from pathlib import Path
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app

client = TestClient(app)


def test_recommendation_missing_leaf_quantity():
    response = client.post("/api/v1/recommendations", json={"rearing_space_sqft": 400.0})
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is False
    assert data["recommended_silkworm_count"] is None
    assert len(data["missing_information"]) > 0
    assert "leaf" in data["missing_information"][0].lower()


def test_recommendation_leaf_limited():
    payload = {
        "mulberry_leaf_quantity_kg": 550.0,   # (550 / 1100) * 50000 = 25,000
        "rearing_space_sqft": 400.0,          # (400 / 400) * 50000 = 50,000
        "temperature_c": 25.0,
        "humidity_pct": 75.0
    }
    response = client.post("/api/v1/recommendations", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["recommended_silkworm_count"] == 25000
    assert data["leaf_limited_capacity"] == 25000
    assert data["space_limited_capacity"] == 50000
    assert "Leaf" in data["limiting_factor"]
    assert len(data["calculation_explanation"]) >= 3


def test_recommendation_space_limited():
    payload = {
        "mulberry_leaf_quantity_kg": 2200.0,  # 100,000
        "rearing_space_sqft": 400.0,          # 50,000
        "temperature_c": 25.0,
        "humidity_pct": 75.0
    }
    response = client.post("/api/v1/recommendations", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["recommended_silkworm_count"] == 50000
    assert data["leaf_limited_capacity"] == 100000
    assert data["space_limited_capacity"] == 50000
    assert "Area" in data["limiting_factor"] or "Space" in data["limiting_factor"]


def test_recommendation_high_temperature_advisory_preserves_formula():
    payload = {
        "mulberry_leaf_quantity_kg": 1100.0,
        "rearing_space_sqft": 400.0,
        "temperature_c": 32.5,
        "humidity_pct": 70.0
    }
    response = client.post("/api/v1/recommendations", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    # Formula must NOT be silently altered by temperature multipliers
    assert data["recommended_silkworm_count"] == 50000
    assert "Thermal stress" in data["climate_advisory"] or "temperature" in data["climate_advisory"].lower()
