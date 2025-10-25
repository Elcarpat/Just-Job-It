# Jobboard JustJobIt

Ce projet est une application **fullstack TypeScript** permettant aux utilisateurs de consulter des offres d’emploi, postuler avec leur CV et lettre de motivation, et aux administrateurs de gérer les entreprises, les offres et les utilisateurs.

---

## Stack technique

### Frontend

- **React + TypeScript**
- **Vite**
- **Axios** pour les appels API
- **SCSS** pour le style (structure modulaire)
- **React Router** pour la navigation
- Gestion de l’authentification via `localStorage`

### Backend

- **Express + TypeScript**
- **Prisma ORM** (base de données SQL)
- **JWT** pour l’authentification
- **bcrypt** pour le hash des mots de passe
- **Multer** pour la gestion des uploads (CV / lettres de motivation)
- **CORS** activé pour la communication front ↔ back

---

## ⚙️ Installation

### Cloner le projet

```bash
git clone <url_du_repo>
cd T-WEB-501-STG_12
```

### Installer les dépendances

Frontend :

```bash
cd frontend
npm install
```

Backend :

```bash
cd backend
npm install
```

---

## Base de données

Initialiser Prisma :

```bash
npx prisma generate
npx prisma migrate deploy
```

Pour visualiser la BDD :

```bash
npx prisma studio
```

---

## Lancement du projet

### Démarrer le backend :

```bash
cd backend
npm run dev
```

> Par défaut sur `http://localhost:3000`

### Démarrer le frontend :

```bash
cd frontend
npm run dev
```

> Par défaut sur `http://localhost:5173`

---

## Comptes & rôles

- **Utilisateur** : peut créer un compte, se connecter et postuler.
- **Admin** : accès à `/admin` pour gérer :
  - Entreprises
  - Offres d’emploi
  - Utilisateurs

---

## Auteurs

Projet développé dans le cadre du module **T-WEB-501 — Epitech Strasbourg**  
**Brice Brettinger**
**Edgar Carpentier-keitzl**
**Théo Mathieu**
