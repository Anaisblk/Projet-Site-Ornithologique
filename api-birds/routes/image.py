from flask import Blueprint, request, jsonify
from db import db
from models import Image, Espece
from datetime import date

image_bp = Blueprint("image", __name__)

def to_dict(i: Image):
    return {
        "id_image": i.id_image,
        "url": i.url,
        "description": i.description,
        "date_prise": i.date_prise.isoformat() if i.date_prise else None,
        "id_espece": i.id_espece,
        "nom_auteur": i.nom_auteur,
        "prenom_auteur": i.prenom_auteur,
        "site_source": i.site_source,
    }

@image_bp.get("")
def list_images():
    id_espece = request.args.get("id_espece", type=int)
    q = Image.query
    if id_espece:
        q = q.filter(Image.id_espece == id_espece)
    items = q.order_by(Image.id_image.desc()).all()
    return jsonify([to_dict(i) for i in items])

@image_bp.get("/<int:iid>")
def get_image(iid: int):
    i = Image.query.get_or_404(iid)
    return to_dict(i)

@image_bp.post("")
def create_image():
    data = request.get_json(force=True)

    for k in ["url", "id_espece"]:
        if k not in data:
            return {"error": f"Missing field: {k}"}, 400

    if not Espece.query.get(data["id_espece"]):
        return {"error": "id_espece invalide"}, 400

    d = None
    if data.get("date_prise"):
        d = date.fromisoformat(data["date_prise"])  # "YYYY-MM-DD"

    i = Image(
        url=data["url"],
        description=data.get("description"),
        date_prise=d,
        id_espece=data["id_espece"],
        nom_auteur=data.get("nom_auteur"),
        prenom_auteur=data.get("prenom_auteur"),
        site_source=data.get("site_source"),
    )

    db.session.add(i)
    db.session.commit()
    return to_dict(i), 201

@image_bp.put("/<int:iid>")
def update_image(iid: int):
    i = Image.query.get_or_404(iid)
    data = request.get_json(force=True)

    if "url" in data:
        i.url = data["url"]
    if "description" in data:
        i.description = data["description"]
    if "date_prise" in data:
        i.date_prise = date.fromisoformat(data["date_prise"]) if data["date_prise"] else None

    if "nom_auteur" in data:
        i.nom_auteur = data["nom_auteur"]
    if "prenom_auteur" in data:
        i.prenom_auteur = data["prenom_auteur"]
    if "site_source" in data:
        i.site_source = data["site_source"]

    db.session.commit()
    return to_dict(i)

@image_bp.delete("/<int:iid>")
def delete_image(iid: int):
    i = Image.query.get_or_404(iid)
    db.session.delete(i)
    db.session.commit()
    return {"deleted": True}