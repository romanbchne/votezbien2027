# Audit et phase 1 — 1er janvier 2027

## Périmètre

Audit du dépôt `romanbchne/votezbien2027` et corrections factuelles limitées aux phases 0 et 1 du cahier des charges. Aucune refonte de l’algorithme, du schéma des positions, de l’interface ou des sondages n’a été faite. Les sources web indiquées ci-dessous ont été consultées le 1er janvier 2027.

## Phase 0 — inventaire

### Pages et navigation

Pages HTML publiées : `/`, `/quiz-presidentielle-2027/`, `/test-orientation-politique/`, `/comment-voter-presidentielle-2027/`, `/methode/`, `/faq/`, `/a-propos/`, `/ressources-presidentielle-2027/`, `/mentions-legales/`, `/confidentialite/`, ainsi que `404.html`.

Navigation principale : Accueil, Quiz, Mon profil, Thèmes, Sondages, Les programmes, Les partis, Candidatures, Comparer et Faire un don. Les pages de guide, méthode, FAQ, À propos, confidentialité et mentions légales sont accessibles en bas de page.

### Constatations

| Gravité | Élément | Preuve observée | Suite proposée |
|---|---|---|---|
| Haute | Ordre des questions et classement | `test-radar.js` échoue : sur 1 000 profils aléatoires, un profil produit un classement différent quand les questions sont mélangées. Le test signale une erreur. | À traiter dans la phase 3, avec la méthode de sensibilité décrite au cahier des charges. Ce rapport ne change pas le moteur ni le test. |
| Haute | Traçabilité de plusieurs positions | Le radar signale 6 couples formation/thème non documentés et 3 formations non classables faute de positions de départage (MoDem 2/27, UDR 0/27, UPR 3/27). Le cahier des charges relève aussi des positions fractionnaires sans règle publiée. | Phase 2 : sources par parti et par question, justification des valeurs fractionnaires et couverture publique. |
| Moyenne | Installation et compilation | `npm` n’est pas disponible dans l’environnement. L’installation `pnpm` tentée ensuite n’a pas pu joindre `registry.npmjs.org` (`ENOTFOUND`). | Réexécuter installation et build dans la CI ou un environnement avec npm et accès au registre. Aucun résultat de build n’est revendiqué. |
| Moyenne | Test complet | `node run-all.js` a été exécuté avec le `jsdom` déjà disponible dans l’espace de travail : toutes les suites passent sauf `test-radar.js`. La simulation massive rapporte 1 000 000 de profils traités. | Garder l’échec visible et corriger le problème de classement en phase 3. |
| Faible | Contrôle SEO local | `node scripts/seo-maintenance.js --check` passe : 10 pages canoniques, métadonnées, maillage interne, `robots.txt` et `sitemap.xml` cohérents. | Le contrôle n’établit pas l’indexation effective de Google. |
| Moyenne | Lisibilité des données | `data.js` est d’environ 175 Ko, avec de longues lignes JSON. | À examiner en phase 6, sans migration dans cette livraison. |
| Moyenne | Cache hors ligne | La liste du service worker ne comprend pas toutes les pages de quiz et de support listées dans le cahier des charges. | Vérifier les références et le fonctionnement hors ligne en phase 6. |
| Moyenne | Dépendances et verrouillage | `package.json` déclare de nombreuses dépendances de développement/runtime; le dépôt ne fournit pas de lockfile npm à la racine. Leur emploi n’a pas été supprimé ni réorganisé. | Vérifier les imports et le verrouillage en phase 6. |
| À examiner | Validation humaine et accessibilité | Les tests présents sont des suites Node/jsdom; aucun parcours Playwright, test axe ou protocole de relecture humaine n’a été exécuté pendant ces phases. | À couvrir dans les phases 5 et 7. |

### Résultats des commandes

| Commande | Résultat réel |
|---|---|
| `npm install` | Non exécutée : commande `npm` introuvable. Une tentative `pnpm install` a échoué faute d’accès au registre npm. |
| `npm test` | Non exécutée via npm pour la même raison. Son équivalent local `node run-all.js` a été exécuté : 9 suites passent; `test-radar.js` échoue sur la sensibilité à l’ordre décrite ci-dessus. |
| `npm run build` | Non exécutée : npm et Vite ne sont pas installés dans cet environnement. |
| `npm run seo:check` | Non exécutée via npm. L’équivalent `node scripts/seo-maintenance.js --check` passe. |
| `node check-syntax.js` | 20 fichiers JavaScript analysés sans erreur de syntaxe. |

À l’exécution de la PR sur GitHub Actions, `npm install` a réussi. `npm test` a échoué sur `test-radar.js` pour la sensibilité à l’ordre décrite ci-dessus; le build et `seo:dist` ont été ignorés par la CI après cet échec. Le workflow SEO séparé a réussi. Cela complète les limites propres à l’environnement local indiquées dans le tableau.

## Phase 1 — corrections factuelles

| Sujet | Avant | Après | Source ouverte (consultée le 01/01/2027) |
|---|---|---|---|
| Retraites — règle en vigueur | La formulation ne précisait pas assez les générations et pouvait faire lire 62 ans et 9 mois comme une règle générale. | La question distingue la suspension temporaire du 1/09/2026 au 1/01/2028, les générations auxquelles 62 ans et 9 mois s’applique, et les paramètres de long terme. Âge légal, durée d’assurance, points et capitalisation restent distincts. | [Rapport parlementaire sur les retraites, § LFSS 2026](https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1113003/file/PLACSS%202025%20Annexe%201%20-%20REPSS%20Retraites.pdf) |
| Retraites — RN | Note « 60 à 62 ans selon l’âge de début de carrière », mais code à 62 ans. | La note conserve les cinq seuils rapportés (60 à 62 ans et 40 à 42 annuités); le code est replacé à mi-chemin entre les options 60 et 62. C’est une approximation éditoriale de la fourchette, pas un âge unique annoncé. | [Le Monde, présentation des propositions de Marine Le Pen, 17/11/2026](https://www.lemonde.fr/politique/article/2026/11/17/presidentielle-2027-marine-le-pen-presente-sa-reforme-des-retraites-et-promet-que-des-centaines-de-milliers-de-travailleurs-partiront-plus-tot-qu-avec-la-reforme-borne_6812963_823448.html) |
| Service national | Question et choix mélangeant SNU, volontariat et obligation sans décrire le service annoncé. | Reformulation avec quatre réponses distinctes : aucun service organisé, service militaire volontaire actuel, service civil obligatoire, service militaire obligatoire. La page dit que le SNU est en extinction; elle ne prétend pas que toute forme de service a été supprimée. | [Gouvernement — statut d’extinction du SNU](https://www.info.gouv.fr/communique/creation-de-la-mission-etat-efficace-et-adoption-par-le-premier-ministre-de-ses-premieres-propositions) et [service national volontaire annoncé](https://www.info.gouv.fr/actualite/service-national-ce-qu-il-faut-retenir) |
| Véhicules neufs / 2035 | Le texte disait à tort que la position du Parlement n’était pas encore adoptée. | Quatre options distinguent règle en vigueur, proposition de la Commission, position de négociation adoptée par le Parlement et suppression de la règle. Pour les voitures, le compromis parlementaire est décrit comme 87,5 % de réduction, pouvant atteindre 95 % avec des crédits d’acier bas-carbone; ce n’est pas encore la règle en vigueur. Les codes sont rééchelonnés pour conserver leur ordre sur les nouvelles options. | [Règle actuelle et proposition de la Commission, Parlement européen](https://research.europarl.europa.eu/home/topics/ep-answers/reduce-vehicle-emissions.html); [procédure et décision du Parlement, 15/12](https://oeil.europarl.europa.eu/oeil/fr/procedure-file?reference=2025%2F0420%28COD%29); [détail du vote, Euronews](https://fr.euronews.com/2026/12/15/voitures-thermiques-les-eurodeputes-ouvrent-la-voie-a-leur-maintien-apres-2035) et [Journal de l’Automobile](https://journalauto.com/industrie/industrie-automobile-le-parlement-europeen-confirme-lassouplissement-des-objectifs-co2-pour-2035). Le lien du texte adopté par le Parlement renvoyait à une vérification anti-robot; la fiche de procédure ouverte confirme la décision et le renvoi aux négociations. |
| SMIC et accord LFI–Écologistes | L’option indiquait 1 600 € alors que les notes citaient 1 700 €. | L’option indique 1 700 € net. Les mentions d’accord « en attente » sont remplacées : le vote des adhérents écologistes a approuvé l’accord le 13/12/2026. Les deux notes signalent qu’il s’agit d’une priorité commune. | [Annonce officielle des Écologistes, 13/12/2026](https://www.lesecologistes.fr/posts/548xK1CZVif6lgjPDXeTBP/les-ecologistes-approuvent-l-accord-de-coalition-avec-la-france-insoumise) |
| Nouvelle Énergie | La fiche indiquait qu’aucune question de précision n’était codée. | La fiche et le README indiquent 7 positions codées sur 27, donc une couverture partielle. | Vérification locale dans `data.js`; aucune source externe n’est requise pour le comptage. |
| Formations | README : 16; tableau de données : 17. | Le README et le libellé du test d’intégration indiquent 17. | Comptage local `PARTIES.length` et test d’intégration exécuté. |
| Candidatures et dates | Retrait de Marine Tondelier sans date; liste officielle indiquée au 26 mars; anciennes dates de vote et calendrier antérieurs. | Retrait daté du 13/12; François Hollande est présenté comme n’ayant pas annoncé sa candidature; calendrier aligné sur 5 mars (inscription), 19 mars (liste), 29 mars (campagne), 11/25 avril (tours; 10/24 avril dans sept territoires). | [Gouvernement — calendrier détaillé](https://www.info.gouv.fr/public/index.php/grand-dossier/chacun-pour-tous/election-presidentielle-2027-comment-participer-au-vote); [Les Écologistes, vote du 13/12](https://www.lesecologistes.fr/posts/548xK1CZVif6lgjPDXeTBP/les-ecologistes-approuvent-l-accord-de-coalition-avec-la-france-insoumise); [Le Monde, propos de François Hollande, 28/12](https://www.lemonde.fr/election-presidentielle-2027/article/2026/12/28/presidentielle-2027-je-vais-devoir-prendre-part-a-ce-match-affirme-francois-hollande-sans-pour-autant-annoncer-sa-candidature_6826061_6205049.html) |
| Décret de convocation | Une date de fin janvier était donnée comme si les pages officielles concordaient. | Le calendrier détaillé indique « au plus tard début février »; l’article gouvernemental du 23/12, modifié le 28/12, indique « fin janvier ». Le site signale cette divergence et ne donne pas une date précise non arrêtée. | [Calendrier détaillé du Gouvernement](https://www.info.gouv.fr/public/index.php/grand-dossier/chacun-pour-tous/election-presidentielle-2027-comment-participer-au-vote); [article du Gouvernement modifié le 28/12](https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles) |
| Sondages — date de la dernière notice | L’agrégation disait que la dernière enquête avait été publiée le 20/12. | La note distingue l’entrée d’index « 20 décembre » de la date portée sur la notice, le 21/12. La vague Harris du 21/12 était déjà dans les données; aucune vague n’a été inventée. | [Répertoire de la Commission des sondages](https://commission-des-sondages.fr/medias/fichiers/bytag/14/2027-Presidentielle); [notice Harris, publiée le 21/12](https://www.commission-des-sondages.fr/files/notices/2026/decembre/10442-pres-iv-toluna-harris-interactive-20-decembre.pdf) |

## Fichiers modifiés

- `data.js` : formulations et options des questions concernées, statut de l’accord, couverture Nouvelle Énergie, calendrier et note de vérification des sondages.
- `app.js` et `index.html` : date de vérification, échéance de la liste des candidats et date de la dernière notice.
- `README.md`, `CHANGELOG.md` et `test-integration.js` : nombre de formations et historique/copie cohérents avec les données.
- `docs/audit-phase-0-1.md` : ce rapport.

## Limites et suite

La phase 1 n’a pas revalidé une par une toutes les positions politiques codées : la traçabilité individuelle, les valeurs fractionnaires et les positions manquantes restent à traiter en phase 2. Le test de sensibilité à l’ordre reste en échec et relève de la phase 3. Le build n’a pas été validé, faute d’installation possible ici. Aucune revue humaine à l’aveugle ni validation juridique des sondages n’est revendiquée.

Aucune décision de fond n’est nécessaire pour relire ces corrections. Je m’arrête ici, avant la phase 2.
