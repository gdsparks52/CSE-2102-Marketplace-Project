#Run this file, open localhost:5000 in browser, to see mock data type /items or /users endpoints
"""Main Flask API"""

from flask import Flask, jsonify, ###request  <-- Unused import 
from flask_cors import CORS
from flasgger import Swagger
import items
import users

app = Flask(__name__)
CORS(app)
swagger = Swagger(app)

@app.route('/items', methods=['GET'])
def get_items_route():
    """items"""
    return jsonify(items.get_all_items())

@app.route('/items/<int:item_id>', methods=['GET'])
def get_item_route(item_id):
    """item by id"""
    item = items.get_item(item_id)
    if item:
        return jsonify(item)
    return jsonify({"error": "Item not found"}), 404

@app.route('/users', methods=['GET'])
def get_users_route():
    """users"""
    return jsonify({"users": users.get_all_users()})

@app.route('/users/<int:user_id>', methods=['GET'])
def get_user_route(user_id):
    """user by id"""
    user = users.get_user(user_id)
    if user:
        return jsonify(user)
    return jsonify({"error": "User not found"}), 404

if __name__ == '__main__':
    app.run(debug=True)
