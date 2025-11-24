"""Module for managing the SQLite database connection and initialization"""

import sqlite3
import os

DATABASE_FILE = 'marketplace.db'

def get_db_connection():
    """Establishes and returns a connection to the SQLite database."""
    conn = sqlite3.connect(DATABASE_FILE)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn

def initialize_database():
    """Initializes the database with required tables and seed data."""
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
                verified INTEGER DEFAULT 0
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
                "INSERT INTO Users (uid, username, email, password, verified) "
                "VALUES (?, ?, ?, ?, ?)",
                (100, 'admin', 'admin@example.com', 'admin_pass', 1)
            )

            sample_items = [
                ('Blue Backpack', 'Used once, great condition. Perfect for books.',
                 25.00, 100, 'backpack.jpg'),
                ('Graphing Calculator', 'TI-84 Plus, works perfectly. Includes cover.',
                 60.50, 100, 'calculator.jpg'),
                ('Desk Lamp', 'LED lamp, white color. Adjustable neck.',
                 10.00, 100, 'lamp.jpg'),
                ('UConn Hoodie', 'Size M, lightly worn. Go Huskies!',
                 15.00, 100, 'hoodie.jpg'),
            ]

            cursor.executemany(
                "INSERT INTO Items (name, description, price, owner_id, image_path)"
                "VALUES (?, ?, ?, ?, ?)",
                sample_items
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
