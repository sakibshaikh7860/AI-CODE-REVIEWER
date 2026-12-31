from fastapi.testclient import TestClient
from app.main import app
from app.db.database import get_db
from app.routers import review
from app.schemas.review import ReviewResponse

client = TestClient(app)

class FakeDB:
    def add(self, item): pass
    def commit(self): pass

def test_health():
    assert client.get("/health").json() == {"status": "ok"}

def test_empty_code():
    assert client.post("/reviews", json={"code": ""}).status_code == 422

def test_bad_github_link():
    res = client.post("/reviews/github", json={"url": "https://google.com"})
    assert res.status_code == 400

def test_review(monkeypatch):
    fake = ReviewResponse(score=80, summary="ok", complexity="O(1)",
                          bugs=[], suggestions=[])
    monkeypatch.setattr(review, "review_code", lambda request: fake)
    monkeypatch.setitem(app.dependency_overrides, get_db, lambda: FakeDB())
    res = client.post("/reviews", json={"code": "print(1)"})
    assert res.json()["score"] == 80