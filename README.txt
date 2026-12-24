WAKTP — VERSION 5 (FORMULAIRE FIABILISÉ)

Site statique compatible avec GitHub Pages.
L'identité graphique, les prestations, les pages SEO, le logo et la vidéo d'origine sont conservés.

FICHIERS PRINCIPAUX
- index.html : page d'accueil et formulaire de demande de devis.
- styles.css / script.js : style, navigation et interactions.
- form-config.js : identifiant public du formulaire Forminit (à renseigner avant activation).
- merci.html : page de confirmation après réception effective de la demande.
- assets/ : logos et image de remplacement.
- videos/montagne.mp4 : vidéo de la page d'accueil.
- debarras-finistere.html, nettoyage-extreme-finistere.html,
  syndrome-diogene-finistere.html, nettoyage-apres-deces-finistere.html :
  pages dédiées aux prestations.
- mentions-legales.html et politique-confidentialite.html : informations légales.

FORMULAIRE — CONFIGURATION NÉCESSAIRE AVANT ACTIVATION
Le site utilise désormais Forminit à la place de FormSubmit. Le formulaire ne montrera
jamais une page d'erreur brute : il affiche un état d'envoi, redirige vers merci.html
uniquement après confirmation de réception, et garde les réponses visibles en cas
d'échec, avec une solution de contact par e-mail.

1. Créer un compte sur https://forminit.com/ (idéalement avec contact.waktp@gmail.com).
2. Créer un seul formulaire nommé « WAKTP — Demande de devis ».
3. Dans Form Settings, régler Authentication Mode sur Public.
4. Copier le Form ID affiché dans le tableau de bord.
5. Ouvrir form-config.js et remplacer la valeur vide de forminitFormId par ce Form ID.
   Le Form ID est public et peut figurer dans le code du site. Ne jamais mettre une clé API
   privée dans les fichiers du site.
6. Dans le Workflow du formulaire, ajouter l'action « Send email notification » et publier
   le workflow. Sur l'offre gratuite, la notification est adressée à l'adresse e-mail
   du compte Forminit : utiliser contact.waktp@gmail.com comme e-mail du compte pour
   recevoir directement les demandes dans cette boîte.
7. Dans Form Settings → Redirections, choisir Custom URL et indiquer :
   https://benoitbergot72-dotcom.github.io/waktp-site/merci.html
   Cela sert aussi de secours si le navigateur n'exécute pas le JavaScript du site.
8. Enregistrer et effectuer un vrai essai avec des coordonnées de test. Vérifier la
   présence de la demande dans le tableau de bord Forminit ET dans la boîte e-mail.
9. Ajouter le domaine autorisé dans les réglages de sécurité Forminit si cette protection
   est activée : benoitbergot72-dotcom.github.io.

OFFRE FORM-INIT
La formule gratuite annoncée comprend un formulaire et jusqu'à 250 soumissions par mois.
Elle inclut le tableau de bord et les notifications e-mail. L'auto-réponse automatique au
client est annoncée dans une formule payante ; la page merci.html reste la confirmation
immédiate affichée au visiteur après l'envoi réussi.

MISE À JOUR SUR GITHUB
1. Télécharger l'archive ZIP de la branche préparée ou utiliser les fichiers de cette branche.
2. Pour un remplacement manuel, importer le contenu à la racine du dépôt waktp-site.
3. Remplacer les fichiers portant le même nom.
4. Ne pas placer le contenu dans un sous-dossier : index.html doit rester à la racine.
5. Conserver intégralement les dossiers assets/ et videos/.

AVANT DIFFUSION PUBLIQUE
- Renseigner le Form ID dans form-config.js.
- Créer et publier le workflow de notification dans Forminit.
- Configurer l'URL de redirection vers merci.html.
- Compléter dans mentions-legales.html l'adresse professionnelle et le numéro SIRET.
- Vérifier les informations de l'entreprise et la politique de confidentialité.
- Tester l'envoi, le message d'erreur, la page merci.html et le retour à l'accueil.

À NOTER
Aucune galerie avant/après ni aucun avis client fictif n'a été ajouté.
La phrase « Redonner de la clarté aux lieux, et du souffle à ceux qui les habitent. »
est conservée.
