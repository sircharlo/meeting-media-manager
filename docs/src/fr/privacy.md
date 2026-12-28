# Politique de confidentialité {#privacy-policy}

Date d'entrée en vigueur : 26 décembre 2026

Meeting Media Manager (M³) est une application gratuite à code source ouvert, créée par des bénévoles. Cette politique explique quelles données M³ traite et où elles vont. Elle s'applique à toutes les versions de M³ : les programmes d'installation et la version portable proposés sur ce site, ainsi que les versions du Microsoft Store et du Snap Store.

**En bref :** M³ n'a ni comptes, ni publicités, ni traceurs publicitaires ou marketing. Vos paramètres et vos médias restent sur votre ordinateur. Pour repérer et corriger les problèmes, M³ envoie à ses développeurs des données de diagnostic : des rapports d'erreurs, ainsi que des informations sur chaque session et sur la rapidité de fonctionnement de M³. M³ fait tout son possible pour en exclure ce qui pourrait vous identifier, vous ou votre assemblée, et votre adresse IP n'est pas conservée.

## Ce qui reste sur votre ordinateur {#on-your-computer}

M³ conserve les éléments suivants dans son dossier de données, sur votre ordinateur :

- les paramètres de chaque assemblée ou groupe, comme son nom, son horaire des réunions, sa langue et ses intégrations ;
- les médias et les publications qu'il télécharge, et les médias que vous ajoutez ;
- le mot de passe d'OBS Studio, si vous utilisez ce logiciel. M³ chiffre ce mot de passe à l'aide du stockage de mots de passe de votre système d'exploitation lorsque ce stockage est disponible ; lorsqu'il ne l'est pas, M³ le stocke en clair et vous le signale ;
- les paramètres de votre intégration à Zoom, si vous l'utilisez ;
- un journal de ce que M³ a fait au cours de ses 5 dernières sessions, pour les paquets de diagnostic (voir ci-dessous). M³ en exclut les noms de vos dossiers et fichiers, les adresses web qu'il n'utilise pas lui-même, ainsi que le nom de votre ordinateur et votre nom d'utilisateur.

Les rapports d'erreurs contiennent certains de ces paramètres (voir ci-dessous), mais jamais ceux qui pourraient vous identifier, vous ou votre assemblée.

Si vous affichez le flux d'une caméra dans la fenêtre multimédia (une option destinée aux assemblées en langue des signes), il est uniquement affiché : M³ ne l'enregistre pas, ne le conserve pas et ne l'envoie pas. L'aperçu de la fenêtre multimédia que M³ vous montre est capturé sur votre ordinateur et n'est pas non plus conservé ni envoyé.

Vous pouvez supprimer tout cela à tout moment en supprimant le dossier de données de M³. Sous Windows, la désinstallation de M³ le supprime aussi. La version du Snap Store le conserve lorsque vous la désinstallez, sauf si vous lui demandez de ne pas le faire (`snap remove --purge`).

## Données de diagnostic {#error-reports}

M³ envoie des données de diagnostic à [Sentry](https://sentry.io), le service que ses développeurs utilisent pour repérer et corriger les bogues.

**Rapports d'erreurs**, lorsqu'un problème survient dans M³. Un rapport peut contenir :

- l'erreur, et l'endroit du code de M³ où elle s'est produite ;
- la version de M³ et la façon dont vous l'avez installé, votre système d'exploitation et sa version, votre langue et votre fuseau horaire, et des informations de base sur votre matériel, comme votre carte graphique ;
- les étapes qui ont mené à l'erreur, comme les pages ouvertes dans M³ et les fichiers qu'il téléchargeait ;
- l'état de M³ à ce moment-là : ses paramètres, et ce qu'il faisait, comme le média en cours de lecture ou la réunion qu'il préparait ;
- lorsqu'une partie de M³ plante, un rapport de plantage de celle-ci, qui peut contenir une portion de sa mémoire au moment du plantage.

**Informations de session**, à chaque exécution de M³ : le moment où il a démarré et s'il s'est arrêté normalement ou a planté, avec la version de M³ et votre système d'exploitation.

**Informations de performances**, à chaque session : le temps que mettent les pages de M³ à s'ouvrir, et la durée de ses requêtes vers les serveurs ci-dessous, avec leurs adresses.

**Paquets de diagnostic**, uniquement lorsque vous en envoyez un, à l'aide du bouton **Envoyer un paquet de diagnostic** de la fenêtre « À propos » de M³. Un paquet peut contenir des informations sur votre système, vos écrans et votre carte graphique, le journal des 5 dernières sessions de M³, ses paramètres et ce qu'il faisait ; vous choisissez lesquels de ces éléments envoyer, et M³ vous montre exactement ce que contient chacun d'eux avant l'envoi. En plus de ce qui est énuméré ci-dessous, M³ exclut d'un paquet les noms et les textes que vous avez saisis dans M³ : les noms des sections personnalisées, des séparateurs et des éléments des listes de contrôle, les titres des médias que vous ajoutez, vos notes, les noms des appareils associés, et les noms des scènes d'OBS Studio, qui deviennent « scene 1 », « scene 2 » et ainsi de suite. Un paquet reçoit un code court, que vous pouvez indiquer lorsque vous signalez un problème afin que les développeurs puissent le retrouver. Seuls les responsables de M³ peuvent le voir : il n'est jamais rendu public.

### Ce que M³ exclut {#left-out}

Avant d'envoyer ses données de diagnostic, M³ en retire ce qui pourrait vous identifier, vous ou votre assemblée :

- le nom de l'assemblée, son identifiant de réunion Zoom, et les noms des participants Zoom ;
- le code PIN des paramètres et le mot de passe d'OBS Studio ;
- les noms des dossiers et des fichiers de votre ordinateur : seuls subsistent le lecteur ou le dossier de premier niveau d'un dossier, et le type d'un fichier ;
- les notes que vous ajoutez aux éléments multimédias ;
- l'adresse indiquée dans le paramètre « Adresse du site web », lorsqu'il ne s'agit pas de l'adresse par défaut ;
- votre nom d'utilisateur, dans les chemins de dossiers de ses rapports.

Il y a une exception. Lorsqu'un problème survient avec Zoom, un rapport peut aussi indiquer ce que Zoom affichait à l'écran, comme ses fenêtres et les noms de ses boutons, afin que le problème puisse être compris. M³ fait tout son possible pour en exclure tout ce qui pourrait identifier quelqu'un : il exclut ce que Zoom présente sous forme de listes, comme les participants, les messages de la discussion et les fenêtres proposées pour le partage, et il masque les longs nombres, comme les identifiants de réunion, les codes secrets et les numéros de téléphone. Zoom peut aussi afficher un nom ailleurs, par exemple dans un avis indiquant que quelqu'un a levé la main : M³ ne peut donc pas garantir qu'aucun nom ne figure jamais dans cette partie d'un rapport.

Ces données ne contiennent aucun nom, aucune adresse e-mail ni aucun compte, puisque M³ n'en a pas. M³ demande à Sentry de ne pas enregistrer votre adresse IP, et Sentry est configuré pour ne pas la conserver.

Les responsables de M³ n'utilisent ces données que pour repérer et corriger les problèmes. Sentry les stocke aux États-Unis et les supprime au bout d'une durée limitée. La [politique de confidentialité de Sentry](https://sentry.io/privacy/) explique comment il les traite.

## Serveurs auxquels M³ se connecte {#connections}

Pour faire son travail, M³ se connecte aux serveurs ci-dessous. Comme pour tout site web que vous visitez, ces serveurs peuvent voir l'adresse IP de votre ordinateur.

- **Le site web officiel des Témoins de Jéhovah** et ses serveurs de téléchargement, pour télécharger les médias des réunions et les publications, ainsi que les informations qui s'y rapportent. La politique de confidentialité propre à ce site s'applique à ce qu'il reçoit.
- **GitHub**, où M³ est publié, pour vérifier et télécharger les mises à jour de M³, pour afficher ses nouveautés et les annonces de ses développeurs, et pour trouver la date du Mémorial. Les versions du Microsoft Store et du Snap Store obtiennent plutôt leurs mises à jour depuis leur boutique.
- **jsDelivr**, pour télécharger les polices dont certaines langues ont besoin, et le composant que M³ utilise pour lire les fichiers PDF.
- **Apple, Cloudflare, icanhazip.com et ipify.org**, pour vérifier si votre ordinateur est connecté à Internet.
- **Cloudflare, ou Apple si Cloudflare est inaccessible**, pour obtenir l'heure exacte, au cas où l'horloge de votre ordinateur serait déréglée. Vous pouvez désactiver cela dans les paramètres de M³.
- **ip-api.com**, uniquement lorsqu'un téléchargement échoue, pour savoir dans quel pays se trouve votre ordinateur. Cela aide M³ à distinguer un problème prévisible d'une erreur.
- **Sentry**, pour envoyer les données de diagnostic décrites ci-dessus.

Si vous les utilisez, M³ fonctionne aussi avec les éléments suivants, sur votre ordinateur ou votre réseau local :

- **Zoom :** M³ contrôle l'application Zoom sur votre ordinateur. M³ lui-même n'envoie rien aux serveurs de Zoom.
- **OBS Studio :** M³ se connecte à OBS Studio sur votre ordinateur.
- **L'affichage à distance :** M³ fait fonctionner un petit serveur web sur votre réseau local, pour qu'une tablette ou un téléphone que vous lui avez associé puisse afficher le minuteur de réunion, le compte à rebours avant la réunion, les mains levées dans Zoom et, si vous l'activez, l'image ou la vidéo qu'affiche la fenêtre multimédia (uniquement ce fichier, uniquement pour les appareils associés, et seulement tant qu'il est affiché). Les appareils associés sont mémorisés uniquement sur votre ordinateur.

Lorsque vous affichez le site web officiel des Témoins de Jéhovah dans la fenêtre du site web de M³, il fonctionne comme dans un navigateur web.

## Boutiques d'applications {#stores}

Si vous installez M³ depuis le Microsoft Store ou le Snap Store, cette boutique gère l'installation et les mises à jour de M³, selon sa propre politique de confidentialité. M³ lui-même fonctionne de la même façon dans toutes les versions.

## Modifications de cette politique {#changes}

Si M³ se met à traiter les données différemment, cette page sera mise à jour, avec une nouvelle date en haut de page. Son historique se trouve sur [GitHub](https://github.com/sircharlo/meeting-media-manager/commits/master/docs/src/en/privacy.md).

## Des questions ? {#questions}

Si vous avez une question sur cette politique ou sur vos données, [ouvrez un ticket sur GitHub](https://github.com/sircharlo/meeting-media-manager/issues).
