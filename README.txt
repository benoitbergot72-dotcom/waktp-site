WAKTP — VERSION AMÉLIORÉE DU SITE

FICHIERS PRINCIPAUX
- index.html : structure et textes du site
- styles.css : identité visuelle, responsive et transitions
- script.js : défilement synchronisé, recherche vidéo progressive et animations d'apparition
- assets/logo-pieuvre.webp : symbole chrome détouré, utilisé à côté du nom WAKTP
- assets/logo-waktp.webp : fichier du logo complet d'origine, conservé
- assets/montagne-poster.webp : image d'attente de la vidéo
- videos/montagne.mp4 : vidéo drone optimisée pour la navigation image par image

AMÉLIORATIONS DE CETTE VERSION
- Le symbole pieuvre est séparé du lettrage et placé à gauche de WAKTP dans l'en-tête.
- L'en-tête reste accessible pendant le défilement et devient légèrement opaque pour rester lisible.
- La vidéo est réencodée en H.264 1080p avec une image-clé sur chaque image afin d'améliorer les recherches avant/arrière.
- Le défilement est lissé et une seule recherche vidéo est lancée à la fois pour éviter l'accumulation de demandes de décodage.
- Les contenus apparaissent progressivement à l'arrivée dans chaque section.
- Les espacements, fonds, bordures et contrastes ont été harmonisés.
- Les préférences de réduction des mouvements sont prises en compte.

MISE À JOUR SUR GITHUB
Importer le contenu de cette archive dans le dépôt `waktp-site`, à la racine, en conservant les sous-dossiers `assets/` et `videos/`.
Les fichiers existants portant le même chemin doivent être remplacés.
Puis valider avec un commit, attendre la publication GitHub Pages et actualiser le site avec Ctrl + F5.

STRUCTURE ATTENDUE
- index.html
- styles.css
- script.js
- assets/logo-pieuvre.webp
- assets/montagne-poster.webp
- videos/montagne.mp4

Le site est statique et fonctionne sur GitHub Pages. Le contact utilise un lien e-mail direct vers contact.waktp@gmail.com.
