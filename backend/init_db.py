import sqlite3

conn = sqlite3.connect("database.db")
cursor = conn.cursor()

# Donors
cursor.execute("""
CREATE TABLE IF NOT EXISTS donors(
    donor_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    phone TEXT
)
""")

# Receivers
cursor.execute("""
CREATE TABLE IF NOT EXISTS receivers(
    receiver_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    organization TEXT,
    email TEXT,
    phone TEXT
)
""")

# Donations
cursor.execute("""
CREATE TABLE IF NOT EXISTS donations(
    donation_id INTEGER PRIMARY KEY AUTOINCREMENT,
    food_name TEXT,
    quantity TEXT,
    description TEXT,
    location TEXT,
    expiry_time TEXT,
    status TEXT DEFAULT 'Available'
)
""")

conn.commit()
conn.close()

print("Database Created Successfully")