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
        "image_url": "https://images.footballfanatics.com/uconn-huskies/university-of-connecticut-everywhere-backpack_ss10_p-101391014+u-r7jiz1xdsnwbclnxmoxk+v-ydxr1u5bohsbzabodfk0.jpg?_hv=2",
        "tags": '["school", "bag", "blue"]'
    },
    {
        "name": "Graphing Calculator",
        "description": "TI-84 Plus, works perfectly. Includes cover.",
        "price": 60.50,
        "owner_id": 100,
        "image_path": "calculator.jpg",
        "image_url": "https://i5.walmartimages.com/seo/Texas-Instruments-TI-84-Plus-Graphing-Calculator-10-Digit-LCD_193f9f4d-8302-4c30-aae5-d88fe408b215.c28afd0adf70ca5dea22ccb82505bd99.jpeg",
        "tags": '["electronics", "math", "school"]'
    },
    {
        "name": "Desk Lamp",
        "description": "LED lamp, white color. Adjustable neck.",
        "price": 10.00,
        "owner_id": 100,
        "image_path": "lamp.jpg",
        "image_url": "https://images.thdstatic.com/productImages/cc42dee0-c0dc-49d5-b340-7ee4af649328/svn/matte-white-globe-electric-desk-lamps-52024-64_1000.jpg",
        "tags": '["furniture", "light", "study"]'
    },
    {
        "name": "UConn Hoodie",
        "description": "Size M, lightly worn. Go Huskies!",
        "price": 15.00,
        "owner_id": 100,
        "image_path": "hoodie.jpg",
        "image_url": "https://bkstr.scene7.com/is/image/Bkstr/6-33-F1--G0--Navy?$HomePageRecs_ET$",
        "tags": '["clothes", "hoodie", "uconn"]'
    },
    {
        "name": "Anti-Fog Chemical Goggles",
        "description": "Standard safety goggles. Required for CHEM 1127.",
        "price": 15.00,
        "owner_id": 100,
        "image_path": "labcoat.jpg",
        "image_url": "https://static.helixbeta.com/prod/11111/7629/11111_997629.jpg?imwidth=5000",
        "tags": '["school", "science", "clothes"]'
    },
    {
        "name": "Dorm Mini Fridge",
        "description": "Black mini fridge with freezer compartment. Clean and works perfectly. Must pick up.",
        "price": 120.00,
        "owner_id": 100,
        "image_path": "fridge.jpg",
        "image_url": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTb9qFMOEQPpXNM20WTbypkqYVQq25GcEcAX34QeMj_sHFVyDxI_5lcRpnrYdnrTJMwGpgS4c3sUuxPolA63GCJeo6UDEQI-o5fv8LnLFFyD3Hh_Y_9cVy4",
        "tags": '["furniture", "appliance", "dorm"]'
    },
    {
        "name": "Box Fan",
        "description": "20-inch white box fan. 3 speed settings. A lifesaver for dorms without AC.",
        "price": 25.00,
        "owner_id": 100,
        "image_path": "fan.jpg",
        "image_url": "https://i5.walmartimages.com/asr/63f6da98-6f52-4bc8-b0f8-c6bd547dbef4.e077bfd091aa940f23e806cc3f0ef7d5.jpeg?odnHeight=2000&odnWidth=2000&odnBg=FFFFFF",
        "tags": '["furniture", "appliance", "cooling"]'
    },
    {
        "name": "Discrete Mathematics and Its Applications",
        "description": "Rosen 8th Edition. Hardcover. Good condition, some highlighting in the first chapter.",
        "price": 55.00,
        "owner_id": 100,
        "image_path": "discrete_math.jpg",
        "image_url": "https://www.mheducation.com/cover-images/Webp_400-wide/1266045473.webp",
        "tags": '["book", "math", "school"]'
    },
    {
        "name": "Hydro Flask Water Bottle",
        "description": "32oz Wide Mouth. Black. Dent on the bottom but insulates perfectly.",
        "price": 18.00,
        "owner_id": 100,
        "image_path": "hydroflask.jpg",
        "image_url": "data:image/jpeg;base64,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",
        "tags": '["accessory", "bottle", "gym"]'
    },
    {
        "name": "Snow Boots",
        "description": "Timberland waterproof boots. Only worn for one winter season.",
        "price": 65.00,
        "owner_id": 100,
        "image_path": "boots.jpg",
        "image_url": "data:image/jpeg;base64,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",
        "tags": '["clothes", "shoes", "winter"]'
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
                tags TEXT,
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
                (i['name'], i['description'], i['price'], i['owner_id'], i['image_path'],
                 i.get('tags'))
                for i in SEED_ITEMS
            ]

            cursor.executemany(
                "INSERT INTO Items (name, description, price, owner_id, image_path, tags)"
                "VALUES (?, ?, ?, ?, ?, ?)",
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

        if 'tags' not in columns:
            cursor.execute('ALTER TABLE Items ADD COLUMN tags TEXT')
        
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

def insert_item(name: str, description: str, price: float,
                owner_id: int = None, image_path: str = None, tags: str = None):
    """Inserts a new item into the Items table."""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO Items (name, description, price, owner_id, image_path, tags)"
            "VALUES (?, ?, ?, ?, ?, ?)",
            (name, description, price, owner_id, image_path, tags)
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
        "INSERT INTO Users (username, email, password, verified, profile_pic) "
        "VALUES (?, ?, ?, ?, ?)",
        (username, email, password, 0, None)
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
        return dict(user)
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
