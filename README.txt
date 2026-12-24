WAKTP — PREMIÈRE VERSION DU SITE

CONTENU
- index.html : structure et textes du site
- styles.css : identité visuelle noire / chrome et mise en page responsive
- script.js : interactions et vidéo pilotée par le défilement
- assets/logo-waktp.webp : logo fourni
- videos/montagne.mp4 : emplacement de la future vidéo drone (à ajouter)

AJOUTER LA VIDÉO DRONE
1. Prépare une vidéo MP4 de paysage montagneux avec nuages en mouvement.
2. Nomme le fichier exactement : montagne.mp4
3. Place-le dans le dossier : videos/
4. Recharge le site. La vidéo sera synchronisée avec le défilement : vers le bas elle avance, vers le haut elle recule.

Conseils vidéo :
- paysage horizontal 16:9 ou 16:10 ;
- idéalement 15 à 30 secondes ;
- mouvement lent et régulier, sans coupe ;
- export MP4 H.264, 1080p minimum, 4K si le poids reste raisonnable ;
- commencer et finir sur des images stables pour rendre le scrub fluide.

OUVRIR EN LOCAL
Double-cliquer sur index.html peut fonctionner pour l'aperçu, mais certains navigateurs bloquent la lecture vidéo locale. Pour tester proprement, lancer un petit serveur local depuis ce dossier :
  python -m http.server 8000
Puis ouvrir http://localhost:8000

MISE EN LIGNE GITHUB PAGES
Importer le contenu de ce dossier dans le dépôt du site, à la racine, puis activer GitHub Pages depuis Settings > Pages. Le site est statique et ne nécessite pas de serveur applicatif.

À COMPLÉTER AVANT PUBLICATION
- Ajouter la vidéo drone définitive.
- Ajouter les mentions légales et la politique de confidentialité adaptées à l'entreprise.
- Vérifier les textes et le périmètre exact des prestations proposées.
- Ajouter un numéro de téléphone uniquement si tu souhaites l'afficher.

Le formulaire de contact est volontairement remplacé par un lien e-mail direct vers contact.waktp@gmail.com : cela fonctionne sans service externe ni abonnement.
