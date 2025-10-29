"""test the api"""

import sys
import os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

import main

def test_items():
    """Test /items"""
    client = main.app.test_client()
    response = client.get('/items')
    assert response.status_code == 200
    data = response.get_json()
    assert isinstance(data, list)
    assert len(data) > 0

def test_item_not_found():
    """Test /items/<id> with invalid ID"""
    client = main.app.test_client()
    response = client.get('/items/9999')
    assert response.status_code == 404
    assert response.get_json() == {"error": "Item not found"}
