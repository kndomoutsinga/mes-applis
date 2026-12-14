# Mes applis de révision

Trois petites applications web que j'utilise pour apprendre et réviser au quotidien, surtout dans les transports.
Elles fonctionnent sur ordinateur, tablette et téléphone, et aussi **sans connexion** une fois ouvertes une première fois.

| Appli | À quoi elle me sert |
|---|---|
| [English Pas à Pas](english-pas-a-pas/) | Reprendre l'anglais depuis les bases : vocabulaire avec le son, dialogues, grammaire expliquée en français, exercices et badges. |
| [Tech Révision](tech-revision/) | Garder la main sur les technos que j'utilise ou que je croise dans les offres : fiches mémo, quiz, code à compléter, défis de code et mini-jeux. |
| [Trait par Trait](trait-par-trait/) | Apprendre à dessiner pas à pas : 27 leçons animées, échauffements notés, feuille libre avec calques, pinceaux et couleurs, et un carnet pour garder mes dessins. |

## Comment je les utilise sur mon iPhone
1. J'ouvre le lien de l'appli dans Safari.
2. Partager, puis « Sur l'écran d'accueil ».
3. Elle s'ouvre ensuite comme une vraie appli, même en mode avion.

## Technique
- HTML, CSS et JavaScript, sans framework ni dépendance (Trait par Trait intègre la petite bibliothèque perfect-freehand, licence MIT, pour le tracé).
- Un service worker met les fichiers en cache pour le mode hors ligne.
- La progression est enregistrée dans le navigateur (localStorage, et IndexedDB pour les dessins de Trait par Trait).
