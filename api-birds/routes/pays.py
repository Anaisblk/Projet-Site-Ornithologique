from flask import Blueprint, request, jsonify
from sqlalchemy.exc import IntegrityError
from db import db
from models import Pays, Continent

pays_bp = Blueprint("pays", __name__)

def to_dict(p: Pays):
    return {
        "id_pays": p.id_pays,
        "nom_pays": p.nom_pays,
        "id_continent": p.id_continent,
        "continent": {
            "id_continent": p.continent.id_continent,
            "nom_continent": p.continent.nom_continent,
        } if p.continent else None
    }

@pays_bp.get("")
def list_pays():
    # optionnel: filtrer par continent
    id_continent = request.args.get("id_continent", type=int)

    q = Pays.query
    if id_continent:
        q = q.filter(Pays.id_continent == id_continent)

    items = q.order_by(Pays.nom_pays.asc()).all()
    return jsonify([to_dict(p) for p in items])

@pays_bp.get("/<int:pid>")
def get_pays(pid: int):
    p = Pays.query.get_or_404(pid)
    return to_dict(p)

@pays_bp.post("")
def create_pays():
    data = request.get_json(force=True)
    for k in ["nom_pays", "id_continent"]:
        if k not in data:
            return {"error": f"Missing field: {k}"}, 400

    # optionnel: check FK exists
    if not Continent.query.get(data["id_continent"]):
        return {"error": "id_continent invalide"}, 400

    p = Pays(nom_pays=data["nom_pays"], id_continent=data["id_continent"])
    db.session.add(p)
    db.session.commit()
    return to_dict(p), 201

@pays_bp.put("/<int:pid>")
def update_pays(pid: int):
    p = Pays.query.get_or_404(pid)
    data = request.get_json(force=True)

    if "nom_pays" in data:
        p.nom_pays = data["nom_pays"]
    if "id_continent" in data:
        if not Continent.query.get(data["id_continent"]):
            return {"error": "id_continent invalide"}, 400
        p.id_continent = data["id_continent"]

    db.session.commit()
    return to_dict(p)

@pays_bp.delete("/<int:pid>")
def delete_pays(pid: int):
    p = Pays.query.get_or_404(pid)
    try:
        db.session.delete(p)
        db.session.commit()
        return {"deleted": True}
    except IntegrityError:
        db.session.rollback()
        return {"error": "Impossible de supprimer: ce pays est référencé (presence)."}, 409