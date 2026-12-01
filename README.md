# FloraDesk — Gestion d'Inventaire & Météo de la Pépinière

Application web conçue pour digitaliser la gestion quotidienne de l'inventaire de la pépinière **FloraDesk** et anticiper l'arrosage selon la météo locale.

---

## Contexte & Objectifs

FloraDesk remplace le suivi papier par une interface web moderne permettant à l'équipe de :
- Charger et consulter l'inventaire des plantes depuis une source JSON locale (`data/plants.json`).
- Effectuer un **CRUD complet** (Ajout, Modification, Suppression) avec alerte visuelle automatique en cas de stock critique (`quantité <= 5`).
- Suivre les **KPIs métier** en temps réel (nombre de références, quantité totale d'unités, valeur totale en **DH**).
- Rechercher, filtrer et trier rapidement les plantes sans rechargement de page.
- Consulter la météo actuelle par ville (ex. *Rabat, Youssoufia, Nador, Safi, Casablanca, Agadir, Marrakech, Meknès…*) via l'API publique **Open-Meteo** (sans clé API) avec conseils d'arrosage.

---

## Axes du Projet (Approche Agile / Sprints)

1. **Sprint 1 — Intégration, UI & Responsive** : HTML5 sémantique, accessibilité (ARIA, contrastes, labels), design adaptatif (Mobile, Tablette, Desktop) et grille de cartes.
2. **Sprint 2 — Logique JavaScript, DOM & CRUD** : Gestion d'état en mémoire (tableau d'objets), rendu dynamique du DOM, validation de formulaire par **Regex**, calcul des KPIs (`reduce`, `filter`) et alertes de stock critique.
3. **Sprint 3 — Asynchronisme, API & Persistance** : Chargement JSON et appels API externes en `async / await` (`fetch`), gestion des états d'interface (*loader*, *empty state*, erreurs via `try / catch`) et persistance (`localStorage`).
4. **Transverse — Versioning & Gestion de Projet** : Workflow Git/GitHub, branches par fonctionnalité et *commits conventionnels* (`feat:`, `fix:`, `style:`, `refactor:`, `docs:`).

---

## Fonctionnalités Attendues

### 1. Tableau de Bord & KPIs Dynamiques
Calculés en temps réel à partir de l'état courant des plantes :
- **Références en stock** : nombre d'espèces/références distinctes.
- **Quantité globale** : somme totale des unités disponibles.
- **Valeur financière totale** : valeur du stock exprimée en **DH** (`quantité × prix unitaire`).

### 2. Widget Météo de la Ferme (Open-Meteo)
- Sélection ou saisie d'une ville avec géocodage et prévisions via l'API publique gratuite **Open-Meteo** (aucune clé API requise).
- Affichage de la **température actuelle**, de la **vitesse du vent** / **précipitations** et d'un **conseil d'entretien** (ex. : *« Risque de pluie : réduire l'arrosage extérieur »* ou *« Forte chaleur : surveiller l'hydratation »*).
- Gestion propre des états : indicateur de chargement (*loader*) et message d'erreur explicite en cas d'échec réseau ou de ville introuvable.

### 3. Gestion de l'Inventaire (CRUD) & Stock Critique
- **Initialisation** : chargement des données initiales depuis `data/plants.json` via `fetch`, puis manipulation en mémoire.
- **Cartes plantes** : affichage réactif dans une grille responsive sans rechargement de page.
- **Alerte stock critique** : badge visuel **« Stock critique »** affiché automatiquement dès que `quantité <= 5`.
- **Ajout** : formulaire accessible validé par **Regex** (*Nom commun*, *Nom scientifique*, *Catégorie*, *Exposition*, *Quantité*, *Prix unitaire (DH)*, *URL image optionnelle*).
- **Modification** : édition d'une plante existante (formulaire pré-rempli ou modale) mettant à jour immédiatement le `state` et le DOM.
- **Suppression** : retrait d'une plante après confirmation préalable.

### 4. Recherche, Filtrage, Tri & États d'Interface
- **Recherche textuelle dynamique** : filtrage instantané par nom commun ou nom scientifique.
- **Filtrage par catégorie** : *Plante d'intérieur*, *Aromatique*, *Arbre fruitier*, *Succulente*, etc.
- **Tri multi-critères** : par nom (`A-Z` / `Z-A`), par prix (`croissant` / `décroissant`) et par quantité en stock.
- **Empty state** : message dédié lorsque l'inventaire est vide ou qu'aucun résultat ne correspond aux critères.

### 5. Fonctionnalités Bonus
- **Persistance `localStorage`** : sauvegarde automatique de l'inventaire modifié et de la dernière ville météo sélectionnée après rechargement.
- **Suivi d'arrosage** : enregistrement/affichage de la dernière date d'arrosage par plante.
- **Module de vente rapide** : décrémentation rapide du stock lors d'une vente avec suivi du chiffre d'affaires (en DH).
- **Export CSV** : téléchargement de l'inventaire courant au format `.csv`.
- **Déploiement en ligne** : publication sur GitHub Pages, Netlify ou Vercel.

---

## Structure du Projet

```text
floradesk/
├── index.html
├── README.md
├── data/
│   └── plants.json
├── css/
│   └── styles.css
└── js/
    ├── main.js
    ├── state.js
    ├── dom.js
    ├── weather.js
    └── validators.js
```

---

## Installation & Lancement en Local

Comme l'application charge un fichier JSON local (`data/plants.json`) via `fetch`, lancez-la via un serveur HTTP local (éviter l'ouverture directe en `file://`).

### Avec VS Code (Live Server)
1. Cloner le dépôt :
   ```bash
   git clone <URL_DU_DEPOT>
   cd floradesk
   ```
2. Ouvrir le dossier dans VS Code et lancer **Live Server** sur `index.html`.

### Avec Python
```bash
python3 -m http.server 5500
```
Puis ouvrir `http://localhost:5500` dans le navigateur.

### Avec Node.js (`serve`)
```bash
npx serve .
```

---

## Conventions Git & Workflow

- Créer une branche par tâche/fonctionnalité (`feat/crud-plants`, `feat/weather-widget`, `fix/stock-kpi`).
- Utiliser des messages de commit conventionnels :
  - `feat: add critical stock badge when quantity <= 5`
  - `fix: handle missing city error in Open-Meteo fetch`
  - `style: make plant cards grid responsive on mobile`
  - `refactor: extract KPI calculation helpers`