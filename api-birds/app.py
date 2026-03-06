import os
from flask import Flask, send_from_directory, request
from flask_cors import CORS
from dotenv import load_dotenv
from werkzeug.utils import secure_filename

from db import db
from routes import (
    espece_bp,
    image_bp,
    taxonomie_bp,
    continent_bp,
    pays_bp,
    presence_bp,
    detect_bp,
)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}


def allowed_file(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def create_app():
    load_dotenv()

    app = Flask(__name__)
    app.json.ensure_ascii = False
    CORS(app)

    app.config["SQLALCHEMY_DATABASE_URI"] = os.environ["DATABASE_URL"]
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # dossier uploads
    upload_folder = os.path.join(os.path.dirname(__file__), "uploads")
    os.makedirs(upload_folder, exist_ok=True)
    app.config["UPLOAD_FOLDER"] = upload_folder

    db.init_app(app)

    # -------- BLUEPRINTS --------
    app.register_blueprint(espece_bp, url_prefix="/api/especes")
    app.register_blueprint(image_bp, url_prefix="/api/images")
    app.register_blueprint(taxonomie_bp, url_prefix="/api/taxonomies")
    app.register_blueprint(continent_bp, url_prefix="/api/continents")
    app.register_blueprint(pays_bp, url_prefix="/api/pays")
    app.register_blueprint(presence_bp, url_prefix="/api/presences")
    app.register_blueprint(detect_bp, url_prefix="/api/detect")

    @app.get("/api/health")
    def health():
        return {"status": "ok"}

    # -------- UPLOAD API --------
    @app.post("/api/uploads")
    def upload_file():
        if "file" not in request.files:
            return {"error": "Missing file field (file)"}, 400

        file = request.files["file"]
        if file.filename == "":
            return {"error": "Empty filename"}, 400

        if not allowed_file(file.filename):
            return {"error": "Invalid file type. Allowed: png, jpg, jpeg, webp"}, 400

        filename = secure_filename(file.filename)

        name, ext = os.path.splitext(filename)
        final_name = filename
        i = 1
        while os.path.exists(os.path.join(app.config["UPLOAD_FOLDER"], final_name)):
            final_name = f"{name}_{i}{ext}"
            i += 1

        save_path = os.path.join(app.config["UPLOAD_FOLDER"], final_name)
        file.save(save_path)

        url = f"http://127.0.0.1:5000/uploads/{final_name}"
        return {"url": url, "filename": final_name}, 201

    # -------- SERVE UPLOADS --------
    @app.get("/uploads/<path:filename>")
    def serve_upload(filename):
        return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

    return app


app = create_app()

if __name__ == "__main__":
    app.run(debug=True)