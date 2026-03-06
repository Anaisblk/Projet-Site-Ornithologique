from flask import Blueprint, request, jsonify
from db import db
from models import Presence, Espece, Pays
from sqlalchemy.exc import SQLAlchemyError, IntegrityError

presence_bp = Blueprint("presence", __name__)

def to_dict(pr: Presence):
    return {"id_espece": pr.id_espece, "id_pays": pr.id_pays}

@presence_bp.get("")
def list_presence():
    # filtrer par espece/pays
    id_espece = request.args.get("id_espece", type=int)
    id_pays = request.args.get("id_pays", type=int)

    q = Presence.query
    if id_espece:
        q = q.filter(Presence.id_espece == id_espece)
    if id_pays:
        q = q.filter(Presence.id_pays == id_pays)

    items = q.all()
    return jsonify([to_dict(x) for x in items])

@presence_bp.post("")
def create_presence():
    data = request.get_json(force=True)
    for k in ["id_espece", "id_pays"]:
        if k not in data:
            return {"error": f"Missing field: {k}"}, 400

    if not Espece.query.get(data["id_espece"]):
        return {"error": "id_espece invalide"}, 400
    if not Pays.query.get(data["id_pays"]):
        return {"error": "id_pays invalide"}, 400

    exists = Presence.query.get((data["id_espece"], data["id_pays"]))
    if exists:
        return {"error": "Lien déjà existant"}, 409

    pr = Presence(id_espece=data["id_espece"], id_pays=data["id_pays"])
    db.session.add(pr)
    db.session.commit()
    return to_dict(pr), 201

@presence_bp.delete("/<int:id_espece>/<int:id_pays>")
def delete_presence(id_espece, id_pays):

    pr = Presence.query.get((id_espece, id_pays))
    if not pr:
        return {"error": "Not found"}, 404

    try:
        db.session.delete(pr)
        db.session.commit()
    except SQLAlchemyError as err:
        db.session.rollback()
        return {"error": "Erreur suppression"}, 500

    return {"deleted": True}

@presence_bp.post("/bulk")
def create_presence_bulk():
    data = request.get_json(force=True)
    id_espece = data.get("id_espece")
    ids_pays = data.get("ids_pays")

    if not id_espece or not isinstance(ids_pays, list):
        return {"error": "Provide id_espece and ids_pays (list)."}, 400

    if not Espece.query.get(id_espece):
        return {"error": "id_espece invalide"}, 400

    # Valider que tous les pays existent
    existing = {p.id_pays for p in Pays.query.filter(Pays.id_pays.in_(ids_pays)).all()}
    missing = [pid for pid in ids_pays if pid not in existing]
    if missing:
        return {"error": "id_pays invalides", "missing": missing}, 400

    # Créer uniquement ceux qui n'existent pas déjà
    created = 0
    for pid in ids_pays:
        if Presence.query.get((id_espece, pid)):
            continue
        db.session.add(Presence(id_espece=id_espece, id_pays=pid))
        created += 1

    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return {"error": "Conflit lors de l'ajout des présences"}, 409

    return {"created": created, "total_requested": len(ids_pays)}, 201

@presence_bp.put("/set")
def set_presence_for_espece():
    data = request.get_json(force=True)
    id_espece = data.get("id_espece")
    ids_pays = data.get("ids_pays")  # liste (peut être vide)

    if not id_espece or not isinstance(ids_pays, list):
        return {"error": "Provide id_espece and ids_pays (list)."}, 400

    if not Espece.query.get(id_espece):
        return {"error": "id_espece invalide"}, 400

    # valider pays
    existing = {p.id_pays for p in Pays.query.filter(Pays.id_pays.in_(ids_pays)).all()} if ids_pays else set()
    missing = [pid for pid in ids_pays if pid not in existing]
    if missing:
        return {"error": "id_pays invalides", "missing": missing}, 400

    try:
        # ids actuels en DB
        current = {
            pr.id_pays
            for pr in Presence.query.filter(Presence.id_espece == id_espece).all()
        }

        target = set(ids_pays)

        # supprimer ceux retirés
        to_delete = current - target
        if to_delete:
            (Presence.query
                .filter(Presence.id_espece == id_espece, Presence.id_pays.in_(list(to_delete)))
                .delete(synchronize_session=False))

        # ajouter ceux nouveaux
        to_add = target - current
        for pid in to_add:
            db.session.add(Presence(id_espece=id_espece, id_pays=pid))

        db.session.commit()
    except SQLAlchemyError as err:
        db.session.rollback()
        return {"error": "Erreur mise à jour présence"}, 500

    return {"deleted": len(to_delete), "created": len(to_add), "final_count": len(target)}