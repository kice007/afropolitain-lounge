# AfroPolitain Lounge — landing codée

Source : frame « Landing — AfroPolitain Lounge » (f5TJ4L) de `../afropolitain.pen`, exportée dans `../export/landing.html` (référence des mesures).

```
npm run dev       # http://localhost:5197
npm run build && npm run preview   # http://localhost:4197
node scripts/shots.mjs shots       # captures section par section (Chrome, preview lancé)
node scripts/frames.mjs frames     # images intermédiaires : mosaïque + carrousel
```

Stack : Vite + React 19 + TS + Tailwind 4 + motion + Lenis (défilement doux). Desktop, fluide : 1 unité Tailwind = 1 px de la maquette 1440 (`--u` = largeur / 1440, `w-470`, `fs-52`, `lh-55`…).
Photos : copies JPG des `generated*.png` dans `public/img/photo-N.jpg` (même numéro).

## Règles de mouvement
- Courbes : entrée `cubic-bezier(.23,1,.32,1)`, déplacement à l'écran `cubic-bezier(.77,0,.175,1)`. Jamais d'ease-in.
- Survols et pressions courts (200–300 ms) ; boutons `scale(.97)` à l'appui ; pas de flèche dans les boutons à texte.
- Apparitions une seule fois (`once`) ; `prefers-reduced-motion` respecté (MotionConfig + Lenis coupé + bandeau figé).

## Section par section
| Section | Mouvement |
|---|---|
| Hero (100 % de la hauteur d'écran) | photo qui se pose (zoom arrière 2,8 s) ; menu en cascade ; « L'âme de Grand-Bassam » s'écrit ; titre qui monte ligne par ligne depuis un masque ; au défilement, photo en parallaxe et titre qui s'efface |
| Barre fixe | descend une fois le hero passé (crème, flou d'arrière-plan, bouton Réserver) |
| Bandeau or | annonce qui défile en continu, pause au survol |
| À propos | accroche écrite, titre masqué, paragraphes en cascade ; photo : rideau qui se lève + zoom qui se pose + parallaxe |
| Mosaïque | chaque photo **se dépose** : arrive d'un peu plus haut, tournée, agrandie, ombre large, puis se pose avec un ressort doux ; ordre colonne par colonne, ligne par ligne ; colonnes en parallaxe opposée ; légende manuscrite au survol |
| Vivez l'expérience | filets qui se tracent, lignes en cascade, survol orange ; collage déposé photo par photo + parallaxe à la souris |
| Notre sélection | carrousel : chaque plat devient à son tour la carte principale avec son encart (texte, infos, Découvrir) ; défilement auto 6 s (le point actif se remplit), pause au survol, clic sur une carte voisine, points, flèches, clavier ←/→, glisser |
| Citation | la phrase s'allume mot à mot au défilement ; signature écrite ; chiffres qui comptent |
| Avis | post-it qui tombent un à un ; survol = se redresse ; on peut les attraper, ils reviennent à leur place |
| Événements | cartes qui montent en cascade, photo en rideau, survol = carte qui se soulève + zoom |
| FAQ | accordéon (une question ouverte à la fois), hauteur animée, chevron qui tourne |
| Appel final | le cadre s'ouvre en grand au défilement, la photo se pose |
| Pied de page | lettres d'AFROPOLITAIN qui montent une à une, « Lounge » s'écrit, monogramme qui pivote en place, liens à tiret qui s'allonge |

## Contenus ajoutés (à valider)
- Carrousel : 4 plats en plus des grillades (Poisson braisé & alloco, Brunch du dimanche, Buffet Grill & Chill, Cocktails maison) : textes proposés.
- FAQ : réponses 2 à 10 proposées (seule la 1re existait).
- Liens Facebook / TikTok vides (`#`), boutons « Voir la carte », « Découvrir » et « Réserver » pointent vers le téléphone.

## Mobile (≤ 1023 px)
`src/mobile/MobileApp.tsx`, rendu à la place de la version ordinateur sous 1024 px. Maquette de référence 390 px (1 unité = 1 px de 390, plafonnée à 560 px de large pour les tablettes). Les textes et données viennent des fichiers de sections ordinateur (exports `COLS`, `DISHES`, `AVIS`, `FAQ`…) : modifier un texte une seule fois suffit, sauf les phrases propres au mobile (hero, bandeau, en-têtes).

| Section | Mobile |
|---|---|
| Hero | 100 % de la hauteur, logo + appel + menu, titre 62 px, boutons pleine largeur |
| Menu | burger → panneau brun plein écran qui descend (rideau), liens qui montent un à un, défilement bloqué |
| Barre fixe | logo, appel, menu, après le hero |
| Mosaïque | 2 colonnes décalées, même dépôt photo par photo, parallaxe opposée |
| Expérience | liste avec description sous le titre ; collage réduit, parallaxe au défilement |
| Sélection | carte principale centrée, voisines qui dépassent, on glisse du doigt ; encart en bas de la carte |
| Citation | mot à mot, photo, 3 chiffres côte à côte |
| Avis | rail horizontal de post-it (glisser), chacun tombe en entrant |
| Événements, FAQ, appel final, pied de page | empilés, mêmes animations |

Vérif : `node scripts/mobile.mjs shots-m [largeur] [url]` (serveur de dev sur 5197).
