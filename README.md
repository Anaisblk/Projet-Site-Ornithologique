# 🐦 Projet Site Ornithologique

Application web permettant d'explorer des espèces d'oiseaux avec détection d'image, base de données taxonomique et interface web.

## Stack technique

**Frontend**

- React
- Vite
- pnpm

**Backend**

- Flask
- SQLAlchemy
- Flask-CORS

**Base de données**

- PostgreSQL

---

# 📁 Structure du projet

```
PROJET-SITE-ORNITHOLOGIQUE
│
├─ api-birds
│   ├─ routes
│   ├─ uploads
│   ├─ sql
│   │   ├─ 01_schema.sql
│   │   └─ 02_data.sql
│   │
│   ├─ app.py
│   ├─ db.py
│   └─ models.py
│
└─ frontend-birds
    ├─ public
    ├─ src
    └─ eslint.config.js
    ├─ index.html
    └─ package.json
    ├─ pnpm-lock.json
    └─ vite.config.js
```

---

# ⚙️ Prérequis

Installer les outils suivants :

- **Git**
- **Node.js (18+)**
- **pnpm**
- **Python 3.10+**
- **PostgreSQL**

---

# 📦 Installation du projet

## 1️⃣ Cloner le projet

```
git clone https://github.com/Anaisblk/Projet-Site-Ornithologique.git
cd Projet-Site-Ornithologique
```

---

# 🗄️ Configuration de la base de données

## Créer la base

```
createdb birds
```

ou dans PostgreSQL :

```
CREATE DATABASE birds;
```

---

## Importer le schéma

```
psql -U postgres -d birds -f api-birds/sql/01_schema.sql
```

---

## Importer les données initiales

```
psql -U postgres -d birds -f api-birds/sql/02_data.sql
```

---

# 🐍 Installation du backend (Flask)

Aller dans le dossier backend :

```
cd api-birds
```

Créer un environnement virtuel :

```
python -m venv .venv
```

Activer l'environnement :

### Linux / Mac

```
source .venv/bin/activate
```

### Windows

```
.venv\Scripts\activate
```

Installer les dépendances :

```
pip install -r requirements.txt
```

---

## Variables d'environnement

Créer un fichier `.env` dans `api-birds` :

```
DATABASE_URL=postgresql+psycopg2://postgres:password@localhost:5432/birds
```

Remplacer :

- `postgres`
- `password`

par vos identifiants PostgreSQL.

---

## Lancer l'API

```
python app.py
```

API disponible sur :

```
http://127.0.0.1:5000
```

Test rapide :

```
http://127.0.0.1:5000/api/health
```

---

# ⚛️ Installation du frontend (React)

Aller dans le dossier frontend :

```
cd frontend-birds
```

Installer les dépendances :

```
pnpm install
```

Créer un fichier `.env` dans `frontend-birds` :

```
VITE_API_BASE_URL=http://127.0.0.1:5000/api
```

Lancer le serveur de développement :

```
pnpm dev
```

Frontend disponible sur :

```
http://localhost:5173
```

---

# 🖼 Upload d'images

Endpoint backend :

```
POST /api/uploads
```

Les images sont stockées dans :

```
api-birds/uploads
```

et accessibles via :

```
http://127.0.0.1:5000/uploads/<filename>
```

---

# 🧪 Vérification rapide

Une installation correcte doit permettre :

1. Base PostgreSQL créée
2. Backend lancé (`python app.py`)
3. Frontend lancé (`pnpm dev`)
4. Endpoint disponible :

```
/api/health
```

---

# 📜 Licence

Projet réalisé par Anais BELKESSAM dans un cadre éducatif.
