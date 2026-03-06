from flask import Blueprint, request, jsonify
from sqlalchemy import func
from transformers import pipeline
from PIL import Image
import io
from models import Espece, Image as ImageModel

detect_bp = Blueprint("detect", __name__)

# Charge 1 seule fois (au démarrage)
# Modèle HF (EfficientNetB2 birds)
clf = pipeline("image-classification", model="dennisjooo/Birds-Classifier-EfficientNetB2")  # :contentReference[oaicite:2]{index=2}

def normalize_label(label: str) -> str:
    return (label or "").strip()

@detect_bp.post("")
def detect():
    if "image" not in request.files:
        return {"error": "Missing file field: image"}, 400

    f = request.files["image"]
    if not f or f.filename == "":
        return {"error": "No file provided"}, 400

    try:
        img_bytes = f.read()
        pil = Image.open(io.BytesIO(img_bytes)).convert("RGB")
    except Exception:
        return {"error": "Invalid image file"}, 400

    # top 5 prédictions
    preds = clf(pil, top_k=5)
    if not preds:
        return {"error": "No prediction"}, 500

    best = preds[0]
    label = normalize_label(best["label"])
    score = float(best["score"])

    result = {
        "label": label,
        "score": score,
        "top5": [
            {"label": normalize_label(p["label"]), "score": float(p["score"])}
            for p in preds
        ],
    }

    # BONUS: auto-attach à la DB si score > 0.9 et espèce existante à faire ...

    if score >= 0.90:
        espece = (
            Espece.query
            .filter(func.lower(Espece.nom_scientifique) == func.lower(label))
            .first()
        )
        if espece:
            result["matched_espece"] = {"id_espece": espece.id_espece, "nom_scientifique": espece.nom_scientifique}
            result["auto_saved"] = False

    return jsonify(result)