// Portfolio home page: language switch, skill chips, mind map, and contact email.

// ---------- text in both languages (English is also written in the page itself) ----------
const T = {
  en: {
    nExperience: "Experience", open: "Open to opportunities", cvSub: "PDF · 1 page", pcGo: "See the projects",
    pcK1: "ANALYTICS · WHERE I USED IT", pcK2: "DATA QUALITY · WHERE I USED IT", pcK3: "AI AND AUTOMATION · WHERE I USED IT",
    pcL1: "I find what is really driving the numbers.", pcL2: "I check every figure against its source.", pcL3: "I make repeat work run by itself.",
    pcI1a: "margin and supply risks for a food maker", pcI1b: "game theory to compare defence strategies",
    pcI2a: "14 files checked, 11 corrections", pcI2b: "automated checks cut review time by over 60%",
    pcI3a: "an AI writes and checks the SQL", pcI3b: "reporting from 3 days to 2 hours", ctaCv: "My CV", coCv: "View my CV", rep_cv: "Curriculum vitae", rdDownload: "Download PDF ↓",
    d1: "Nov 2026", d2: "Dec 2026", d3: "Apr – Jun 2026",
    exKicker: "Experience", exTitle: "Where I've worked", exLead: "From clinical data to business intelligence: the same habit of checking every number.",
    exNow: "Starting January 2027", exGo: "See the project ↑",
    x1Role: "360 Data Excellence Intern", x1Org: "Danone · Strategic Insights & Analytics · Paris", x1When: "Jan – Jun 2027",
    x1Text: "I will analyse data inconsistencies across data types, assess the impact of global taxonomy changes, and help business teams adopt advanced analytics tools.",
    x2Role: "Data consultant (contract)", x2Org: "Kifayat Global Energy · Nigeria, remote", x2When: "Jul – Sep 2026",
    x2Text: "Built data-entry, validation and reporting apps in R Shiny that replaced WhatsApp-based reporting, so audit and finance get checked figures in one click.",
    x3Role: "Research intern, game theory", x3Org: "CRESE · Université Marie et Louis Pasteur · Besançon", x3When: "Apr – Jun 2026",
    x3Text: "Extended a published network security model and built an interactive simulator that checks every result.",
    x4Role: "Data analytics and reporting specialist", x4Org: "Nigerian British University · Nigeria", x4When: "Apr – Aug 2025",
    x4Text: "Built automated dashboards and validation workflows across 4 university systems, cutting report processing from 3 days to 2 hours.",
    x5Role: "Clinical data programmer and analyst", x5Org: "Clinfocus · Nigeria", x5When: "Jun 2023 – Jul 2025",
    x5Text: "Programmed data review outputs and SDTM mappings for cancer and diabetes studies, and automated quality checks that cut review time by over 60%.",
    nMasters: "Master's", nSkills: "Skills", nProjects: "Projects", nEducation: "Education", nPositioning: "Positioning", nContact: "Contact",
    kicker: "Data analyst · Business intelligence",
    eduLine: "Master's in Competitive and Business Intelligence · Université Marie et Louis Pasteur",
    heroLine: "I turn messy data into checked, trustworthy answers.",
    p1: "Analytics", p2: "Data quality and validation", p3: "AI and automation",
    ctaProjects: "See my projects", ctaContact: "Get in touch", videoSoon: "Intro video coming soon",
    mmKicker: "My Master's at a glance", mmTitle: "What I studied",
    mmLead: "The full programme, semester by semester.",
    seeProj: "How I used it in my projects +", hideProj: "Hide my projects ×", usedKey: "used in a project", hoverHint: "point at a unit to see its courses", usedIn: "Used in:",
    skKicker: "What I do", skTitle: "Three families of skills", skLead: "Grouped as in my programme's competency framework.",
    f1Title: "Subject-specific", f1Text: "Markets, competition and business decisions.",
    f2Title: "Technical and methodological", f2Text: "How I turn raw data into clear, checked answers.",
    f3Title: "Transferable", f3Text: "How I work with people and projects.",
    prKicker: "Projects", prTitle: "Selected work",
    prLead: "Point at or tap Context, Action, Result or Limits to read more.", watch2: "Video ▶", read2: "Report ▤", dash2: "Dashboard ▦", pr2Meta: "Power BI · R · Team project", rep_nutrinova: "NutriNova · decision dossier", "rep_nutrinova-dashboard": "NutriNova · Power BI dashboard", rdPage: "Page",
    l_ctx: "Context", l_act: "Action", l_res: "Result", l_lim: "Limits",
    try1: "Try it live ▶", fabLabel: "Ask my data tool", code: "See the code ↗", try3: "Open the simulator ▶", simTitle: "Network security simulator", simNote: "Works best on a computer.", simWait: "Starting the simulator… this can take up to 30 seconds.",
    pr1: "Ask 400,062 French food products questions in plain words. An AI writes the SQL and checks it.",
    pr1ctx: "Food data is huge and messy, and most people can't write SQL to question it. I wanted a tool where anyone can ask in plain words and still check how the answer was found.",
    pr1act: "I cleaned 400,062 French products from Open Food Facts into one fast file. An AI model turns each question into SQL, the query runs in the visitor's browser, and three checks catch unsafe queries, empty results and impossible values before an answer is shown.",
    pr1res: "95.4% correct on a 1,004-question test, in English and French. Every answer shows its query, and visitors can report a wrong answer in one tap. Live and free to use.",
    pr1lim: "I wrote the test questions myself. Accuracy was measured before the last safety rules were added. The free AI plan limits how many questions can be asked per day. The data only covers what is printed on packs, entered by volunteers, so some values are missing or wrong.",
    pr2ctx: "A 5-day business case: NutriNova Foods (€15.05m of sales, 10 raw materials, 30 suppliers) saw its raw material bill rise 11.6% while sales grew 5.1%, and its margin fall from 29.8% to 28.8%. The CEO asked for a purchasing plan that protects profit, production and quality.",
    pr2act: "I cleaned and checked 14 data files in R: 11 corrections, each proven in the data, with sales and margin rebuilt to the cent. Then a 5-page Power BI dashboard: overview, market, procurement, supply risks and a cocoa price-shock simulator.",
    pr2res: "It showed that 1 order in 4 arrived late and 3 materials held less stock than a delivery takes. We recommended three decisions: more stock on four materials, more volume to the best suppliers (€12,490 saved a year) and backup suppliers abroad. Under a 35% cocoa rise, our measures cut the extra cost from €7,980 to €5,256 over 12 weeks.",
    pr2lim: "A teaching case with simulated data. The files disagreed on volumes, so each was used only for what it could prove. There was no quality data or supplier capacity, and the effect of prices on demand couldn't be measured because selling prices never changed.",
    pr3ctx: "A published model (Bloch, Chatterjee and Dutta, 2023) studies how a defender protects a network from an attacker by guarding its points. My supervisor's question: what changes if the defender guards the links instead?",
    pr3act: "I rebuilt the model with defence on links, drawing on Mavronicolas et al. (2008), proved its equilibria formally, studied how results move when costs change, and built an R Shiny simulator to watch attacks play out on different network shapes.",
    pr3res: "An 87-page technical report and a 22-slide presentation, in a funded internship under Prof. Sylvain Béal at CRESE.",
    pr3lim: "Theory only: not tested on real network data. The simulator lets users design their own networks, but within set rules (for example, unique node values) so every result stays valid.",
    pic1q: "Which food types are the saltiest?", pic1a: "Processed meat comes first.",
    pr2Title: "NutriNova procurement dashboard", pr2: "A Power BI dashboard and decision dossier for a food maker whose raw materials rose faster than its sales.",
    pr3Title: "Research at CRESE", pr3: "A funded internship extending a network security model, with a simulator.",
    readMore: "Read the case study →",
    edKicker: "Education", edTitle: "Where I trained",
    ed1Title: "Master's in Competitive and Business Intelligence", ed1When: "2025 – 2027",
    ed1Text: "BDEEM track (Behavioral and Digital Economics for Effective Management), Université Marie et Louis Pasteur, Besançon. Taught in English.",
    ed1b1: "M1: 17.59/20, Mention Très Bien, top of cohort", ed1b2: "TRANSBIO Excellence Scholarship 2026–2027",
    ed2Title: "Bachelor of Electrical Engineering", ed2Text: "University of Benin, Nigeria. CGPA 4.2/5.0.",
    poKicker: "Positioning", poTitle: "Where I fit",
    po1Title: "My field", po1: "Business and data intelligence: analytics, data quality and AI, applied to real company decisions.",
    po2Title: "What I bring", po2: "Helping teams trust their data: finding inconsistencies, documenting it clearly, and building tools that check their own answers.",
    po3Title: "Evidence", po3: "Ask Your Data, tested on 1,004 questions with every answer traceable to its query; and the NutriNova dashboard, which turned rising costs into three purchasing decisions.",
    coKicker: "Contact", coTitle: "Let's talk", coLead: "Questions about my work, or an idea to discuss? I'm happy to hear from you.", coEmail: "Email me",
    footer: "© 2026 Chukwudi Ogbuta · Besançon, France",
    semester: "Semester", courses: "Courses", applied: "Where I applied it", added: "added",
    addedNote: "Missing from the official framework, added here.", pickUnit: "Pick a unit to see its courses.",
  },
  fr: {
    nExperience: "Expérience", open: "Ouvert aux opportunités", cvSub: "PDF · 1 page", pcGo: "Voir les projets",
    pcK1: "ANALYSE · OÙ JE L'AI APPLIQUÉE", pcK2: "QUALITÉ DES DONNÉES · OÙ JE L'AI APPLIQUÉE", pcK3: "IA ET AUTOMATISATION · OÙ JE LES AI APPLIQUÉES",
    pcL1: "Je trouve ce qui fait vraiment bouger les chiffres.", pcL2: "Je vérifie chaque chiffre à sa source.", pcL3: "Je fais tourner seul le travail répétitif.",
    pcI1a: "risques de marge et d'approvisionnement d'un industriel agroalimentaire", pcI1b: "théorie des jeux pour comparer des stratégies de défense",
    pcI2a: "14 fichiers vérifiés, 11 corrections", pcI2b: "contrôles automatisés : temps de revue réduit de plus de 60 %",
    pcI3a: "une IA écrit et vérifie le SQL", pcI3b: "reporting passé de 3 jours à 2 heures", ctaCv: "Mon CV", coCv: "Voir mon CV", rep_cv: "Curriculum vitae (en anglais)", rdDownload: "Télécharger le PDF ↓",
    d1: "nov. 2026", d2: "déc. 2026", d3: "avr. – juin 2026",
    exKicker: "Expérience", exTitle: "Mon parcours professionnel", exLead: "Des données cliniques à l'intelligence économique : la même habitude de vérifier chaque chiffre.",
    exNow: "À partir de janvier 2027", exGo: "Voir le projet ↑",
    x1Role: "Stagiaire 360 Data Excellence", x1Org: "Danone · Strategic Insights & Analytics · Paris", x1When: "janv. – juin 2027",
    x1Text: "J'analyserai les incohérences entre types de données, j'évaluerai l'impact des changements de taxonomie mondiale et j'aiderai les équipes métier à adopter les outils d'analyse avancée.",
    x2Role: "Consultant data (contrat)", x2Org: "Kifayat Global Energy · Nigeria, à distance", x2When: "juil. – sept. 2026",
    x2Text: "Conception d'applications R Shiny de saisie, de validation et de reporting qui ont remplacé les rapports WhatsApp : l'audit et la finance obtiennent des chiffres vérifiés en un clic.",
    x3Role: "Stagiaire de recherche, théorie des jeux", x3Org: "CRESE · Université Marie et Louis Pasteur · Besançon", x3When: "avr. – juin 2026",
    x3Text: "Extension d'un modèle publié de sécurité des réseaux et création d'un simulateur interactif qui vérifie chaque résultat.",
    x4Role: "Spécialiste analyse de données et reporting", x4Org: "Nigerian British University · Nigeria", x4When: "avr. – août 2025",
    x4Text: "Tableaux de bord automatisés et contrôles de validation sur 4 systèmes de l'université : le traitement des rapports est passé de 3 jours à 2 heures.",
    x5Role: "Programmeur et analyste de données cliniques", x5Org: "Clinfocus · Nigeria", x5When: "juin 2023 – juil. 2025",
    x5Text: "Programmation de sorties de revue de données et de mappings SDTM pour des études sur le cancer et le diabète, et contrôles qualité automatisés réduisant le temps de revue de plus de 60 %.",
    nMasters: "Master", nSkills: "Compétences", nProjects: "Projets", nEducation: "Formation", nPositioning: "Positionnement", nContact: "Contact",
    kicker: "Data analyst · Intelligence économique",
    eduLine: "Master Intelligence économique et compétitive · Université Marie et Louis Pasteur",
    heroLine: "Je transforme des données désordonnées en réponses vérifiées et fiables.",
    p1: "Analyse de données", p2: "Qualité et validation des données", p3: "IA et automatisation",
    ctaProjects: "Voir mes projets", ctaContact: "Me contacter", videoSoon: "Vidéo de présentation bientôt",
    mmKicker: "Mon master en un coup d'œil", mmTitle: "Ce que j'ai étudié",
    mmLead: "Le programme complet, semestre par semestre.",
    seeProj: "Comment je l'ai utilisé dans mes projets +", hideProj: "Masquer mes projets ×", usedKey: "utilisée dans un projet", hoverHint: "survolez une unité pour voir ses cours", usedIn: "Utilisée dans :",
    skKicker: "Ce que je fais", skTitle: "Trois familles de compétences", skLead: "Regroupées comme dans le référentiel de compétences de mon master.",
    f1Title: "Disciplinaires", f1Text: "Marchés, concurrence et décisions d'entreprise.",
    f2Title: "Techniques et méthodologiques", f2Text: "Comment je transforme des données brutes en réponses claires et vérifiées.",
    f3Title: "Transversales", f3Text: "Comment je travaille avec les autres et sur les projets.",
    prKicker: "Projets", prTitle: "Travaux choisis",
    prLead: "Survolez ou touchez Contexte, Action, Résultat ou Limites pour en savoir plus.", watch2: "Vidéo ▶", read2: "Rapport ▤", dash2: "Tableau de bord ▦", pr2Meta: "Power BI · R · Projet d'équipe", rep_nutrinova: "NutriNova · dossier de décision", "rep_nutrinova-dashboard": "NutriNova · tableau de bord Power BI", rdPage: "Page",
    l_ctx: "Contexte", l_act: "Action", l_res: "Résultat", l_lim: "Limites",
    try1: "L'essayer ▶", fabLabel: "Tester mon outil", code: "Voir le code ↗", try3: "Ouvrir le simulateur ▶", simTitle: "Simulateur de sécurité des réseaux", simNote: "Fonctionne mieux sur ordinateur.", simWait: "Démarrage du simulateur… cela peut prendre jusqu'à 30 secondes.",
    pr1: "Interrogez 400 062 produits alimentaires français en langage courant. Une IA écrit le SQL et le vérifie.",
    pr1ctx: "Les données alimentaires sont vastes et désordonnées, et peu de gens savent écrire du SQL pour les interroger. Je voulais un outil où chacun pose sa question en langage courant et peut vérifier comment la réponse a été trouvée.",
    pr1act: "J'ai nettoyé 400 062 produits français d'Open Food Facts dans un seul fichier rapide. Un modèle d'IA traduit chaque question en SQL, la requête s'exécute dans le navigateur du visiteur, et trois contrôles bloquent les requêtes dangereuses, les résultats vides et les valeurs impossibles avant d'afficher la réponse.",
    pr1res: "95,4 % de bonnes réponses sur un test de 1 004 questions, en anglais et en français. Chaque réponse montre sa requête et le visiteur peut signaler une erreur en un geste. En ligne et gratuit.",
    pr1lim: "J'ai écrit moi-même les questions du test. La précision a été mesurée avant l'ajout des dernières règles de sécurité. L'offre gratuite de l'IA limite le nombre de questions par jour. Les données ne couvrent que ce qui figure sur les emballages, saisi par des bénévoles : certaines valeurs manquent ou sont fausses.",
    pr2ctx: "Un cas d'entreprise en 5 jours : NutriNova Foods (15,05 M€ de ventes, 10 matières premières, 30 fournisseurs) a vu ses achats de matières augmenter de 11,6 % pour des ventes en hausse de 5,1 %, et sa marge passer de 29,8 % à 28,8 %. Le PDG voulait un plan d'achats qui protège le profit, la production et la qualité.",
    pr2act: "J'ai nettoyé et vérifié 14 fichiers de données dans R : 11 corrections, chacune prouvée dans les données, avec ventes et marge reconstituées au centime. Puis un tableau de bord Power BI de 5 pages : vue d'ensemble, marché, achats, risques d'approvisionnement et un simulateur de choc sur le prix du cacao.",
    pr2res: "Il a montré qu'une commande sur quatre arrivait en retard et que 3 matières avaient moins de stock qu'un délai de livraison. Nous avons recommandé trois décisions : plus de stock sur quatre matières, plus de volume aux meilleurs fournisseurs (12 490 € économisés par an) et des fournisseurs de secours à l'étranger. Avec un cacao à +35 %, nos mesures font passer le surcoût de 7 980 € à 5 256 € sur 12 semaines.",
    pr2lim: "Un cas pédagogique aux données simulées. Les fichiers ne concordaient pas sur les volumes, chacun n'a donc servi qu'à ce qu'il pouvait prouver. Pas de données qualité ni de capacité fournisseur, et l'effet des prix sur la demande n'a pas pu être mesuré car les prix de vente ne changeaient jamais.",
    pr3ctx: "Un modèle publié (Bloch, Chatterjee et Dutta, 2023) étudie comment un défenseur protège un réseau contre un attaquant en gardant ses points. La question de mon encadrant : que se passe-t-il si le défenseur garde plutôt les liens ?",
    pr3act: "J'ai reconstruit le modèle avec une défense sur les liens, en m'appuyant sur Mavronicolas et al. (2008), démontré formellement ses équilibres, étudié l'effet des coûts sur les résultats et construit un simulateur R Shiny pour observer les attaques sur différentes formes de réseau.",
    pr3res: "Un rapport technique de 87 pages et une présentation de 22 diapositives, dans le cadre d'un stage financé sous la direction du Pr Sylvain Béal au CRESE.",
    pr3lim: "Travail théorique : non testé sur de vraies données de réseau. Le simulateur permet de concevoir ses propres réseaux, mais dans des règles fixées (par exemple, des valeurs de nœuds uniques) pour que chaque résultat reste valide.",
    pic1q: "Quels types d'aliments sont les plus salés ?", pic1a: "Les charcuteries arrivent en tête.",
    pr2Title: "Tableau de bord achats NutriNova", pr2: "Un tableau de bord Power BI et un dossier de décision pour un fabricant alimentaire dont les matières premières augmentaient plus vite que ses ventes.",
    pr3Title: "Recherche au CRESE", pr3: "Un stage financé qui étend un modèle de sécurité des réseaux, avec un simulateur.",
    readMore: "Lire l'étude de cas →",
    edKicker: "Formation", edTitle: "Mon parcours",
    ed1Title: "Master Intelligence économique et compétitive", ed1When: "2025 – 2027",
    ed1Text: "Parcours BDEEM (Behavioral and Digital Economics for Effective Management), Université Marie et Louis Pasteur, Besançon. Enseigné en anglais.",
    ed1b1: "M1 : 17,59/20, mention Très bien, major de promotion", ed1b2: "Bourse d'excellence TRANSBIO 2026–2027",
    ed2Title: "Licence en génie électrique", ed2Text: "Université de Benin, Nigeria. Moyenne 4,2/5,0.",
    poKicker: "Positionnement", poTitle: "Où je me situe",
    po1Title: "Mon domaine", po1: "L'intelligence économique et des données : analyse, qualité des données et IA, au service de vraies décisions d'entreprise.",
    po2Title: "Ce que j'apporte", po2: "Aider les équipes à faire confiance à leurs données : repérer les incohérences, documenter clairement et construire des outils qui vérifient leurs propres réponses.",
    po3Title: "Preuves", po3: "Ask Your Data, testé sur 1 004 questions avec chaque réponse reliée à sa requête ; et le tableau de bord NutriNova, qui a transformé la hausse des coûts en trois décisions d'achat.",
    coKicker: "Contact", coTitle: "Échangeons", coLead: "Une question sur mon travail ou une idée à discuter ? Écrivez-moi.", coEmail: "M'écrire",
    footer: "© 2026 Chukwudi Ogbuta · Besançon, France",
    semester: "Semestre", courses: "Cours", applied: "Où je l'ai appliqué", added: "ajoutée",
    addedNote: "Absente du référentiel officiel, ajoutée ici.", pickUnit: "Choisissez une unité pour voir ses cours.",
  },
};
let lang = "en";
const t = (k) => T[lang][k] ?? T.en[k] ?? k;
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---------- skill chips for the three families ----------
// ---------- skills: each family lists proof lines, grouped under the project that proves them ----------
// p = which project card it points to (0 Ask Your Data, 1 NutriNova, 2 CRESE, "all" = the projects section)
const PROJ_LABEL = {
  0: { en: "Ask Your Data", fr: "Ask Your Data" },
  1: { en: "NutriNova", fr: "NutriNova" },
  2: { en: "CRESE research", fr: "Recherche CRESE" },
  all: { en: "All three projects", fr: "Les trois projets" },
};
// short proof lines: one plain sentence each, led by the project that proves it
const SKILLS = {
  f1: { groups: [
          { p: 1, en: ["I diagnosed margin and supply risks to guide purchasing."], fr: ["J'ai diagnostiqué les risques de marge et d'approvisionnement pour guider les achats."] },
          { p: 2, en: ["I used game theory to compare defence strategies."], fr: ["J'ai utilisé la théorie des jeux pour comparer des stratégies de défense."] } ],
        tools: null },
  f2: { groups: [
          { p: 1, en: ["I cleaned 14 files in R, with 11 proven corrections."], fr: ["J'ai nettoyé 14 fichiers dans R, avec 11 corrections prouvées."] },
          { p: 0, en: ["I built an AI-to-SQL tool and tested it: 95.4% right on 1,004 questions."], fr: ["J'ai construit un outil IA vers SQL et l'ai testé : 95,4 % de réponses justes sur 1 004 questions."] } ],
        tools: null },
  f3: { groups: [
          { p: 1, en: ["Team of four: I owned the data and the dashboard."], fr: ["Équipe de quatre : j'ai porté les données et le tableau de bord."] },
          { p: "all", en: ["I explain work as context, action, result and limits."], fr: ["J'explique mon travail : contexte, action, résultat, limites."] } ],
        tools: null },
};
function renderChips() {
  document.querySelectorAll("[data-chips]").forEach(el => {
    const fam = SKILLS[el.dataset.chips];
    el.innerHTML = fam.groups.map(g => `<div class="grp"><button type="button" class="pj" data-goto="${g.p}">${esc(PROJ_LABEL[g.p][lang])}</button>` +
      `<div class="ls">${g[lang].map(x => `<div>${esc(x)}</div>`).join("")}</div></div>`).join("") +
      (fam.tools ? `<div class="tools">${esc(fam.tools[lang])}</div>` : "");
  });
  // a project label scrolls to that project card and makes it glow for a moment
  document.querySelectorAll("[data-goto]").forEach(b => b.onclick = () => {
    const cards = document.querySelectorAll(".proj"), target = b.dataset.goto === "all" ? document.getElementById("projects") : cards[+b.dataset.goto];
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    if (b.dataset.goto !== "all") { target.classList.remove("flash"); void target.offsetWidth; target.classList.add("flash"); }
  });
}

// ---------- Master's: projects first, with the full programme as a tree that opens on click ----------
let MM = null, UNITS = {};
async function loadMindMap() {
  MM = await (await fetch("data/mindmap.json")).json();
  MM.semesters.forEach(s => s.units.forEach(u => { UNITS[u.id] = u; }));
  renderMindMap();
}
function unitText(id) {              // what the floating card says about a unit
  const u = UNITS[id];
  return `<strong>${u.id} · ${esc(u.name)}</strong><span>${u.courses.map(esc).join(" · ")}</span>` +
    (u.applied.length ? `<em>${t("usedIn")} ${u.applied.map(esc).join(", ")}</em>` : "");
}
function renderMindMap() {
  if (!MM) return;
  const el = document.getElementById("mm");
  // 1. the programme tree, always on show: degree on top, one branch per semester, units underneath
  let html = `<div class="mm-tree"><div class="mm-root">${esc(MM.degree)} · BDEEM</div><div class="mm-stem"></div><div class="mm-branches">` +
    MM.semesters.map(s => `<div class="mm-br"><div class="mm-sem">${t("semester")} ${s.id.slice(1)} · ${s.year}</div>` +
      s.units.map(u => `<button type="button" class="mm-node ${u.applied.length ? "used" : ""}" data-u="${u.id}"><b>${u.id}</b>${esc(u.short || u.name)}</button>`).join("") +
      `</div>`).join("") +
    `</div><div class="mm-key"><i></i>${t("usedKey")} · ${t("hoverHint")}</div><div class="mm-tip" hidden></div></div>`;
  el.innerHTML = html;

  // floating card: shows on hover (computer) or tap (phone), placed under the unit
  const tree = el.querySelector(".mm-tree"), tip = el.querySelector(".mm-tip");
  let pinned = null;
  const show = (btn) => {
    tip.innerHTML = unitText(btn.dataset.u); tip.hidden = false;
    const tb = tree.getBoundingClientRect(), bb = btn.getBoundingClientRect();
    const left = Math.min(Math.max(bb.left - tb.left, 0), tb.width - tip.offsetWidth);
    tip.style.left = left + "px";
    // open below the unit, or above it when there isn't room underneath
    const below = bb.bottom - tb.top + 6, above = bb.top - tb.top - tip.offsetHeight - 6;
    tip.style.top = (below + tip.offsetHeight > tb.height && above > 0 ? above : below) + "px";
    el.querySelectorAll(".mm-node").forEach(n => n.classList.toggle("on", n === btn));
  };
  const hide = () => { if (pinned) return; tip.hidden = true; el.querySelectorAll(".mm-node").forEach(n => n.classList.remove("on")); };
  el.querySelectorAll(".mm-node").forEach(btn => {
    btn.onmouseenter = () => { if (!pinned) show(btn); };
    btn.onmouseleave = hide;
    btn.onclick = () => { if (pinned === btn) { pinned = null; hide(); } else { pinned = btn; show(btn); } };
  });
}

// ---------- language switch ----------
function applyLang() {
  // intro video subtitles follow the page language (French page → French subtitles, English page → French by default as asked)
  const v = document.getElementById("intro");
  if (v) [...v.textTracks].forEach(tr => { tr.mode = tr.language === "fr" ? "showing" : "disabled"; });

  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  renderChips(); renderMindMap(); if (typeof refreshPanels === 'function') refreshPanels();
  try { localStorage.setItem("lang", lang); } catch (e) {}
}
document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { lang = b.dataset.lang; applyLang(); });

// ---------- contact email, put together here so robots scanning the page can't read it ----------
document.getElementById("mail").href = "mailto:" + ["chukwudiogbuta", "gmail.com"].join("@");



// ---------- project cards: four small tabs; pointing at one previews its text, clicking keeps it open ----------
document.querySelectorAll(".proj").forEach(card => {
  const panel = card.querySelector(".panel"), btns = card.querySelectorAll("[data-car]");
  let pinned = null;
  const show = (btn) => {
    btns.forEach(b => b.classList.toggle("on", b === btn));
    panel.dataset.key = btn.dataset.car;
    panel.className = "panel " + btn.dataset.car;
    panel.textContent = t("pr" + panel.dataset.proj + btn.dataset.car);
    panel.hidden = false;
  };
  const close = () => { btns.forEach(b => b.classList.remove("on")); panel.hidden = true; panel.dataset.key = ""; };
  btns.forEach(btn => {
    btn.onmouseenter = () => show(btn);
    btn.onclick = () => { if (pinned === btn) { pinned = null; close(); } else { pinned = btn; show(btn); } };
  });
  // leaving the card goes back to the tab that was clicked, or closes
  card.onmouseleave = () => { pinned ? show(pinned) : close(); };
});
function refreshPanels() {   // keep an open panel in the chosen language
  document.querySelectorAll(".panel").forEach(p => { if (p.dataset.key) p.textContent = t("pr" + p.dataset.proj + p.dataset.key); });
}

// ---------- dashboard walkthrough video in a light box ----------
const lb = document.getElementById("lightbox"), lbv = document.getElementById("lbvideo");
document.querySelectorAll("[data-video]").forEach(b => b.onclick = () => { if (lbv.getAttribute("src") !== b.dataset.video) lbv.src = b.dataset.video; lb.hidden = false; lbv.play().catch(() => {}); });

// ---------- report reader: the report's pages are images in reports/<name>/, shown in a scrolling panel on this page ----------
const rd = document.getElementById("reader"), rdPages = document.getElementById("rdPages"), rdCount = document.getElementById("rdCount");
document.querySelectorAll("[data-report]").forEach(b => b.onclick = () => {
  const name = b.dataset.report, n = +b.dataset.pages;
  document.getElementById("rdTitle").textContent = t("rep_" + name);
  rdPages.innerHTML = Array.from({ length: n }, (_, i) =>
    `<img src="reports/${name}/p-${String(i + 1).padStart(+(b.dataset.pad || 1), "0")}.jpg" alt="${t("rdPage")} ${i + 1}" loading="lazy" data-n="${i + 1}">`).join("");
  rdCount.textContent = n > 1 ? `${t("rdPage")} 1 / ${n}` : "";
  // the CV (and any report with a data-pdf) gets a download link in the reader's top bar
  const dl = document.getElementById("rdDl"); dl.hidden = !b.dataset.pdf; if (b.dataset.pdf) { dl.href = b.dataset.pdf; dl.textContent = t("rdDownload"); }
  rd.hidden = false; rdPages.scrollTop = 0; document.body.style.overflow = "hidden";
  // page counter follows the page in view
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && n > 1) rdCount.textContent = `${t("rdPage")} ${e.target.dataset.n} / ${n}`; }),
    { root: rdPages, threshold: 0.5 });
  rdPages.querySelectorAll("img").forEach(im => seen.observe(im));
});
const closeRd = () => { rd.hidden = true; rdPages.innerHTML = ""; document.body.style.overflow = ""; };
rd.querySelector(".rd-close").onclick = closeRd;
rd.onclick = e => { if (e.target === rd) closeRd(); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && !rd.hidden) closeRd(); });
const closeLb = () => { lbv.pause(); lb.hidden = true; };
lb.querySelector(".lb-close").onclick = closeLb;
lb.onclick = e => { if (e.target === lb) closeLb(); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

// ---------- Ask Your Data chat box: opens over the page; the tool loads only the first time ----------
const aydBox = document.getElementById("aydBox"), aydFrame = document.getElementById("aydFrame"), aydFab = document.getElementById("aydFab");
function openAyd() {
  if (!aydFrame.src) aydFrame.src = aydFrame.dataset.src;   // first open: start loading the tool and its data
  aydBox.hidden = false; aydFab.classList.add("hide");
  if (window.matchMedia("(max-width: 600px)").matches) document.body.style.overflow = "hidden";   // phones: full screen
}
function closeAyd() { aydBox.hidden = true; aydFab.classList.remove("hide"); document.body.style.overflow = ""; }
aydFab.onclick = openAyd;
document.getElementById("aydX").onclick = closeAyd;
document.querySelectorAll("[data-ayd]").forEach(b => b.onclick = openAyd);
document.addEventListener("keydown", e => { if (e.key === "Escape" && !aydBox.hidden) closeAyd(); });

// ---------- CRESE simulator in a large panel; the free server may need a moment to wake up ----------
const simBox = document.getElementById("simBox"), simFrame = document.getElementById("simFrame"), simWait = document.getElementById("simWait");
document.querySelectorAll("[data-sim]").forEach(b => b.onclick = () => {
  if (!simFrame.src) { simFrame.onload = () => { simWait.hidden = true; }; simFrame.src = simFrame.dataset.src; }
  simBox.hidden = false; document.body.style.overflow = "hidden";
});
const closeSim = () => { simBox.hidden = true; document.body.style.overflow = ""; };
document.getElementById("simX").onclick = closeSim;
simBox.onclick = e => { if (e.target === simBox) closeSim(); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && !simBox.hidden) closeSim(); });

// ---------- special entrances, only for Skills and Projects ----------
// skills: cards swing up one after the other, then the icon pops and the chips drop in one by one
// projects: left card from the left, middle from below, right from the right, then each picture unveils
document.querySelectorAll(".proj").forEach((el, i) => { el.classList.add("fx-glide", ["from-left", "from-below", "from-right"][i % 3]); el.style.setProperty("--d", i * 0.12 + "s"); });
const fxObs = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; fxObs.unobserve(e.target);
  e.target.querySelectorAll(".chips .grp, .chips .tools").forEach((c, k) => c.style.setProperty("--c", (0.55 + k * 0.12).toFixed(2) + "s"));
  e.target.classList.add("fx-in");
}), { threshold: 0.25 });
document.querySelectorAll(".fx-deal, .fx-glide").forEach(el => fxObs.observe(el));

// ---------- motion ----------
document.documentElement.classList.add("js");   // reveal effect only applies when this script runs

// fade-up: mark the pieces of each section, then show them the first time they scroll into view
document.querySelectorAll("main > section:not(.hero):not(#education)").forEach(sec => {   // Education stays still
  sec.querySelectorAll(".kicker, h2, .lead, .pos > div, .contact .btns").forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = Math.min(i, 5) * 70 + "ms";   // small stagger, capped so nothing waits long
  });
});
const revealer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); revealer.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealer.observe(el));

// top bar: shadow once scrolled
const bar = document.querySelector(".top");
const onScroll = () => bar.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

// menu: highlight the section currently in the middle of the screen
const links = [...document.querySelectorAll("nav a")];
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
links.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });

// ---------- start ----------
try { lang = localStorage.getItem("lang") || (navigator.language || "").startsWith("fr") && "fr" || "en"; } catch (e) {}
applyLang();
loadMindMap();

// ---------- experience: "See the project" scrolls to the matching project card and makes it glow ----------
document.querySelectorAll("[data-goproj]").forEach(b => b.onclick = () => {
  const card = document.querySelectorAll(".proj")[+b.dataset.goproj - 1]; if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
});
// ---------- experience: the timeline line draws down as the section comes into view ----------
const tl = document.querySelector(".tl");
if (tl && "IntersectionObserver" in window) {
  document.documentElement.classList.add("tl-anim");
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { tl.classList.add("tl-in"); o.disconnect(); } }), { threshold: 0.15 }).observe(tl);
}

// ---------- skills slider: glides left on its own, the next family peeking in; dots fill as time runs ----------
(() => {
  const cs = document.querySelector(".cs"); if (!cs) return;
  const view = cs.querySelector(".cs-view"), track = cs.querySelector(".cs-track"), dots = [...cs.querySelectorAll(".cs-dots button")];
  const real = [...track.children], n = real.length, DELAY = 6000;
  // three copies in a row so it can loop forever: we always sit in the middle copy
  real.forEach(s => track.appendChild(s.cloneNode(true)));
  real.forEach(s => track.insertBefore(s.cloneNode(true), track.firstChild));
  const slides = [...track.children];
  let i = n, timer = null, paused = false;
  function place(anim) {
    const w = slides[0].offsetWidth, gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const x = -(i * (w + gap)) + (view.clientWidth - w) / 2;
    track.style.transition = anim ? "transform .9s cubic-bezier(.65,0,.35,1)" : "none";
    track.style.transform = `translate3d(${x}px,0,0)`;
    slides.forEach((s, k) => s.classList.toggle("on", k === i));
    dots.forEach((d, k) => d.classList.toggle("on", k === i % n));
  }
  // ---- guided reading: on the card in front, words light up one by one at reading pace ----
  const WORD_MS = 340;                               // about 175 words a minute: unhurried, but not slow
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function wrapWords(slide) {
    // put every word of the card's text in its own <span class="w"> (again after a language switch)
    const box = slide.querySelector(".cs-txt"); if (!box) return [];
    const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    const todo = []; let nd;
    while ((nd = walk.nextNode())) if (nd.nodeValue.trim() && !nd.parentNode.classList.contains("w")) todo.push(nd);
    todo.forEach(nd => {
      const frag = document.createDocumentFragment();
      nd.nodeValue.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const s = document.createElement("i"); s.className = "w"; s.textContent = part; frag.appendChild(s);
      });
      nd.parentNode.replaceChild(frag, nd);
    });
    return [...box.querySelectorAll(".w")];
  }
  const START_MS = 1200;                             // wait until the card has fully turned to the front
  // reading is driven by the same clock as the turns (see fill below), so the two can never drift apart;
  // read() just clears every card back to "unread" when a new card is called to the front
  let curSlide = null, curWords = [], litCount = -1;
  function read() {
    slides.forEach(s => s.querySelectorAll(".w").forEach(w => w.classList.remove("lit", "now")));
    curSlide = null; litCount = -1;
  }
  function paintReading(now) {
    // at the end of a full lap the slider swaps to an identical copy of the card, so always read the card in front now
    if (slides[i] !== curSlide) {
      if (curSlide) curSlide.querySelectorAll(".w").forEach(w => w.classList.remove("lit", "now"));
      curSlide = slides[i]; curWords = wrapWords(curSlide); litCount = -1;
    }
    const k = calm ? curWords.length : Math.min(curWords.length, Math.floor((now - startAt - START_MS) / WORD_MS) + 1);
    const glow = !calm && now - startAt - START_MS < curWords.length * WORD_MS + 500;   // the last word stops glowing shortly after
    const key = k * 2 + (glow ? 1 : 0);
    if (key === litCount) return;
    curWords.forEach((w, j) => { w.classList.toggle("lit", j < k); w.classList.toggle("now", glow && j === k - 1); });
    litCount = key;
  }
  // ---- one clock for everything: the turn, the reading, the dot and the next turn all hang off the same times ----
  // the card stays in front long enough to finish reading, plus a moment to take it in
  function dwell(slide) { return Math.max(DELAY, START_MS + wrapWords(slide).length * WORD_MS + 2200); }
  let startAt = 0, endAt = 0, fillEnd = 0;
  function go(k) {
    i = k; place(true); read(); clearTimeout(timer);
    startAt = performance.now(); endAt = fillEnd = startAt + dwell(slides[i]);
    if (!paused) timer = setTimeout(() => go(i + 1), endAt - startAt);
  }
  // the dot under the slider fills from the same clock, so it always ends exactly when the card turns
  dots.forEach(d => { const f = d.querySelector("i"); if (f) f.style.animation = "none"; });
  (function fill() {
    const now = performance.now();
    const p = startAt ? Math.min(1, (now - startAt) / (fillEnd - startAt)) : 0;
    if (startAt) paintReading(now);
    dots.forEach((d, k) => { const f = d.querySelector("i"); if (f) f.style.width = (k === i % n ? p * 100 : 0) + "%"; });
    requestAnimationFrame(fill);
  })();
  // after a full lap the slider swaps, out of sight, to an identical copy of the card; only react to the track's own move
  track.addEventListener("transitionend", e => { if (e.target === track && e.propertyName === "transform" && (i >= 2 * n || i < n)) { i = n + (i % n); place(false); } });
  dots.forEach((d, k) => d.onclick = () => go(n + k));
  // arrows either side of the dots: step one card back or forward
  const prev = cs.querySelector(".cs-arrow.prev"), next = cs.querySelector(".cs-arrow.next");
  if (prev) prev.onclick = () => go(i - 1);
  if (next) next.onclick = () => go(i + 1);
  // hovering holds the card in front (the reading carries on); leaving lets it move on once the reading is done
  cs.addEventListener("mouseenter", () => { paused = true; clearTimeout(timer); });
  cs.addEventListener("mouseleave", () => {
    paused = false; clearTimeout(timer);
    endAt = Math.max(endAt, performance.now() + 1500);
    timer = setTimeout(() => go(i + 1), endAt - performance.now());
  });
  slides.forEach((s, k) => s.addEventListener("click", e => { if (k !== i && !e.target.closest("button")) go(k); }));
  let x0 = null;
  view.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  view.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); x0 = null; });
  window.addEventListener("resize", () => place(false));
  place(false);
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { go(i); o.disconnect(); } }), { threshold: 0.3 }).observe(cs);
  // the project names in the clones also jump to their project
  renderChips && renderChips();
})();
