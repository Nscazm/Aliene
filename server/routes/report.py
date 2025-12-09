from flask import Blueprint, request, jsonify, current_app
from werkzeug.utils import secure_filename
from db import get_db_connection
import os

report_bp = Blueprint("report", __name__)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif"}

def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

@report_bp.route("/submit", methods=["POST"])
def submit_report():
    type_id = request.form.get("type_id")
    street = request.form.get("street")
    barangay = request.form.get("barangay")
    description = request.form.get("description", "")
    user_id = request.form.get("user_id")

    conn = get_db_connection()
    cursor = conn.cursor()

    # Validate user_id exists
    cursor.execute("SELECT id FROM user WHERE id = %s", (user_id,))
    if cursor.fetchone() is None:
        cursor.close()
        conn.close()
        return jsonify({"error": "Invalid user_id"}), 400

    image_file = request.files.get("image")
    image_filename = None
    if image_file and allowed_file(image_file.filename):
        image_filename = secure_filename(image_file.filename)
        upload_folder = os.path.join(current_app.root_path, "static/uploads")
        os.makedirs(upload_folder, exist_ok=True)
        image_file.save(os.path.join(upload_folder, image_filename))

    cursor.execute(
        "INSERT INTO report (type_id, street, barangay, description, image, user_id) VALUES (%s, %s, %s, %s, %s, %s)",
        (type_id, street, barangay, description, image_filename, user_id)
    )
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message": "Report submitted successfully"})
@report_bp.route("/reports", methods=["GET"])
def get_reports():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT 
            r.id, 
            r.street, 
            r.barangay, 
            r.description, 
            r.image, 
            t.type AS type_name, 
            k.risk AS risk_name,
            u.email AS reporter_email
        FROM report r
        LEFT JOIN types t ON r.type_id = t.id
        LEFT JOIN risks k ON t.risk_id = k.id
        LEFT JOIN user u ON r.user_id = u.id
    """)
    reports = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(reports)




