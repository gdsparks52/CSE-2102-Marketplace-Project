"""Main Flask API for Marketplace project.
Run this file and open localhost:5000 in your browser to see mock data.
Use the /items or /users endpoints.
"""

from flask import Flask, jsonify
from flask_cors import CORS
from flasgger import Swagger
import items
import users

app = Flask(__name__)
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
        examples:
          application/json:
            [{"id": 1, "name": "Laptop", "price": 1200},
             {"id": 2, "name": "Keyboard", "price": 75},
             {"id": 3, "name": "Mouse", "price": 25}]
    """
    return jsonify(items.get_all_items())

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
    item = items.get_item(item_id)
    if item:
        return jsonify(item)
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

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
