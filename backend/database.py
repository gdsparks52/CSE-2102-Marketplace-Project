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

            cursor.execute('''
            CREATE TABLE Users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL UNIQUE,
                email TEXT NOT NULL UNIQUE,
                password TEXT NOT NULL
            );
            ''')

            cursor.execute('''
            CREATE TABLE Items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                description TEXT,
                price REAL NOT NULL,
                owner_id INTEGER,
                FOREIGN KEY (owner_id) REFERENCES Users (id)
            );
            ''')

            cursor.execute(
                "INSERT INTO Users (username, email, password) VALUES (?, ?, ?)", 
                ('admin', 'admin@example.com', 'admin_pass')
            )
            cursor.execute(
                "INSERT INTO Items (name, description, price, owner_id) VALUES (?, ?, ?, ?)",
                ('Sample Item 1', 'This is a sample item.', 19.99, 1)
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
        print("Database already exists. Skipping initialization.")
