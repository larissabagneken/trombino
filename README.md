# trombino - Système de Design cVitea

Ce projet utilise un système de design personnalisé ("The Legends") basé sur des variables CSS pour supporter les modes sombre (par défaut) et clair.

## Mode Sombre / Mode Clair
Le thème s'adapte automatiquement aux préférences du système, mais peut être forcé en ajoutant la classe `.light-mode` sur l'élément `<body>` ou `:root`.

---

## Classes Utilitaires Génériques

### Mise en Page (Layout)
| Classe | Description |
| :--- | :--- |
| `.container` | Centre le contenu avec une largeur maximale de 1200px. |
| `.section` | Ajoute un padding vertical important (`--spacing-xl`). |
| `.center` | Centrage Flexbox avec un padding vertical de `1rem`. |
| `.flex` | Applique `display: flex`. |
| `.flex-center` | Aligne et centre le contenu horizontalement et verticalement. |
| `.flex-between` | Aligne le contenu avec un espace entre les éléments (`space-between`). |
| `.flex-around` | Aligne le contenu avec un espace réparti autour des éléments (`space-around`). |
| `.grid` | Applique `display: grid` avec un espacement par défaut (`--spacing-md`). |
| `.bento` | Spécifique pour la grille de profils, gère le gap et le padding. |

### En-tête Hero
| Classe | Description |
| :--- | :--- |
| `.heroe` | Grand en-tête avec image de fond et dégradé dynamique. |
| `.hero-content` | Limite la largeur du contenu de l'en-tête (max 800px). |
| `.hero-tag` | Petit label en majuscules (Next-Gen Branding). |
| `.hero-title` | Titre principal d'impact (responsive). |

### Composants & Profils
| Classe | Description |
| :--- | :--- |
| `.bento-item` | Carte de profil interactive (hover effect, overflow hidden). |
| `.covered-photo` | Image en `absolute` qui couvre tout son conteneur parent (`object-fit: cover`). |
| `.media-container` | Conteneur avec fond `bg-card` et bordure. |
| `.btn` | Base pour tous les boutons. |
| `.btn-primary` | Bouton principal (couleur rouge). |
| `.btn-outline` | Bouton secondaire avec effet de flou (Glassmorphism). |
| `.navbar` | Barre de navigation avec espacement optimisé. |
| `.footer` | Pied de page avec fond `bg-card` et bordure supérieure. |

---

## Utilisation

### En HTML Classique
Utilisez l'attribut `class`.

```html
<!-- Exemple de carte profil Bento -->
<div class="media-container bento-item">
    <img src="photo.jpg" class="covered-photo">
    <div class="profile-info">...</div>
</div>
```

### En React / JSX
Utilisez l'attribut `className` au lieu de `class`.

```jsx
const Hero = () => (
  <header className="heroe">
    <div className="container hero-content">
      <span className="hero-tag">Tag</span>
      <h1 className="hero-title">Titre</h1>
    </div>
  </header>
);
```

---

## Variables CSS (Design Tokens)
Vous pouvez réutiliser les jetons de design directement dans votre CSS personnalisé :

```css
.ma-carte-perso {
    background-color: var(--bg-card);
    border-radius: var(--radius-md);
    padding: var(--spacing-md);
    color: var(--text-main);
}
```

---
*Projet développé par l'équipe "The Legends"*
