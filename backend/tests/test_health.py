"""
Test health endpoint and service statuses.
"""
from fastapi.testclient import TestClient
import pytest
import sys
from pathlib import Path

# Add backend directory to sys.path
backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app

client = TestClient(app)

def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["application"] == "SILKMITRA AI"
    assert "leaf_image_analysis" in data["services"]
    assert "climate_service" in data["services"]
    assert "yield_ml_model" in data["services"]
    assert "rearing_recommendations" in data["services"]
