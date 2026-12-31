# Liens morts FR réparés — ancienne URL → nouvelle URL

Appliqué par `scripts/fix-liens-morts.js` dans `articles/*.html` (29 pages) et dans `content-export.json` (source du générateur, pour que la régénération ne les remette pas). Vérification : `node scripts/check-fr-links.js` → 0 lien mort sur 4 244 liens.
Les anciennes URL étaient de la forme `https://neybras-family.com/<ancien-slug>/` ; les nouvelles sont `https://neybras-family.com/articles/<slug>` ou `.../categorie-<x>`.

## Correspondances sûres (même sujet, même formulation)
| Ancienne URL | Nouvelle URL |
|---|---|
| /garde-des-enfants-au-maroc-cadre-juridique-et-jurisprudence/ | /articles/garde-enfants-hadana-maroc-conditions |
| /le-divorce-au-maroc-procedures-droits-et-reformes/ | /articles/divorce-maroc-moudawana-procedures-droits |
| /pension-alimentaire-au-maroc-obligations-calcul-et-recours/ | /articles/pension-alimentaire-nafaqa-maroc-calcul |
| /lheritage-en-droit-marocain-regles-calcul-et-planification/ | /articles/heritage-succession-droit-musulman-maroc |
| /lautorite-parentale-en-droit-marocain-wilaya-et-tutelle-legale/ | /articles/autorite-parentale-wilaya-tutelle-maroc |
| /les-erreurs-financieres-les-plus-frequentes-des-familles-marocaines/ | /articles/erreurs-financieres-familles-maroc-pieges |
| /epargne-pour-enfants-au-maroc-preparer-leur-avenir-financier/ | /articles/epargne-enfants-maroc-placements-strategie |
| /fintech-au-maroc-la-revolution-des-services-financiers/ | /articles/fintech-maroc-mobile-banking-crowdfunding |
| /budget-familial-au-maroc-methodes-et-outils-pratiques/ | /articles/budget-familial-maroc-methodes-outils |
| /charges-du-foyer-au-maroc-10-astuces-pour-reduire-ses-factures/ | /articles/reduire-charges-foyer-maroc-astuces-economies |
| /nutrition-familiale-au-maroc-bien-manger-sans-exploser-le-budget/ | /articles/nutrition-familiale-maroc-petit-budget |
| /developper-la-creativite-lintelligence-qui-construit-lavenir/ | /articles/creativite-enfant-activites-intelligence |
| /elever-un-enfant-confiant-le-fondement-de-la-reussite/ | /articles/confiance-en-soi-enfant-maroc |
| /outils-digitaux-et-reussite-scolaire-ce-que-dit-la-recherche/ | /articles/outils-numeriques-reussite-scolaire-recherche |
| /les-competences-du-futur-preparer-lenfant-au-monde-de-demain/ | /articles/competences-futures-enfant-maroc |
| /orientation-apres-bac-au-maroc-universite-privee-ou-publique/ | /articles/orientation-bac-universite-publique-privee-maroc |
| /etudes-a-letranger-le-guide-strategique-du-depart/ | /articles/etudes-etranger-maroc-guide-preparation |
| /lintelligence-artificielle-au-maroc-etat-des-lieux-et-perspectives-strategiques/ | /articles/intelligence-artificielle-maroc-etat-lieux |
| /leducation-digitale-au-maroc-etat-des-lieux-et-perspectives/ | /articles/education-numerique-maroc-etat-lieux |
| /concilier-travail-et-vie-de-famille-au-maroc-le-guide-pratique/ | /articles/equilibre-travail-famille-maroc-strategies |
| /week-ends-nature-autour-de-casablanca-8-idees-a-moins-de-2h/ | /articles/week-ends-nature-casablanca-escapades-famille |
| /escapades-familiales-maroc/ | /articles/escapades-familiales-maroc-budget-3000-mad |
| /tag/droit/, /tag/finance/, /tag/education/, /tag/tech/, /tag/lifestyle-famille/, /tag/voyage-decouverte/, /tag/sante-bien-etre/ | /categorie-droit, -finance, -education, -tech, -lifestyle-famille, -voyage-decouverte, -sante-bien-etre |

## Correspondances INCERTAINES (à valider)
| Ancienne URL | Nouvelle URL retenue | Pourquoi c'est incertain |
|---|---|---|
| /enfants-et-internet-au-maroc-proteger-sans-isoler/ | /articles/cyberharcelement-enfants-maroc-protection | Aucun article actuel ne s'appelle « Enfants et Internet » ; le plus proche par le sujet est le cyberharcèlement (10 pages concernées). Alternative : `photo-enfant-donnees-personnelles` (moins proche). |
| /cout-education-maroc/ | /articles/cout-education-privee-maroc-budget | Le lien disait « Le coût réel de l'éducation au Maroc » ; l'article actuel traite de l'éducation **privée** (13 pages concernées). |
| /responsabilite-des-etablissements-scolaires-au-maroc/ | /articles/responsabilite-ecoles-privees-maroc-accidents | Le lien parlait des établissements en général, l'article actuel des écoles **privées**. |
| /calendrier-de-sante-de-lenfant-au-maroc-vaccins-bilans-reperes/ | /articles/calendrier-vaccinal-enfant-maroc-vaccins | Intitulé élargi (« santé, bilans, repères ») ; l'article actuel est centré sur les vaccins. |
| /strategie-financiere-familiale-batir-un-plan-solide-au-maroc/ | /articles/strategie-financiere-famille-maroc-plan | Un second article proche existe (`finance-patrimoine-familial-maroc-strategies`) ; l'intitulé correspond mieux au premier. |
