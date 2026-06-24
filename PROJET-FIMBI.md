# Fimbi Landing Page - Resume du projet

## Presentation

**Fimbi** est une application communautaire 100% feminine. La landing page sert a presenter l'app et collecter des inscriptions beta. Tout le contenu est redige dans un ton chaleureux, humain et sororal -- en francais.

---

## Stack technique

| Technologie | Version |
|---|---|
| Next.js (App Router) | 16.2.9 |
| React | 19.2.4 |
| Tailwind CSS | v4 (config CSS, pas de `tailwind.config.ts`) |
| TypeScript | ^5 |

**Polices** : Comfortaa (titres) + Sofia Sans (corps) via `next/font/google`

---

## Palette de couleurs

| Nom | Code | Usage |
|---|---|---|
| Primary | `#FF7B3A` | Boutons, accents, CTA |
| Primary Dark | `#E5652B` | Hover sur primary |
| Secondary | `#FFA0B8` | Badges, icones secondaires |
| Secondary Dark | `#E88AA2` | Hover sur secondary |
| Accent | `#FFD166` | Etoiles, highlights |
| Cream | `#FFF4E6` | Background principal |
| Cream Dark | `#FFE8CC` | Background sections alternees |
| Foreground | `#2D2D2D` | Texte |

Les couleurs sont definies dans `app/globals.css` via un bloc `@theme inline` (Tailwind v4).

---

## Arborescence du projet

```
app/
  globals.css           -- Theme Tailwind v4, couleurs, polices
  layout.tsx            -- Layout racine (lang="fr", fonts, metadata SEO)
  page.tsx              -- Page principale avec toutes les sections
  components/
    PhoneMockup.tsx     -- Mockup telephone simulant le feed de l'app (server component)
    BetaSignupForm.tsx  -- Formulaire d'inscription beta avec useState (client component)
    FaqAccordion.tsx    -- FAQ flottante en panneau lateral (client component)
public/
  assets/images/
    Logo fimbi.png      -- Logo (espace dans le nom, utiliser Logo%20fimbi.png en code)
```

---

## Sections de la page

### 1. Navbar (sticky)
- Logo Fimbi + nom
- Bouton CTA "Je veux ma place" qui renvoie vers la section beta

### 2. Hero
- Badge : "Un espace entre nous, rien que pour nous"
- Titre : "Retrouve ton cercle, celui qui te comprend vraiment."
- Paragraphe d'accroche
- Deux boutons : "Rejoins-nous" (primary) et "Comment ca marche ?" (outline)
- Mockup telephone a droite (`PhoneMockup`)
- Effets decoratifs : blobs flous en secondary/accent

### 3. Fonctionnalites (3 cartes)
- **Parle de tout, sans tabou** -- Forums de discussion
- **Sors de chez toi, on t'attend** -- Radar d'activites geolocalisees
- **Ici, on sait a qui on parle** -- Verification d'identite (selfie + piece d'identite)

### 4. Social Proof (3 temoignages)
- Amina K. (Paris) -- accueil chaleureux
- Sophie L. (Lyon) -- groupe yoga via le radar
- Fatou D. (Bordeaux) -- confiance grace a la verification
- Chaque carte avec 5 etoiles dorees

### 5. Inscription Beta (`BetaSignupForm`)
- Champs : prenom + email
- Bouton : "Je reserve ma place"
- Etat soumis : "Yes {prenom}, t'es dedans !"
- Mention rassurante : "Pas de spam, on est entre nous."

### 6. Footer
- Logo + nom Fimbi
- Copyright 2025 (annee en dur pour eviter mismatch SSR/client)

### 7. FAQ Flottante (`FloatingFaq`)
- Bouton rond fixe en bas a droite (z-40)
- Panneau coulissant depuis la droite avec backdrop
- 4 questions/reponses en accordeon :
  - Verification 100% entre femmes
  - Gratuite de l'app
  - Fonctionnement du radar
  - Securite des donnees (RGPD)

---

## Composants

### PhoneMockup (server component)
- Simule un ecran de telephone avec le feed Fimbi
- Deux posts : Claire D. (bien-etre) et Nadia R. (yoga)
- Navigation basse : Accueil, Forums, Radar, Profil
- Barre systeme Android en bas
- Utilise des emojis comme elements UI du mockup (intentionnel)

### BetaSignupForm (client component)
- `useState` pour firstName, email, submitted
- Validation HTML native (required, type="email")
- Affiche un message de confirmation apres soumission

### FloatingFaq (client component)
- `useState` pour isOpen (panneau) et openIndex (accordeon)
- Animation via `grid-rows-[1fr]` / `grid-rows-[0fr]`
- Backdrop en rendu conditionnel (`{isOpen && ...}`)

---

## Configuration Tailwind v4

Pas de fichier `tailwind.config.ts`. Tout est dans `app/globals.css` :

```css
@import "tailwindcss";

@theme inline {
  --color-primary: #FF7B3A;
  --color-primary-dark: #E5652B;
  --color-secondary: #FFA0B8;
  --color-secondary-dark: #E88AA2;
  --color-accent: #FFD166;
  --color-cream: #FFF4E6;
  --color-cream-dark: #FFE8CC;
  --color-white: #FFFFFF;
  --font-heading: var(--font-comfortaa);
  --font-body: var(--font-sofia-sans);
}
```

---

## Git

| Info | Valeur |
|---|---|
| Branche | `main` |
| Remote | `origin` -> `https://github.com/Mathieuakoubia/fimbi_landing_page.git` |
| Dernier commit | `41b1a1f` - changement de la phrase d'accroche |

### Historique
```
41b1a1f changement de la phrase d'accroche
16592ac fimbi_landing_page
42d95fd Initial commit from Create Next App
```

---

## Points d'attention

- **Nom du logo** : contient un espace (`Logo fimbi.png`), toujours utiliser `Logo%20fimbi.png` dans le code
- **Annee du footer** : en dur (2025) pour eviter le mismatch hydration SSR/client
- **Tailwind v4** : pas de `tailwind.config.ts`, tout passe par `@theme inline` dans le CSS
- **Ton editorial** : chaleureux, sororal, humain -- jamais de ton IA ou corporate
- **AGENTS.md** : rappelle de lire les docs Next.js dans `node_modules/next/dist/docs/` avant d'ecrire du code (APIs potentiellement differentes)
- **Dev server** : `npm run dev` sur `http://localhost:3000` (tuer les process node si port occupe)
