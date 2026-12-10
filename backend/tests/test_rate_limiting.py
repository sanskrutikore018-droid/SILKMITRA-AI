"""
Tests for Endpoint-Scoped Rate Limiting Middleware & Anti-Starvation Behavior.
Verifies:
  - Separate buckets isolate predictions, recommendations, assistant, climate, and dashboard sync
  - Legitimate requests are not blocked when another category runs background sync
  - Genuine excessive requests return HTTP 429 with Retry-After and JSON metadata
"""
import sys
from pathlib import Path
from fastapi.testclient import TestClient

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

import app.main as main_mod
from app.main import app, InMemoryRateLimiter, resolve_rate_limit_scope

client = TestClient(app)


def test_scope_resolution():
    assert resolve_rate_limit_scope("/api/v1/rearing-capacity") == "rearing_capacity"
    assert resolve_rate_limit_scope("/api/v1/yield-prediction") == "rearing_capacity"
    assert resolve_rate_limit_scope("/api/v1/recommendations") == "recommendations"
    assert resolve_rate_limit_scope("/api/v1/assistant/chat") == "assistant"
    assert resolve_rate_limit_scope("/api/v1/leaf-analysis") == "leaf_analysis"
    assert resolve_rate_limit_scope("/api/v1/climate") == "climate"
    assert resolve_rate_limit_scope("/api/v1/decision-support") == "dashboard_sync"
    assert resolve_rate_limit_scope("/api/v1/farmer/history") == "dashboard_sync"


def test_isolated_buckets_do_not_starve_other_endpoints():
    limiter = InMemoryRateLimiter(
        scope_limits={"dashboard_sync": 3, "recommendations": 3},
        default_rpm=3,
    )
    ip = "192.0.2.10"
    for _ in range(3):
        allowed, _, _, _ = limiter.check(ip, "dashboard_sync")
        assert allowed is True

    # 4th call to dashboard_sync is blocked
    allowed, limit, remaining, retry_after = limiter.check(ip, "dashboard_sync")
    assert allowed is False
    assert limit == 3
    assert remaining == 0
    assert 1 <= retry_after <= 60

    # recommendations bucket for the same IP remains unaffected
    allowed_rec, _, rem_rec, _ = limiter.check(ip, "recommendations")
    assert allowed_rec is True
    assert rem_rec == 2


def test_middleware_returns_rate_headers_and_429_retry_after(monkeypatch):
    tight_limiter = InMemoryRateLimiter(
        scope_limits={"recommendations": 2, "rearing_capacity": 5},
        default_rpm=5,
    )
    monkeypatch.setattr(main_mod, "rate_limiter", tight_limiter)

    payload = {
        "mulberry_leaf_quantity_kg": 1150.0,
        "rearing_space_sqft": 450.0,
        "target_breed": "Crossbreed (PM x CSR2)",
    }

    r1 = client.post("/api/v1/recommendations", json=payload)
    assert r1.status_code == 200
    assert r1.headers.get("X-RateLimit-Scope") == "recommendations"
    assert r1.headers.get("X-RateLimit-Limit") == "2"
    assert r1.headers.get("X-RateLimit-Remaining") == "1"

    r2 = client.post("/api/v1/recommendations", json=payload)
    assert r2.status_code == 200
    assert r2.headers.get("X-RateLimit-Remaining") == "0"

    # 3rd excessive request hits 429 cleanly with Retry-After metadata
    r3 = client.post("/api/v1/recommendations", json=payload)
    assert r3.status_code == 429
    body = r3.json()
    assert body["error"] is True
    assert body["limit_scope"] == "recommendations"
    assert body["retry_after_seconds"] >= 1
    assert "Retry-After" in r3.headers

    # Independent scope still works normally
    r_cap = client.post(
        "/api/v1/rearing-capacity",
        json={"mulberry_leaf_quantity_kg": 1150.0, "rearing_space_sqft": 450.0},
    )
    assert r_cap.status_code == 200
    assert r_cap.headers.get("X-RateLimit-Scope") == "rearing_capacity"
