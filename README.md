# Listening Time Planner

Un étudiant a écouté 15 minutes d'un cours de 60 minutes. Son trajet dure encore 35 minutes, dont 5 minutes de pause. Quelle vitesse régler pour entendre la fin ? La page propose la vitesse disponible la plus lente qui convient. Si aucune vitesse confortable ne suffit, elle affiche le repère exact où reprendre plus tard.

## Lancement

Prérequis : un navigateur récent avec JavaScript. Téléchargez le ZIP du dépôt, décompressez-le puis ouvrez index.html avec planner.js dans le même dossier. La page fonctionne hors connexion. Variante avec Python 3, depuis le dossier du projet :

~~~sh
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Ouvrez http://localhost:8000. Les cinq champs contiennent déjà un exemple fictif. Avec les valeurs initiales, il reste 45 minutes de cours pour 30 minutes d'écoute : choisissez 1,5×. Remplacez 35 par 25. À la limite de 1,5×, vous atteindrez la minute 45 du cours. Il vous faudra encore 10 minutes d'écoute pour finir.

## Calcul et limites

Les durées saisies sont des minutes entières. La position déjà écoutée est celle affichée dans le cours. Le calcul retire la pause du temps disponible et compare les vitesses 1×, 1,25×, 1,5×, 1,75× et 2× à votre plafond personnel. Il suppose une vitesse constante sans suppression des silences. Le lecteur audio et ses réglages restent sous votre contrôle.

## Inspirations

[AntennaPod](https://github.com/AntennaPod/AntennaPod) organise les podcasts sur Android. Sa [version 3.13.0 du 22 novembre 2026](https://github.com/AntennaPod/AntennaPod/releases/tag/3.13.0) facilite la réorganisation des épisodes en attente.

[Audiobookshelf](https://github.com/advplyr/audiobookshelf) propose une bibliothèque de livres audio et podcasts sur le web et des applications mobiles en bêta. Sa [version 2.38.0 du 17 novembre 2026](https://github.com/advplyr/audiobookshelf/releases/tag/v2.38.0) corrige notamment un plantage pendant le classement de livres.

Ces deux projets sous GPL-3.0 ont inspiré le scénario d'écoute. Le code et l'exemple de ce planificateur sont originaux et ne nécessitent aucun composant externe.
