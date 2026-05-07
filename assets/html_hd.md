# Documentation de la Structure HTML - cVitea

Cette documentation décrit l'organisation des fichiers HTML et la manière dont les contenus sont orchestrés entre les éléments statiques et dynamiques.

---

## 1. Page d'Accueil (`index.html`)

La page d'accueil est divisée en quatre grandes zones sémantiques :

### Barre de Navigation (`<nav class="navbar">`)
- Contient le logo (`.navbar-brand`) et le bouton de changement de thème (`#theme-toggle`).
- Elle est fixe ou en haut de page pour une navigation constante.

### En-tête Hero (`<header class="heroe">`)
- Présente la vision collective.
- Utilise une structure flexible (`.hero-content`) pour afficher le titre et la description.
- Le fond est géré par CSS avec des dégradés dynamiques (mode sombre/clair).

### Zone de Contenu Principal (`<main>`)
- Contient un conteneur (`.container`) qui limite la largeur.
- **Grille Bento** (`.grid.bento`) : C'est ici que les profils sont injectés dynamiquement par le JavaScript. Elle utilise CSS Grid pour un rendu responsive automatique.

### Pied de Page (`<footer class="footer">`)
- Injecté dynamiquement par `profile_provider.js`.
- Contient les informations de copyright et les liens vers les réseaux sociaux.

---

## 2. Page de Profil (`pages/profile.html`)

Cette page est conçue pour être un gabarit (template) rempli dynamiquement :
- **Structure de base** : Un squelette minimal avec des points d'ancrage (ex: `<span class="profile">`).
- **Orchestration** : Le script `js/profile.js` récupère l'ID du profil et utilise les données de `data.json` pour remplir la page (multimédia, expériences, etc.).

---

## 3. Orchestration des Contenus

Le projet utilise une approche **"Data-Driven"** :

1.  **Fichier Source** : Toutes les informations (noms, photos, vidéos, timestamps) résident dans `data.json`.
2.  **Mise en Page Statique** : Le HTML définit uniquement la structure globale et les conteneurs.
3.  **Injection Dynamique** : 
    - Le JavaScript parcourt les données du JSON.
    - Il crée des éléments HTML (`createElement`) à la volée.
    - Il leur applique les classes du Système de Design (`media-container`, `btn`, etc.).
    - Il les injecte dans les nœuds parents (`.bento`, `.footer`).

---

## 4. Classes de Style Clés

| Sélecteur | Usage |
| :--- | :--- |
| `.container` | Assure l'alignement et les marges latérales. |
| `.heroe` | Gère le fond visuel et l'espacement du haut. |
| `.grid.bento` | Orchestre la disposition des cartes de profil. |
| `.media-container` | Style standard pour toute boîte contenant du média ou du contenu important. |
