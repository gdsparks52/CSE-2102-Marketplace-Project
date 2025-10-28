"""test the api"""

import requests

def test_get_users():
    """test getting users"""
    response = requests.get("http://127.0.0.1:5000/users")
    assert response.status_code == 200
    data = response.json()
    assert "users" in data
    assert isinstance(data["users"], list)

