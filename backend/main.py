"""Main Flask API for Marketplace project.
Run this file and open localhost:5000 in your browser to see mock data.
Use the /items or /users endpoints.
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
from flasgger import Swagger
from werkzeug.utils import secure_filename
import os
import users
import database as db

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}

# Create uploads directory if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

db.initialize_database()
CORS(app)
swagger = Swagger(app)


def allowed_file(filename):
    """Check if the uploaded file has an allowed extension."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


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


@app.route('/uploads/<filename>')
def uploaded_file(filename):
    """Serve uploaded image files."""
    from flask import send_from_directory
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)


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
    conn = db.get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id, username, email FROM Users")
    users = cursor.fetchall()
    conn.close()
    return jsonify([dict(user) for user in users])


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
    Create a new item in the marketplace with optional image upload.
    ---
    tags:
      - Items
    consumes:
      - multipart/form-data
    parameters:
      - in: formData
        name: name
        type: string
        required: true
        description: Item name
      - in: formData
        name: description
        type: string
        required: false
        description: Item description
      - in: formData
        name: price
        type: number
        required: true
        description: Item price
      - in: formData
        name: owner_id
        type: integer
        required: false
        description: Owner user ID
      - in: formData
        name: image
        type: file
        required: false
        description: Item image file
    responses:
      201:
        description: Item created successfully.
      400:
        description: Missing required fields or invalid file.
    """
    # Handle both JSON (for backward compatibility) and form-data (for file uploads)
    if request.content_type and 'application/json' in request.content_type:
        # JSON request (backward compatibility)
        data = request.get_json()
        name = data.get('name')
        description = data.get('description')
        price = data.get('price')
        owner_id = data.get('owner_id')
        image_path = None
    else:
        # Form-data request (with file upload)
        name = request.form.get('name')
        description = request.form.get('description')
        price_str = request.form.get('price')
        owner_id_str = request.form.get('owner_id')
        owner_id = int(owner_id_str) if owner_id_str else None
        
        try:
            price = float(price_str) if price_str else None
        except (ValueError, TypeError):
            price = None
        
        # Handle image upload
        image_path = None
        if 'image' in request.files:
            file = request.files['image']
            if file and file.filename and allowed_file(file.filename):
                filename = secure_filename(file.filename)
                # Add timestamp to make filename unique
                import time
                timestamp = int(time.time())
                filename = f"{timestamp}_{filename}"
                filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                file.save(filepath)
                image_path = filepath
            elif file and file.filename:
                return jsonify({"error": "Invalid file type. Allowed types: png, jpg, jpeg, gif, webp"}), 400

    if not name or price is None:
        return jsonify({"error": "Missing required fields: name and price are required"}), 400

    try:
        conn = db.get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            'INSERT INTO Items (name, description, price, owner_id, image_path) VALUES (?, ?, ?, ?, ?)',
            (name, description, price, owner_id, image_path)
        )
        new_id = cursor.lastrowid
        conn.commit()
        conn.close()
        return jsonify({'id': new_id, 'message': 'Item created successfully', 'image_path': image_path}), 201
    except Exception as e: # pylint: disable=broad-exception-caught
        print(f"Error inserting item: {e}")
        return jsonify({"error": "Failed to create item"}), 500

@app.route('/MyListings', methods=['POST'])
def get_user_listings():
    """Get all items posted for sale by the current user (My Sales)
    ---
    tags:
      - Items
    summary: Retrieve all items a user has posted for sale (Seller = owner_id)
    parameters:
      - in: body
        name: body
        schema:
          type: object
          required: [user_id]
          properties:
            user_id:
              type: integer
              description: ID of the user whose sales to retrieve (The Seller ID)
    responses:
      200:
        description: A list of items posted by the user
      400:
        description: Missing required fields
    """
    data = request.get_json()
    user_id = data.get('user_id')
    
    if not user_id:
        return jsonify({"error": "Missing required field: user_id"}), 400

    conn = db.get_db_connection()
    # Fetch all items where the owner_id (Seller) matches the user_id
    items_db = conn.execute('SELECT * FROM Items WHERE owner_id = ?', (user_id,)).fetchall()
    conn.close()
    return jsonify([dict(row) for row in items_db])

@app.route('/MyPurchases', methods=['POST'])
def get_user_purchases_simplified():
    """Get all items purchased by the current user (My Purchases)
    ---
    tags:
      - Items
    summary: Retrieve all items a user has purchased (Buyer = buyer_id)
    parameters:
      - in: body
        name: body
        schema:
          type: object
          required: [user_id]
          properties:
            user_id:
              type: integer
              description: ID of the user whose purchases to retrieve (The Buyer ID)
    responses:
      200:
        description: A list of items purchased by the user
      400:
        description: Missing required fields
    """
    data = request.get_json()
    user_id = data.get('user_id')
    
    if not user_id:
        return jsonify({"error": "Missing required field: user_id"}), 400

    conn = db.get_db_connection()
    # Fetch all items where the buyer_id matches the user_id and the item is sold
    items_db = conn.execute('SELECT * FROM Items WHERE buyer_id = ? AND status = "sold"', (user_id,)).fetchall()
    conn.close()
    return jsonify([dict(row) for row in items_db])

@app.route('/create-account', methods=['POST'])
def create_account():
    data = request.get_json()
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return jsonify({"error": "Missing required fields"}), 400

    try:
        db.add_user(username, email, password)
        return jsonify({"message": "Account created successfully"}), 201
    except Exception:
        return jsonify({"error": "User already exists"}), 400


@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username_or_email = data.get("username_or_email")
    password = data.get("password")

    # validate_user should return the user record or None
    user = db.validate_user(username_or_email, password)

    if user:
        return jsonify({
            "message": "Login successful",
            "user_id": user["id"],
            "username": user["username"]
        }), 200
    else:
        return jsonify({"error": "Invalid credentials"}), 401


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
