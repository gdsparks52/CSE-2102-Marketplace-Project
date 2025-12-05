"""Main Flask API for Marketplace project.
Run this file and open localhost:5000 in your browser to see mock data.
Use the /items or /users endpoints.
"""
import os
import time
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from flasgger import Swagger
from werkzeug.utils import secure_filename
import database as db

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}

# Create uploads directory if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

db.initialize_database()
CORS(app, resources={r"/*": {"origins": "*"}})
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

    exclude_owner_id = request.args.get('exclude_owner_id')
    search_query = request.args.get('search')
    min_price = request.args.get('min_price')
    max_price = request.args.get('max_price')
    tag = request.args.get('tag')
    sort_order = request.args.get('sort', 'desc')
    item_type = request.args.get('type')

    conn = db.get_db_connection()
    cursor = conn.cursor()

    sql = 'SELECT * FROM Items WHERE status = "available"'
    params = []

    if exclude_owner_id:
        sql += ' AND owner_id != ?'
        params.append(exclude_owner_id)

    if search_query:
        sql += ' AND (name LIKE ? OR description LIKE ?)'
        wildcard = f"%{search_query}%"
        params.extend([wildcard, wildcard])

    if min_price:
        sql += ' AND price >= ?'
        params.append(min_price)
    if max_price:
        sql += ' AND price <= ?'
        params.append(max_price)

    if tag:
        sql += ' AND tags LIKE ?'
        params.append(f'%"{tag}"%')

    if item_type == 'request':
        sql += ' AND name LIKE "[REQUEST]%"'
    elif item_type == 'listing':
        sql += ' AND name NOT LIKE "[REQUEST]%"'

    if sort_order == 'asc':
        sql += ' ORDER BY created_at ASC'
    else:
        sql += ' ORDER BY created_at DESC'

    cursor.execute(sql, params)
    items_db = cursor.fetchall()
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
    item = conn.execute(
        'SELECT * FROM Items WHERE id = ?', (item_id,)
    ).fetchone()
    conn.close()

    if item:
        return jsonify(dict(item))
    return jsonify({"error": "Item not found"}), 404

@app.route('/items/<int:item_id>/purchase', methods=['POST', 'OPTIONS'])
def purchase_item(item_id):
    """Mark an item as sold."""

    # Manually handle the OPTIONS preflight request to guarantee a 200 OK
    if request.method == 'OPTIONS':
        return jsonify({'message': 'CORS Preflight OK'}), 200

    data = request.get_json()
    buyer_id = data.get('buyer_id')

    if not buyer_id:
        return jsonify({"error": "Missing buyer_id"}), 400

    conn = db.get_db_connection()
    cursor = conn.cursor()

    # Check if available
    item = cursor.execute('SELECT status FROM Items WHERE id = ?', (item_id,)).fetchone()
    if not item:
        conn.close()
        return jsonify({"error": "Item not found"}), 404

    if item['status'] != 'available':
        conn.close()
        return jsonify({"error": "Item already sold"}), 400

    # Mark sold
    cursor.execute(
        'UPDATE Items SET status = "sold", buyer_id = ? WHERE id = ?', 
        (buyer_id, item_id)
    )
    conn.commit()
    conn.close()
    return jsonify({"message": "Purchase successful"}), 200

@app.route('/uploads/<filename>')
def uploaded_file(filename):
    """Serve uploaded image files."""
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
              {"uid": 999, "name": "Garrett", "verified": 1},
              {"uid": 998, "name": "Samarth", "verified": 0},
              {"uid": 997, "name": "Yash", "verified": 1}
            ]}
    """
    conn = db.get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT uid, username, email, verified, profile_pic FROM Users")
    users_data = cursor.fetchall()
    conn.close()
    return jsonify([dict(user) for user in users_data])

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
    conn = db.get_db_connection()
    user = conn.execute('SELECT uid, username, email, verified, profile_pic FROM Users'
                        'WHERE uid = ?',
                        (user_id,)).fetchone()
    conn.close()
    if user:
        return jsonify(dict(user))
    return jsonify({"error": "User not found"}), 404

@app.route('/users/<int:user_id>/upload-pic', methods=['POST'])
def upload_profile_pic(user_id):
    """
    Upload a profile picture for a user.
    ---
    tags:
      - Users
    consumes:
      - multipart/form-data
    parameters:
      - name: user_id
        in: path
        type: integer
        required: true
        description: ID of the user to update
      - in: formData
        name: image
        type: file
        required: true
        description: The image file to upload
    responses:
      200:
        description: Profile picture updated successfully
        examples:
          application/json: {
            "message": "Profile picture updated",
            "image_path": "user_101_profile_123456_me.jpg"
          }
      400:
        description: Invalid file or missing image
        examples:
          application/json: {"error": "Invalid file type"}
    """
    if 'image' not in request.files:
        return jsonify({"error": "No image part"}), 400

    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        timestamp = int(time.time())
        filename = f"user_{user_id}_profile_{timestamp}_{filename}"

        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)

        db.update_user_profile_pic(user_id, filename)

        return jsonify({
            "message": "Profile picture updated", 
            "image_path": filename
        }), 200

    return jsonify({"error": "Invalid file type"}), 400

@app.route('/users/<int:user_id>/profile-pic', methods=['GET'])
def get_user_profile_pic(user_id):
    """
    Get a user's profile picture filename.
    ---
    tags:
      - Users
    parameters:
      - name: user_id
        in: path
        type: integer
        required: true
        description: ID of the user to retrieve
    responses:
      200:
        description: Profile picture filename returned successfully
        examples:
          application/json: {
            "profile_pic": "user_101_profile_123456_me.jpg"
          }
      404:
        description: User not found
        examples:
          application/json: {"error": "User not found"}
    """
    conn = db.get_db_connection()
    row = conn.execute(
        'SELECT profile_pic FROM Users WHERE uid = ?',
        (user_id,)
    ).fetchone()
    conn.close()

    if row:
        return jsonify({"profile_pic": row["profile_pic"]}), 200
    return jsonify({"error": "User not found"}), 404

@app.route('/users/<int:user_id>/verify', methods=['POST'])
def verify_user_email(user_id):
    """
    Verify user account if email matches specific domain.
    ---
    tags:
      - Users
    parameters:
      - name: user_id
        in: path
        type: integer
        required: true
        description: ID of the user to verify
    responses:
      200:
        description: User verified successfully
      400:
        description: Email domain not allowed
      404:
        description: User not found
    """
    conn = db.get_db_connection()
    cursor = conn.cursor()

    user = cursor.execute('SELECT email FROM Users WHERE uid = ?', (user_id,)).fetchone()

    if not user:
        conn.close()
        return jsonify({"error": "User not found"}), 404

    email = user['email']

    REQUIRED_DOMAIN = "@uconn.edu"

    if email.endswith(REQUIRED_DOMAIN):
        cursor.execute('UPDATE Users SET verified = 1 WHERE uid = ?', (user_id,))
        conn.commit()
        conn.close()
        return jsonify({"message": "Approved", "verified": True}), 200
    else:
        conn.close()
        return jsonify({"message": f"Not Approved. Email must end in {REQUIRED_DOMAIN}", 
                        "verified": False}), 400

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
    # Handle multipart/form-data
    name = request.form.get('name')
    description = request.form.get('description')
    price_str = request.form.get('price')
    owner_id_str = request.form.get('owner_id')
    tags = request.form.get('tags')

    # Convert price and owner_id
    try:
        price = float(price_str) if price_str else None
        owner_id = int(owner_id_str) if owner_id_str else None
    except (ValueError, TypeError):
        return jsonify({"error": "Invalid price or owner_id format"}), 400

    # Image Upload
    image_path = None
    if 'image' in request.files:
        file = request.files['image']
        if file and file.filename and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            timestamp = int(time.time())
            filename = f"{timestamp}_{filename}"
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)
            image_path = filepath

    if not name or price is None or not owner_id:
        return jsonify({"error": "Missing required fields: name, price, owner_id"}), 400

    db.insert_item(name, description, price, owner_id, image_path, tags)
    return jsonify({'message': 'Item created successfully'}), 201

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
def get_user_purchases():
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
    items_db = conn.execute('SELECT * FROM Items WHERE buyer_id = ? AND status = "sold"',
                            (user_id,)).fetchall()
    conn.close()
    return jsonify([dict(row) for row in items_db])

@app.route('/create-account', methods=['POST'])
def create_account():
    """
    Create a new user account.
    ---
    tags:
      - Auth
    consumes:
      - application/json
    parameters:
      - in: body
        name: body
        description: User registration details
        required: true
        schema:
          type: object
          required:
            - username
            - email
            - password
          properties:
            username:
              type: string
            email:
              type: string
            password:
              type: string
    responses:
      201:
        description: Account created successfully
      400:
        description: Missing fields or user already exists
    """
    data = request.get_json()
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return jsonify({"error": "Missing required fields"}), 400

    try:
        db.add_user(username, email, password)
        return jsonify({"message": "Account created successfully"}), 201
    except Exception as err:  # pylint: disable=broad-exception-caught
        print(f"Error creating user: {err}")
        return jsonify({"error": "User already exists or invalid data"}), 400


@app.route('/login', methods=['POST'])
def login():
    """
    Authenticate a user and return user details.
    ---
    tags:
      - Auth
    consumes:
      - application/json
    parameters:
      - in: body
        name: body
        description: User credentials
        required: true
        schema:
          type: object
          required:
            - username_or_email
            - password
          properties:
            username_or_email:
              type: string
            password:
              type: string
    responses:
      200:
        description: Login successful
        schema:
          type: object
          properties:
            message:
              type: string
            uid:
              type: integer
            username:
              type: string
            verified:
              type: boolean
      401:
        description: Invalid credentials
    """
    data = request.get_json()
    username_or_email = data.get("username_or_email")
    password = data.get("password")

    # validate_user should return the user record or None
    user = db.validate_user(username_or_email, password)

    if user:
        return jsonify({
            "message": "Login successful",
            "uid": user["uid"],
            "username": user["username"],
            "verified": bool(user["verified"]),
            "profile_pic": user["profile_pic"]
        }), 200

    return jsonify({"error": "Invalid credentials"}), 401

# --- CART ROUTES ---

@app.route('/cart/<int:user_id>', methods=['GET'])
def get_cart(user_id):
    """Get cart items for a specific user (uid)."""
    cart_items = db.get_user_cart(user_id)
    return jsonify(cart_items)

@app.route('/cart/add', methods=['POST'])
def add_item_to_cart():
    """Add item to user's cart."""
    data = request.get_json()
    user_id = data.get('user_id')
    item_id = data.get('item_id')

    if not user_id or not item_id:
        return jsonify({"error": "Missing user_id or item_id"}), 400

    try:
        db.add_to_cart(user_id, item_id)
        return jsonify({"message": "Added to cart"}), 200
    except Exception as e: # pylint: disable=broad-exception-caught
        print(f"Error adding to cart: {e}") # Log the error to terminal
        return jsonify({"error": str(e)}), 400 # Send error to frontend

@app.route('/cart/remove', methods=['POST'])
def remove_item_from_cart():
    """Remove item from user's cart."""
    data = request.get_json()
    user_id = data.get('user_id')
    item_id = data.get('item_id')

    try:
        db.remove_from_cart_db(user_id, item_id)
        return jsonify({"message": "Removed from cart"}), 200
    except Exception as e: # pylint: disable=broad-exception-caught
        return jsonify({"error": str(e)}), 400

@app.route('/cart/clear', methods=['POST'])
def clear_cart_route():
    """Clear user's cart."""
    data = request.get_json()
    user_id = data.get('user_id')
    db.clear_user_cart(user_id)
    return jsonify({"message": "Cart cleared"}), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
