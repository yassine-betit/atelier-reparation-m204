# AtelierPro — Gestion d’atelier de réparation

## 1. Le projet en trois lignes
Application web front-end (React, Redux Toolkit, React Router v6, Bootstrap) permettant de suivre les clients, appareils, interventions et pièces d’un atelier de réparation.

## 2. Captures d’écran
- [À insérer] Tableau de bord KPI
- [À insérer] Liste des interventions avec recherche + 2 filtres dans l’URL
- [À insérer] Écran d’erreur serveur arrêté

## 3. Installation
- Prérequis : Node.js >= 18, npm >= 9
- Dépendances : `npm install`
- Configuration : copier `.env.example` en `.env` et renseigner `VITE_API_URL` (MockAPI)
- Lancement : `npm run dev`
- Tests : `npm test`

## 4. Comptes de test
- **ADMIN** : `admin@atelier.ma` / `123`
- **TECHNICIEN** : `tech@atelier.ma` / `123`

## 5. Fonctionnalités réalisées
- Authentification et protection des routes par rôle (`ADMIN` / `TECHNICIEN`)
- CRUD sur `interventions` et `clients`
- Règles métier bloquantes avec messages clairs
- Recherche + 2 filtres combinables synchronisés dans l’URL
- Tableau de bord avec 4 KPI calculés via `createSelector`
- Gestion des 4 états (chargement, erreur, vide, rempli)

## 6. Fonctionnalités non réalisées
- Export PDF des devis (hors périmètre initial).

## 7. Bugs connus
- Authentification simulée côté client pour la démo MockAPI.

## 8. Architecture
Voir le dossier `src/`.

## 9. Qui a fait quoi
- À compléter par le binôme.
