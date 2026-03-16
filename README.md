Voici le README complet de comment lancer les deux application :

````markdown
# Application Film Aimene Hamidechi

Vous trouvez ci-joint ma solution pour le test d'application de vente de DVDs Back to the Future que j'ai realisé en React.js et Nest.js avec TypeScript.

## Structure du projet

```
movie-shop/
├── back/    # NestJS + TypeScript + SQLite
└── front/   # React + TypeScript (Create React App)
```

---

## Installation

### Backend

```bash
cd back
npm install
```

### Frontend

```bash
cd front
npm install
```

---

## Lancement

### 1. Démarrer le backend

```bash
cd back
npm run start:dev
```

Le serveur démarre sur **http://localhost:7000**  
Le fichier `movie-shop.sqlite` est créé automatiquement à la racine de `back/`.

### 2. Peupler la base de données

```bash
cd back
npm run seed
```

Cela crée :

- La saga **Back to the Future** avec ses 3 films à 15 €
- Les règles de remise (2 films distincts → -10%, 3 films distincts → -20%)
- 1 film hors saga à 20 € (La Chèvre)

### 3. Démarrer le frontend

```bash
cd front
npm start
```

L'application est disponible sur **http://localhost:3000**

## Tests

### Backend

```bash
cd back
npm test
```

Teste le `PricingEngine` avec les 5 exemples de l'énoncé + cas limites.

### Frontend

```bash
cd front
npm test
```

Teste les fonctions de `cart.domain.ts` (addToCart, removeFromCart, etc.)

---

## Visualiser la base de données

Le fichier SQLite se trouve dans `back/bttf-shop.sqlite`.

**Option recommandée** : installe l'extension **SQLite Viewer** dans VS Code, puis clique directement sur le fichier.

**En terminal** :

```bash
sqlite3 back/bttf-shop.sqlite
.tables
SELECT * FROM movies;
.quit
```

---

## Pages de l'application

| URL           | Description                                     |
| ------------- | ----------------------------------------------- |
| `/`           | Catalogue des films, ajout au panier en un clic |
| `/cart`       | Panier avec détail des remises et total         |
| `/backoffice` | Gestion des films, sagas et règles de remise    |

---

## API Endpoints

| Méthode | Route                   | Description                  |
| ------- | ----------------------- | ---------------------------- |
| GET     | /api/movies             | Liste des films              |
| POST    | /api/movies             | Créer un film                |
| PUT     | /api/movies/:id         | Modifier un film             |
| DELETE  | /api/movies/:id         | Supprimer un film            |
| GET     | /api/sagas              | Liste des sagas              |
| POST    | /api/sagas              | Créer une saga               |
| PUT     | /api/sagas/:id          | Modifier une saga            |
| DELETE  | /api/sagas/:id          | Supprimer une saga           |
| GET     | /api/discount-rules     | Liste des règles de remise   |
| POST    | /api/discount-rules     | Créer une règle              |
| PUT     | /api/discount-rules/:id | Modifier une règle           |
| DELETE  | /api/discount-rules/:id | Supprimer une règle          |
| POST    | /api/cart/compute       | Calculer le prix d'un panier |

---
````
