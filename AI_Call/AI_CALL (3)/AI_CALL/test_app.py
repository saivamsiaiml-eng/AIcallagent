import os

os.environ.setdefault("BASE_URL", "http://localhost:5000")

from app import app


def test_health_endpoint():
    client = app.test_client()
    response = client.get("/health")

    assert response.status_code == 200
    data = response.get_json()
    assert data["status"] == "ok"
    assert data["service"] == "ai-call-agent"


def test_dashboard_route():
    client = app.test_client()
    response = client.get("/")

    assert response.status_code == 200
    assert b"AI Call Agent" in response.data
