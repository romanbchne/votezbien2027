# Avancement des phases 2 et 3

État au 1er janvier 2027. Cette branche prépare la suite du cahier des charges; elle n’est pas fusionnée.

## Phase 2 — traçabilité des positions

### Lot réalisé

- Inventaire reproductible de la banque des 27 questions de précision et des 17 formations dans `scripts/audit-position-traceability.js`.
- Mesure de l’état initial : 303 valeurs numériques, dont 98 fractionnaires; 101 valeurs ont une note explicative, mais aucune valeur ne possède un enregistrement de provenance individuel conforme au schéma demandé.
- Vérification des couvertures héritées pour MoDem, UDR, UPR, UDI, Nouvelle Énergie, La France humaniste et Lutte ouvrière.
- Inventaire séparé des scores thématiques : 96 valeurs numériques sur 102 emplacements; seules les fiches Nouvelle Énergie et La France humaniste ont un champ global `positionsBasis`, qui ne justifie pas encore chacune de leurs six valeurs.

### Reste à faire avant de déclarer la phase 2 achevée

1. Rechercher et ouvrir une source précise par codage conservé, dans cet ordre : programme officiel, communiqué officiel, vote parlementaire, déclaration attribuée et datée, presse de référence. Un agrégateur ne sert qu’à trouver la source primaire.
2. Créer un enregistrement par couple formation/question avec source, type, date de source, date de contrôle, extrait de moins de 15 mots, confiance et note.
3. Retirer les valeurs sans source précise en les remplaçant par `null`; préserver les notes de limites sans réintroduire l’ancien chiffre dans le moteur.
4. Justifier chaque valeur fractionnaire ou la remplacer par une valeur entière/catégorielle ou `null`.
5. Distinguer les programmes de parti des propositions de candidats et annoter l’accord LFI–Écologistes comme une source commune.
6. Justifier les six scores thématiques par formation avec les preuves utilisées, ou les afficher explicitement comme estimations éditoriales motivées.
7. Ajouter au jeu de tests une validation bloquante des champs de provenance; l’activer après la migration des valeurs retenues.
8. Recalculer les couvertures et vérifier les valeurs de départ attendues sans traiter l’ancien nombre comme une preuve.

Le contrôle `node scripts/audit-position-traceability.js --strict` échoue actuellement sur les 303 valeurs historiques. Il n’est pas branché à la CI dans ce lot, car aucun record n’a encore été migré et cette branche ne doit pas introduire silencieusement des citations non vérifiées.

## Phase 3 — méthode et algorithme

- Note de méthode produite dans `docs/phase-3-methodology-proposal.md`.
- Simulations reproductibles produites par `scripts/simulate-method-phase3.js` sur les codages actuellement présents. Elles ne valident pas ces codages.
- Aucun changement de formule ou de sélection adaptative n’est appliqué à l’interface ou au moteur avant accord sur la note.
- Les décisions à recueillir et les vérifications à refaire après la phase 2 sont listées dans la note.

## Prochaine tranche proposée

Migrer et documenter les positions par thème, puis par formation et question, sans réactiver une valeur avant ouverture de sa source. Après chaque lot, exécuter le validateur, les tests du moteur et les parcours d’interface; ajouter les résultats de couverture au présent fichier. Les questions catégorielles et les coalitions doivent être traitées avant de recalculer les simulations de méthode sur les données sourcées.

## Phases 4 et 5 — sondages, confidentialité, interface et accessibilité

État de la branche au 1er janvier 2027. Le lot est poussé en PR brouillon pour revue; il n’est pas fusionné. Il ne valide pas juridiquement le site et ne constitue pas une certification WCAG.

### Phase 4 — éléments vérifiés et changements

- Les 14 enquêtes de la page détaillée pointent vers leurs notices de la Commission des sondages. Chaque fiche visible présente l’institut, le commanditaire, les dates de terrain, l’échantillon, une note de marge et le lien vers le questionnaire/la notice.
- Le 16 décembre, la publication YouGov a été rectifiée au 17 décembre, conformément à sa notice; le terrain reste du 9 au 15 décembre.
- La notice Harris du 21 décembre donne 2 059 inscrits parmi 2 388 adultes et un terrain du 15 au 17 décembre. Pour l’hypothèse Attal–Philippe, sa base utile est de 1 347 inscrits certains d’aller voter qui expriment un choix. La marge ±1,4–3,1 est formulée par l’institut pour les résultats d’ensemble; elle n’est pas présentée comme propre à cette base de 1 347.
- La notice OpinionWay–CNEWS du 15 décembre distingue 1 001 inscrits, 757 certains d’aller voter et 703 intentions exprimées au premier tour. La marge publiée sur 757 (±1,6–3,6 selon le score) n’est pas présentée comme une marge calculée sur les 703 intentions.
- Pour les notices du 2 et du 26 novembre, les sous-bases de 578 et de 482 intentions exprimées restent distinctes des 632 personnes certaines d’aller voter; les notes signalent que la Commission ne donne pas de marge distincte sur ces sous-bases. Les limites de base utile de Harris et d’autres enquêtes sont également explicites.
- Les plages du premier tour restent descriptives, sans moyenne ni courbe entre listes incompatibles; les enveloppes des marges y sont visibles et les détails par enquête restent liés. Les duels de second tour n’affichent plus de plage globale sans contexte : leurs résultats se consultent par enquête avec note de marge et notice.
- Les notes de marge suivent les notices officielles, en intégrant le rappel de la Commission sur les effectifs utiles après non-réponses et les marges correspondantes ([loi et règles de publication](https://commission-des-sondages.fr/lois/lois.htm), [communiqué du 5 novembre 2026](https://commission-des-sondages.fr/communiques/2026)).
- Le masquage se déclenche à 00 h le samedi précédant chacun des deux tours prévus et couvre le dimanche entier. C’est plus long que le minimum nécessaire si les bureaux ferment en métropole avant minuit; le test utilise l’heure de Paris aux limites de minuit. Il devra être recoupé avec le décret définitif et les éventuelles fermetures plus tardives des collectivités ultramarines. Voir [l’article 11 et les dispositions ultramarines](https://commission-des-sondages.fr/lois/lois.htm).

| Fait | Avant | Après | Source consultée |
|---|---|---|---|
| Publication YouGov décembre | Libellée au 16 décembre | 17 décembre; terrain du 9 au 15 décembre | [Notice officielle YouGov](https://commission-des-sondages.fr/files/notices/2026/decembre/10436-pres-iv-yougov-le-huffpost-17-decembre.pdf) |
| Harris 21 décembre | Base de 1 347 décrite comme « votants exprimés » sans limite sur la marge | Base utile décrite exactement; marge d’ensemble ±1,4–3,1 distinguée de cette base | [Notice officielle Harris Interactive](https://commission-des-sondages.fr/files/notices/2026/decembre/10442-pres-iv-toluna-harris-interactive-20-decembre.pdf) |
| OpinionWay–CNEWS 15 décembre | La base globale était mise en avant, sans différence explicite entre inscrits, certains et exprimés | Distinction 1 001 / 757 / 703; marge donnée pour 757, sans prétendre qu’elle vaut pour 703 | [Notice officielle OpinionWay](https://commission-des-sondages.fr/files/notices/2026/decembre/10433-pres-iv-opinionway-cnews-15-decembre.pdf) |

### Phase 5 — corrections d’interface et limites du contrôle

- L’interface principale conserve cinq entrées (Quiz, Mon profil, Les partis, Sondages, À propos) et groupe les autres rubriques sous « Explorer »; le lien don n’apparaît qu’une fois dans ce menu. Le bouton principal du quiz est placé avant les cartes de durée.
- Les réponses de précision distinguent maintenant « Aucune de ces options » de « Je ne sais pas » et de la position neutre. « Aucune de ces options » est enregistrée séparément et n’est pas transformée en score.
- Les changements des priorités recalculent le résultat. Les comparaisons mettent les différences en avant, montrent les positions non documentées et affichent des sources datées comme sources de contexte, en indiquant que la provenance de chaque codage reste à migrer en phase 2.
- Les graphiques de tendances hebdomadaires ne sont pas rendus lorsque les scénarios ne sont pas comparables; les sondages détaillés restent lisibles avec les mesures et notices. La page conserve les identifiants textuels, pas seulement la couleur.
- Les réponses restent dans le stockage local; le bouton « Effacer mes réponses » est disponible. La page de confidentialité explique qu’un résumé de profil n’est copié/partagé qu’à la demande de la personne, et ne contient pas la réponse détaillée ni de lien de profil.
- Les familles de polices sont locales. Aucun fichier de portrait sous licence n’était disponible dans le dépôt et les crédits/licences existants n’ont pas pu être confirmés : les cartes utilisent des monogrammes. Le contrôle des droits et l’ajout d’images locales autorisées restent à faire manuellement.
- Le contraste vérifié pour `--ink-faint` passe de 3,86:1 (mode sombre) à 7,17:1 sur le fond sombre; la couleur `--ink-muted` manquante est définie pour les libellés, notes et axes. Ces contrôles ciblés ne certifient pas tous les états du site.
- Le serveur local n’a pas pu être ouvert dans le navigateur partagé, qui a refusé la boucle locale; aucun contournement n’a été tenté. Il reste à faire un contrôle visuel réel à 360 px, clavier/lecteur d’écran, zoom, contraste sur tous les composants, et audit WCAG 2.2 AA avec un outil dédié. Le site n’est donc pas déclaré conforme.

### Exécution et points bloqués

- Réussis : `node check-syntax.js` (24 fichiers), `node test-poll-rules.js` (frontières de minuit à Paris, 14 fiches et notices), contrôle ponctuel du moteur sur la distinction `none` / `dk`, `node scripts/seo-maintenance.js --check` (12 pages, métadonnées, liens, robots, sitemap).
- Bloqués par l’environnement : les parcours UI et tests dépendant de `jsdom` ne démarrent pas car `jsdom` n’est pas présent; `npm` n’est pas installé, donc `npm test` et `npm run build` ne peuvent pas être exécutés ici. La suite `node run-all.js` a confirmé cette absence et a été interrompue pendant la simulation longue après les échecs de démarrage.
- Échec existant à conserver : `node test-radar.js` échoue sur `test-radar.js:8`, assertion « l’audit interne a détecté une erreur critique ». Il n’a pas été supprimé ni affaibli.
- Restent à vérifier avec le propriétaire : mentions légales et période de réserve; statut et conformité du don via OnParticipe; licences/crédits des portraits. Ce document les signale sans prendre de décision juridique.
- Les phases 2 et 3 restent ouvertes. Les codages de positions ne sont pas encore reliés individuellement à une source et l’algorithme n’a pas été modifié.

