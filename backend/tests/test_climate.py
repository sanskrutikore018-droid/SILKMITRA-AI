"""
Test climate integration, location resolution, and sericulture suitability.
"""
import sys
from pathlib import Path
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app
from app.services.climate_service import evaluate_rearing_suitability

client = TestClient(app)

def test_climate_suitability_optimal():
    suitability = evaluate_rearing_suitability(temperature=25.0, humidity=75.0)
    assert suitability.status == "Optimal"
    assert "optimal rearing range" in suitability.temperature_evaluation

def test_climate_suitability_challenging():
    suitability = evaluate_rearing_suitability(temperature=33.0, humidity=50.0)
    assert suitability.status == "Challenging"
    assert "critical threshold" in suitability.temperature_evaluation
    assert "too dry" in suitability.humidity_evaluation

def test_climate_endpoint():
    response = client.get("/api/v1/climate?location=ramanagara")
    assert response.status_code == 200
    data = response.json()
    assert "success" in data
    assert "provider_status" in data
    if data["success"]:
        assert data["data"] is not None
        assert "temperature_c" in data["data"]
        assert "rearing_suitability" in data["data"]
