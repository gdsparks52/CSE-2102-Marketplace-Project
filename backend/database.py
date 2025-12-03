"""Module for managing the SQLite database connection and initialization"""

import sqlite3
import os
import urllib.request

DATABASE_FILE = 'marketplace.db'
UPLOAD_FOLDER = 'uploads'

SEED_ITEMS = [
    {
        "name": "Blue Backpack",
        "description": "Used once, great condition. Perfect for books.",
        "price": 25.00,
        "owner_id": 100,
        "image_path": "backpack.jpg",
        "image_url": "https://images.footballfanatics.com/uconn-huskies/university-of-connecticut-everywhere-backpack_ss10_p-101391014+u-r7jiz1xdsnwbclnxmoxk+v-ydxr1u5bohsbzabodfk0.jpg?_hv=2"
    },
    {
        "name": "Graphing Calculator",
        "description": "TI-84 Plus, works perfectly. Includes cover.",
        "price": 60.50,
        "owner_id": 100,
        "image_path": "calculator.jpg",
        "image_url": "https://i5.walmartimages.com/seo/Texas-Instruments-TI-84-Plus-Graphing-Calculator-10-Digit-LCD_193f9f4d-8302-4c30-aae5-d88fe408b215.c28afd0adf70ca5dea22ccb82505bd99.jpeg"
    },
    {
        "name": "Desk Lamp",
        "description": "LED lamp, white color. Adjustable neck.",
        "price": 10.00,
        "owner_id": 100,
        "image_path": "lamp.jpg",
        "image_url": "https://images.thdstatic.com/productImages/cc42dee0-c0dc-49d5-b340-7ee4af649328/svn/matte-white-globe-electric-desk-lamps-52024-64_1000.jpg"
    },
    {
        "name": "UConn Hoodie",
        "description": "Size M, lightly worn. Go Huskies!",
        "price": 15.00,
        "owner_id": 100,
        "image_path": "hoodie.jpg",
        "image_url": "https://bkstr.scene7.com/is/image/Bkstr/6-33-F1--G0--Navy?$HomePageRecs_ET$"
    }
]

def get_db_connection():
    """Establishes and returns a connection to the SQLite database."""
    conn = sqlite3.connect(DATABASE_FILE)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn

def ensure_seed_images():
    """Downloads images for seed items if they don't exist locally."""
    if not os.path.exists(UPLOAD_FOLDER):
        os.makedirs(UPLOAD_FOLDER)
        print(f"Created directory: {UPLOAD_FOLDER}")
    for item in SEED_ITEMS:
        filename = item['image_path']
        url = item['image_url']
        file_path = os.path.join(UPLOAD_FOLDER, filename)
        if not os.path.exists(file_path):
            print(f"Downloading seed image: {filename}...")
            try:
                urllib.request.urlretrieve(url, file_path)
            except Exception as err:  # pylint: disable=broad-exception-caught
                print(f"Failed to download {filename}: {err}")

def initialize_database():
    """Initializes the database with required tables and seed data."""
    ensure_seed_images()
    if not os.path.exists(DATABASE_FILE):
        print("Database not found. Initializing...")
        try:
            conn = get_db_connection()
            cursor = conn.cursor()

            # Create Users table
            cursor.execute('''
            CREATE TABLE Users (
                uid INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL UNIQUE,
                email TEXT NOT NULL UNIQUE,
                password TEXT NOT NULL,
                verified INTEGER DEFAULT 0,
                profile_pic TEXT
            );
            ''')

            # Create Items table
            cursor.execute('''
            CREATE TABLE Items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                description TEXT,
                price REAL NOT NULL,
                owner_id INTEGER,
                image_path TEXT,
                status TEXT DEFAULT 'available',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                buyer_id INTEGER,
                FOREIGN KEY (owner_id) REFERENCES Users (uid),
                FOREIGN KEY (buyer_id) REFERENCES Users (uid)
            );
            ''')

            cursor.execute('''
            CREATE TABLE IF NOT EXISTS Cart (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                item_id INTEGER NOT NULL,
                quantity INTEGER DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES Users (uid),
                FOREIGN KEY (item_id) REFERENCES Items (id)
            );
            ''')

            # Seed sample data
            cursor.execute(
                "INSERT INTO Users (uid, username, email, password, verified, profile_pic) "
                "VALUES (?, ?, ?, ?, ?, ?)",
                (100, 'admin', 'admin@example.com', 'admin_pass', 1, None)
            )

            db_rows = [
                (i['name'], i['description'], i['price'], i['owner_id'], i['image_path'])
                for i in SEED_ITEMS
            ]

            cursor.executemany(
                "INSERT INTO Items (name, description, price, owner_id, image_path)"
                "VALUES (?, ?, ?, ?, ?)",
                db_rows
            )

            conn.commit()
            print("Database initialized successfully.")
        except sqlite3.Error as e:
            print(f"SQLite error during initialization: {e}")
            if os.path.exists(DATABASE_FILE):
                try:
                    if conn:
                        conn.close()
                except Exception: # pylint: disable=broad-exception-caught
                    pass
                os.remove(DATABASE_FILE)
        except OSError as e:
            print(f"OS error: {e}")
        finally:
            if conn:
                conn.close()
    else:
        print("Database already exists. Checking for schema updates...")
        # Migrate existing database to add new columns if they don't exist
        migrate_database()

def migrate_database():
    """Adds new columns to existing database tables if they don't exist."""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        # Check and add new columns to Users table
        cursor.execute("PRAGMA table_info(Users)")
        user_columns = [column[1] for column in cursor.fetchall()]
        if 'profile_pic' not in user_columns:
            cursor.execute('ALTER TABLE Users ADD COLUMN profile_pic TEXT')
            print("Added profile_pic column to Users table.")

        # Check and add new columns to Items table
        cursor.execute("PRAGMA table_info(Items)")
        columns = [column[1] for column in cursor.fetchall()]

        if 'image_path' not in columns:
            cursor.execute('ALTER TABLE Items ADD COLUMN image_path TEXT')
            print("Added image_path column to Items table.")

        if 'status' not in columns:
            cursor.execute('ALTER TABLE Items ADD COLUMN status TEXT DEFAULT "available"')
            print("Added status column to Items table.")

        if 'created_at' not in columns:
            cursor.execute(
                'ALTER TABLE Items ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP')
            print("Added created_at column to Items table.")

        if 'updated_at' not in columns:
            cursor.execute(
                'ALTER TABLE Items ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP')
            print("Added updated_at column to Items table.")

        if 'buyer_id' not in columns:
            cursor.execute('ALTER TABLE Items ADD COLUMN buyer_id INTEGER')
            print("Added buyer_id column to Items table.")

        conn.commit()
        conn.close()
    except sqlite3.Error as e:
        print(f"Migration error: {e}")

def insert_item(name: str, description: str, price: float, owner_id: int = None, image_path:
                str = None):
    """Inserts a new item into the Items table."""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO Items (name, description, price, owner_id, image_path)"
            "VALUES (?, ?, ?, ?, ?)",
            (name, description, price, owner_id, image_path)
        )
        conn.commit()
        print(f"Item '{name}' added successfully.")
    except sqlite3.Error as e:
        print(f"SQLite insert error: {e}")
    finally:
        if conn:
            conn.close()

def get_all_items():
    """Fetches all items from the database."""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM Items")
        items = cursor.fetchall()
        return [dict(item) for item in items]
    except sqlite3.Error as e:
        print(f"SQLite fetch error: {e}")
        return []
    finally:
        if conn:
            conn.close()

def add_user(username: str, email: str, password: str):
    """Insert a new user into the Users table."""
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO Users (username, email, password, verified) VALUES (?, ?, ?, ?)",
        (username, email, password, 0)
    )
    conn.commit()
    conn.close()

def validate_user(username_or_email: str, password: str) -> bool:
    """Check if a user exists with given username/email and password."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT * FROM Users WHERE (username=? OR email=?) AND password=?",
        (username_or_email, username_or_email, password)
    )
    user = cursor.fetchone()
    conn.close()

    if user:
        return dict(user)  # return the row as a dict with id, username, etc.
    return None

def update_user_profile_pic(user_id, filename):
    """Updates the profile picture filename for a specific user."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "UPDATE Users SET profile_pic = ? WHERE uid = ?",
        (filename, user_id)
    )
    conn.commit()
    conn.close()

# --- CART FUNCTIONS ---

def add_to_cart(user_id, item_id):
    """Adds an item to the user's cart or updates quantity."""
    conn = get_db_connection()
    cursor = conn.cursor()

    # Check if item already in cart
    cursor.execute("SELECT * FROM Cart WHERE user_id = ? AND item_id = ?", (user_id, item_id))
    existing = cursor.fetchone()

    if existing:
        cursor.execute("UPDATE Cart SET quantity = quantity + 1 WHERE id = ?", (existing['id'],))
    else:
        cursor.execute("INSERT INTO Cart (user_id, item_id) VALUES (?, ?)", (user_id, item_id))

    conn.commit()
    conn.close()

def get_user_cart(user_id):
    """Retrieves cart items joined with item details."""
    conn = get_db_connection()
    cursor = conn.cursor()
    # Select Item details + Cart quantity
    query = '''
        SELECT c.id as cart_entry_id, c.quantity, i.* FROM Cart c
        JOIN Items i ON c.item_id = i.id
        WHERE c.user_id = ?
    '''
    cursor.execute(query, (user_id,))
    items = cursor.fetchall()
    conn.close()
    return [dict(item) for item in items]

def remove_from_cart_db(user_id, item_id):
    """Removes a specific item from the cart."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM Cart WHERE user_id = ? AND item_id = ?", (user_id, item_id))
    conn.commit()
    conn.close()

def clear_user_cart(user_id):
    """Deletes all items in a user's cart."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM Cart WHERE user_id = ?", (user_id,))
    conn.commit()
    conn.close()
