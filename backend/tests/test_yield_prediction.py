"""
Test yield estimation ML model inference, validation, and metrics reporting.
"""
import sys
from pathlib import Path
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app

client = TestClient(app)

def test_valid_yield_prediction():
    payload = {
        "mulberry_leaf_quantity_kg": 1000.0,
        "rearing_space_sqft": 450.0,
        "leaf_freshness_index": 0.90,
        "temperature_c": 25.0,
        "humidity_pct": 78.0,
        "silkworm_breed": "Crossbreed (PM x CSR2)"
    }
    
    response = client.post("/api/v1/yield-prediction", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["success"] is True
    assert data["estimated_cocoon_yield_kg"] > 0
    assert data["units"] == "kg fresh green cocoons"
    assert "Experimental" in data["disclaimer"] or "DEMO" in data["disclaimer"]
    assert "evaluation_metrics" in data
    assert data["evaluation_metrics"]["held_out_mae_kg"] is not None
    assert data["yield_range_min_kg"] <= data["estimated_cocoon_yield_kg"] <= data["yield_range_max_kg"]

def test_yield_prediction_inferred_space():
    payload = {
        "mulberry_leaf_quantity_kg": 1200.0
    }
    response = client.post("/api/v1/yield-prediction", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["features_used"]["space_was_inferred"] is True

def test_invalid_negative_leaf_quantity():
    payload = {
        "mulberry_leaf_quantity_kg": -50.0
    }
    response = client.post("/api/v1/yield-prediction", json=payload)
    assert response.status_code == 422  # Pydantic validation rejection
