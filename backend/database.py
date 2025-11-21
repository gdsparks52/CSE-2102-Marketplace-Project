"""Module for managing the SQLite database connection and initialization"""

import sqlite3
import os

DATABASE_FILE = 'marketplace.db'


def get_db_connection():
    """Establishes and returns a connection to the SQLite database."""
    conn = sqlite3.connect(DATABASE_FILE)
    conn.row_factory = sqlite3.Row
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
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL UNIQUE,
                email TEXT NOT NULL UNIQUE,
                password TEXT NOT NULL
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
                FOREIGN KEY (owner_id) REFERENCES Users (id)
            );
            ''')

            # Seed sample data
            cursor.execute(
                "INSERT INTO Users (username, email, password) VALUES (?, ?, ?)",
                ('admin', 'admin@example.com', 'admin_pass')
            )

            conn.commit()
            print("Database initialized successfully.")
        except sqlite3.Error as e:
            print(f"SQLite error during initialization: {e}")
            if os.path.exists(DATABASE_FILE):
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
            cursor.execute('ALTER TABLE Items ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP')
            print("Added created_at column to Items table.")
        
        if 'updated_at' not in columns:
            cursor.execute('ALTER TABLE Items ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP')
            print("Added updated_at column to Items table.")
        
        if 'buyer_id' not in columns:
            cursor.execute('ALTER TABLE Items ADD COLUMN buyer_id INTEGER')
            print("Added buyer_id column to Items table.")
        
        conn.commit()
        conn.close()
    except sqlite3.Error as e:
        print(f"Migration error: {e}")


def insert_item(name: str, description: str, price: float, owner_id: int = None, image_path: str = None):
    """Inserts a new item into the Items table."""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO Items (name, description, price, owner_id, image_path) VALUES (?, ?, ?, ?, ?)",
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
        "INSERT INTO Users (username, email, password) VALUES (?, ?, ?)",
        (username, email, password)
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