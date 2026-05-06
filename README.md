# Documentation du Système de Design cVitea

Ce projet utilise un système de design personnalisé basé sur des variables CSS pour supporter les modes sombre (par défaut) et clair.

## Mode Sombre / Mode Clair
Le thème s'adapte automatiquement aux préférences du système, mais peut être forcé en ajoutant la classe `.light-mode` sur l'élément `<body>` ou `:root`.

---

## Classes Utilitaires

### Mise en Page (Layout)
| Classe | Description |
| :--- | :--- |
| `.container` | Centre le contenu avec une largeur maximale de 1200px. |
| `.section` | Ajoute un padding vertical important (`--spacing-xl`). |
| `.flex` | Applique `display: flex`. |
| `.flex-center` | Aligne et centre le contenu horizontalement et verticalement. |
| `.flex-between` | Aligne le contenu avec un espace entre les éléments (`space-between`). |
| `.grid` | Applique `display: grid` avec un espacement par défaut (`--spacing-md`). |

### Typographie
| Classe | Description |
| :--- | :--- |
| `.hero-title` | Titre principal de grande taille (responsive via clamp). |
| `.text-p` / `.paragraph` | Paragraphe avec une taille optimisée et une couleur atténuée. |
| `.link` | Lien stylisé avec un effet de survol de la couleur primaire. |

### Composants
| Classe | Description |
| :--- | :--- |
| `.navbar` | Conteneur principal de la barre de navigation. |
| `.navbar-brand` | Logo ou nom de la marque dans la navbar. |
| `.nav-menu` | Liste des liens de navigation. |
| `.nav-link` | Lien individuel dans la navbar (supporte `.active`). |
| `.btn` | Base pour tous les boutons. |
| `.btn-primary` | Bouton principal (rouge par défaut). |
| `.btn-outline` | Bouton avec bordure et effet de verre. |
| `.media-container` | Conteneur stylisé pour les vidéos et audios (carte avec fond et bordure). |

---

## Utilisation

### En HTML Classique
Utilisez l'attribut `class`.

```html
<!-- Exemple de bouton primaire -->
<button class="btn btn-primary">Cliquez ici</button>

<!-- Exemple de container avec flex -->
<div class="container flex-between">
    <h1>Titre</h1>
    <p class="text-p">Texte descriptif</p>
</div>
```

### En React / JSX
Utilisez l'attribut `className` au lieu de `class`.

```jsx
// Exemple de composant Bouton
const MyButton = () => {
  return (
    <button className="btn btn-primary">
      Cliquez ici
    </button>
  );
};

// Exemple de mise en page complexe
const Header = () => {
  return (
    <header className="container heroe">
      <h1 className="hero-title">Bienvenue</h1>
      <div className="flex-center">
        <p className="text-p">Sous-titre stylisé</p>
      </div>
    </header>
  );
};
```

---

## Variables CSS
Vous pouvez réutiliser les jetons de design (design tokens) directement dans votre CSS personnalisé :

```css
.ma-carte-perso {
    background-color: var(--bg-card);
    border-radius: var(--radius-md);
    padding: var(--spacing-md);
    color: var(--text-main);
}
```
# trombino
