"""manage users"""

USERS = [
    {"uid": 999, "name": "Garrett", "verified": 1},
    {"uid": 998, "name": "Samarth", "verified": 0},
    {"uid": 997, "name": "Yash", "verified": 0},
]

def get_all_users():
    """return list of all users"""
    return USERS

def get_user(user_id):
    """return user by its ID"""
    for user in USERS:
        if user["id"] == user_id:
            return user
    return None
