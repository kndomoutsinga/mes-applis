# Trait par Trait

Mon appli pour apprendre à dessiner, pas à pas, comme une vraie débutante.

En ligne : https://kndomoutsinga.github.io/mes-applis/trait-par-trait/

## Ce qu'il y a dedans

- **27 leçons en 7 chapitres** : le trait, les formes de base, mes premiers dessins, les animaux, lumière et ombre, la perspective, les personnes.
- Chaque leçon montre les étapes une par une : un petit crayon anime le geste, les nouveaux traits sont en couleur, les traits de construction en pointillés bleus.
- **Modèle dessous** : le modèle apparaît en transparence sous ma feuille pour repasser dessus. **Côte à côte** : je dessine seule en regardant le modèle.
- **Échauffements notés** : lignes droites, cercles, suivre une courbe, ovales dans une boîte, avec une note sur 100 à chaque trait.
- **Feuille libre** avec fond uni, carreaux ou points.
- **Outils comme dans Sketchbook** :
  - 10 pinceaux : crayon HB, crayon gras 6B, fusain, stylo à bille, feutre fin, plume calligraphie, marqueur, pinceau doux, aquarelle, aérographe ;
  - 2 gommes (dure et douce), remplissage (pot de peinture), pipette, formes (ligne, rectangle, ovale), symétrie gauche droite ;
  - jusqu'à 10 calques : afficher ou masquer, opacité, monter, descendre, dupliquer, fusionner, renommer ;
  - sélecteur de couleurs complet (teinte, nuance, code couleur), couleurs récentes et palettes (essentiels, peaux, nature, pastels, gris) ;
  - taille et opacité réglables pour chaque pinceau, zoom à deux doigts (ou molette sur PC) ;
  - formes corrigées : je garde le stylet appuyé à la fin d'un trait et il devient une ligne droite, un arc, un cercle, un ovale, un triangle ou un rectangle (comme QuickShape dans Procreate). Je peux encore ajuster la taille sans lever le stylet. Désactivable dans les réglages.
- **Mon carnet** : mes dessins terminés, avec la comparaison entre mon premier et mon dernier dessin.

## Pensé pour un stylet universel

- Le trait s'épaissit quand je vais lentement et s'affine quand je vais vite (pas besoin de capteur de pression).
- Lissage réglable pour corriger les petits tremblements.
- Protection de la paume : les grosses zones de contact sont ignorées.
- Deux doigts posés en même temps = annuler le dernier trait.

## Technique

HTML, CSS et JavaScript sans framework, dans un seul fichier `index.html`. Appli installable (PWA) qui marche hors ligne. Le tracé utilise la bibliothèque perfect-freehand (licence MIT), intégrée au fichier. Polices Fraunces, Nunito et Caveat (licence OFL) incluses dans `fonts/`. La progression est enregistrée dans le navigateur, les dessins du carnet dans IndexedDB.

## Historique des versions

| Version | Date | Ce qui change |
|---|---|---|
| 1.0 | 13/12/2026 | Première version : 27 leçons, échauffements notés, feuille libre, carnet. |
| 2.0 | 14/12/2026 | Calques, 10 pinceaux et 2 gommes, remplissage, pipette, formes, symétrie, sélecteur de couleurs avec palettes, zoom à deux doigts. Le mode « Calque » des leçons s'appelle maintenant « Modèle dessous ». |
| 2.1 | 14/12/2026 | Formes corrigées : maintenir le stylet à la fin d'un trait le redresse en ligne, arc, cercle, ovale, triangle ou rectangle. Réglage pour l'activer ou non. |
