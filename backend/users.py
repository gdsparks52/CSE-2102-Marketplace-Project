USERS = [
    {"id": "gds22007", "name": "Garrett", "verified": "yes"},
    {"id": "sag21033", "name": "Samarth", "verified": "no"},
    {"id": "yas22021", "name": "Yash", "verified": "yes"},
]

def get_all_users():
    return USERS

def get_user(user_id):
    for user in USERS:
        if user["id"] == user_id:
            return user
    return None