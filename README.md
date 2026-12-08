# Calque V1.3

Relecture et annotation de plans et de documents PDF sur tablette (E-ink et écran classique), sans impression.

**Ouvrir l'application :** https://txomin-c.github.io/Calque/ (après activation de GitHub Pages)

## Installer sur une tablette
- **Android / BOOX (Chrome)** : ouvrir l'adresse, puis toucher « Installer l'application » (ou menu ⋮ → Installer l'application).
- **iPad (Safari)** : bouton Partager → « Sur l'écran d'accueil ».

L'application fonctionne ensuite hors ligne. Les documents et les annotations restent uniquement sur la tablette : ce dépôt ne contient que le code de l'application.

## Contenu
| Fichier | Rôle |
|---|---|
| `index.html` | Application complète (moteur PDF pdf.js et pdf-lib intégrés) |
| `manifest.webmanifest` | Nom, icônes, installation, partage de fichiers vers Calque |
| `sw.js` | Fonctionnement hors ligne et réception des fichiers partagés |
| `icon-*.png` | Icônes de l'application |
| `.nojekyll` | Publication des fichiers tels quels par GitHub Pages |

## Version 1.3 (navigateurs de liseuses)
- **Textes dessinés comme des tracés vectoriels** : ils ne dépendent plus du chargement de polices du navigateur, qui échoue sans erreur sur certains navigateurs (ex. navigateur intégré BOOX) et faisait disparaître tous les textes des plans.
- Traits colorés plus foncés en mode E-ink (les couleurs vives des traits fins sont presque invisibles sur écran couleur E-ink).
- Mise à jour garantie au lancement dès qu'il y a du réseau ; numéro de version affiché sur l'accueil.

## Version 1.2 (lisibilité E-ink)
- **Contraste renforcé** en mode E-ink (activé par défaut, menu ⋯ pour le désactiver) : les traits fins et colorés des plans CAO restent visibles même dans les modes de rafraîchissement rapides de l'écran, quasi noir et blanc.

## Version 1.1 (correctifs)
- Réparation automatique des PDF mal réenregistrés par une autre application (ex. annotations NeoReader sur BOOX) : toutes les annotations sont de nouveau affichées.
- Rendu des plans sans accélération GPU du canvas (plus fiable sur tablettes Android / E-ink).
- Le fond d'une page lourde n'est plus interrompu par les petits déplacements.
- Erreurs d'affichage signalées et écran « Diagnostic » (menu ⋯) à copier.

## Fonctions de la V1
Stylo, surligneur accroché au texte, gomme (y compris le bout gomme du stylet), lasso, formes (ligne, flèche, rectangle, ellipse, nuage de révision), cotes étalonnées, remarques numérotées avec statut, tampons (VALIDÉ, À CORRIGER, POUR INFO, REFUSÉ), zoom à deux doigts et double-tap, mode E-ink, export PDF annoté avec récapitulatif des remarques.

Bibliothèques intégrées : [pdf.js](https://github.com/mozilla/pdf.js) 6.2.108 (Apache 2.0) et [pdf-lib](https://github.com/Hopding/pdf-lib) 1.17.1 (MIT).
