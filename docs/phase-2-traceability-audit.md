# Phase 2 — état initial de traçabilité

Contrôle structurel des données au 1er janvier 2027. Le but de ce rapport est de distinguer les valeurs encore présentes dans le moteur des valeurs dont l’origine est documentée individuellement. Il ne valide pas les positions politiques.

## Inventaire des questions de précision

Les champs actuels `stances`, `stanceNotes`, `basis` et `sourceIds` sont des données de groupe ou des notes de contexte. Ils ne constituent pas une preuve par parti et par question : ils ne donnent pas, pour chaque nombre, l’URL précise, le type de source, sa date, un extrait bref ni le niveau de confiance.

Le record cible est celui du cahier des charges : `{ value, sourceUrl, sourceType, sourceDate, checkedOn, excerpt, confidence, note }`. `sourceType` doit être `programme`, `communique`, `vote`, `declaration` ou `presse`; l’extrait doit faire moins de 15 mots. Une option catégorielle à valeurs multiples devra utiliser une liste de `pos` stables, chaque élément prouvé par sa source. Priorité des sources : programme officiel, communiqué officiel, vote parlementaire, déclaration attribuée et datée, puis presse de référence. Un agrégateur ne sert qu’à trouver la source primaire.

| Question | Codages numériques actuels | Fractionnaires | Notes explicatives attachées à un parti |
| --- | ---: | ---: | ---: |
| dp-retraites | 12 | 4 | 9 |
| dp-fortune | 11 | 4 | 8 |
| dp-invest | 11 | 4 | 6 |
| dp-propriete | 12 | 3 | 3 |
| dp-rsa | 11 | 3 | 1 |
| dp-revenu | 11 | 3 | 0 |
| dp-pouvoir-achat | 12 | 3 | 7 |
| dp-sante | 11 | 5 | 3 |
| dp-logement | 13 | 4 | 9 |
| dp-nucleaire | 13 | 6 | 8 |
| dp-carbone | 10 | 5 | 0 |
| dp-thermique | 10 | 3 | 0 |
| dp-pesticides | 10 | 5 | 2 |
| dp-europe | 14 | 6 | 8 |
| dp-otan | 12 | 3 | 4 |
| dp-ukraine | 12 | 4 | 5 |
| dp-defense | 13 | 5 | 4 |
| dp-armee | 10 | 3 | 2 |
| dp-dissuasion | 10 | 1 | 0 |
| dp-regul | 11 | 3 | 6 |
| dp-sol | 12 | 1 | 3 |
| dp-preference | 11 | 3 | 4 |
| dp-laicite | 10 | 2 | 0 |
| dp-cannabis | 11 | 2 | 0 |
| dp-scrutin | 9 | 3 | 2 |
| dp-republique | 10 | 4 | 6 |
| dp-snu | 11 | 6 | 1 |
| **Total** | **303** | **98** | **101** |

L’absence de `stanceNotes` ne signifie pas qu’une formation n’a jamais pris position; elle signifie seulement qu’aucune note individuelle n’est attachée ici. Inversement, une note n’est pas à elle seule une source traçable.

## Couverture héritée par formation

Ces nombres reproduisent les valeurs numériques actuelles. Ils ne sont pas des nombres de positions vérifiées.

| Formation | Valeurs numériques héritées | Fractionnaires | Valeurs migrées avec preuve individuelle |
| --- | ---: | ---: | ---: |
| LFI | 27 | 5 | 0 |
| PCF | 27 | 7 | 0 |
| Place publique | 27 | 11 | 0 |
| Les Écologistes | 27 | 13 | 0 |
| Renaissance | 25 | 10 | 0 |
| MoDem | 2 | 0 | 0 |
| UDI | 6 | 2 | 0 |
| Horizons | 26 | 11 | 0 |
| Les Républicains | 27 | 9 | 0 |
| UDR | 0 | 0 | 0 |
| Rassemblement national | 27 | 10 | 0 |
| Reconquête | 27 | 6 | 0 |
| Debout la France | 25 | 9 | 0 |
| Nouvelle Énergie | 7 | 2 | 0 |
| UPR | 3 | 0 | 0 |
| Lutte ouvrière | 13 | 0 | 0 |
| La France humaniste | 7 | 3 | 0 |

Les valeurs héritées de MoDem (2), UDR (0), UPR (3), UDI (6), Nouvelle Énergie (7), La France humaniste (7) et Lutte ouvrière (13) correspondent aux comptes indiqués dans le cahier des charges. La phase 2 doit vérifier chaque entrée et non reconduire ces chiffres par défaut.

## Scores thématiques du premier quiz

Le fichier contient 102 emplacements (17 formations × 6 thèmes) et 96 nombres. UPR en a un et Lutte ouvrière en a cinq; les autres fiches ont six nombres. Un champ global `positionsBasis` existe seulement pour Nouvelle Énergie et La France humaniste. Ces deux champs ne sont pas une justification détaillée, thème par thème. Les 96 nombres ont donc encore besoin d’une décision de provenance : dérivation à partir de positions sourcées, ou mention et justification explicites d’une estimation éditoriale.

## Résultat du validateur préparatoire

`node scripts/audit-position-traceability.js` : 303 valeurs héritées, 0 migrée; 303 manques de record individuel. Le mode strict est préparé pour la future structure : `node scripts/audit-position-traceability.js --strict` doit rester bloquant jusqu’à migration. Le validateur vérifiera aussi type de source, dates ISO, niveau de confiance et extrait de moins de 15 mots.

## Décisions de méthode à régler dans la migration

- Pour les 98 valeurs fractionnaires, écrire une règle et une justification propres à chaque valeur, ou supprimer la fraction.
- Pour une coalition, un même texte commun peut sourcer deux formations, mais les deux fiches doivent dire explicitement qu’il s’agit d’un accord partagé, et non de deux prises de position indépendantes.
- Pour les questions catégorielles, définir comment représenter plusieurs options soutenues par une formation avant de migrer les positions.
- Une valeur sans source directement pertinente et ouverte devient `null`; un site de parti général ne suffit pas à prouver une mesure particulière.

## Limite de ce lot

Aucune position n’a été changée ni attribuée à une nouvelle source dans ce lot. Les sources web de chaque position n’ont pas été ouvertes une à une. Cette étape établit l’inventaire et l’écart de provenance; elle ne constitue pas l’exécution complète de la phase 2. Les étapes restantes sont suivies dans [`avancement.md`](avancement.md).

