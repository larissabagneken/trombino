# Documentation de la Structure JavaScript - cVitea

Ce projet utilise une architecture modulaire basée sur les modules ES6. Chaque fichier a une responsabilité précise pour la gestion du trombinoscope et des profils individuels.

---

## 1. Fichiers et Responsabilités

### `js/routes.js` (Le Routeur ou celui qui cree et gere les chemins en fonctions des cliques)
Gère la navigation entre la page d'accueil (`index.html`) et la page de détails (`profile.html`). Il utilise le `localStorage` pour passer les données d'une page à une autre. la navigation inverse n'etant pas necessaire à prendre en main.

### `js/profile_provider.js` (Le Générateur d'Accueil)
Script principal de `index.html`. Il charge les données depuis `data.json`, génère les cartes de profil dynamiquement et injecte le footer.
ceci permet que si on veut ajouter un profile , au lieu de modifier le code html , on remplit juste le fichier json et le nouveau profile est ajouté automatiquement

### `js/profile.js` (Le Gestionnaire de Profil)
Script principal de `pages/profile.html`. Il récupère l'ID du profil sélectionné et gère les interactions multimédias.

ici je me suis plus concentré sur le fait de pouvoir poser la base pour que le reste de l'equipe puisse continuer dessus sans trop de difficultes . j'ai ajoute la fonction de synchronisation multimedias qui est detaillée plus bas et juste l'affichag du nom du profile sur lequel on a cliques 

---

## 2. Référence des Fonctions

### Module `routes.js`

#### `openProfile(id, element)`
Prépare et exécute la navigation vers un profil.
- **id** (string) : L'identifiant unique du profil.
- **element** (HTMLElement) : L'élément cliqué pour appliquer l'animation.
- **Usage** : `openProfile('joe', cardElement);`
 bon l'aanimation c'est pas trop ça donc si vous pouvez upgrade, merci d'avance 

#### `getProfileId()`
Récupère l'ID du profil stocké dans le `localStorage`. Redirige vers l'accueil si aucun ID n'est trouvé.
- **Retourne** : string (ID du profil).
- **Usage** : `const id = getProfileId();`

---

### Module `profile.js`

#### `syncMediaToSection(timestamp)`
Synchronise la lecture de la vidéo et de l'audio à un moment précis.
- **timestamp** (number) : Le temps en secondes.
- **Usage** : `syncMediaToSection(120); // Saute à 2 minutes`
- dedans il y a aussi quelques viariables utiles . quand on selectionne un profile , ce qui se passe c'est que dans **`profile_provider.js`** on ajoute dans le localStorage deux variables : `active_profile` et `active_profile_id` . ensuite , la fonction **`getProfileId()`** dans `routes.js` seras tilise dans `profile.js` pour charger tout le profile ( infos personnels, infos sur le cv, medias qui seronts definis dans le fichiers json ....) et seras stoques dans **`active_profile`** . cet object  peut etre manipuler comme n'importe quelle object js .... 

---

## 3. Flux de Données

1. **Chargement** : `profile_provider.js` importe `data.json`.
2. **Action** : L'utilisateur clique sur une carte. `profile_provider.js` appelle `openProfile(id, card)`.
3. **Stockage** : `openProfile` enregistre l'ID dans `localStorage` sous la clé `selectedProfileId`.
4. **Transition** : Une animation `.profile-opening` est appliquée, suivie d'une redirection après 400ms.
5. **Récupération** : Sur `profile.html`, `profile.js` appelle `getProfileId()` pour savoir quel profil afficher.

---

## 4. Exemple d'implémentation d'une section cliquable

Pour lier un bouton à un moment de la vidéo dans `profile.html` :

```javascript
import { syncMediaToSection } from '../js/profile.js';

const btnPro = document.querySelector('#btn-profession');
btnPro.addEventListener('click', () => {
    syncMediaToSection(45); // La section commence à 45s
});
```
