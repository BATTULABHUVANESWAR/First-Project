from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

DB = "database.db"


def get_connection():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn


# -----------------------------
# HOME API
# -----------------------------

@app.route("/")
def home():
    return jsonify({
        "message": "Food Waste Management Backend Running"
    })


# -----------------------------
# DONOR REGISTRATION
# -----------------------------

@app.route("/api/donor-register", methods=["POST"])
def donor_register():

    data = request.get_json()

    name = data["name"]
    email = data["email"]
    phone = data["phone"]

    conn = get_connection()

    conn.execute("""
    INSERT INTO donors(name,email,phone)
    VALUES(?,?,?)
    """, (name, email, phone))

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Donor Registered Successfully"
    })


# -----------------------------
# RECEIVER REGISTRATION
# -----------------------------

@app.route("/api/receiver-register", methods=["POST"])
def receiver_register():

    data = request.get_json()

    name = data["name"]
    organization = data["organization"]
    email = data["email"]
    phone = data["phone"]

    conn = get_connection()

    conn.execute("""
    INSERT INTO receivers(
    name,
    organization,
    email,
    phone
    )
    VALUES(?,?,?,?)
    """, (name, organization, email, phone))

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Receiver Registered Successfully"
    })


# -----------------------------
# ADD DONATION
# -----------------------------

@app.route("/api/add-donation", methods=["POST"])
def add_donation():

    data = request.get_json()

    food_name = data["foodName"]
    quantity = data["quantity"]
    description = data["description"]
    location = data["location"]
    expiry_time = data["expiryTime"]

    conn = get_connection()

    conn.execute("""
    INSERT INTO donations(
        food_name,
        quantity,
        description,
        location,
        expiry_time
    )
    VALUES(?,?,?,?,?)
    """, (
        food_name,
        quantity,
        description,
        location,
        expiry_time
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Donation Added Successfully"
    })


# -----------------------------
# VIEW ALL DONATIONS
# -----------------------------

@app.route("/api/donations", methods=["GET"])
def get_donations():

    conn = get_connection()

    donations = conn.execute("""
    SELECT * FROM donations
    """).fetchall()

    conn.close()

    result = []

    for row in donations:

        result.append({
            "id": row["donation_id"],
            "food_name": row["food_name"],
            "quantity": row["quantity"],
            "description": row["description"],
            "location": row["location"],
            "expiry_time": row["expiry_time"],
            "status": row["status"]
        })

    return jsonify(result)


# -----------------------------
# FOOD DETAILS
# -----------------------------

@app.route("/api/donation/<int:id>", methods=["GET"])
def donation_details(id):

    conn = get_connection()

    donation = conn.execute("""
    SELECT * FROM donations
    WHERE donation_id = ?
    """, (id,)).fetchone()

    conn.close()

    if donation is None:
        return jsonify({
            "message": "Donation Not Found"
        }), 404

    return jsonify({
        "id": donation["donation_id"],
        "food_name": donation["food_name"],
        "quantity": donation["quantity"],
        "description": donation["description"],
        "location": donation["location"],
        "expiry_time": donation["expiry_time"],
        "status": donation["status"]
    })


# -----------------------------
# SEARCH DONATIONS
# -----------------------------

@app.route("/api/search")
def search_donations():

    keyword = request.args.get("keyword", "")

    conn = get_connection()

    donations = conn.execute("""
    SELECT * FROM donations
    WHERE food_name LIKE ?
       OR location LIKE ?
    """, (
        "%" + keyword + "%",
        "%" + keyword + "%"
    )).fetchall()

    conn.close()

    result = []

    for row in donations:

        result.append({
            "id": row["donation_id"],
            "food_name": row["food_name"],
            "quantity": row["quantity"],
            "description": row["description"],
            "location": row["location"],
            "expiry_time": row["expiry_time"],
            "status": row["status"]
        })

    return jsonify(result)


# -----------------------------
# REQUEST FOOD
# -----------------------------

@app.route("/api/request-food/<int:id>", methods=["PUT"])
def request_food(id):

    conn = get_connection()

    conn.execute("""
    UPDATE donations
    SET status='Requested'
    WHERE donation_id=?
    """, (id,))

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Food Requested Successfully"
    })


# -----------------------------
# UPDATE STATUS
# -----------------------------

@app.route("/api/update-status/<int:id>", methods=["PUT"])
def update_status(id):

    conn = get_connection()

    conn.execute("""
    UPDATE donations
    SET status='Collected'
    WHERE donation_id=?
    """, (id,))

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Donation Status Updated"
    })


# -----------------------------
# START SERVER
# -----------------------------

if __name__ == "__main__":
    app.run(debug=True)