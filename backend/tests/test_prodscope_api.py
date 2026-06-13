"""ProdScope AI backend API tests"""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://scope-core.preview.emergentagent.com").rstrip("/")


@pytest.fixture
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


def test_health(api_client):
    r = api_client.get(f"{BASE_URL}/api/health", timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert data == {"status": "ok", "service": "prodscope-ai"}


def test_root(api_client):
    r = api_client.get(f"{BASE_URL}/api/", timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert "ProdScope" in data.get("message", "")


def test_intel_profile(api_client):
    r = api_client.get(f"{BASE_URL}/api/intel/profile", timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert data["name"] == "Lumina"
    for k in ["tagline", "industry", "audience", "problem", "solution", "positioning", "stage"]:
        assert k in data and isinstance(data[k], str) and len(data[k]) > 0


def test_intel_feed(api_client):
    r = api_client.get(f"{BASE_URL}/api/intel/feed", timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert isinstance(data, list)
    assert len(data) == 7
    for s in data:
        for k in ["id", "time", "type", "title", "body"]:
            assert k in s and isinstance(s[k], str)


def test_intel_feed_limit(api_client):
    r = api_client.get(f"{BASE_URL}/api/intel/feed?limit=3", timeout=15)
    assert r.status_code == 200
    assert len(r.json()) == 3


def test_status_create_and_persist(api_client):
    payload = {"client_name": "TEST_prodscope"}
    r = api_client.post(f"{BASE_URL}/api/status", json=payload, timeout=15)
    assert r.status_code == 200
    rec = r.json()
    assert rec["client_name"] == "TEST_prodscope"
    assert "id" in rec and len(rec["id"]) > 0
    assert "timestamp" in rec

    # verify persistence
    r2 = api_client.get(f"{BASE_URL}/api/status", timeout=15)
    assert r2.status_code == 200
    rows = r2.json()
    assert any(row.get("id") == rec["id"] for row in rows), "Created status not found in GET /api/status"
    # ensure no mongo _id leaking
    for row in rows:
        assert "_id" not in row
