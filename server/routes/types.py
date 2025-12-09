from flask import Blueprint, jsonify
from db import get_db_connection

types_bp = Blueprint("types", __name__)

@types_bp.route("/types", methods=["GET"])
def get_types():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT id, type FROM types")
    result = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(result)

@types_bp.route("/risks", methods=["GET"])
def get_risks():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM risks")  # adjust column names if needed
    risks = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(risks)