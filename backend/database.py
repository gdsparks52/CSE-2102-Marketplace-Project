import sqlite3
import os

DATABASE_FILE = 'marketplace.db'

def get_db_connection():
    """Creates a database connection."""
    conn = sqlite3.connect(DATABASE_FILE)
    # This will make the connection return rows as dictionaries
    conn.row_factory = sqlite3.Row
    return conn

def initialize_database():
    """
    Checks if the database exists. If not, creates it
    and initializes the schema and any required data.
    """
    # Check if the database file already exists
    if not os.path.exists(DATABASE_FILE):
        print("Database not found. Initializing...")
        try:
            conn = get_db_connection()
            cursor = conn.cursor()
            
            # Create the Users table
            cursor.execute('''
            CREATE TABLE Users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL UNIQUE,
                email TEXT NOT NULL UNIQUE,
                password TEXT NOT NULL
            );
            ''')
            
            # Create the Items table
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
            
            # Create any data required for the first run [cite: 24]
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
        except Exception as e:
            print(f"Error initializing database: {e}")
            if os.path.exists(DATABASE_FILE):
                os.remove(DATABASE_FILE) # Clean up file on error
        finally:
            if conn:
                conn.close()
    else:
        print("Database already exists. Skipping initialization.")