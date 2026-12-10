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
    assert "dry" in suitability.humidity_evaluation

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

def test_climate_caching():
    # Calling the endpoint a second time within 15 minutes should hit cache
    res1 = client.get("/api/v1/climate?location=mysuru")
    assert res1.status_code == 200
    res2 = client.get("/api/v1/climate?location=mysuru")
    assert res2.status_code == 200
    d2 = res2.json()
    assert d2["success"] is True
    assert "Cached" in d2["provider_status"] or "Cached" in d2["data"]["source"]

def test_climate_district_fallbacks_and_anantapur():
    from app.services.climate_service import get_district_fallback_data, DISTRICT_HISTORICAL_NORMALS
    assert len(DISTRICT_HISTORICAL_NORMALS) == 13
    anantapur = get_district_fallback_data("anantapur")
    assert anantapur.relative_humidity_pct < 60.0
    assert anantapur.rearing_suitability.rapid_drying_risk is True
    assert "Fallback" in anantapur.source

