from flask import Blueprint, request, jsonify
from sqlalchemy.exc import IntegrityError
from db import db
from models import Taxonomie

taxonomie_bp = Blueprint("taxonomie", __name__)

def to_dict(t: Taxonomie):
    return {
        "id_taxonomie": t.id_taxonomie,
        "ordre": t.ordre,
        "famille": t.famille,
        "genre": t.genre
    }

@taxonomie_bp.get("")
def list_taxonomies():
    items = Taxonomie.query.order_by(Taxonomie.ordre.asc(), Taxonomie.famille.asc()).all()
    return jsonify([to_dict(t) for t in items])

@taxonomie_bp.get("/<int:taxo_id>")
def get_taxonomie(taxo_id: int):
    t = Taxonomie.query.get_or_404(taxo_id)
    return to_dict(t)

@taxonomie_bp.post("")
def create_taxonomie():
    data = request.get_json(force=True)
    for k in ["ordre", "famille", "genre"]:
        if k not in data:
            return {"error": f"Missing field: {k}"}, 400

    t = Taxonomie(ordre=data["ordre"], famille=data["famille"], genre=data["genre"])
    db.session.add(t)
    db.session.commit()
    return to_dict(t), 201

@taxonomie_bp.put("/<int:taxo_id>")
def update_taxonomie(taxo_id: int):
    t = Taxonomie.query.get_or_404(taxo_id)
    data = request.get_json(force=True)

    t.ordre = data.get("ordre", t.ordre)
    t.famille = data.get("famille", t.famille)
    t.genre = data.get("genre", t.genre)

    db.session.commit()
    return to_dict(t)

@taxonomie_bp.delete("/<int:taxo_id>")
def delete_taxonomie(taxo_id: int):
    t = Taxonomie.query.get_or_404(taxo_id)
    try:
        db.session.delete(t)
        db.session.commit()
        return {"deleted": True}
    except IntegrityError:
        db.session.rollback()
        return {
            "error": "Impossible de supprimer cette taxonomie car elle est utilisée par une ou plusieurs espèces."
        }, 409