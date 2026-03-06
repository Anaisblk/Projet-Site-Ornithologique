from flask import Blueprint, request, jsonify
from sqlalchemy.exc import IntegrityError
from db import db
from models import Continent

continent_bp = Blueprint("continent", __name__)

def to_dict(c: Continent):
    return {"id_continent": c.id_continent, "nom_continent": c.nom_continent}

@continent_bp.get("")
def list_continents():
    items = Continent.query.order_by(Continent.nom_continent.asc()).all()
    return jsonify([to_dict(c) for c in items])

@continent_bp.get("/<int:cid>")
def get_continent(cid: int):
    c = Continent.query.get_or_404(cid)
    return to_dict(c)

@continent_bp.post("")
def create_continent():
    data = request.get_json(force=True)
    if "nom_continent" not in data:
        return {"error": "Missing field: nom_continent"}, 400

    c = Continent(nom_continent=data["nom_continent"])
    db.session.add(c)
    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return {"error": "Ce continent existe déjà (nom_continent unique)."}, 409
    return to_dict(c), 201

@continent_bp.put("/<int:cid>")
def update_continent(cid: int):
    c = Continent.query.get_or_404(cid)
    data = request.get_json(force=True)

    if "nom_continent" in data:
        c.nom_continent = data["nom_continent"]

    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return {"error": "Nom déjà utilisé."}, 409

    return to_dict(c)

@continent_bp.delete("/<int:cid>")
def delete_continent(cid: int):
    c = Continent.query.get_or_404(cid)
    try:
        db.session.delete(c)
        db.session.commit()
        return {"deleted": True}
    except IntegrityError:
        db.session.rollback()
        return {"error": "Impossible de supprimer: des pays référencent ce continent."}, 409