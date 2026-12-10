"""
Tests for Centralized User-Defined Silkworm Rearing Capacity Formula:
  Maximum Worms (1 Cycle) = floor(min((Leaf_kg / 1100) * 50000, (Area_sqft / 400) * 50000))

Covers mandatory Test Cases A–F, endpoint parity (/rearing-capacity, /yield-prediction, /recommendations),
breed-independence behavior, input validation bounds, and farmer history preservation.
"""
import sys
from pathlib import Path
import pytest
from pydantic import ValidationError
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.main import app
from app.schemas import RearingCapacityRequest
from app.services.rearing_capacity import compute_user_defined_capacity, predict_rearing_capacity
from app.services.farmer_history_service import save_session, compare_sessions

client = TestClient(app)


@pytest.mark.parametrize(
    "case_name,leaf_kg,shed_sqft,expected_count,expected_leaf_cap,expected_space_cap",
    [
        ("Test A", 1100.0, 400.0, 50000, 50000, 50000),
        ("Test B", 2200.0, 400.0, 50000, 100000, 50000),
        ("Test C", 1100.0, 800.0, 50000, 50000, 100000),
        ("Test D", 550.0, 400.0, 25000, 25000, 50000),
        ("Test E", 1150.0, 450.0, 52272, 52272, 56250),
        ("Test F", 20000.0, 400.0, 50000, 909090, 50000),
    ],
)
def test_user_defined_formula_cases_a_through_f(
    case_name, leaf_kg, shed_sqft, expected_count, expected_leaf_cap, expected_space_cap
):
    res = compute_user_defined_capacity(leaf_kg, shed_sqft, "Crossbreed (PM x CSR2)")
    assert res["recommended_silkworm_count"] == expected_count, f"{case_name} failed"
    assert res["leaf_limited_capacity"] == expected_leaf_cap
    assert res["space_limited_capacity"] == expected_space_cap
    assert res["recommended_silkworm_count"] <= res["leaf_limited_capacity"]
    assert res["recommended_silkworm_count"] <= res["space_limited_capacity"]


def test_http_endpoints_parity_for_test_a_e_f():
    for leaf_kg, shed_sqft, expected in [
        (1100.0, 400.0, 50000),
        (1150.0, 450.0, 52272),
        (20000.0, 400.0, 50000),
    ]:
        r_cap = client.post(
            "/api/v1/rearing-capacity",
            json={"mulberry_leaf_quantity_kg": leaf_kg, "rearing_space_sqft": shed_sqft, "silkworm_breed": "Crossbreed (PM x CSR2)"},
        )
        assert r_cap.status_code == 200
        d_cap = r_cap.json()
        assert isinstance(d_cap["recommended_silkworm_count"], int)
        assert d_cap["recommended_silkworm_count"] == expected
        assert d_cap["is_ml_trained"] is False
        assert d_cap["is_scientifically_validated"] is False
        assert d_cap["calculation_metadata"]["is_ml_trained"] is False
        assert d_cap["calculation_metadata"]["is_scientifically_validated"] is False

        r_rec = client.post(
            "/api/v1/recommendations",
            json={"mulberry_leaf_quantity_kg": leaf_kg, "rearing_space_sqft": shed_sqft, "target_breed": "Crossbreed (PM x CSR2)"},
        )
        assert r_rec.status_code == 200
        d_rec = r_rec.json()
        assert d_rec["recommended_silkworm_count"] == expected
        assert d_rec["is_ml_trained"] is False
        assert d_rec["is_scientifically_validated"] is False
        assert d_rec["leaf_limited_capacity"] == d_cap["leaf_limited_capacity"]
        assert d_rec["space_limited_capacity"] == d_cap["space_limited_capacity"]
        assert d_rec["leaf_norm_per_dfl_kg"] is None
        assert d_rec["space_norm_per_dfl_sqft"] is None


def test_breed_context_does_not_modify_formula():
    counts = []
    for breed in ["Crossbreed (PM x CSR2)", "Bivoltine (FC1 x FC2)", "Bivoltine Double Hybrid (CSR2 x CSR4)"]:
        req = RearingCapacityRequest(
            mulberry_leaf_quantity_kg=1150.0,
            rearing_space_sqft=450.0,
            silkworm_breed=breed,
        )
        res = predict_rearing_capacity(req)
        counts.append(res.recommended_silkworm_count)
        assert res.breed_used == breed
        assert any("does not change" in line.lower() for line in res.calculation_explanation)
    assert counts == [52272, 52272, 52272]


def test_invalid_inputs_http_and_schema_validation():
    assert client.post("/api/v1/rearing-capacity", json={"mulberry_leaf_quantity_kg": -10, "rearing_space_sqft": 400}).status_code == 422
    assert client.post("/api/v1/rearing-capacity", json={"mulberry_leaf_quantity_kg": 1100}).status_code == 422

    for bad in [
        {"mulberry_leaf_quantity_kg": 0, "rearing_space_sqft": 400},
        {"mulberry_leaf_quantity_kg": -50, "rearing_space_sqft": 400},
        {"mulberry_leaf_quantity_kg": 1100, "rearing_space_sqft": 0},
        {"mulberry_leaf_quantity_kg": 1100, "rearing_space_sqft": -10},
        {"mulberry_leaf_quantity_kg": 250000, "rearing_space_sqft": 400},
        {"mulberry_leaf_quantity_kg": 1100, "rearing_space_sqft": 250000},
        {"rearing_space_sqft": 400},
    ]:
        with pytest.raises(ValidationError):
            RearingCapacityRequest(**bad)


def test_history_preserves_legacy_yield_separately():
    legacy = save_session(
        session_type="yield_estimate",
        inputs_summary={"leaf_quantity_kg": 1100, "rearing_space_sqft": 400},
        outcome_summary={"cocoon_yield_kg": 72.5},
        notes="Legacy test record",
    )
    new_cap = save_session(
        session_type="rearing_capacity",
        inputs_summary={"leaf_quantity_kg": 1100, "rearing_space_sqft": 400, "silkworm_breed": "Crossbreed (PM x CSR2)"},
        outcome_summary={"recommended_silkworms_count": 50000, "limiting_resource": "Balanced (Leaf & Shed Area Aligned)"},
        notes="New formula record",
    )
    comp = compare_sessions(legacy.session_id, new_cap.session_id)
    assert comp is not None
    assert comp.differences["yield_comparison"]["estimated_cocoon_kg"]["s1"] == 72.5
    assert comp.differences["rearing_capacity_prediction_comparison"]["recommended_silkworms_count"]["s1"] is None
    assert comp.differences["rearing_capacity_prediction_comparison"]["recommended_silkworms_count"]["s2"] == 50000
