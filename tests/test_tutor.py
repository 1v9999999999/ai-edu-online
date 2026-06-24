"""测试智能辅导 API"""

import pytest
from fastapi.testclient import TestClient

from src.main import app

client = TestClient(app)


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_ask_question():
    response = client.post(
        "/api/v1/tutor/ask",
        params={"question": "什么是牛顿第三定律？", "subject": "物理"},
    )
    assert response.status_code == 200
    assert "question" in response.json()


def test_get_tutor_history():
    response = client.get("/api/v1/tutor/history/user_001")
    assert response.status_code == 200
    assert "history" in response.json()
