"""
Test sericulture rearing recommendations and explainability engine.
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
    payload = {
        "rearing_space_sqft": 400.0
    }
    response = client.post("/api/v1/recommendations", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["success"] is False
    assert len(data["missing_information"]) > 0
    assert "leaf" in data["missing_information"][0].lower()
    assert "why_this_recommendation" in data
    assert len(data["why_this_recommendation"]) > 0

def test_recommendation_leaf_limited():
    payload = {
        "mulberry_leaf_quantity_kg": 1150.0,
        "rearing_space_sqft": 800.0,  # Ample space
        "temperature_c": 25.0,
        "humidity_pct": 75.0
    }
    response = client.post("/api/v1/recommendations", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["success"] is True
    # ~1150 kg leaf / 11.5 kg per DFL = 100 DFLs
    assert data["recommended_capacity_dfls"] == 100
    assert data["estimated_larvae_count"] == 45000
    assert "Leaf" in data["primary_bottleneck"]
    assert len(data["why_this_recommendation"]) >= 3

def test_recommendation_space_limited():
    payload = {
        "mulberry_leaf_quantity_kg": 2300.0,  # Enough for 200 DFLs
        "rearing_space_sqft": 225.0,           # Only enough for 50 DFLs (225 / 4.5)
        "temperature_c": 25.0,
        "humidity_pct": 75.0
    }
    response = client.post("/api/v1/recommendations", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["success"] is True
    assert data["recommended_capacity_dfls"] == 50
    assert "Space" in data["primary_bottleneck"]
    assert "overcrowd" in data["suggested_action"].lower() or "expand" in data["suggested_action"].lower()

def test_recommendation_high_temperature_adjustment():
    payload = {
        "mulberry_leaf_quantity_kg": 1150.0,
        "rearing_space_sqft": 600.0,
        "temperature_c": 32.5,  # Heat stress > 30°C
        "humidity_pct": 70.0
    }
    response = client.post("/api/v1/recommendations", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["success"] is True
    # 100 DFLs reduced by ~15% = 85 DFLs
    assert data["recommended_capacity_dfls"] <= 85
    assert "Thermal stress" in data["climate_advisory"] or "temperature" in data["climate_advisory"].lower()

def test_recommendation_bivoltine_breed():
    payload = {
        "mulberry_leaf_quantity_kg": 1350.0,  # 1350 kg for 100 DFLs bivoltine
        "rearing_space_sqft": 500.0,
        "temperature_c": 25.0,
        "humidity_pct": 75.0,
        "target_breed": "Bivoltine Double Hybrid (CSR2 x CSR4)"
    }
    response = client.post("/api/v1/recommendations", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["recommended_capacity_dfls"] == 100
    assert data["leaf_norm_per_dfl_kg"] == 13.5
    assert data["space_norm_per_dfl_sqft"] == 5.0
    assert data["chawki_leaf_kg"] is not None
    assert data["late_age_leaf_kg"] is not None
