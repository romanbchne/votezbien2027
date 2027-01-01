# Phase 3 — proposition méthodologique à valider

État au 1er janvier 2027. Cette note compare des règles hors production; elle ne change pas `scoring.js`. Les simulations utilisent les scores thématiques actuellement présents dans `data.js`. Elles évaluent des propriétés mathématiques et la stabilité des rangs, pas la justesse politique des codages. La phase 2 doit d’abord sourcer ces données.

## 1. Échelles du questionnaire de précision

Proposition de typage initial à discuter. Une échelle ordinale n’est pertinente que si les options représentent réellement davantage/moins d’une même dimension. « Catégorielle » signifie qu’on ne doit pas interpréter la distance entre deux options comme une quantité.

| Question | Type proposé | Pourquoi / conséquence méthodologique |
| --- | --- | --- |
| dp-retraites | Ordinale | Âge légal; comparer des niveaux d’âge, sans confondre durée, points et capitalisation. |
| dp-fortune | Catégorielle | Les options sont des instruments fiscaux différents. |
| dp-invest | Catégorielle | Paquets de financement et d’arbitrage distincts. |
| dp-propriete | Ordinale | Degré de propriété publique, sous réserve de préciser les secteurs concernés. |
| dp-rsa | Catégorielle | Modèles différents d’accompagnement et d’obligation; ne pas mesurer les écarts comme des heures équivalentes. |
| dp-revenu | Catégorielle | Revenu universel, revenu minimum garanti et minima actuels sont des dispositifs distincts. |
| dp-pouvoir-achat | Catégorielle | Prix, SMIC, négociation salariale, primes et baisse de prélèvements sont des instruments différents. |
| dp-sante | Catégorielle | Régulation, centres publics, incitations et délégation ne forment pas une échelle unique. |
| dp-logement | Catégorielle | Encadrement, construction, incitations et zonage sont des moyens différents. |
| dp-nucleaire | Catégorielle | Les propositions combinent maintien, construction, renouvelables et rythme; la position doit pouvoir porter sur plusieurs options. |
| dp-carbone | Ordinale | Hausser, garder ou supprimer un même instrument fiscal. |
| dp-thermique | Catégorielle | Les options distinguent des statuts juridiques/politiques précis, pas quatre degrés interchangeables. |
| dp-pesticides | Ordinale provisoire | Degré de restriction; vérifier que l’option « pas sans alternative » n’est pas un principe transversal plutôt qu’un degré. |
| dp-europe | Catégorielle | Approfondir, désobéir à certaines règles, primauté constitutionnelle et sortie de l’UE ne sont pas un seul axe. |
| dp-otan | Ordinale provisoire | Degré de participation à l’alliance, à confirmer avec une règle qui distingue alliance et commandement intégré. |
| dp-ukraine | Ordinale | Niveau de soutien militaire proposé. |
| dp-defense | Ordinale | Niveau de dépense proposé en part du PIB. |
| dp-armee | Catégorielle | Armée commune, coopération ou défense nationale sont des formes institutionnelles distinctes. |
| dp-dissuasion | Ordinale provisoire | Désarmement, maintien et modernisation; vérifier que les deux dernières ne constituent pas deux dimensions. |
| dp-regul | Ordinale provisoire | Intensité des restrictions et expulsions, avec distinction à préserver entre régularisation et éloignement. |
| dp-sol | Ordinale provisoire | Niveau de restriction, tout en séparant les dispositifs juridiques précis. |
| dp-preference | Catégorielle | Égalité des règles, durée de résidence et préférence nationale sont des mécanismes distincts. |
| dp-laicite | Ordinale provisoire | Étendue du champ d’application; définir les lieux et publics comparés. |
| dp-cannabis | Ordinale | Du régime légal encadré à une interdiction/répression plus forte. |
| dp-scrutin | Ordinale provisoire | Part de proportionnelle, avec une définition chiffrée de l’option intermédiaire. |
| dp-republique | Catégorielle | Nouvelle République, modification de la Ve et statu quo sont des architectures distinctes. |
| dp-snu | Catégorielle | Absence, volontariat militaire, obligation civile et obligation militaire diffèrent par nature, pas seulement par intensité. |

Pour une question catégorielle, proposition de représentation : `value` est la ou les options explicitement soutenues, référencées par identifiant stable. Une réponse de la personne correspond à une option; aucun score intermédiaire n’est déduit. « Aucune de ces options » reste une réponse distincte de « neutre » et « je ne sais pas ». Une formation peut soutenir plusieurs options si les sources le montrent; chaque affirmation garde sa preuve. En l’absence de preuve, la position reste inconnue, pas « aucune ».

## 2. Banque adaptative et arrêt du questionnaire de précision

Le moteur actuel autorise un arrêt dès 4 réponses avec 10 points d’avance, puis s’arrête au plus tard après 18. C’est trop tôt pour les profils pouvant ne pas rencontrer un thème important.

Proposition à tester après la phase 2 :

- 8 réponses au minimum avant un résultat détaillé ou un arrêt anticipé.
- Au moins une question sur chaque thème prioritaire choisi et au moins 4 thèmes distincts sur les 6, sous réserve d’une question documentée disponible.
- Après la huitième réponse, afficher « M’arrêter là »; continuer jusqu’à 18 maximum. Durée à présenter comme estimation selon le rythme, pas garantie.
- Autoriser un arrêt anticipé automatique seulement si le même premier reste premier dans tous les tests leave-one-out qui retirent tour à tour une réponse, et si le niveau de positions documentées est suffisant. Un simple écart de points ne suffit pas.
- Si les sources ne permettent pas cette couverture, le signaler et proposer de poursuivre ou d’arrêter sans fabriquer de classement.

## 3. Comparaison des pourcentages

Le moteur actuel calcule la proximité thématique par `1 − |réponse − position| / 4`. Sur un profil neutre, un parti codé près du centre obtient donc mécaniquement un meilleur score qu’un parti codé à une extrémité.

Trois formules ont été exécutées sur les mêmes 6 scores thématiques et les mêmes profils :

1. **Actuelle — proximité** : `100 × (1 − |u − p| / 4)`.
2. **Directionnelle — accord/désaccord centré** : `50 + 50 × (u/2) × (p/2)`. Une réponse neutre n’est pas une preuve d’accord avec une formation et vaut donc 50 sur chaque axe.
3. **Hybride — proximité et direction** : moyenne de 1 et 2. Elle conserve une part de proximité tout en réduisant le bonus automatique du centre.

Les calculs sont reproduits par `node scripts/simulate-method-phase3.js` :

| Profil simulé | Actuelle | Directionnelle | Hybride |
| --- | --- | --- | --- |
| Neutre sur les 6 thèmes — score max et premiers résultats | plage de 61,95 à 88,70; MoDem 88,7, LFH 88,5, UDI 86,8 | 50 pour toutes les formations comparables; aucun premier distinct | plage de 55,98 à 69,35; MoDem 69,3, LFH 69,3, UDI 68,4 |
| Toutes les réponses très à gauche | LFI 82,5; LO 81,7; LE 81,3 | LFI 82,5; LO 81,7; LE 81,3 | LFI 82,5; LO 81,7; LE 81,3 |
| Toutes les réponses très à droite | Reconquête 87,7; UDR 86,3; RN 79,0 | Reconquête 87,7; UDR 86,3; RN 79,0 | Reconquête 87,7; UDR 86,3; RN 79,0 |
| Profil composite (mélange des 6 axes) | LE 80,2; LFH 77,5; PP 77,0 | LE 65,4; LFI 63,0; PP 62,6 | LE 72,8; PP 69,8; LFH 67,7 |

Sur 10 000 profils déterministes tirant une réponse indépendante et uniforme parmi −2, −1, 0, 1 et 2 sur chaque thème, la formule hybride change le premier résultat par rapport à la formule actuelle dans 29,98 % des cas. Ce n’est pas une prédiction d’électeurs : c’est un test de sensibilité sur les valeurs codées du fichier. Dans le test de copie des scores d’une formation, la formation reste en tête pour 16 des 16 formations ayant au moins quatre thèmes codés avec les formules actuelle et hybride; la formule directionnelle n’en place que 5 sur 16 en tête. UPR n’est pas classable dans ce test car elle n’a qu’un score thématique dans le fichier.

**Lecture proposée :** la formule directionnelle enlève l’effet « tout neutre = proximité du centre », mais change trop le classement des profils copiés. L’hybride réduit le score maximal des réponses neutres et conserve les profils copiés, mais son changement de premier sur près de 30 % des profils aléatoires impose une validation humaine et un test utilisateur. Aucune formule n’est prête à remplacer l’actuelle sans accord.

### Incertitude et égalités

- Afficher le nombre de positions effectivement comparées et leur couverture; une couverture faible ne doit pas recevoir un pourcentage complet.
- Étiquette candidate « profil peu tranché » si une majorité nette des réponses exploitables est neutre ou faible en intensité. Le seuil exact doit être fixé sur les distributions réelles, pas choisi pour obtenir un résultat particulier.
- Comparer les formations sur le même ensemble de questions pour le classement principal; si le jeu commun est insuffisant, afficher des résultats partiels et prévenir que les scores reposent sur des ensembles différents.
- Tester la stabilité du premier sous une perturbation indépendante de ±20 % des poids de thème. Dans les 1 000 perturbations par profil de la simulation, le premier reste identique dans 63,7 % des cas neutres et 64,9 % des cas très à gauche avec la formule actuelle; 60,3 % et 66,7 % avec l’hybride. Les réponses neutres avec la formule directionnelle restent toutes ex æquo, donc son 100 % de stabilité ne signifie pas qu’un premier est établi.
- Proposition de quasi-égalité : la signaler si l’écart affiché est faible **ou** si une perturbation plausible des poids change le premier. Le seuil à retenir doit être arrêté après répétition sur données sourcées et scénarios de priorités.

## 4. Poids et priorité donnée par la personne

Les poids actuels des 6 thèmes sont Économie 0,24; Société 0,16; Autorité 0,16; Europe 0,14; Immigration 0,14; Écologie 0,16. Ils totalisent 1. Le premier questionnaire calcule une moyenne par thème avant agrégation, ce qui empêche mécaniquement un thème avec plus de questions de compter davantage juste parce qu’il est plus fourni.

En revanche, le score des réponses de précision ajoute actuellement chaque question répondue avec un poids de base fixe et un multiplicateur du thème. Un thème dans lequel plus de questions sont posées peut donc peser davantage. Proposition : calculer d’abord une moyenne par thème sur les questions comparables, puis agréger les thèmes avec les poids; afficher le nombre de questions qui entre dans chaque moyenne.

Les priorités actuelles ×2,0, ×1,6 et ×1,3 produisent une hiérarchie assez précise sans justification empirique dans le dépôt. Hypothèse à simuler : donner un même ×1,5 à chacun des trois thèmes choisis, plafonné à trois, ou garder l’ordre choisi mais tester la sensibilité. Dans les deux cas, priorité et position restent séparées : la priorité pondère la comparaison et la sélection des questions, jamais la réponse politique elle-même.

## 5. Formulation des 22 questions générales — propositions, sans modification

Les propositions ci-dessous visent deux options de longueur et de registre plus proches. Elles ne changent pas les positions calculées et ne sont pas appliquées avant validation.

| ID | Formulation actuelle, en bref | Proposition de paire après révision |
| --- | --- | --- |
| eco-1 | Les plus aisés contribuent davantage / limiter les prélèvements pour les hauts revenus. | A : « Augmenter les prélèvements sur les très hauts revenus et patrimoines. » B : « Réduire les prélèvements sur les très hauts revenus et patrimoines. » |
| eco-2 | Augmenter les services publics, quitte à recettes/dette / éviter dépenses et prélèvements, quitte à réduire/réorganiser. | A : « Augmenter les moyens des services publics, même si cela exige des recettes supplémentaires. » B : « Contenir les dépenses publiques, même si cela exige de réorganiser certains services. » |
| eco-3 | Protéger les salariés, plus de règles / souplesse pour embaucher. | A : « Renforcer les protections des salariés, même si les règles d’embauche sont plus exigeantes. » B : « Assouplir les règles d’embauche, même si les protections des salariés diminuent. » |
| eco-4 | État oriente et réduit les inégalités / État fixe règles simples et laisse agir. | A : « Donner à l’État un rôle actif pour orienter l’économie et réduire les inégalités. » B : « Limiter l’intervention de l’État et laisser davantage les entreprises et les individus décider. » |
| eco-5 | Abaisser l’âge pour partir plus tôt / le relever pour finances publiques. | A : « Fixer un âge légal de départ plus bas que le calendrier actuel. » B : « Fixer un âge légal de départ plus haut que le calendrier actuel. » Why proposé : « Cette question compare l’âge légal minimal de départ. Elle ne porte pas sur la durée de cotisation ni sur le financement des retraites. » |
| soc-1 | Réduire les écarts de résultats / mêmes règles et mêmes chances sans objectif de résultat. | A : « Prioriser la réduction des écarts de résultats entre groupes sociaux et territoires. » B : « Prioriser des règles identiques et l’égalité des chances entre groupes et territoires. » |
| soc-2 | Faire évoluer rapidement les lois / préserver repères et traditions. | A : « Permettre aux règles d’évoluer lorsque les modes de vie changent. » B : « Maintenir plus longtemps les règles existantes pour préserver des repères communs. » |
| soc-3 | Liberté individuelle / règle commune pour la cohésion. | A : « Faire primer la liberté individuelle, sauf nécessité clairement établie. » B : « Faire primer une règle commune lorsqu’elle protège la cohésion collective. » |
| auth-1 | Prévention/réinsertion / sanctions/forces de l’ordre. | A : « Prioriser la prévention et la réinsertion pour réduire la délinquance et la récidive. » B : « Prioriser les sanctions et la présence policière pour réduire la délinquance et la récidive. » |
| auth-2 | Limiter la surveillance, même si contrôles compliqués / accepter davantage si sécurité. | A : « Limiter les pouvoirs de surveillance et l’accès de l’État aux données personnelles. » B : « Étendre les pouvoirs de surveillance et l’accès aux données pour renforcer les contrôles. » |
| auth-3 | Réduire récidive/réinsertion / sanctionner/dissuader. | A : « Donner la priorité à des peines qui réduisent la récidive et facilitent la réinsertion. » B : « Donner la priorité à des peines qui sanctionnent l’acte et dissuadent de nouvelles infractions. » |
| auth-4 | Contrôle du Parlement, décisions plus lentes / programme appliqué plus vite, contrôle moins contraignant. | A : « Renforcer le contrôle parlementaire, même si certaines décisions du gouvernement prennent plus de temps. » B : « Donner plus de marge au gouvernement, même si le contrôle parlementaire est moins fréquent. » |
| europe-1 | Transférer plus de décisions/moyens à l’UE / garder plus au niveau français. | A : « Transférer davantage de décisions et de moyens à l’Union européenne. » B : « Garder davantage de décisions et de moyens au niveau français. » |
| europe-2 | Respecter règles budgétaires communes / s’en écarter si priorités nationales. | A : « Appliquer les règles budgétaires européennes communes, même si elles imposent des efforts. » B : « S’en écarter lorsque les priorités nationales l’exigent, même si les partenaires contestent ce choix. » |
| europe-3 | Agir en cadres communs, compromis / décider seul en défense/diplomatie. | A : « Agir d’abord dans des cadres communs, même si cela exige des compromis avec les partenaires. » B : « Décider seul des priorités françaises, même si l’action commune devient plus difficile. » |
| immig-1 | Contrôle + accueil/intégration / réduire fortement les entrées + durcir le séjour. | A : « Prioriser l’accueil et l’intégration, avec des règles d’entrée stables. » B : « Prioriser la baisse des entrées, avec des règles d’admission plus strictes. » |
| immig-2 | Garantir largement l’asile et l’examiner vite / restreindre et conditionner l’accès. | A : « Maintenir un accès large à l’asile et renforcer les moyens d’examen des demandes. » B : « Restreindre l’accès à l’asile et renforcer les conditions d’admission des demandes. » |
| immig-3 | Nationalité accessible aux personnes intégrées / plus difficile et sélective. | A : « Maintenir des critères d’accès à la nationalité accessibles aux personnes durablement intégrées. » B : « Renforcer les critères d’accès à la nationalité et les conditions de résidence. » |
| ecology-1 | Transition accélérée, contraintes / avancer progressivement, réduire contraintes. | A : « Accélérer la transition écologique en acceptant davantage de changements pour les ménages et les entreprises. » B : « Étaler la transition écologique pour limiter les changements imposés aux ménages et aux entreprises. » |
| ecology-2 | Obligations environnementales, même si coût / limiter contraintes, préserver compétitivité. | A : « Renforcer les obligations environnementales, même si les coûts de production augmentent. » B : « Limiter les obligations environnementales, même si les réductions d’émissions sont plus lentes. » |
| ecology-3 | Changer vite les pratiques agricoles avec accompagnement / changer progressivement pour protéger production/revenu. | A : « Accélérer les changements agricoles pour réduire pollution et émissions, avec un soutien aux exploitations. » B : « Étaler les changements agricoles pour préserver production et revenus, avec un soutien aux exploitations. » |
| ecology-4 | Transports collectifs fréquents/abordables / liberté automobile là où bus peu pratiques. | A : « Orienter d’abord les investissements vers des transports collectifs fréquents et abordables. » B : « Orienter d’abord les investissements vers le réseau routier et les déplacements en voiture. » |

Les termes « même si », « pour » ou une justification de conséquence doivent apparaître avec une construction parallèle. `plain` et `why` ne doivent pas présenter un argument convaincant d’un seul côté. La banque de précision doit aussi séparer les lois en vigueur, propositions, votes et préférences, sans faire passer une proposition parlementaire pour du droit applicable.

L’interface équilibre déjà le côté d’affichage des propositions. Proposition complémentaire : varier dans le questionnaire le sens de formulation, sans ajouter de doubles négations (« renforcer » sur certaines questions, « limiter » sur d’autres) et sans inverser la valeur enregistrée. Tester l’effet sur la compréhension et le biais d’acquiescement avant d’ajouter ces formulations.

## 6. Inclusion des partis et statut des personnes

Règle proposée pour le comparateur : inclure une formation si son existence politique peut être établie et si elle présente une position sourçable sur les sujets; afficher sa couverture réelle. La CNCCFP peut confirmer l’existence administrative, pas ses opinions. Inclure une personne dans la liste de candidatures seulement avec une déclaration explicite ou une désignation formelle publiée par un parti. Distinguer « déclaration personnelle », « désignation par le parti », « statut officiel après contrôle du Conseil constitutionnel », « retrait/désistement » et « personne évoquée sans candidature ». Une déclaration n’équivaut pas à une candidature officielle; la liste officielle des candidats ne peut précéder la publication de la décision du Conseil constitutionnel.

Bertrand, Riner et les personnes présentes dans le fichier mais non comparées doivent être traités par cette règle commune : mention de leur statut et de la raison d’inclusion/exclusion, ou absence du sélecteur. Les positions d’un parti ne doivent jamais être attribuées automatiquement à la personne qui le représente.

## Décisions à recueillir avant changement du moteur

1. Valides-tu l’approche hybride comme piste de test, en acceptant que le premier résultat change dans environ 30 % des profils aléatoires, ou préfères-tu la formule directionnelle malgré ses résultats clonés moins cohérents ?
2. Confirmer le minimum de 8 questions, le maximum de 18, et le critère de stabilité leave-one-out pour arrêter tôt.
3. Confirmer si les priorités deviennent toutes ×1,5 ou si leur rang (×2,0, ×1,6, ×1,3) est conservé après une analyse supplémentaire.
4. Faut-il intégrer l’éducation, la santé, la sécurité du quotidien, l’agriculture ou le numérique ? Si oui, lesquels sont prioritaires pour rester sous 10 minutes, et quels thèmes actuels peuvent être regroupés ?
5. Valider le principe d’exiger le même ensemble de questions documentées pour comparer les formations, même si cela réduit le nombre de pourcentages affichés.

Après la phase 2, les simulations devront être répétées avec les seules positions sourcées, les questions catégorielles correctement encodées et des profils réels de couverture. Aucun de ces résultats hors production ne prouve la validité électorale du quiz.

