# Carte du ciel

Générateur de carte des étoiles : choisis une date, une heure et un lieu, la page dessine le ciel tel qu'il était à ce moment-là, puis l'exporte en PNG (format affiche 1200×1600).

## Utilisation

Ouvre `index.html` dans un navigateur. Aucune dépendance, aucun build.

- 60+ étoiles parmi les plus brillantes (catalogue J2000)
- Constellations : Orion, Grande Ourse, Cassiopée, Cygne, Pégase, Lion, Croix du Sud…
- Villes prédéfinies ou coordonnées libres
- Noms d'étoiles affichables, titre personnalisable

## Comment ça marche

`astro.js` convertit les coordonnées équatoriales (ascension droite, déclinaison) en coordonnées horizontales (altitude, azimut) grâce au temps sidéral local. Les étoiles au-dessus de l'horizon sont ensuite projetées sur un disque centré sur le zénith (projection azimutale équidistante), nord en haut et est à gauche, comme quand on regarde le ciel.

```bash
node test.js   # vérifie quelques positions connues
```

## Licence

MIT
