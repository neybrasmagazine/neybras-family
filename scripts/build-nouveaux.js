// Construit content-nouveaux.json (12 articles de décembre 2026) à partir des textes validés.
// Texte repris mot pour mot. Marquage : "@mention " = mention d'information générale ;
// [texte](url) = lien ; "@urgence" = encadré d'urgence (article anxiété) ; {ar:...} = texte arabe.
const fs = require('fs');
const path = require('path');

const A = [
{
 slug: 'aide-sociale-directe-600-dh-janvier-2027', tag: 'finance',
 links: ['budget-familial-maroc-methodes-outils', 'reduire-charges-foyer-maroc-astuces-economies', 'erreurs-financieres-familles-maroc-pieges'],
 title: `600 DH au minimum : ce que janvier change chez vous`,
 rubrique: `Finance et pouvoir d’achat. Le plancher de l’aide sociale directe passe à 600 DH le 1er janvier 2027.`,
 chapo: `Cent dirhams de plus par mois. Pour un budget serré, ce n’est pas un détail.`,
 body: [
`Au moment de compter les courses, les fournitures et la facture d’électricité, chaque billet a sa place. À partir du 1er janvier 2027, le montant minimal de l’aide sociale directe passe de 500 à 600 DH par mois. Le décret a été publié au Bulletin officiel le 7 décembre.`,
`Une précision s’impose. La hausse porte sur le plancher. Une famille qui reçoit déjà davantage ne doit pas compter d’office sur cent dirhams supplémentaires.`,
`Janvier apporte aussi un changement de guichet. L’Agence nationale du soutien social prend en charge la gestion du régime et le versement des aides, pour plus de quatre millions de ménages. La trajectoire annoncée se poursuit, avec un minimum de 1 000 DH visé en 2031.`,
`Avant la nouvelle année, prenez un moment pour vérifier votre situation au Registre social unifié. Une naissance, un départ du foyer ou un changement de ressources méritent d’y figurer. Gardez vos justificatifs à portée de main. Et refusez tout intermédiaire qui réclame de l’argent pour « débloquer » un dossier.`,
`Votre fiche familiale dit-elle encore la vérité sur votre foyer ?`]
},
{
 slug: 'impot-revenu-fiche-de-paie-2027', tag: 'finance',
 links: ['strategie-financiere-famille-maroc-plan', 'budget-familial-maroc-methodes-outils', 'reduire-charges-foyer-maroc-astuces-economies'],
 title: `Fin janvier, lisez votre fiche de paie autrement`,
 rubrique: `Salaires. Ce que la loi de finances 2027 change à l’impôt sur le revenu des familles.`,
 chapo: `La bonne nouvelle ne fera pas de bruit. Elle tiendra sur une ligne de votre bulletin.`,
 body: [
`La loi de finances 2027 allège l’impôt sur le revenu dès janvier. La part exonérée passe de 40 000 à 60 000 DH de revenu net imposable par an. Les frais professionnels des salariés du régime général sont déduits à 45 %, dans la limite de 35 000 DH. Chaque personne à charge ouvre droit à 700 DH de réduction par an, avec un plafond de 4 200 DH.`,
`Prenons une famille avec trois personnes à charge et 96 000 DH de revenu net imposable par an. À revenu imposable identique, son impôt passe de 9 000 à 3 100 DH. Le gain approche 492 DH par mois. Ce calcul est une illustration. Il ne tient pas compte du nouvel effet des frais professionnels, et votre situation peut différer.`,
`Les salaires minimums ont eux aussi bougé en 2026. Le SMIG atteint 3 422,72 DH bruts par mois, soit environ 3 190 DH nets. Le salaire minimum agricole représente 2 533,44 DH bruts pour 26 jours.`,
`À la réception de la paie, comparez décembre et janvier, ligne par ligne. Un écart vous surprend ? Posez la question au service paie, bulletin en main.`,
`@mention Information générale, qui ne remplace pas un conseil fiscal.`]
},
{
 slug: 'cheque-garantie-clinique-interdit', tag: 'sante-bien-etre',
 links: ['calendrier-vaccinal-enfant-maroc-vaccins', 'reduire-charges-foyer-maroc-astuces-economies', 'responsabilite-ecoles-privees-maroc-accidents'],
 title: `À la clinique, pas de chèque de garantie`,
 rubrique: `Santé. Ce que la loi interdit et comment réagir.`,
 chapo: `On vient pour se soigner. On ne devrait pas avoir à signer un chèque en gage.`,
 body: [
`La scène se joue souvent à l’accueil, dans l’inquiétude. Un proche attend, et l’on vous demande un chèque « juste au cas où ». Cette pratique est interdite. L’article 544 du Code pénal la vise. En cas de tiers payant, la loi 131-13 interdit aussi d’exiger une provision au-delà de la part restant à la charge du patient.`,
`Il faut distinguer deux gestes. Régler par chèque des soins facturés reste possible. Remettre un chèque en garantie ne l’est pas.`,
`Le sujet est revenu au premier plan le 21 décembre 2026. Le ministre de la Santé, Youns Bjijou, a promis de combattre les chèques de garantie et les sommes réclamées hors facturation. Le ministère veut aussi accélérer la révision de la tarification de référence, qui sert de base aux remboursements.`,
`Gardez votre calme et demandez l’exigence par écrit. Réclamez une facture détaillée et conservez chaque reçu. Vous pouvez signaler les faits au ministère de la Santé ou saisir le parquet, comme le recommande le Conseil de la concurrence. En cas d’urgence, les soins passent d’abord.`,
`@mention Information générale, qui ne remplace pas un conseil juridique.`]
},
{
 slug: 'ia-devoirs-quatre-regles', tag: 'education',
 links: ['outils-numeriques-reussite-scolaire-recherche', 'intelligence-artificielle-maroc-etat-lieux', 'education-numerique-maroc-etat-lieux'],
 title: `L’IA à la table des devoirs`,
 rubrique: `Éducation et numérique. Quatre règles pour que l’intelligence artificielle aide à apprendre.`,
 chapo: `Un bon tuteur ne tient pas le stylo à la place de l’élève.`,
 body: [
`Il est 19 heures. L’exercice résiste, et le téléphone propose une réponse en quelques secondes. La tentation est grande. Interdire règle rarement la question. Mieux vaut fixer, ensemble, une façon de faire.`,
`L’élève essaie d’abord seul. Il demande ensuite une explication, pas une copie à recopier. Puis il reformule avec ses propres mots. Enfin, il vérifie l’essentiel dans son cours ou son manuel, car un assistant peut se tromper avec beaucoup d’assurance.`,
`La formulation de la demande change tout. Un collégien peut écrire : « Pose-moi cinq questions une par une, puis explique mes erreurs. » Un lycéen peut demander : « Ne donne pas la réponse, indique seulement où mon raisonnement s’égare. » Pour une dissertation, l’outil aide à éprouver un plan. La rédaction reste celle de l’élève.`,
`Avant d’installer une application, lisez avec votre enfant son âge minimal et ses règles de confidentialité. Et rappelez-lui de ne pas y saisir d’informations personnelles.`,
`Le meilleur test tient en une phrase, à table : « Tu m’expliques comment tu as trouvé ? »`]
},
{
 slug: 'daam-sakane-indivision-premier-logement', tag: 'finance',
 links: ['heritage-succession-droit-musulman-maroc', 'finance-patrimoine-familial-maroc-strategies', 'strategie-financiere-famille-maroc-plan'],
 title: `Un premier toit, même avec une part d’héritage`,
 rubrique: `Logement. Daam Sakane : montants, conditions, indivision et Marocains du monde.`,
 chapo: `Vous détenez une part de la maison de vos parents. L’aide au logement ne vous est plus forcément fermée.`,
 body: [
`Daam Sakane accompagne l’achat d’une résidence principale. L’État apporte 100 000 DH pour un logement jusqu’à 300 000 DH toutes taxes comprises. L’aide est de 70 000 DH au-delà, jusqu’à 700 000 DH.`,
`Depuis la loi de finances 2026, une part détenue en indivision, après un héritage par exemple, n’est plus un obstacle. Il reste des conditions. L’acheteur ne doit pas posséder la totalité d’un logement ni avoir déjà bénéficié d’une aide de l’État au logement. Le bien compte au moins deux pièces. Il doit rester la résidence principale pendant cinq ans, sans être loué.`,
`Les Marocains résidant à l’étranger ont accès aux mêmes montants, aux mêmes conditions. La demande se dépose en ligne, avant la signature de l’acte définitif, sur daamsakane.ma. Préparez votre carte nationale ou consulaire, le compromis de vente et le permis d’habiter. La liste affichée sur la plateforme au moment de la demande fait foi.`,
`Un dernier conseil avant de verser une avance : vérifiez votre éligibilité, puis seulement engagez-vous.`]
},
{
 slug: 'massar-connexion-mot-de-passe', tag: 'education',
 links: ['education-numerique-maroc-etat-lieux', 'outils-numeriques-reussite-scolaire-recherche', 'orientation-bac-universite-publique-privee-maroc'],
 title: `Massar sans stress`,
 rubrique: `Vie scolaire. Se connecter et retrouver un mot de passe perdu.`,
 chapo: `Un mot de passe oublié ne doit pas gâcher la soirée.`,
 body: [
`Massar réunit une partie de la vie scolaire, des notes aux absences. Deux portes d’entrée existent, et il faut choisir la bonne. L’élève passe par [Massar Moutamadris](https://massarservice.men.gov.ma/moutamadris). Le parent utilise [Massar Waliye](https://massarservice.men.gov.ma/waliye), où il crée d’abord son compte.`,
`Sur la page de connexion, le lien « {ar:نسيت كلمة المرور؟} » permet de récupérer un mot de passe oublié. L’élève se munit de son code Massar. S’il ne l’a plus, l’administration de l’établissement peut le lui communiquer. Si l’accès reste bloqué, adressez-vous à elle directement.`,
`Méfiez-vous des faux formulaires et des intermédiaires. Ne confiez jamais le mot de passe de votre enfant à un inconnu.`,
`Et si la consultation des notes devenait un rendez-vous calme, une fois par semaine, plutôt qu’un contrôle surprise ?`]
},
{
 slug: 'ecole-pionniere-effets-pour-votre-enfant', tag: 'education',
 links: ['competences-futures-enfant-maroc', 'cout-education-privee-maroc-budget', 'education-numerique-maroc-etat-lieux'],
 title: `École pionnière : qu’est-ce que cela change pour votre enfant ?`,
 rubrique: `Éducation. Le déploiement des Écoles pionnières et les premiers résultats.`,
 chapo: `Reprendre les bases avant d’aller plus loin. L’idée paraît simple, et elle gagne du terrain.`,
 body: [
`Lancé en 2023-2024 dans 626 écoles primaires, le programme en couvrait 4 626 en 2025-2026, soit environ 54 % du primaire public. Il commence chaque rentrée par un temps de remédiation en arabe, en français et en mathématiques, et le suivi se poursuit ensuite.`,
`Les premiers résultats sont encourageants. Selon un rapport préliminaire publié en septembre 2026, un élève situé au milieu du classement progresse, après un an, jusqu’à un niveau proche de celui d’un élève placé au 72e rang sur 100. L’avantage reste réel les années suivantes, avec une ampleur moindre. L’étude mesure une progression. Elle ne dit pas le niveau de chaque école.`,
`Pour les plus petits, la scolarisation avance aussi. Le taux d’accès au préscolaire a atteint 82,3 % en 2025-2026, et le public invite les familles à inscrire les enfants dès quatre ans.`,
`À la prochaine réunion, demandez à l’enseignant ce que votre enfant maîtrise déjà et ce qu’il consolide. La réponse vaut mieux qu’une étiquette sur le portail.`]
},
{
 slug: 'dossier-sante-partage-projet-loi-52-26', tag: 'sante-bien-etre',
 links: ['calendrier-vaccinal-enfant-maroc-vaccins', 'intelligence-artificielle-maroc-etat-lieux', 'reduire-charges-foyer-maroc-astuces-economies'],
 title: `Bientôt un dossier de santé unique ?`,
 rubrique: `Santé numérique. Ce que prévoit le projet de loi 52.26.`,
 chapo: `Les analyses dans un tiroir, l’ordonnance dans un sac, le compte rendu introuvable. Beaucoup de familles connaissent la scène.`,
 body: [
`Le projet de loi 52.26, adopté en Conseil de gouvernement, veut y mettre de l’ordre. Il prévoit un dossier médical partagé pour chaque patient, un identifiant de santé et une plateforme nationale. Le texte encadre l’accès aux données, définit des droits pour les patients et prévoit des sanctions.`,
`Restons au conditionnel. Il s’agit d’un projet, et non d’une loi en vigueur. Ses modalités peuvent encore évoluer, et son application demandera du temps.`,
`L’enjeu dépasse la technique. L’assurance maladie obligatoire couvrait plus de 32 millions de personnes en 2025, soit 88 % de la population. Un dossier bien tenu pourrait rendre le parcours de soins plus lisible. Il ne réduira pas à lui seul ce que les ménages paient de leur poche.`,
`En attendant, constituez un classeur familial : ordonnances, résultats, vaccinations et allergies. Qui, chez vous, saurait le retrouver en urgence ?`]
},
{
 slug: 'anxiete-scolaire-adolescent-signes', tag: 'sante-bien-etre',
 links: ['confiance-en-soi-enfant-maroc', 'cyberharcelement-enfants-maroc-protection', 'equilibre-travail-famille-maroc-strategies'],
 title: `Mal au ventre avant l’école : quand faut-il s’inquiéter ?`,
 rubrique: `Bien-être. Reconnaître l’anxiété scolaire et accompagner son adolescent.`,
 chapo: `Parfois, l’inquiétude parle d’abord par le corps.`,
 body: [
`@urgence`,
`Le réveil devient une négociation. Les maux de tête ou de ventre reviennent, le sommeil se dérègle, l’humeur se ferme. Les notes peuvent chuter d’un coup. Aucun de ces signes ne suffit à poser un diagnostic. Leur répétition mérite qu’on s’arrête.`,
`Commencez par écouter, loin du bulletin. « Qu’est-ce qui te pèse le plus en ce moment ? » ouvre plus de portes que « Tu as révisé ? ». Aidez votre enfant à retrouver un rythme réaliste, avec du sommeil, du mouvement et de vraies pauses. Saluez l’effort, pas seulement la note.`,
`Si les signes durent, consultez un médecin, qui pourra orienter vers un psychologue ou un pédopsychiatre. Prévenir l’établissement aide aussi à alléger la pression.`,
`N’attendez pas si votre adolescent parle de mourir ou de se faire du mal. Restez auprès de lui et appelez le SAMU au [141](tel:141), ou la protection civile au [15](tel:15). Le centre d’écoute de l’Observatoire national des droits de l’enfant est joignable au [2511](tel:2511).`,
`Demander de l’aide n’est pas un échec de parent. C’est une façon de dire à son enfant qu’il n’est pas seul.`]
},
{
 slug: 'ecole-privee-contrat-assurance', tag: 'droit',
 links: ['responsabilite-ecoles-privees-maroc-accidents', 'cout-education-privee-maroc-budget', 'autorite-parentale-wilaya-tutelle-maroc'],
 title: `École privée : ce qu’il faut lire avant de signer`,
 rubrique: `Droit et vie quotidienne. Contrat, assurance et certificats : les repères des parents.`,
 chapo: `On choisit une école avec le cœur. On signe son contrat avec les yeux grands ouverts.`,
 body: [
`Depuis la rentrée 2023-2024, un contrat-type sert de référence entre les familles et les écoles privées. Il porte sur la scolarité, les frais d’inscription, l’assurance et les services comme le transport ou la cantine. Demandez-le, lisez-le avant de payer et gardez-en un exemplaire signé.`,
`L’assurance mérite une attention particulière. Les établissements privés doivent veiller à ce que tous leurs élèves soient couverts contre les accidents scolaires et informer les parents des garanties du contrat (loi 59-21, art. 39). Demandez ce qui est couvert, et jusqu’à quel montant.`,
`Un impayé ne doit pas prendre la scolarité de l’enfant en otage. Le contrat-type écarte la rétention des bulletins et des certificats de départ pour un différend financier.`,
`En cas de désaccord, écrivez d’abord à la direction, avec vos reçus. Si le litige persiste, saisissez la direction provinciale de l’Éducation nationale.`,
`@mention Information générale, qui ne remplace pas un conseil juridique.`]
},
{
 slug: 'photo-enfant-donnees-personnelles', tag: 'lifestyle-famille',
 links: ['cyberharcelement-enfants-maroc-protection', 'education-numerique-maroc-etat-lieux', 'confiance-en-soi-enfant-maroc'],
 title: `La photo de trop`,
 rubrique: `Famille et numérique. Protéger l’image et les données de ses enfants.`,
 chapo: `La photo est tendre aujourd’hui. Votre enfant l’aimera-t-il à quinze ans ?`,
 body: [
`Un premier jour d’école, un spectacle, une médaille. On partage par fierté. Mais une image circule, se copie et reste. Ajoutez un uniforme, un nom d’établissement et un horaire, et vous dessinez sans le vouloir les habitudes d’un enfant.`,
`Avant de publier, recadrez, retirez la localisation et limitez l’audience. Demandez aussi à l’enfant son avis, dès qu’il peut le donner.`,
`L’école et le club ont leur part. Quand ils sollicitent une autorisation, demandez où l’image paraîtra, pour quel usage et pendant combien de temps. Vous pouvez refuser.`,
`La loi 09-08 protège les données personnelles. Elle permet notamment d’accéder à ces données, de les faire rectifier et de s’opposer à leur traitement pour des motifs légitimes. Commencez par une demande écrite au responsable. Sans réponse satisfaisante, vous pouvez saisir la [CNDP](https://www.cndp.ma/) à l’adresse [plainte@cndp.ma](mailto:plainte@cndp.ma).`,
`Le plus beau souvenir n’a pas toujours besoin d’un public.`,
`@mention Information générale, qui ne remplace pas un conseil juridique.`]
},
{
 slug: 'sorties-nature-rabat-marrakech-tanger', tag: 'voyage-decouverte',
 links: ['week-ends-nature-casablanca-escapades-famille', 'escapades-familiales-maroc-budget-3000-mad', 'calculateur-vacances-famille'],
 title: `Trois villes, un dimanche dehors`,
 rubrique: `Évasion. Des idées de nature en famille à Rabat, Marrakech et Tanger.`,
 chapo: `Parfois, il suffit d’ombre, d’un goûter et de quelques heures sans écran.`,
 body: [
`À Rabat, le Jardin d’essais botaniques offre dix-sept hectares de calme en pleine ville. Les plus petits y ramassent des formes et des couleurs, les grands y ralentissent. Il est annoncé fermé le lundi. Pour une sortie plus longue, la forêt de la Maâmora appelle le pique-nique.`,
`À Marrakech, le Jardin Secret se découvre au cœur de la médina. Sur la route d’Amizmiz, le Jardin Ocre réunit botanique, potager et espace pédagogique. Les familles qui veulent prendre de la hauteur regarderont vers l’Atlas, après avoir consulté la météo.`,
`À Tanger, la forêt Perdicaris déroule ses sentiers dans le quartier de la Montagne. Le cap Spartel prolonge la journée face au large. Près de l’eau et des rochers, gardez les enfants à portée de main.`,
`Avant de partir, vérifiez les horaires et les tarifs, qui changent. Emportez de l’eau, des chapeaux et un sac pour les déchets. Puis laissez à chaque enfant le choix d’une halte. C’est souvent celle dont il se souviendra.`]
}
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function inline(s) {
  s = esc(s);
  s = s.replace(/\{ar:([^}]+)\}/g, '<span dir="rtl" lang="ar">$1</span>');
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, t, u) => {
    const ext = /^https?:/.test(u) ? ' target="_blank" rel="noopener noreferrer"' : '';
    const cls = u.startsWith('tel:') ? ' class="nf-tel"' : '';
    return `<a href="${u}"${ext}${cls}>${t}</a>`;
  });
  return s;
}

const export_ = require('../content-export.json').db[0].data.posts;
const titleBySlug = Object.fromEntries(export_.map(p => [p.slug, p.title]));
const pageLinks = { 'calculateur-vacances-famille': ['calculateur-vacances-famille', 'Calculateur de budget vacances en famille'] };

const IMG = {"aide-sociale-directe-600-dh-janvier-2027":"pexels-cottonbro-7118214","impot-revenu-fiche-de-paie-2027":"pexels-karola-g-7680748","cheque-garantie-clinique-interdit":"pexels-tara-winstead-7722602","ia-devoirs-quatre-regles":"pexels-eye4dtail-374918","daam-sakane-indivision-premier-logement":"pexels-jakubzerdzicki-28914932","massar-connexion-mot-de-passe":"pexels-diva-plavalaguna-6937871","ecole-pionniere-effets-pour-votre-enfant":"pexels-karola-g-6958563","dossier-sante-partage-projet-loi-52-26":"pexels-cottonbro-6862446-1","anxiete-scolaire-adolescent-signes":"pexels-cottonbro-4098229","ecole-privee-contrat-assurance":"pexels-ron-lach-9870226","photo-enfant-donnees-personnelles":"pexels-markusspiske-4439901","sorties-nature-rabat-marrakech-tanger":"pexels-zakk-w-2150587326-35979213"};
const out = A.map((a, i) => {
  let html = `<p class="nf-rubrique"><em>${inline(a.rubrique)}</em></p>\n<p class="nf-chapo"><strong>${inline(a.chapo)}</strong></p>\n`;
  for (const p of a.body) {
    if (p === '@urgence') {
      html += `<div class="nf-urgence" role="note"><p class="nf-urgence-titre"><strong>Numéros d’urgence</strong></p><ul>` +
        `<li>SAMU : <a href="tel:141" class="nf-tel">141</a></li>` +
        `<li>Protection civile : <a href="tel:15" class="nf-tel">15</a></li>` +
        `<li>Centre d’écoute de l’Observatoire national des droits de l’enfant : <a href="tel:2511" class="nf-tel">2511</a></li></ul></div>\n`;
    } else if (p.startsWith('@mention ')) {
      html += `<p class="nf-mention"><em>${inline(p.slice(9))}</em></p>\n`;
    } else html += `<p>${inline(p)}</p>\n`;
  }
  const links = a.links.map(s => {
    if (pageLinks[s]) return `<li><a href="../${pageLinks[s][0]}">${pageLinks[s][1]}</a></li>`;
    if (!titleBySlug[s]) throw new Error('slug inconnu ' + s);
    return `<li><a href="__GHOST_URL__/${s}/">${esc(titleBySlug[s])}</a></li>`;
  }).join('');
  html += `<aside class="nf-aller-plus-loin"><h2>Pour aller plus loin</h2><ul>${links}</ul></aside>`;
  const plain = [a.rubrique, a.chapo, ...a.body].join(' ').replace(/@mention |@urgence|\{ar:|\}|\[([^\]]+)\]\([^)]+\)/g, '$1');
  return {
    id: 'nf-' + a.slug, title: a.title, slug: a.slug, tag: a.tag, type: 'post', status: 'published',
    html, plaintext: plain, custom_excerpt: a.rubrique,
    feature_image: `__GHOST_URL__/content/images/2026/04/${IMG[a.slug]}.jpg`,
    published_at: `2026-12-29T10:${String(59 - i).padStart(2, '0')}:00.000Z`
  };
});
fs.writeFileSync(path.join(__dirname, '..', 'content-nouveaux.json'), JSON.stringify(out, null, 1));
console.log('ok', out.length);
