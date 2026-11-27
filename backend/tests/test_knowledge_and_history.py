"""
Unit tests for Sericulture Knowledge Base and Anonymous Farmer History Services.
"""
import sys
from pathlib import Path
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app

client = TestClient(app)

def test_get_all_knowledge_topics():
    response = client.get("/api/v1/knowledge")
    assert response.status_code == 200
    data = response.json()
    assert "total_topics" in data
    assert data["total_topics"] >= 6
    assert len(data["topics"]) >= 6
    
    first = data["topics"][0]
    assert "topic_id" in first
    assert "scientific_rationale" in first
    assert "official_sources" in first

def test_query_knowledge_by_category():
    response = client.get("/api/v1/knowledge?category=Pathology")
    assert response.status_code == 200
    data = response.json()
    assert data["total_topics"] >= 2
    for item in data["topics"]:
        assert "Pathology" in item["category"]

def test_query_knowledge_by_search():
    response = client.get("/api/v1/knowledge?search=mealybug")
    assert response.status_code == 200
    data = response.json()
    assert data["total_topics"] >= 1
    assert any("Tukra" in t["title"] or "mealybug" in t["summary"].lower() for t in data["topics"])

def test_get_single_topic():
    response = client.get("/api/v1/knowledge/pathology_leaf_rust")
    assert response.status_code == 200
    data = response.json()
    assert data["topic_id"] == "pathology_leaf_rust"
    assert "Cerotelium fici" in data["title"]
    assert len(data["official_sources"]) > 0

def test_get_nonexistent_topic():
    response = client.get("/api/v1/knowledge/nonexistent_topic_999")
    assert response.status_code == 404

def test_anonymous_farmer_history():
    # Save a test session
    payload = {
        "session_type": "rearing_recommendation",
        "inputs_summary_json": '{"leaf_kg": 1150, "breed": "Crossbreed"}',
        "outcome_summary_json": '{"recommended_dfls": 100, "larvae": 45000}',
        "notes": "Automated pytest verification"
    }
    post_res = client.post("/api/v1/farmer/history", data=payload)
    assert post_res.status_code == 200
    record = post_res.json()
    assert "session_id" in record
    assert record["session_type"] == "rearing_recommendation"
    
    # Retrieve history
    get_res = client.get("/api/v1/farmer/history?limit=10")
    assert get_res.status_code == 200
    history_data = get_res.json()
    assert history_data["total_records"] > 0
    assert any(s["session_id"] == record["session_id"] for s in history_data["sessions"])
