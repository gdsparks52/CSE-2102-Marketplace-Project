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

