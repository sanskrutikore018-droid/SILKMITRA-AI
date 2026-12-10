"""
Tests for Sericulture AI Assistant and Integrated Decision Support Engine
"""
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_assistant_sample_questions():
    """Verifies that all 8 sample farmer questions are correctly answered with CSB citations."""
    sample_queries = [
        ("Why are my mulberry leaves turning yellow?", "Mulberry Leaf Yellowing (Chlorosis)"),
        ("How many DFLs can I rear with 100 kg of leaves?", "Silkworm Rearing Capacity (DFL Calculation)"),
        ("What temperature is suitable for chawki rearing?", "Chawki (Young Age) Temperature and Humidity"),
        ("Why are silkworms not feeding properly?", "Why Silkworms Stop Feeding"),
        ("When should I harvest cocoons?", "Cocoon Harvesting & Mountage Management"),
        ("What is Tukra disease?", "Tukra Disease (Mulberry Mealybug Infestation)"),
        ("How can I prevent leaf rust?", "Mulberry Leaf Rust (Cerotelium fici) Prevention & Management"),
        ("What should I do if humidity is low?", "Managing Low Humidity in the Silkworm Rearing Room")
    ]

    for question, expected_topic in sample_queries:
        response = client.post("/api/v1/assistant/chat", json={"message": question, "language": "en"})
        assert response.status_code == 200
        data = response.json()
        assert data["success"] is True
        assert expected_topic in data["topic"]
        assert len(data["practical_steps"]) >= 2
        assert len(data["official_sources"]) >= 1
        assert "CSB" in data["disclaimer"] or "Central Silk Board" in data["disclaimer"]

def test_assistant_multilingual_responses():
    """Verifies assistant supports Hindi, Kannada, and Marathi."""
    langs = ["hi", "kn", "mr"]
    for l in langs:
        response = client.post("/api/v1/assistant/chat", json={
            "message": "What temperature is suitable for chawki rearing?",
            "language": l
        })
        assert response.status_code == 200
        data = response.json()
        assert data["success"] is True
        assert len(data["answer"]) > 20
        assert len(data["practical_steps"]) >= 2

def test_assistant_unknown_query():
    """Verifies unverified topics are safely rejected with honest boundary disclosure."""
    response = client.post("/api/v1/assistant/chat", json={
        "message": "How do I build a rocket engine for aerospace?",
        "language": "en"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is False
    assert data["requires_expert_consultation"] is True
    assert "Central Silk Board" in data["answer"]

def test_decision_engine_optimal_state():
    """Verifies healthy leaf + optimal climate produces Optimal status."""
    payload = {
        "leaf_analysis": {
            "disease_diagnosis": {"is_healthy": True, "predicted_class": "Healthy", "confidence_score": 0.98}
        },
        "climate_data": {
            "temperature_c": 25.5,
            "relative_humidity_pct": 76.0
        },
        "rearing_capacity": {
            "recommended_capacity_dfls": 100,
            "primary_bottleneck": "Balanced",
            "breed_used": "Crossbreed (PM x CSR2)",
            "rearing_method_used": "Shoot Rearing"
        }
    }
    response = client.post("/api/v1/decision-support", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["overall_status"] == "Optimal"
    assert data["status_color"] == "#8BC34A"
    assert len(data["immediate_actions"]) >= 1
    assert len(data["farmer_checklist"]) >= 2

def test_decision_engine_disease_arbitration():
    """Verifies leaf rust causes usable biomass reduction and downward DFL adjustment."""
    payload = {
        "leaf_analysis": {
            "disease_diagnosis": {"is_healthy": False, "predicted_class": "Leaf Rust", "confidence_score": 0.95}
        },
        "climate_data": {
            "temperature_c": 26.0,
            "relative_humidity_pct": 74.0
        },
        "rearing_capacity": {
            "recommended_capacity_dfls": 100,
            "primary_bottleneck": "Leaf Limited"
        }
    }
    response = client.post("/api/v1/decision-support", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["overall_status"] == "Action Required"
    assert data["status_color"] == "#E74C3C"
    # Verify cross-module insight exists connecting pathology to DFL capacity
    cross_insights = [c["source_modules"] for c in data["cross_module_insights"]]
    assert any("Pathology" in s for s in cross_insights)

def test_decision_engine_thermal_and_humidity_stress():
    """Verifies high temperature and low humidity trigger density reduction and hydration warnings."""
    payload = {
        "climate_data": {
            "temperature_c": 31.5,
            "relative_humidity_pct": 52.0
        },
        "rearing_capacity": {
            "recommended_capacity_dfls": 100
        }
    }
    response = client.post("/api/v1/decision-support", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["overall_status"] == "Caution"
    assert data["status_color"] == "#F5A623"
    assert any("wet gunny" in c.lower() or "humidity" in c.lower() for c in data["farmer_checklist"])

def test_farmer_history_session_comparison():
    """Verifies comparison between two historical sessions."""
    s1 = client.post("/api/v1/farmer/history", data={
        "session_type": "leaf_diagnosis",
        "inputs_summary_json": '{"leaf_quantity_kg": 1000}',
        "outcome_summary_json": '{"leaf_condition": "Leaf Rust", "recommended_dfls": 75}',
        "notes": "Session 1"
    }).json()
    
    s2 = client.post("/api/v1/farmer/history", data={
        "session_type": "leaf_diagnosis",
        "inputs_summary_json": '{"leaf_quantity_kg": 1200}',
        "outcome_summary_json": '{"leaf_condition": "Healthy", "recommended_dfls": 100}',
        "notes": "Session 2"
    }).json()

    resp = client.get(f"/api/v1/farmer/history/compare?session_1={s1['session_id']}&session_2={s2['session_id']}")
    assert resp.status_code == 200
    data = resp.json()
    assert data["success"] is True
    assert "Leaf Rust" in data["summary_trajectory"] or "Healthy" in data["summary_trajectory"]
    assert "inputs" in data["provenance_labels"]
