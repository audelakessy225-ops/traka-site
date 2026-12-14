# Traka — site web

Document de reprise **uniquement dédié au site web Traka**, son hébergement et ses évolutions.

## Liens utiles

- **Site public en ligne :** https://audelakessy225-ops.github.io/traka-site/
- **Dépôt GitHub :** https://github.com/audelakessy225-ops/traka-site
- **Chemin local du dépôt :**
  `C:\Users\HP\AppData\Roaming\CherryStudio\Data\Agents\system\2026-12-13\3f6c1ba4-054e-48e6-880b-cd99f2cadc63\traka-site`
- **Branche de publication :** `main`, racine du dépôt.
- **Hébergement :** GitHub Pages, statique, gratuit.

Utiliser cette adresse publique et non l'ancienne `/traka/` : le dépôt principal est privé, et GitHub Pages ne publie pas ce dépôt sous son plan gratuit. Le site est donc délibérément hébergé dans `traka-site`, qui est un dépôt public distinct.

## Ce que le site fait actuellement

- Page d’accueil Traka en français, destinée aux parents et familles ivoiriennes.
- Accroche : **« Moins d’inquiétude. Plus de repères. »**
- Présentation de la localisation, l’historique de trajets, la batterie, les zones de confiance et le temps d’utilisation des applications.
- Explication de l’association des téléphones par code et QR code.
- Section interactive « **la journée d’Aya** » avec Aya Koné comme personnage entièrement fictif.
- Démo accessible **sans inscription et sans essai gratuit** : aucune donnée réelle d’enfant n'est requise.
- Quatre vues de démonstration : aujourd’hui, historique, zones et applications.
- Simulation maison → école avec repère mobile.
- Contrôles **pause**, **reprendre**, **rejouer** et actualiser du contenu fictif.

Données purement démonstratives : position actuelle fictive, batterie 78 %, historique, trois zones de confiance, cinq applications, temps d’écran 1 h 24 et parcours de 2,4 km. Ces données sont explicitement signalées comme fictives dans l’interface.

## Éléments de design déjà en place

- Identité propre Traka : vert forêt, vert d’accent, orange discret, fond crème, textes gris foncé.
- Logo et petits dessins de carte composés en SVG local, plutôt qu’une grosse carte externe et des images distantes.
- Titre sous la forme treelike, cartes claires, téléphone d'aperçu, bulles de batterie et notification d'arrivée à l'école.
- Tableau de bord plus réaliste inspiré des parcours observés publiquement (cartes de fonctions, usages, indicateurs de statut), sans recopier les textes, logos ou ressources graphiques de concurrents.
- Responsive desktop et mobile, avec navigation mobile et zones de défilement adaptées aux petits écrans.
- Les boutons du paiement indiquent explicitement qu'il n'est pas encore possible de payer et renvoient vers un avertissement.
- Accessibilité : lien d’évitement du contenu, éléments HTML natifs, listes navigables, aria-current et option système `prefers-reduced-motion`.

## Structure technique

```text
traka-site/
├── index.html
├── README.md
├── .nojekyll
├── TRAKA-WEBSITE.md
└── assets/
    ├── favicon.svg
    ├── styles.css
    ├── site.js
    └── vendor/
        ├── motion.min.js
        └── motion-LICENSE.md
```

### `index.html`

Contient le contenu principal, les descriptions, les cartes de prix, la démo SVG et les différentes zones de navigation. Les flèches et notifications de démonstration sont assemblées en SVG directement dans le document plutôt que via des fichiers propriétaires distants.

### `assets/styles.css`

Palette Traka, mise en page desktop/mobile, grille de fonctions, téléphone, cartes, démo, composantes « moments clés », timeline, historique, applications, tarifs, menus mobile, animations et réduction de mouvement.

### `assets/site.js`

Toutes les interactions sont locales : menu mobile, changement d’onglet, déplacement du repère, pause/reprise/relecture, boîte de dialogue du paiement en cours d’intégration et entrées visuelles. Aucune API backend, aucune télémétrie et aucune donnée réelle familiale n'est collectée par la démo.

### `assets/vendor/`

`motion.min.js` est **Motion 11.18.2**, distribué localement. L’animation ne nécessite donc aucun chargement réseau supplémentaire provenant d’un CDN. Le fichier `motion-LICENSE.md` conserve la licence MIT de motion. Si le script n’est pas disponible, le contenu et les contrôles restent lisibles/utilisables, sans blocage de page.

## Méthodes et fixes à conserver

1. **Pas de Leaflet requis.** La précédente carte dépendait de bibliothèques, de tuiles et de connexions lentes ; la nouvelle démo SVG est autonome.
2. Les erreurs d’apostrophes de la première version JS ont été traitées par une réécriture du fil et des interactions : le script est valide.
3. **Pas de fonts distantes, pas de tracking et pas de calls API nécessaires pour la démo**, évite les pannes de connexion et les données de famille non souhaitées.
4. Les covers UI et micro-animations restent accessibles malgré les connexions limitées des opérateurs locaux, y compris en réseau 3G/4G ou Wi-Fi partagé.
5. Les grandes animations utilisent `transform` et `opacity` plutôt que des changements de layout coûteux. Respecter `prefers-reduced-motion` et éviter d’ajouter des bibliothèques volumineuses qui ralentiraient les téléphones.

## Tarifs affichés dans le site

**Aucun abonnement gratuit**, mais la démo reste consultable gratuitement avec données fictives.

| Formule | Prix total | Équivalent mensuel |
|---|---:|---:|
| 1 mois | 20 000 F CFA | 20 000 F CFA/mois |
| 2 mois | 24 000 F CFA | 12 000 F CFA/mois |
| 12 mois | 60 000 F CFA | 5 000 F CFA/mois |

Un abonnement prévoit **un appareil enfant et deux parents**. SasPay et les paiements Mobile Money sont annoncés comme généralement prévus **à configurer plus tard** : actuellement **non actifs**. Ne jamais présenter une formule comme réellement débitée ou disponible si le workflow marchand n’existe pas.

## Reprendre le travail

### Modifier uniquement le site

Modifier les fichiers dans le dossier `traka-site`, pas dans le dépôt privé de l'application. Aucun SDK mobile, gradle, Flutter ou émulateur n'est nécessaire pour le site.

```bash
cd "C:\Users\HP\AppData\Roaming\CherryStudio\Data\Agents\system\2026-12-13\3f6c1ba4-054e-48e6-880b-cd99f2cadc63\traka-site"
git status
```

Vérifier ensuite que `index.html` reste à la racine du dépôt et que `assets/` contient les scripts locaux, sinon la page perd ses styles ou ses animations.

### Vérifier sur navigateur

1. Ouvrir https://audelakessy225-ops.github.io/traka-site/ sur ordinateur.
2. Vérifier les quatre onglets de démo.
3. Vérifier maison → école, pause, reprise, rejouer et actualisation.
4. Inspecter la console pour confirmer l’absence d’erreur JavaScript.
5. Si vous testez aussi sur mobile, vérifier la navigation compacte et les cartes horizontales de fonctionnalités.

Le job de publication est simplement la publication GitHub Pages depuis `main`, pas la compilation APK. Après un push, attendre que Pages ait reconstruit avant de déclarer le changement publié, puis recharger la page.

## Ce qu'il ne faut pas transporter dans ce dépôt

- Mots de passe Firebase ou Supabase, jetons GitHub et clés privées de paiement.
- Vrai numéro de téléphone ou historique GPS d’un enfant.
- Données client réelles, screenshots de contenus de conversations ou coordonnées de contacts.

Le dépôt du site est public : seules l’identité visuelle, la démo fictive et les données inventées `Aya Koné` doivent y être publiées.
