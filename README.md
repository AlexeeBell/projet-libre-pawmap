# projet-libre-pawmap

## Auteurs
-DIOA06530008, Dion, Anne-Katrine 
<br>
-BELA24600100, Belley-Guimond, Alexandrine

# 🐾 Pawmap

**Pawmap** est une application web interactive permettant de découvrir et de partager des lieux publics et des commerces qui acceptent les chiens d'assistance et/ou les chiens de famille.

Le projet vise à faciliter les déplacements des propriétaires de chiens en leur donnant accès à une carte collaborative qui répertorie les établissements selon leurs catégories et leurs conditions d'accès.


---

## Fonctionnalités

### 1. Cartographie interactive
- Affichage d'une carte interactive à l'aide de Leaflet.
- Utilisation des cartes OpenStreetMap.
- Affichage des lieux enregistrés sous forme de marqueurs géographiques.
- Consultation des informations associées à chaque lieu dans une fenêtre contextuelle (popup).

### 2. Gestion des lieux
- Ajout de nouveaux lieux directement sur la carte.
- Sélection de l'emplacement en cliquant sur la carte.
- Attribution d'un nom et d'une catégorie au lieu.
- Définition des conditions d'accès pour les chiens.
- Ajout d'une description complémentaire.
- Enregistrement des lieux dans la base de données Supabase.
- Suppression des lieux par leur utilisateur propriétaire.

Les catégories disponibles sont :
- Commerce
- Restaurant
- Parc
- Lieu public
- Autre

Les conditions d'accès proposées sont :
- Intérieur autorisé
- Extérieur seulement
- Terrasse seulement

### 3. Authentification des utilisateurs
- Création d'un compte utilisateur.
- Connexion avec une adresse courriel et un mot de passe.
- Déconnexion du compte.
- Gestion des sessions avec Supabase Auth.
- Accès à la carte sans compte utilisateur.
- Restriction de l'ajout de lieux aux utilisateurs connectés.

### 4. Gestion des contributions
- Association des lieux à leur utilisateur créateur.
- Identification du propriétaire d'un lieu grâce à son identifiant utilisateur.
- Possibilité de supprimer ses propres contributions.

---

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure des pages et formulaires |
| CSS3 | Mise en page et présentation visuelle |
| JavaScript | Logique applicative et interactions |
| Leaflet.js 1.9.4 | Affichage et gestion de la carte interactive |
| OpenStreetMap | Fournisseur des données cartographiques |
| Supabase | Backend, base de données et authentification |
| PostgreSQL | Système de gestion de la base de données utilisé par Supabase |
| Git | Gestion du versionnement |
| GitHub | Hébergement du code et collaboration |
| GitHub Pages | Déploiement de l'application web |

### Bibliothèques externes

Les bibliothèques sont chargées directement dans les pages HTML :

- Leaflet : `https://unpkg.com/leaflet@1.9.4/dist/leaflet.js`
- Supabase JavaScript Client : `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`

---

## Structure du projet

L'organisation actuelle du repository est la suivante :

```text
projet-libre-pawmap/
│
├── .vs/
│   └── Fichiers de configuration de l'environnement de développement
│
├── assets/
│   └── js/
│       └── map.js
│
├── index.html
├── index.css
├── index.js
│
├── map.html
├── map.css
│
├── auth.js
├── spclient.js
│
├── script.js
├── supabase.js
│
├── .gitattributes
└── README.md
```

### Description des fichiers

| Fichier | Responsabilité |
|---|---|
| `index.html` | Page d'accueil contenant les formulaires de connexion et d'inscription. |
| `index.css` | Styles de la page d'accueil et des formulaires. |
| `index.js` | Validation des informations et gestion des formulaires d'authentification. |
| `map.html` | Structure HTML de la page contenant la carte interactive. |
| `map.css` | Styles de la carte et de ses composants. |
| `assets/js/map.js` | Logique principale de la carte, gestion des marqueurs et opérations sur les lieux. |
| `auth.js` | Fonctions centralisées pour la connexion, l'inscription, la déconnexion et la gestion des sessions. |
| `spclient.js` | Initialisation du client Supabase utilisé par l'application. |
| `script.js` | Script JavaScript complémentaire présent dans le repository. |
| `supabase.js` | Fichier complémentaire d'initialisation de Supabase. |
| `.gitattributes` | Configuration des attributs Git. |
| `.vs/` | Fichiers associés à l'environnement de développement Visual Studio. |

---

## 🏗️ Architecture de l'application

Pawmap utilise une architecture web client-serveur dans laquelle le navigateur communique directement avec les services Supabase.

L'application est divisée en deux interfaces principales :

### 1. Interface d'authentification

La page `index.html` permet aux utilisateurs de créer un compte ou de se connecter.

Le fichier `index.js` récupère et valide les informations saisies avant de transmettre les requêtes au module `auth.js`.

Le module `auth.js` communique ensuite avec Supabase Auth pour effectuer les opérations d'authentification.

Une fois la connexion établie, l'utilisateur est redirigé vers `map.html`.

### 2. Interface cartographique

La page `map.html` affiche la carte interactive et les outils de gestion des lieux.

Le fichier `assets/js/map.js` prend en charge :
- L'initialisation de la carte.
- L'affichage des marqueurs.
- Le chargement des lieux depuis Supabase.
- L'ajout de nouveaux lieux.
- La suppression des lieux appartenant à l'utilisateur connecté.
- La vérification de l'état de connexion.

### Schéma général de l'architecture

```text
                 UTILISATEUR
                      |
                      v
              APPLICATION WEB
                      |
           +----------+----------+
           |                     |
           v                     v
      index.html              map.html
           |                     |
        index.js             assets/js/map.js
           |                     |
           v                     v
        auth.js <----------> auth.js
           |                     |
           +----------+----------+
                      |
                      v
                 spclient.js
                      |
                      v
                   SUPABASE
                      |
           +----------+----------+
           |                     |
           v                     v
       Supabase Auth        PostgreSQL
       Utilisateurs         Table lieux
```

---

## Base de données

Pawmap utilise **Supabase**, une plateforme backend reposant sur PostgreSQL.

La base de données permet de conserver les lieux ajoutés par les utilisateurs et de les récupérer lors du chargement de la carte.

### Table `lieux`

La table principale utilisée par l'application est `lieux`.

Elle contient les informations nécessaires à l'identification, à la localisation et à la description des établissements.

| Champ | Description |
|---|---|
| `id` | Identifiant unique du lieu. |
| `nom` | Nom du commerce ou de l'établissement. |
| `categorie` | Catégorie du lieu (commerce, restaurant, parc, etc.). |
| `condition` | Conditions d'accès pour les chiens. |
| `description` | Informations complémentaires sur le lieu. |
| `latitude` | Coordonnée géographique de latitude. |
| `longitude` | Coordonnée géographique de longitude. |
| `user_id` | Identifiant de l'utilisateur ayant ajouté le lieu. |

### Fonctionnement des données

**Ajout d'un lieu**

Lorsqu'un utilisateur connecté ajoute un lieu :

1. Il active le mode d'ajout.
2. Il sélectionne un emplacement sur la carte.
3. Il remplit le formulaire.
4. Les informations sont transmises à Supabase.
5. Un nouvel enregistrement est créé dans la table `lieux`.

**Chargement des lieux**

Au chargement de la carte, l'application récupère les enregistrements de la table `lieux`.

Chaque enregistrement est ensuite représenté par un marqueur Leaflet positionné à partir de ses coordonnées géographiques.

**Suppression d'un lieu**

L'application compare le `user_id` du lieu avec l'identifiant de l'utilisateur connecté.

Le bouton de suppression est affiché uniquement pour le propriétaire du lieu. La suppression est ensuite effectuée dans Supabase.

### Authentification et données utilisateur

Supabase Auth est utilisé pour gérer les comptes et les sessions.

Lors de l'inscription, le nom d'utilisateur est transmis sous forme de métadonnée `username`.

Les informations d'authentification sont gérées séparément des enregistrements de la table `lieux`.

**Note :** Les types SQL exacts, les contraintes, les clés étrangères et les politiques de sécurité Row Level Security (RLS) doivent être vérifiés dans le tableau de bord Supabase. Le présent document décrit les champs et les opérations visibles dans le code de l'application.

---

## Architecture Git

Le projet est hébergé sur GitHub et utilise Git pour le contrôle de version.

### Organisation du repository

- **Repository :** `projet-libre-pawmap`
- **Branche principale observée :** `main`
- **Nombre de commits recensés :** 67
- **Plateforme d'hébergement :** GitHub
- **Déploiement :** GitHub Pages

### Gestion du versionnement

Git permet de conserver l'historique des modifications apportées au projet.

Les commits permettent notamment de :
- Conserver les différentes versions du code.
- Suivre l'évolution des fonctionnalités.
- Identifier les modifications effectuées.
- Faciliter le travail collaboratif entre les auteures.

La branche `main` contient la version principale du projet.

Aucun processus particulier de Pull Requests ou de branches de développement n'est documenté ici : l'organisation décrite correspond aux informations visibles dans le repository.

---

## Installation et configuration

### Prérequis

- Un navigateur web récent.
- Git.
- Un éditeur de code (Visual Studio Code, par exemple).
- Un projet Supabase configuré.

### 1. Cloner le repository

```bash
git clone https://github.com/AlexeeBell/projet-libre-pawmap.git
```

### 2. Accéder au dossier

```bash
cd projet-libre-pawmap
```

### 3. Configurer Supabase

Créer ou utiliser un projet Supabase.

Dans le fichier `spclient.js`, configurer les informations de connexion du projet :

```javascript
const SUPABASE_URL = "VOTRE_URL_SUPABASE";

const SUPABASE_PUBLISHABLE_KEY = "VOTRE_CLE_PUBLIQUE";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
```

La table `lieux` doit être créée dans PostgreSQL avec les champs nécessaires au fonctionnement de l'application.

Il faut également configurer les permissions d'accès à la base de données, notamment les politiques RLS adaptées à l'ajout, à la consultation et à la suppression des lieux.

### 4. Lancer l'application

L'application peut être lancée localement avec un serveur web, par exemple l'extension Live Server de Visual Studio Code.

Il suffit ensuite d'ouvrir `index.html` dans le navigateur.

---

Repository : [AlexeeBell/projet-libre-pawmap](https://github.com/AlexeeBell/projet-libre-pawmap)

---

*Pawmap – Faciliter les sorties et les déplacements avec nos compagnons à quatre pattes. 🐾*


<img width="605" height="195" alt="Pawmap" src="https://github.com/user-attachments/assets/6f64361f-b6c3-4485-800a-e6f61f443b8f" />

<img width="1920" height="1080" alt="Untitled Design" src="https://github.com/user-attachments/assets/a51a9a54-aba7-4ba4-b566-04123d8f2a77" />
