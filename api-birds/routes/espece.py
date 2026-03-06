from flask import Blueprint, request, jsonify
from db import db
from models import Espece, Taxonomie, Image
from sqlalchemy.exc import IntegrityError
from sqlalchemy import nulls_last
from models import Espece
from sqlalchemy import or_
from models import Espece, Taxonomie

espece_bp = Blueprint("espece", __name__)

def espece_to_dict(e: Espece):
    img = e.images[0].url if getattr(e, "images", None) and len(e.images) > 0 else None
    return {
        "id_espece": e.id_espece,
        "nom_commun": e.nom_commun,
        "nom_scientifique": e.nom_scientifique,
        "description": e.description,
        "poids_min": e.poids_min,
        "poids_max": e.poids_max,
        "taille_min": e.taille_min,
        "taille_max": e.taille_max,
        "envergure_min": e.envergure_min,
        "envergure_max": e.envergure_max,
        "taxonomie": {
            "id_taxonomie": e.taxonomie.id_taxonomie,
            "ordre": e.taxonomie.ordre,
            "famille": e.taxonomie.famille,
            "genre": e.taxonomie.genre,
        } if e.taxonomie else None,
        "image_principale": img,
        "longevite": e.longevite,
        "nombre_individus": e.nombre_individus,
        "presence": [
            {
                "id_pays": pr.id_pays,
                "nom_pays": pr.pays.nom_pays if pr.pays else None,
                "continent": (
                    {
                        "id_continent": pr.pays.continent.id_continent,
                        "nom_continent": pr.pays.continent.nom_continent,
                    }
                    if pr.pays and pr.pays.continent
                    else None
                ),
            }
            for pr in e.presences
        ],
    }

from flask import request, jsonify
from sqlalchemy import nulls_last
from models import Espece

@espece_bp.get("")
def list_especes():
    # ---- args (query params) ----
    page = request.args.get("page", default=1, type=int)
    limit = request.args.get("limit", default=12, type=int)
    q_txt = request.args.get("q", type=str)

    # tri: nom | taille | poids | longevite | population
    sort = request.args.get("sort", default="nom", type=str)
    direction = request.args.get("dir", default="asc", type=str)

    taille_min = request.args.get("taille_min", type=int)
    taille_max = request.args.get("taille_max", type=int)
    poids_min = request.args.get("poids_min", type=int)
    poids_max = request.args.get("poids_max", type=int)
    longevite_min = request.args.get("longevite_min", type=int)
    longevite_max = request.args.get("longevite_max", type=int)
    population_min = request.args.get("population_min", type=int)
    population_max = request.args.get("population_max", type=int)
    envergure_min = request.args.get("envergure_min", type=int)
    envergure_max = request.args.get("envergure_max", type=int)


    # ---- query ----
    q = Espece.query

    # ---- recherche texte (autocomplete / search) ----
    q_txt = request.args.get("q", type=str)

    if q_txt:
        s = f"%{q_txt.strip()}%"
        q = (
            q.join(Taxonomie, Espece.id_taxonomie == Taxonomie.id_taxonomie)
             .filter(or_(
                Espece.nom_commun.ilike(s),
                Espece.nom_scientifique.ilike(s),
                Taxonomie.genre.ilike(s),
                Taxonomie.famille.ilike(s),
                Taxonomie.ordre.ilike(s),
             ))
        )
        limit = min(limit, 8)
        page = 1

    # ---- filtres ----
    # taille
    if taille_min is not None:
        q = q.filter((Espece.taille_max.is_(None)) | (Espece.taille_max >= taille_min))
    if taille_max is not None:
        q = q.filter((Espece.taille_min.is_(None)) | (Espece.taille_min <= taille_max))

    # poids
    if poids_min is not None:
        q = q.filter((Espece.poids_max.is_(None)) | (Espece.poids_max >= poids_min))
    if poids_max is not None:
        q = q.filter((Espece.poids_min.is_(None)) | (Espece.poids_min <= poids_max))

    # longévité
    if longevite_min is not None:
        q = q.filter(Espece.longevite >= longevite_min)
    if longevite_max is not None:
        q = q.filter(Espece.longevite <= longevite_max)

    # population (nombre_individus)
    if population_min is not None:
        q = q.filter(Espece.nombre_individus >= population_min)
    if population_max is not None:
        q = q.filter(Espece.nombre_individus <= population_max)

    # envergure
    if envergure_min is not None:
        q = q.filter(Espece.envergure_min >= envergure_min)
    if envergure_max is not None:
        q = q.filter(Espece.envergure_max <= envergure_max)

    # ---- tri sécurisé ----
    sort_fields = {
        "nom": Espece.nom_commun,
        "taille": Espece.taille_min,
        "poids": Espece.poids_min,
        "longevite": Espece.longevite,
        "population": Espece.nombre_individus,
        "envergure": Espece.envergure_min,
    }
    sort_col = sort_fields.get(sort, Espece.nom_commun)

    if direction.lower() == "desc":
        q = q.order_by(nulls_last(sort_col.desc()))
    else:
        q = q.order_by(nulls_last(sort_col.asc()))

    # ---- pagination ----
    total = q.count()
    items = q.offset((page - 1) * limit).limit(limit).all()
    pages = (total + limit - 1) // limit

    return jsonify({
        "page": page,
        "limit": limit,
        "total": total,
        "items": [espece_to_dict(e) for e in items],
        "pages": pages
    })

@espece_bp.get("/<int:espece_id>")
def get_espece(espece_id: int):
    e = Espece.query.get_or_404(espece_id)
    return espece_to_dict(e)

@espece_bp.post("")
def create_espece():
    data = request.get_json(force=True)

    # validation des champs requis
    required = ["nom_commun", "nom_scientifique", "id_taxonomie"]
    for k in required:
        if k not in data:
            return {"error": f"Missing field: {k}"}, 400

    e = Espece(
        nom_commun=data["nom_commun"],
        nom_scientifique=data["nom_scientifique"],
        description=data.get("description"),
        id_taxonomie=data["id_taxonomie"],
        poids_min=data.get("poids_min"),
        poids_max=data.get("poids_max"),
        taille_min=data.get("taille_min"),
        taille_max=data.get("taille_max"),
        envergure_min=data.get("envergure_min"),
        envergure_max=data.get("envergure_max"),
        longevite=data.get("longevite"),
        nombre_individus=data.get("nombre_individus"),
    )

    db.session.add(e)
    db.session.commit()
    return espece_to_dict(e), 201

@espece_bp.put("/<int:espece_id>")
def update_espece(espece_id: int):
    e = Espece.query.get_or_404(espece_id)
    data = request.get_json(force=True)

    if "nom_commun" in data:
        e.nom_commun = data["nom_commun"]
    if "nom_scientifique" in data:
        e.nom_scientifique = data["nom_scientifique"]
    if "description" in data:
        e.description = data["description"]
    if "longevite" in data:
        e.longevite = data["longevite"]
    if "nombre_individus" in data:
        e.nombre_individus = data["nombre_individus"]

    # champs min/max
    for k in ["poids_min","poids_max","taille_min","taille_max","envergure_min","envergure_max"]:
        if k in data:
            setattr(e, k, data[k])

    if "id_taxonomie" in data:
        if not Taxonomie.query.get(data["id_taxonomie"]):
            return {"error": "id_taxonomie invalide"}, 400
        e.id_taxonomie = data["id_taxonomie"]

    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return {"error": "Conflit: nom_scientifique doit être unique."}, 409

    return espece_to_dict(e)

@espece_bp.delete("/<int:espece_id>")
def delete_espece(espece_id: int):
    e = Espece.query.get_or_404(espece_id)
    try:
        db.session.delete(e)
        db.session.commit()
    except IntegrityError as err:
        print(f"Error occurred: {err}")
        db.session.rollback()
        return {"error": "Impossible de supprimer: des enregistrements liés existent (ex: images)."}, 409
    return {"deleted": True}