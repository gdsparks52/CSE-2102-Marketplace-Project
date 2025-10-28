"""test the api"""

import main

def test_items():
    """Test /items"""
    client = main.app.test_client()
    response = client.get('/items')
    assert response.status_code == 200

