"""manage items"""

ITEMS = [
    {"id": 1, "name": "Laptop", "price": 1200},
    {"id": 2, "name": "Keyboard", "price": 75},
    {"id": 3, "name": "Mouse", "price": 25},
]

def get_all_items():
    """return list of all items"""
    return ITEMS

def get_item(item_id):
    """return item by its ID"""
    for item in ITEMS:
        if item["id"] == item_id:
            return item
    return None
