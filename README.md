# *Description*

APi birds 

# *prérequis* 
Installation de python :
https://www.python.org/downloads/

Clone du projet dans un dossier ex: bird 
Git clone : <projet>

# Création d'un virtuel envirennement 
python -m venv .venv

source .venv/bin/activate # (Windows: .venv\Scripts\activate)

# installation des dépendances :
pip install Flask Flask-SQLAlchemy psycopg[binary] python-dotenv flask-cors


# schema api

```
api-birds/
  app.py
  db.py
  models.py
  routes/
    espece.py
    auteur.py
    image.py
  .env
```