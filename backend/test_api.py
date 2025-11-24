# pylint: disable=redefined-outer-name
"""Unit tests for the API endpoints of the marketplace application."""

import os
import pytest
from main import app
from database import DATABASE_FILE, get_db_connection, initialize_database

@pytest.fixture
def client():
    """Sets up a test client with a fresh database for each test."""
    if os.path.exists(DATABASE_FILE):
        os.remove(DATABASE_FILE)

    initialize_database()

    with app.test_client() as client:
        yield client

    if os.path.exists(DATABASE_FILE):
        os.remove(DATABASE_FILE)

def test_get_all_items(client):
    """Tests retrieving all items from the /items endpoint."""
    response = client.get('/items')
    assert response.status_code == 200
    json_data = response.get_json()
    assert isinstance(json_data, list)
    assert len(json_data) == 4

    first_item = json_data[0]
    assert first_item['name'] == 'Blue Backpack'
    assert first_item['price'] == 25.0
    assert first_item['owner_id'] == 100

def test_create_item(client):
    """Tests creating a new item via the /items endpoint."""
    new_item = {
        "name": "Test Item 2",
        "description": "This is a test item.",
        "price": 9.99,
        "owner_id": 100
    }
    response = client.post('/items', data=new_item)
    assert response.status_code == 201

    conn = get_db_connection()
    item = conn.execute('SELECT * FROM Items WHERE name = ?',
                        ('Test Item 2',)).fetchone()
    conn.close()

    assert item is not None
    assert item['price'] == 9.99
    assert item['owner_id'] == 100
    
def test_get_nonexistent_item(client):
    """Tests retrieving a non-existent item from the /items/<item_id> endpoint."""
    response = client.get('/items/999')
    assert response.status_code == 404
    json_data = response.get_json()
    assert json_data['error'] == 'Item not found'
