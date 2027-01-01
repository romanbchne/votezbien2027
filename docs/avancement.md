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

