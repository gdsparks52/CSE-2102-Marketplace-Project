import pytest
from main import app

@pytest.fixture
def client():
    app.testing = True
    return app.test_client()

def test_get_users(client):
    response = client.get('/users')
    assert response.status_code == 200
    assert "users" in response.get_json()