from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from db import get_db_connection

user_bp = Blueprint("user", __name__, url_prefix="/user")

@user_bp.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"message": "Email and password required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    # Check if user already exists
    cursor.execute("SELECT * FROM user WHERE email = %s", (email,))
    existing = cursor.fetchone()

    if existing:
        cursor.close()
        conn.close()
        return jsonify({"message": "Email already exists"}), 409

    # Hash password
    hashed = generate_password_hash(password)

    # Insert new user
    cursor.execute(
        "INSERT INTO user (email, password) VALUES (%s, %s)",
        (email, hashed)
    )
    conn.commit()
    user_id = cursor.lastrowid  # <-- get the new user ID
    cursor.close()
    conn.close()

    # Return user_id for frontend
    return jsonify({
        "message": "Signup successful. Redirecting to home...",
        "user_id": user_id
    }), 201


@user_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"message": "Email and password required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    # Get user by email
    cursor.execute("SELECT * FROM user WHERE email = %s", (email,))
    user = cursor.fetchone()

    cursor.close()
    conn.close()

    if not user or not check_password_hash(user["password"], password):
        return jsonify({"message": "Invalid email or password"}), 401

    # Return user_id for frontend
    return jsonify({
        "message": "Login successful",
        "user_id": user["id"]
    }), 200
