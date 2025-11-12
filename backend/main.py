"""Main Flask API for Marketplace project.
Run this file and open localhost:5000 in your browser to see mock data.
Use the /items or /users endpoints.
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
from flasgger import Swagger
import users
import database as db

app = Flask(__name__)
db.initialize_database()
CORS(app)
swagger = Swagger(app)


@app.route('/items', methods=['GET'])
def get_items_route():
    """Get all items
    ---
    tags:
      - Items
    summary: Retrieve all items
    responses:
      200:
        description: A list of items available in the marketplace
        schema:
          type: array
          items:
            type: object
            properties:
              id:
                type: integer
              name:
                type: string
              description:
                type: string
              price:
                type: number
              owner_id:
                type: integer
    """
    conn = db.get_db_connection()
    items_db = conn.execute('SELECT * FROM Items').fetchall()
    conn.close()
    return jsonify([dict(row) for row in items_db])


@app.route('/items/<int:item_id>', methods=['GET'])
def get_item_route(item_id):
    """Get item by ID
    ---
    tags:
      - Items
    parameters:
      - name: item_id
        in: path
        type: integer
        required: true
        description: ID of the item to retrieve
    responses:
      200:
        description: Item details returned successfully
        examples:
          application/json: {"id": 1, "name": "Laptop", "price": 1200}
      404:
        description: Item not found
        examples:
          application/json: {"error": "Item not found"}
    """
    conn = db.get_db_connection()
    item = conn.execute('SELECT * FROM Items WHERE id = ?', (item_id,)).fetchone()
    conn.close()
    if item:
        return jsonify(dict(item))
    return jsonify({"error": "Item not found"}), 404


@app.route('/users', methods=['GET'])
def get_users_route():
    """Get all users
    ---
    tags:
      - Users
    summary: Retrieve a list of all users
    responses:
      200:
        description: A list of registered users
        examples:
          application/json:
            {"users": [
              {"id": "gds22007", "name": "Garrett", "verified": "yes"},
              {"id": "sag21033", "name": "Samarth", "verified": "no"},
              {"id": "yas22021", "name": "Yash", "verified": "yes"}
            ]}
    """
    return jsonify({"users": users.get_all_users()})


@app.route('/users/<string:user_id>', methods=['GET'])
def get_user_route(user_id):
    """Get user by ID
    ---
    tags:
      - Users
    parameters:
      - name: user_id
        in: path
        type: string
        required: true
        description: ID of the user to retrieve
    responses:
      200:
        description: User details returned successfully
        examples:
          application/json: {"id": "yas22021", "name": "Yash", "verified": "yes"}
      404:
        description: User not found
        examples:
          application/json: {"error": "User not found"}
    """
    user = users.get_user(user_id)
    if user:
        return jsonify(user)
    return jsonify({"error": "User not found"}), 404


@app.route('/items', methods=['POST'])
def create_item():
    """
    Create a new item in the marketplace.
    ---
    tags:
      - Items
    parameters:
      - name: body
        in: body
        required: true
        schema:
          type: object
          required:
            - name
            - price
          properties:
            name:
              type: string
            description:
              type: string
            price:
              type: number
            owner_id:
              type: integer
    responses:
      201:
        description: Item created successfully.
    """
    data = request.get_json()
    name = data.get('name')
    description = data.get('description')
    price = data.get('price')
    owner_id = data.get('owner_id')

    if not name or description is None or price is None:
        return jsonify({"error": "Missing required fields"}), 400

    try:
        conn = db.get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            'INSERT INTO Items (name, description, price, owner_id) VALUES (?, ?, ?, ?)',
            (name, description, price, owner_id)
        )
        new_id = cursor.lastrowid
        conn.commit()
        conn.close()
        return jsonify({'id': new_id, 'message': 'Item created successfully'}), 201
    except Exception as e: # pylint: disable=broad-exception-caught
        print(f"Error inserting item: {e}")
        return jsonify({"error": "Failed to create item"}), 500


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
