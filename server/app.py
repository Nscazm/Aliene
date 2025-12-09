
from flask import Flask, jsonify
from flask_cors import CORS

from routes.types import types_bp
from routes.user import user_bp
from routes.report import report_bp

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"])

app.register_blueprint(report_bp, url_prefix="/report")
app.register_blueprint(types_bp, url_prefix="/api")
app.register_blueprint(user_bp, url_prefix="/user")


if __name__ == '__main__':
    app.run(debug=True)