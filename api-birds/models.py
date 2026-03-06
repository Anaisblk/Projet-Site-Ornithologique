from db import db

class Continent(db.Model):
    __tablename__ = "continent"
    id_continent = db.Column(db.Integer, primary_key=True)
    nom_continent = db.Column(db.String(100), nullable=False, unique=True)

class Pays(db.Model):
    __tablename__ = "pays"
    id_pays = db.Column(db.Integer, primary_key=True)
    nom_pays = db.Column(db.String(150), nullable=False)
    id_continent = db.Column(db.Integer, db.ForeignKey("continent.id_continent"), nullable=False)

    continent = db.relationship("Continent")

class Taxonomie(db.Model):
    __tablename__ = "taxonomie"
    id_taxonomie = db.Column(db.Integer, primary_key=True)
    ordre = db.Column(db.String(150), nullable=False)
    famille = db.Column(db.String(150), nullable=False)
    genre = db.Column(db.String(150), nullable=False)

class Espece(db.Model):
    __tablename__ = "espece"
    id_espece = db.Column(db.Integer, primary_key=True)

    nom_commun = db.Column(db.String(150), nullable=False)
    nom_scientifique = db.Column(db.String(150), nullable=False, unique=True)
    description = db.Column(db.Text)

    # champs numériques min/max
    poids_min = db.Column(db.Integer)
    poids_max = db.Column(db.Integer)
    taille_min = db.Column(db.Integer)
    taille_max = db.Column(db.Integer)
    envergure_min = db.Column(db.Integer)
    envergure_max = db.Column(db.Integer)

    id_taxonomie = db.Column(db.Integer, db.ForeignKey("taxonomie.id_taxonomie"), nullable=False)
    taxonomie = db.relationship("Taxonomie")

    longevite = db.Column(db.Integer)
    nombre_individus = db.Column(db.BigInteger)
    presences = db.relationship("Presence", back_populates="espece", passive_deletes=True)

class Image(db.Model):
    __tablename__ = "image"

    id_image = db.Column(db.Integer, primary_key=True)
    url = db.Column(db.Text, nullable=False)
    description = db.Column(db.Text)
    date_prise = db.Column(db.Date)

    nom_auteur = db.Column(db.String(100))
    prenom_auteur = db.Column(db.String(100))
    site_source = db.Column(db.Text)

    id_espece = db.Column(db.Integer, db.ForeignKey("espece.id_espece"), nullable=False)

    #espece = db.relationship(
    #    "Espece",
    #    backref=db.backref(
    #        "images",
    #        cascade="all, delete-orphan",
    #        passive_deletes=True
    #    )
    #)
    espece = db.relationship(
        "Espece",
        backref=db.backref("images", passive_deletes=True)
    )

class Presence(db.Model):
    __tablename__ = "presence"
    id_espece = db.Column(db.Integer, db.ForeignKey("espece.id_espece"), primary_key=True)
    id_pays = db.Column(db.Integer, db.ForeignKey("pays.id_pays"), primary_key=True)

    espece = db.relationship("Espece", back_populates="presences")
    pays = db.relationship("Pays")