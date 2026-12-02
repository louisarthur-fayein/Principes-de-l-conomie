/* Contenu de révision – Droit des affaires (séances 1 à 9, slides harmonisées)
   SESSIONS : séances du programme
   NOTIONS  : fiches de cours (une notion = un bloc de questions)
   QUESTIONS: QCM au format de l'examen (4 choix, 1 seule bonne réponse)
              a = index de la bonne réponse dans o ; fix = ne pas mélanger les choix
   CARDS    : flashcards (recto / verso)                                            */

const SESSIONS = [
  { id: 1, t: "L'entreprise et le droit", c: "#2f6fd6" },
  { id: 2, t: "Créer et structurer une entreprise", c: "#0f9d8a" },
  { id: 3, t: "Gouvernance des entreprises", c: "#7a4cd9" },
  { id: 4, t: "Financement des entreprises", c: "#d9822b" },
  { id: 5, t: "Pratique contractuelle", c: "#c2416b" },
  { id: 6, t: "Droit des contrats", c: "#2a8f3c" },
  { id: 7, t: "Droit de la concurrence", c: "#b8434a" },
  { id: 8, t: "Responsabilité civile et pénale", c: "#55607a" },
  { id: 9, t: "Contentieux des affaires", c: "#1f7fa8" }
];

const NOTIONS = [
  /* ---------------- SÉANCE 1 ---------------- */
  { id: "s1-normes", s: 1, t: "Typologie et hiérarchie des normes",
    f: `<ul>
<li><b>Droit supranational</b> : traités et conventions applicables dans plusieurs États. Le <b>droit européen</b> (directives, règlements) est central en droit des affaires.</li>
<li><b>« Droit international »</b> = le plus souvent des <b>règles de conflit</b> (quelle loi nationale appliquer à une situation internationale ?). Il existe <b>peu de règles de fond</b> proprement internationales.</li>
<li><b>Droit national</b> : de loin le plus important — <b>même les transactions internationales sont soumises à un droit national</b>.</li>
<li><b>Contrats</b> : liberté des parties sous réserve des règles d'ordre public ; importantes pratiques de marché.</li>
<li><b>Autres normes</b> : soft law (sanction <b>réputationnelle</b>), règlements intérieurs, chartes.</li>
<li><b>Hiérarchie</b> : Constitution et droit international &gt; droit national &gt; contrats.</li></ul>` },
  { id: "s1-op", s: 1, t: "Règles supplétives / d'ordre public, principes / règles",
    f: `<ul>
<li><b>Supplétives</b> : modifiables par contrat. <b>D'ordre public</b> : non modifiables par contrat.</li>
<li>Implications majeures en <b>gouvernance</b> : beaucoup d'ordre public en <b>France</b>, moins aux <b>États-Unis / Royaume-Uni</b>.</li>
<li><b>Principes</b> (bonne foi, loyauté) : plus d'<b>insécurité juridique</b> (interprétation imprévisible) mais <b>moins de risque de contournement</b>. <b>Règles techniques</b> (majorités, procédures) : prévisibles mais contournables.</li>
<li>Le sens d'une règle dépend crucialement de son <b>interprétation</b> ; juges et autorités sont impartiaux mais humains (incitations, biais).</li></ul>` },
  { id: "s1-systemes", s: 1, t: "Systèmes juridiques : civil law / common law",
    f: `<ul>
<li><b>Tradition civiliste</b> (Europe continentale, Chine) : importance des <b>règles écrites</b>, rôle (théoriquement) limité du juge.</li>
<li><b>Common law</b> (États-Unis, Royaume-Uni, pays anglophones) : rôle <b>« créatif »</b> des tribunaux, règles issues de la <b>jurisprudence</b>.</li>
<li>Distinction <b>souvent exagérée</b> : le juge est très important dans les pays civilistes et la loi croît en common law. Systèmes mixtes (Japon, Québec, Hong Kong) ; autres traditions (droit islamique / finance islamique).</li></ul>` },
  { id: "s1-juridictions", s: 1, t: "Système juridictionnel français",
    f: `<ul>
<li><b>Tribunal judiciaire (TJ)</b> : compétence <b>par défaut</b> (droit commun) ; juges de carrière, forte formation juridique, peu familiers des affaires. Litiges &gt; 10 000 € ; chambre/tribunal de proximité jusqu'à 10 000 €.</li>
<li><b>Tribunal de commerce</b> : litiges entre commerçants / sociétés commerciales ; <b>juges bénévoles, commerçants élus par leurs pairs</b>.</li>
<li><b>Conseil de prud'hommes</b> : litiges individuels employeurs / salariés.</li>
<li><b>Cour d'appel</b> : rejuge le <b>fond</b> (faits et droit). <b>Cour de cassation</b> (une seule, à Paris) : <b>ne juge pas les faits</b>, vérifie la bonne application de la loi.</li>
<li><b>Ordre administratif</b> : tribunal administratif → cour administrative d'appel → <b>Conseil d'État</b> (litiges citoyens / État : fiscalité, marchés publics…).</li>
<li><b>Pénal</b> : tribunal de police (<b>contraventions</b>), tribunal correctionnel (<b>délits</b>), cour d'assises / cour criminelle départementale (<b>crimes</b>).</li>
<li><b>Autorités administratives</b> : ex. <b>AMF</b> (épargnants, sociétés cotées).</li></ul>` },
  { id: "s1-resp", s: 1, t: "Contrats et responsabilités (vue d'ensemble)",
    f: `<ul>
<li><b>Contrat</b> : accord de volontés destiné à créer des effets de droit ; lie les parties, <b>pas les tiers</b>. Sa violation engage la <b>responsabilité contractuelle</b>.</li>
<li><b>Mandat</b> : le mandant donne au mandataire le pouvoir d'accomplir des actes juridiques <b>en son nom et pour son compte</b> → les dirigeants sont des <b>« mandataires sociaux »</b>.</li>
<li><b>Statuts</b> : économiquement un « contrat » sur la gouvernance ; <b>pacte d'actionnaires</b> : contrat entre tout ou partie des actionnaires qui complète les statuts.</li>
<li><b>Pénal</b> : contraventions &lt; délits &lt; crimes. Une faute pénale peut aussi être un <b>délit civil</b> envers la victime.</li>
<li><b>Délit civil</b> : (in)action (in)volontaire causant un préjudice. <b>Manquements administratifs</b> : sanctionnés par une autorité (ex. AMF) — peuvent être très lourds.</li></ul>` },
  { id: "s1-pros", s: 1, t: "Professionnels du droit et arbitrage",
    f: `<ul>
<li><b>Avocat</b> : libéral, indépendant, intervention ponctuelle, représentation en justice. <b>Juriste d'entreprise</b> : salarié, rôle stratégique et intégré.</li>
<li><b>Magistrats du siège</b> : les juges, fortes garanties d'<b>indépendance</b>. <b>Parquet</b> : engage les <b>poursuites pénales</b>, moins de garanties d'indépendance.</li>
<li><b>Arbitrage</b> : règlement des litiges hors du système juridictionnel classique (mais reconnu par les tribunaux) ; surtout litiges <b>internationaux à fort enjeu</b>.</li>
<li>Recherches : loi et jurisprudence en accès libre ; bases payantes (Dalloz, Lexis360, Lextenso, Lamy) pour la <b>doctrine</b>. IA utile, mais <b>vérifier les sources</b>.</li></ul>` },

  /* ---------------- SÉANCE 2 ---------------- */
  { id: "s2-entreprise", s: 2, t: "Entreprise, société et personnalité morale",
    f: `<ul>
<li>L'<b>entreprise</b> est une notion <b>économique</b> ; juridiquement, elle est adossée soit à une <b>entité dédiée</b> (société, association…), soit à la <b>personne de l'entrepreneur</b> (EI, freelance).</li>
<li>Le sujet de droit (qui contracte, a des dettes, agit en justice) est en principe la <b>personne morale</b>, pas « l'entreprise ».</li>
<li>Certaines branches visent <b>l'entreprise</b> par réalisme : droit du travail, <b>droit de la concurrence</b>, entreprises en difficulté, droit fiscal.</li>
<li>Les sociétés (sauf la <b>société en participation</b>) ont la <b>personnalité morale à compter de leur immatriculation au RCS</b> (art. 1842 C. civ., L. 210-6 C. com.). Transformation régulière ou prorogation ≠ nouvelle personne morale.</li>
<li>La société a <b>son propre patrimoine</b> (bilan : actif / passif). L'extrait <b>Kbis</b> = sa « carte d'identité ».</li>
<li>Sans personnalité morale : entreprise individuelle (statut récent protégeant le patrimoine personnel), EIRL (en extinction), société en participation. Le <b>fonds de commerce</b> (biens et droits d'exploitation) peut être vendu.</li></ul>` },
  { id: "s2-groupes", s: 2, t: "Groupes, holdings, filiales, réseaux",
    f: `<ul>
<li>La plupart des grandes entreprises (et PME) sont des <b>groupes</b> : plusieurs personnes morales liées par des liens capitalistiques.</li>
<li><b>Société mère</b> ; <b>holding</b> si son seul objet est de détenir des participations.</li>
<li><b>Filiale</b> : personnalité juridique propre. <b>Succursale</b> : <b>pas</b> de personnalité juridique distincte.</li>
<li><b>Réseaux</b> : coopération contractuelle de moyen/long terme entre entreprises qui restent juridiquement indépendantes.</li>
<li>Pourquoi créer une société : créer/reprendre une entreprise, gérer un patrimoine (holding, SCI, SICAV), isoler des biens (brevets, actifs en garantie), optimiser (séparation et protection du patrimoine via la <b>responsabilité limitée aux apports</b>, optimisation fiscale — résistances croissantes).</li></ul>` },
  { id: "s2-formes", s: 2, t: "Types d'entreprises et de sociétés",
    f: `<ul>
<li><b>Sans personnalité morale</b> : EI, EIRL, société en participation.</li>
<li><b>Avec personnalité morale</b> : entreprises publiques (EPIC, SEM, SA contrôlées par l'État), économie sociale (associations, fondations, coopératives, mutuelles), secteur capitaliste (sociétés commerciales, GIE).</li>
<li><b>Sociétés civiles</b> : SCI, SCP, SCM. <b>Commerciales de personnes</b> : SNC, SCS. <b>Commerciales de capitaux</b> : SARL, SAS, SA (+ SCA, SE) — cotées ou non.</li>
<li><b>SAS</b> : grande liberté statutaire → forme privilégiée des <b>start-ups</b> et du capital-investissement. <b>SA</b> : moins flexible, requise pour la cotation.</li>
<li>Choix de la forme selon : nombre d'associés, capital minimum, responsabilité des associés et dirigeants, financement, statut du dirigeant, régime fiscal, aides accessibles (ex. subventions pour une association).</li></ul>` },
  { id: "s2-finalite", s: 2, t: "Finalité : but lucratif, intérêt social, mission",
    f: `<ul>
<li><b>But lucratif</b> = finalité caractéristique des sociétés (partager un bénéfice ou profiter d'une économie).</li>
<li><b>Associations / fondations</b> : autre finalité que le profit — les membres d'une association <b>ne peuvent pas percevoir de profits</b>. Entreprises publiques : politiques publiques. Mutuelles / coopératives : entraide et besoins des membres.</li>
<li><b>Loi PACTE (2019)</b>, art. <b>1833 C. civ.</b> : la société est gérée dans son <b>intérêt social</b>, <b>en prenant en considération les enjeux sociaux et environnementaux</b>.</li>
<li>Art. <b>1835</b> : les statuts <b>peuvent</b> préciser une <b>raison d'être</b> (facultatif).</li>
<li><b>Société à mission</b> (L. 210-10) — 4 conditions : (1) raison d'être statutaire ; (2) objectifs sociaux et environnementaux statutaires ; (3) modalités de suivi de la mission ; (4) <b>vérification par un organisme tiers indépendant</b>. Implications encore incertaines.</li>
<li>Aucune structure ne garantit une conciliation <b>parfaite</b> profit / mission : il y a toujours des arbitrages.</li></ul>` },
  { id: "s2-creation", s: 2, t: "Créer une société : procédure et conditions",
    f: `<ul>
<li><b>Étapes</b> : idée et discussions → promesses → <b>rédaction des statuts</b> → <b>réalisation des apports</b> → formalités de publicité → <b>guichet unique</b> (INPI, depuis le 1er janvier 2023) → <b>immatriculation au RCS</b> (personnalité morale). Avant : régime des sociétés en formation.</li>
<li><b>Art. 1832 C. civ.</b> : société instituée par deux ou plusieurs personnes qui affectent des biens ou leur industrie à une entreprise commune pour partager le bénéfice ou profiter de l'économie ; les associés <b>contribuent aux pertes</b>. Possible par une seule personne dans les cas prévus par la loi (EURL, SASU).</li>
<li><b>Conditions</b> : conditions de tout contrat (consentement…) + <b>apports</b>, <b>vocation aux bénéfices et aux pertes</b>, <b>affectio societatis</b> + <b>objet licite</b> (statutaire <b>et</b> réel).</li>
<li><b>Statuts écrits</b> ; mentions obligatoires : forme, <b>durée (99 ans max.)</b>, dénomination, siège, objet, capital (L. 210-2 C. com. ; 1835 C. civ.).</li>
<li>Précautions : protéger la <b>propriété intellectuelle</b> (brevets, marques, droits d'auteur), responsabilité personnelle en cas de faillite, régime fiscal.</li></ul>` },
  { id: "s2-sources", s: 2, t: "Sources du droit des sociétés (ex. de la SE)",
    f: `<ul>
<li>Ex. SE : <b>Règlement CE 2157/2001</b> → art. L. 229-1 C. com. → par <b>renvoi</b>, droit des SA → droit commun des sociétés (art. 1832 s. C. civ.) → statuts → règlement intérieur.</li>
<li>Hiérarchie : Constitution &gt; loi &gt; règlement ; <b>primauté du droit de l'UE</b> sur le droit interne ; <b>la règle spéciale prime la règle générale</b> ; technique du <b>renvoi</b>.</li>
<li>Liberté d'aménagement : choisir le droit des sociétés via le <b>lieu d'immatriculation</b> (et le droit boursier via le lieu de cotation), déroger aux règles <b>supplétives</b>, compléter par la soft law, des textes subordonnés (RI) ou extra-statutaires (<b>pacte</b>).</li></ul>` },

  /* ---------------- SÉANCE 3 ---------------- */
  { id: "s3-concepts", s: 3, t: "Gouvernance : définition et objectifs",
    f: `<ul>
<li>Gouvernance = manière dont la société est <b>dirigée</b> (direction : DG, DGD), <b>administrée</b> (CA) et <b>contrôlée</b> (actionnaires, à qui le CA rend des comptes). Organes consultatifs : comités d'audit, rémunérations, nominations.</li>
<li>Enjeux : coordination des actionnaires dispersés, conflits contrôlant / minoritaires ; <b>coûts d'agence</b> des dirigeants ; alignement sur des valeurs sociales/environnementales.</li>
<li><b>Shareholder approach</b> : maximiser la valeur actionnariale — objectif de toute société <b>dans les faits (≠ en droit)</b> ; quantifiable mais critiqué (Friedman : la responsabilité est d'être profitable).</li>
<li><b>Stakeholder approach</b> : rôle sociétal ; difficulté : qui sont les parties prenantes et comment arbitrer ?</li>
<li><b>Intérêt social</b> : central en France mais <b>non clairement défini</b>.</li></ul>` },
  { id: "s3-sources", s: 3, t: "Sources des règles de gouvernance",
    f: `<ul>
<li><b>Lois et règlements</b> : plus de liberté en <b>SAS</b>, moins en <b>SA</b>.</li>
<li><b>Statuts</b> : majorités, pouvoirs des dirigeants — sous réserve de l'ordre public.</li>
<li><b>Pactes</b> : applicables <b>uniquement aux signataires</b> ; <b>publics pour les sociétés cotées</b>.</li>
<li><b>Soft law</b> : spécifique aux cotées (code <b>AFEP-MEDEF</b>) ; sanction réputationnelle (<b>« name and shame »</b>, comply or explain).</li>
<li>Structure actionnariale : actionnaire unique (pas de difficulté) ; non cotées à plusieurs (sur-mesure, pactes, SAS) ; <b>cotées</b> (rôle central de la loi, contrôle de l'<b>AMF</b>, publicité, OPA, SA).</li></ul>` },
  { id: "s3-ag", s: 3, t: "Assemblées : majorités, quorum, droits individuels",
    f: `<ul>
<li><b>AGO</b> (approbation des comptes, élection des administrateurs) : <b>majorité simple</b>. <b>AGE</b> (fusion, dissolution, modification des statuts, augmentation de capital) : <b>2/3</b>.</li>
<li><b>SA</b> : AGO quorum <b>1/5</b> sur 1re convocation, aucun sur 2e ; AGE quorum <b>1/4</b> puis <b>1/5</b> ; majorité 2/3.</li>
<li><b>SARL</b> : AGO quorum 50 % des parts sur 1re convocation (nouveau régime) ; AGE <b>3/4</b> (ancien régime) / 2/3 avec quorum 1/4 puis 1/5 (nouveau régime).</li>
<li><b>SAS</b> : majorités <b>librement fixées par les statuts</b>. <b>Sociétés de personnes</b> : <b>unanimité</b> sauf clause contraire.</li>
<li>Processus : convocation → ordre du jour → information en temps utile → délibération → décision (→ veto, contestation).</li>
<li><b>Droits individuels</b> : information (questions, documents) ; convoquer une AG (<b>5 % du capital</b>) ; déposer des résolutions (<b>0,5 % à 5 %</b>) ; action <b>ut singuli</b> ; <b>expertise de gestion</b>.</li></ul>` },
  { id: "s3-actionnaires", s: 3, t: "Typologie et conflits d'actionnaires",
    f: `<ul>
<li>Principe : <b>une action = une voix</b> ; exceptions : <b>droits de vote multiples</b> (possibilité étendue par le droit européen).</li>
<li>Institutionnels vs particuliers (« retail ») ; <b>passifs</b> (buy and hold) vs <b>actifs</b> (activistes) ; familles, private equity, OPCVM.</li>
<li><b>Proxy advisors</b> : recommandations de vote — cruciales pour les investisseurs <b>passifs</b>. Associations d'actionnaires.</li>
<li><b>Actionnaire contrôlant</b> : avantage = moins de coûts d'agence (il surveille de près) ; inconvénient = <b>conflits d'intérêts</b> au détriment des minoritaires.</li>
<li>Outils de protection jugés <b>insuffisants</b> ; <b>abus de majorité</b> : recours restreint à des cas très spécifiques.</li></ul>` },
  { id: "s3-dirigeants", s: 3, t: "CA, dirigeants, désignation et représentation",
    f: `<ul>
<li><b>CA</b> : désigne les dirigeants, fixe les orientations, contrôle les dirigeants, convoque l'AG. <b>Dirigeant (CEO)</b> : gestion, pouvoirs très étendus, <b>représentation externe</b>.</li>
<li>Cumul PDG : unité de commandement mais risque de conflits d'intérêts.</li>
<li><b>SA moniste</b> : 3 à 18 administrateurs ; PCA + DG ou PDG ; DGD facultatifs. <b>SA dualiste</b> : directoire (président du directoire ou DG unique) + conseil de surveillance. <b>SAS</b> : seul le <b>Président</b> est obligatoire (DG, DGD facultatifs). SARL / sociétés de personnes : <b>gérant</b>.</li>
<li><b>Désignation</b> SA moniste : AGO → administrateurs ; CA → PCA, DG, DGD. Dualiste : AG → CS ; CS → directoire. SAS : selon les statuts. SNC : par défaut <b>tous les associés sont gérants</b>.</li>
<li><b>Représentation</b> : SA = PDG/DG (+DGD) ; dualiste = président du directoire (ou DGU) ; SAS = Président (+DG/DGD si statuts). Le <b>PCA</b> et les administrateurs <b>ne représentent pas</b> la société.</li>
<li><b>Opposabilité</b> (SA, SAS, SARL) : limitations statutaires <b>inopposables aux tiers</b> ; dépassement de l'objet social inopposable <b>sauf tiers de mauvaise foi</b> (la publication des statuts ne suffit pas). Sociétés de personnes : objet social et clauses statutaires <b>opposables</b>.</li>
<li><b>Délégations de pouvoirs</b> : le signataire doit tenir son pouvoir d'un mandataire social (nom sur le Kbis), éventuellement via une chaîne de (sub)délégations — le notaire « vérifie les pouvoirs ».</li></ul>` },
  { id: "s3-incitations", s: 3, t: "Incitations et autres règles",
    f: `<ul>
<li><b>Carotte</b> : rémunération fixe vs variable (actions, stock-options).</li>
<li><b>Bâton</b> : responsabilité politique (révocation, résolutions), civile (devoirs fiduciaires), pénale (ex. <b>abus de biens sociaux</b>) ; <b>réputation</b> (codes, name and shame).</li>
<li><b>Transparence</b> : obligations déclaratives financières et extra-financières ; <b>commissaires aux comptes</b> ; audit de durabilité.</li>
<li><b>Parité</b> : <b>40 % de femmes au CA</b> ; règles fortes en France/Allemagne, faibles aux US/UK.</li>
<li><b>Salariés</b> : représentation au CA (codétermination) ; importance du <b>CSE</b>.</li>
<li>Contrôle : tribunaux, autorité de marché, CAC, comités, CA/CS, actionnaires.</li></ul>` },

  /* ---------------- SÉANCE 4 ---------------- */
  { id: "s4-general", s: 4, t: "Sources de financement, capital vs dette",
    f: `<ul>
<li>Diversité : par instrument (dette, capital, hybride, autofinancement, subventions), objet (court terme / long terme / croissance externe), prêteur (banque, fonds, obligataire, crowdfunding), emprunteur (les <b>cotées</b> ont la palette la plus large).</li>
<li><b>Capital (equity)</b> : le <b>plus risqué</b> pour l'investisseur mais <b>retour illimité</b> → focus <b>profitabilité</b> → explique pourquoi <b>les actionnaires contrôlent la société</b>.</li>
<li><b>Dette</b> : risque selon la subordination, retour <b>limité</b> → focus <b>solvabilité</b>.</li>
<li><b>Sûreté</b> : droit particulier garantissant une créance — <b>personnelle</b> (cautionnement) ou <b>réelle</b> (hypothèque). <b>Garantie</b> : terme générique = sûretés + autres mécanismes (ex. <b>clause de réserve de propriété</b>).</li></ul>` },
  { id: "s4-capital", s: 4, t: "Financement en capital, DPS et dilution",
    f: `<ul>
<li>Apports en <b>numéraire</b> ou en <b>nature</b>, à la constitution ou lors d'une <b>augmentation de capital</b>.</li>
<li><b>Capital minimum</b> (ex. SA) : protection théorique des créanciers, <b>en réalité inefficace</b>.</li>
<li>Source « confortable » : <b>aucune obligation légale de payer des dividendes</b> (mais nécessité économique ; signal d'un dividende fixe + rachats d'actions).</li>
<li><b>Dilution</b> : les actionnaires qui ne souscrivent pas perdent du « pouvoir politique ».</li>
<li><b>DPS</b> (droit préférentiel de souscription) protège les actionnaires existants. Suppression : <b>majorité renforcée de l'AG</b> et <b>le bénéficiaire ne vote pas</b>.</li></ul>` },
  { id: "s4-ipo", s: 4, t: "IPO et sociétés cotées",
    f: `<ul>
<li><b>IPO</b> : offre au public de titres, généralement suivie d'une <b>cotation</b>. Avantages : nouveaux investisseurs, <b>liquidité</b> ; inconvénient : <b>coûts de compliance</b>.</li>
<li><b>Règlement Prospectus</b> (UE), Securities Act 1933 (US) : information substantielle au public.</li>
<li>Exceptions : <b>placement privé</b> (cercle restreint, <b>150 personnes max.</b>) ou <b>investisseurs qualifiés</b>.</li>
<li>Sociétés cotées : transparence, droit des <b>offres publiques</b> (acquérir tout le capital), supervision par l'<b>AMF</b>. Illustration : IPO d'Uber à New York.</li></ul>` },
  { id: "s4-pref", s: 4, t: "Actions de préférence et votes multiples",
    f: `<ul>
<li><b>Actions de préférence</b> : « droits particuliers de toute nature » (art. <b>L. 228-11</b> C. com.) → rompent l'égalité entre actionnaires.</li>
<li><b>Droits de vote multiples</b> : traditionnellement limités aux <b>SAS</b> ; en voie d'ouverture aux <b>SA cotées ou non</b> sous conditions (impulsion de la <b>directive 2024/1080</b>).</li>
<li>Enjeu : <b>préserver le contrôle des fondateurs</b> malgré leur dilution (IPO, nouveaux investisseurs). Fréquent aux US dans la tech (Meta, Google).</li></ul>` },
  { id: "s4-dette", s: 4, t: "Financement par la dette et clauses clés",
    f: `<ul>
<li>Obligations, prêts classiques, <b>private credit</b> (institutions non bancaires).</li>
<li>Impact : <b>effet de levier</b> (rentabilité du capital accrue) mais risque de défaut accru + <b>discipline du management</b> ; <b>avantage fiscal</b> (déduction des intérêts) ; <b>pas de dilution</b>.</li>
<li>Les créanciers comptent sur la <b>documentation contractuelle</b>, <b>pas sur la loi</b> (≠ actionnaires protégés par les devoirs fiduciaires).</li>
<li><b>Subordination</b> : qui est payé en premier.</li>
<li><b>Déclarations (representations & warranties)</b> : affirmations sur la situation de l'emprunteur (situation financière, endettement, absence de procédure collective, validité de l'engagement) — <b>≠ covenants</b>.</li>
<li><b>Covenants positifs</b> : maintenir des ratios (dette nette/EBITDA), fournir les états financiers, <b>maintien des actionnaires principaux et dirigeants</b>.</li>
<li><b>Covenants négatifs</b> : encadrer les <b>dividendes</b> et l'<b>endettement additionnel</b>, pas de cessions d'actifs significatifs.</li>
<li><b>Exigibilité anticipée</b> (ex. bris de covenant) : souvent <b>renégociée</b> — le prêteur n'a pas forcément intérêt à provoquer le défaut.</li></ul>` },
  { id: "s4-suretes", s: 4, t: "Sûretés et instruments financiers",
    f: `<ul>
<li>Sûretés : accès préférentiel au patrimoine de l'emprunteur ou d'un tiers. Efficacité dépendante de la mise en œuvre, surtout en <b>procédure collective</b> (blocage par le juge ? concurrence d'autres créanciers ?).</li>
<li>Droit français : grande diversité (nantissement, hypothèque, cession Dailly, cautionnement), régimes différents, <b>compliqué et peu flexible</b>.</li>
<li><b>Floating charge (UK)</b> : sûreté « flottante » sur <b>tout le patrimoine</b> ; le débiteur garde la <b>libre disposition</b> de ses actifs.</li>
<li><b>Instruments financiers</b> = titres financiers (titres de <b>capital</b> : actions ; titres de <b>créance</b> : obligations ; parts d'<b>OPC</b>) + <b>contrats financiers</b> (dérivés).</li>
<li><b>Parts sociales</b> (sociétés de personnes, SARL) vs <b>actions</b> (SA, SAS, SE, SCA). Valeurs mobilières : actions, VM composées, obligations.</li></ul>` },

  /* ---------------- SÉANCE 5 ---------------- */
  { id: "s5-structure", s: 5, t: "Structure et rédaction d'un contrat commercial",
    f: `<ul>
<li>Cas étudié : contrat pétrolier <b>Albpetrol</b> (entreprise d'État albanaise) / <b>Stream Oil & Gas</b> (« Contractor ») — long terme, en <b>phases</b> (évaluation, exploration, développement & production) avec <b>possibilités de sortie</b> à chaque phase ; chaque partie doit être incitée à chaque phase. Le contrat comporte de nombreuses défaillances.</li>
<li><b>Préambule</b> : contexte, aide à l'interprétation, <b>ne crée pas de droits et obligations</b>.</li>
<li><b>Clauses</b> : l'essence de l'accord. <b>Annexes</b> : précisions techniques, templates ; font <b>partie intégrante</b> du contrat, mais <b>les clauses priment sur les annexes</b>.</li>
<li><b>Clarté</b> : définir les termes et les procédures (ex. expert : qui le nomme, délai, mission, rémunération, désaccord, empêchement…).</li>
<li><b>Templates / précédents</b> : à adapter — erreurs fréquentes par réutilisation irréfléchie.</li></ul>` },
  { id: "s5-risque", s: 5, t: "Allocation du risque",
    f: `<ul>
<li>Détermine sur qui pèse le risque (marché, réglementaire, environnemental) si les choses tournent mal.</li>
<li>Principe : la partie <b>la mieux à même de limiter ou d'absorber le coût du risque</b> doit le supporter.</li>
<li><b>MAC / MAE</b> (Material Adverse Change / Effect) : changements défavorables imprévus ayant un impact sensible sur la capacité d'exécuter.</li>
<li><b>Résiliation</b> si un tel événement survient ; <b>indemnisation</b> ; clauses d'<b>ajustement de prix / indexation</b> (ex. quantité indexée sur le cours du pétrole).</li></ul>` },
  { id: "s5-perf", s: 5, t: "Contrôle de la performance",
    f: `<ul>
<li>Objectif : transmission d'information, exécution, anticipation des défauts.</li>
<li>Critères et <b>événements déclencheurs clairs</b> (ex. franchissement d'un seuil dette/EBITDA).</li>
<li><b>Reporting</b> périodique (états financiers) ou ponctuel ; <b>audit</b> (vérifier l'information) ; <b>expertise</b> (expert indépendant : caractériser une défaillance, valoriser un droit). Bien définir qui désigne qui et dans quel délai.</li></ul>` },
  { id: "s5-survie", s: 5, t: "Clauses survivant à la résiliation",
    f: `<ul>
<li>Leur efficacité dépend de leur <b>survie</b> après la fin du contrat.</li>
<li><b>Confidentialité</b> : périmètre, exceptions (domaine public, obligation légale), durée.</li>
<li><b>Non-concurrence / non-sollicitation</b> : empêcher l'usage des connaissances ou contacts acquis pour concurrencer l'autre.</li>
<li><b>Propriété intellectuelle et savoir-faire</b> : propriété et droits d'usage des matériels, logiciels, données — crucial en cas de création conjointe de technologie.</li></ul>` },
  { id: "s5-litiges", s: 5, t: "Droit applicable, juridiction, résolution des litiges",
    f: `<ul>
<li>Choix du <b>droit applicable</b> et des <b>tribunaux compétents</b> — les deux peuvent (théoriquement) être <b>dissociés</b>.</li>
<li>Utile dans les contrats internationaux : <b>neutralité</b>, <b>compétence</b> (ex. droit et tribunaux de New York pour les emprunts high-yield), <b>prévisibilité</b>.</li>
<li>Contrats à exécution successive : <b>résolution étagée</b> (notification → recherche de bonne foi → médiateur → tribunaux). Clarté indispensable (désignation du médiateur, délais).</li></ul>` },
  { id: "s5-cession", s: 5, t: "Cession du contrat et changement de contrôle",
    f: `<ul>
<li>Plus ou moins important selon l'<b>intuitu personae</b> (important pour une prestation de services, pas pour une vente de bien).</li>
<li><b>Cession</b> : un tiers devient partie à la place du cédant. <b>La loi requiert l'accord de l'autre partie</b> ; le contrat peut en préciser les modalités. Le cédant <b>n'est pas libéré des dettes passées par défaut</b>.</li>
<li><b>Changement de contrôle</b> : même partie, nouveaux actionnaires — <b>libre par défaut</b>. Le contrat peut exiger l'accord écrit de l'autre partie, voire ouvrir un droit de résiliation (ou l'exigibilité anticipée d'un prêt).</li>
<li>Une clause de changement de contrôle doit être <b>rédigée sans faille</b> : définition du contrôle (droits de vote, pouvoir de fait, contrôle indirect, pactes…).</li></ul>` },

  /* ---------------- SÉANCE 6 ---------------- */
  { id: "s6-formation", s: 6, t: "Formation du contrat",
    f: `<ul>
<li>Accord de volontés destiné à créer des effets de droit : <b>offre + acceptation</b>.</li>
<li><b>Validité</b> : <b>consentement, capacité, contenu licite et certain</b>.</li>
<li><b>Vices du consentement</b> : <b>erreur</b> (mauvaise compréhension), <b>dol</b> (tromperie intentionnelle), <b>violence</b> (pression d'une contrainte).</li>
<li><b>Consensualisme</b> : un contrat peut être conclu oralement ou par un acte non verbal (ex. accepter des CGV en un clic).</li>
<li>Exécution <b>instantanée</b> (vente) vs <b>successive</b>.</li>
<li><b>Consensuel</b> (sans formalité) vs <b>solennel</b> (formalité, ex. acte notarié pour un immeuble) vs <b>réel</b> (formé par la remise d'une chose).</li></ul>` },
  { id: "s6-precontrat", s: 6, t: "Période précontractuelle : NDA, LOI",
    f: `<ul>
<li>Pas encore de contrat, mais <b>responsabilité délictuelle</b> possible en cas de faute (ex. <b>rupture brutale / déloyale des négociations</b>).</li>
<li><b>NDA</b> : signé avant tout échange d'information ; personnes concernées, durée des négociations et de l'obligation.</li>
<li><b>LOI / MoU / term sheet</b> : volonté d'engagement et principaux termes (prix, conditions). <b>N'engage pas à conclure</b> (art. <b>1112</b> C. civ. : <b>liberté de rompre</b>) — préciser « non contractuel ». Peut <b>néanmoins contenir des obligations</b> de confidentialité, d'<b>exclusivité</b>…</li>
<li>Négociations <b>loyales</b> : ne pas négocier dans le seul but d'obtenir des informations sans intention de conclure.</li>
<li>Sans clause d'exclusivité, négocier en parallèle avec un tiers est <b>permis</b>.</li></ul>` },
  { id: "s6-op", s: 6, t: "Ordre public, contrats d'adhésion, bonne foi",
    f: `<ul>
<li><b>Ordre public</b> : règles impératives qui limitent la liberté contractuelle — assez extensives en France (protéger la partie faible, éviter un coût « excessif » ex post).</li>
<li><b>Gré à gré</b> (négociable) vs <b>adhésion</b> (non négociable, ex. CGV standard).</li>
<li>Contrat d'adhésion, <b>même entre professionnels</b> : <b>interprétation en faveur de l'adhérent</b> (contre celui qui a imposé les termes) + clauses créant un <b>déséquilibre significatif « réputées non écrites »</b>.</li>
<li>Régime encore plus strict : contrats de <b>consommation</b> et de <b>travail</b>.</li>
<li>Principes impératifs du droit commun : ex. <b>bonne foi</b> (« les contrats doivent être négociés, formés et exécutés de bonne foi »).</li></ul>` },
  { id: "s6-pacte", s: 6, t: "Pactes d'actionnaires",
    f: `<ul>
<li>Contrat entre plusieurs / tous les actionnaires organisant leurs relations (contrôle, cessions…). La <b>société</b> peut y être partie pour qu'il lui soit opposable (ex. rachat d'actions).</li>
<li><b>Les statuts prévalent toujours sur le pacte</b> ; le pacte ne lie <b>que ses signataires</b>.</li>
<li>Interdiction des <b>clauses léonines</b> (exclure un associé des profits ou lui attribuer la totalité).</li>
<li><b>Préemption</b> : priorité d'achat des membres sur les actions cédées. <b>Agrément</b> : approbation requise de tout cessionnaire. <b>Inaliénabilité</b> : interdiction temporaire de céder.</li>
<li><b>Tag along (sortie conjointe)</b> : si une partie vend, les autres peuvent vendre <b>aux mêmes conditions</b> (protège les minoritaires ; rend une cession plus coûteuse pour l'acquéreur).</li>
<li><b>Drag along (entraînement)</b> : si une partie vend, elle peut <b>forcer</b> les autres à vendre aux mêmes conditions (facilite la vente de 100 %).</li>
<li>Rachat forcé, concertation (vote commun, nomination commune), clauses survivantes (non-concurrence, confidentialité).</li>
<li>Enjeux : cotées (action de concert, minorité de blocage) ; start-ups/VC (fondateurs vs investisseurs).</li></ul>` },
  { id: "s6-spa", s: 6, t: "Cession d'actions (SPA)",
    f: `<ul>
<li><b>Étapes</b> : NDA → LOI (précontractuel) → <b>due diligence</b> (audit approfondi) → <b>signing</b> (engagement juridique de céder/acquérir) → <b>closing</b> (transfert effectif des titres, levée des conditions suspensives, ordres de mouvement, registres, contrats annexes).</li>
<li><b>Garantie d'actif et de passif (GAP)</b> : protège l'acquéreur contre les variations d'actif/passif <b>de cause antérieure à la cession</b>, avec <b>plancher</b> et <b>plafond</b>.</li>
<li><b>Earn-out</b> : <b>complément de prix</b> selon la performance future → incite le cédant à l'effort.</li>
<li><b>Non-concurrence</b> du cédant.</li>
<li>Période signing–closing : sortie en cas d'événement significatif défavorable (MAC), <b>ajustement de prix</b> → allocation du risque.</li>
<li><b>Conditions suspensives</b> : ex. autorisation de l'<b>autorité de la concurrence</b>, obtention du financement.</li></ul>` },
  { id: "s6-interp", s: 6, t: "Interprétation du contrat",
    f: `<ul>
<li>Le juge recherche la <b>commune intention des parties</b> (≠ sens littéral) ; à défaut, le sens que lui donnerait une <b>personne raisonnable</b> placée dans la même situation.</li>
<li>Art. <b>1188 à 1192</b> C. civ. : interprétation d'ensemble cohérente, favorable à l'<b>effectivité</b> des clauses, et favorable à certaines parties (adhérent, débiteur…).</li>
<li>Bonne foi et équité : protègent contre manipulations et déséquilibres, au prix de la <b>prévisibilité</b>.</li></ul>` },
  { id: "s6-inexec", s: 6, t: "Inexécution et sanctions",
    f: `<ul>
<li>Art. <b>1217 à 1231-7</b> C. civ. : le créancier peut agir unilatéralement ou en justice + <b>dommages-intérêts</b>.</li>
<li>Art. <b>1221</b> : <b>exécution forcée en nature</b> sauf <b>impossibilité</b> ou <b>disproportion manifeste</b>.</li>
<li>Art. <b>1224 à 1230</b> : <b>résolution</b> par <b>clause résolutoire</b>, par décision de justice, ou par <b>notification unilatérale</b> (aux risques et périls du créancier).</li>
<li><b>Clause pénale</b> : dommages-intérêts forfaitaires prédéterminés, mais <b>révisables par le juge</b>.</li></ul>` },

  /* ---------------- SÉANCE 7 ---------------- */
  { id: "s7-intro", s: 7, t: "Fondements et périmètre du droit de la concurrence",
    f: `<ul>
<li>Présomption que le marché <b>ne s'auto-régule pas</b>. Référence : <b>concurrence pure et parfaite</b> (produit identique, aucun pouvoir sur les prix, information parfaite, mobilité parfaite du capital, pas de coût d'entrée).</li>
<li>Rôle central de l'<b>analyse économique</b> : peser effets pro- et anti-concurrentiels.</li>
<li>Objectif central : <b>protéger l'intérêt des consommateurs</b> (littérature et jurisprudence, <b>≠ la loi</b>), débattu.</li>
<li>Notion d'<b>entreprise</b> (≠ société) : « toute entité exerçant une activité économique, indépendamment de son statut juridique » ; amendes imposées à une <b>personne morale</b>.</li>
<li>3 catégories : <b>cartels</b>, <b>abus de position dominante</b>, <b>concentrations</b>.</li>
<li>Textes : UE art. <b>101</b> et <b>102 TFUE</b>, règlement concentrations <b>139/2004</b> ; France <b>L. 420-1</b>, <b>L. 420-2</b>, <b>L. 430-1 s.</b> C. com. ; US <b>Sherman Act</b> (1890) §1 et §2, <b>Clayton Act</b> (1914), Hart-Scott-Rodino (1976).</li>
<li>Convergence mondiale ; rôle central de la jurisprudence ; <b>ordre public</b> (ne peut être écarté par contrat). La <b>concurrence déloyale</b> relève de la responsabilité civile devant les tribunaux, pas de l'Autorité.</li></ul>` },
  { id: "s7-cartels", s: 7, t: "Cartels (ententes) – art. 101 TFUE",
    f: `<ul>
<li>Accord entre entreprises dont l'<b>objet ou l'effet</b> est d'empêcher, restreindre ou fausser la concurrence. Ex. : <b>fixation des prix</b>, <b>répartition de marchés</b>.</li>
<li><b>Interdiction de principe</b> (101(1)) sauf accord pro-concurrentiel — <b>4 conditions cumulatives</b> (101(3)) : (1) amélioration de la production/distribution ou progrès technique/économique ; (2) <b>partie équitable du profit aux utilisateurs</b> ; (3) restrictions <b>indispensables</b> seulement ; (4) <b>pas d'élimination</b> de la concurrence.</li>
<li>Ex. : <b>exclusivité territoriale</b> accordée à un distributeur pour l'inciter à investir dans son réseau.</li></ul>` },
  { id: "s7-abus", s: 7, t: "Abus de position dominante – art. 102 TFUE",
    f: `<ul>
<li>Deux étapes : (i) <b>marché pertinent</b> (très large ou très spécifique) ; (ii) <b>position dominante</b> sur ce marché.</li>
<li><b>Présomption de dominance au-delà de 50 %</b> de parts de marché ; <b>peu probable sous 40 %</b>. Sources : économies d'échelle, effets de réseau, coûts de transfert, technologie, obstacles légaux (brevets).</li>
<li><b>La dominance n'est pas illégale en soi : seul l'abus l'est.</b></li>
<li>Abus d'<b>éviction</b> (écarter les entrants : exclusivités, <b>prix prédateurs</b>) vs d'<b>exploitation</b> (rente aux dépens des consommateurs : limitation de production, <b>prix excessifs</b>, discriminations).</li>
<li><b>Prix excessifs</b> : sanctionnés dans l'UE, beaucoup moins aux US. <b>Prix prédateurs</b> : sous le coût marginal pour évincer, puis hausse. <b>Refus de contracter</b> : refuser l'accès à des biens/droits essentiels (ex. interopérabilité), rupture motivée par la volonté de nuire.</li></ul>` },
  { id: "s7-concentrations", s: 7, t: "Contrôle des concentrations",
    f: `<ul>
<li>Fusions, acquisitions d'actifs ou de participations (majoritaires voire minoritaires), JV, contrats de long terme…</li>
<li>Intégration <b>horizontale</b> (même marché — la plus problématique), <b>verticale</b> (chaîne d'approvisionnement), <b>conglomérale</b> (marchés liés).</li>
<li>Philosophie : parts de marché acquises par fusion = moins « légitimes » qu'en interne, mais effets bénéfiques possibles → mise en balance. Analyse <b>prospective et contrefactuelle</b>.</li>
<li>Concentration = possibilité d'exercer une <b>influence déterminante</b>. Interdite si elle « <b>entrave de manière significative une concurrence effective</b> » (création/renforcement de dominance, coordination, acquisition d'un concurrent potentiel). Gains d'efficacité profitant aux consommateurs pris en compte.</li>
<li><b>Test des parts de marché combinées</b> : &gt; 50 % généralement prohibée ; 25–50 % au cas par cas ; &lt; 25 % généralement autorisée.</li>
<li>Procédure : <b>(pré)notification</b> puis examen. Décisions : interdiction (<b>très rare</b>), autorisation sous engagements (rare), <b>autorisation simple (grande majorité)</b>.</li></ul>` },
  { id: "s7-autorites", s: 7, t: "Autorités et architecture de contrôle",
    f: `<ul>
<li>Autorités nationales (en France : <b>Autorité de la concurrence</b>) + <b>Commission européenne (DG COMP)</b>.</li>
<li>Commission : affaires transfrontalières et importantes — concentrations si CA mondial cumulé <b>&gt; 5 Md€</b> et CA individuels (UE) <b>&gt; 250 M€</b>, <b>sauf si chaque entreprise réalise plus des 2/3 de son CA dans un même État membre</b>.</li>
<li>Recours : <b>Tribunal de l'UE</b>, puis pourvoi devant la <b>CJUE</b>. Autorités nationales : plus petits dossiers, coopération avec la Commission.</li></ul>` },

  /* ---------------- SÉANCE 8 ---------------- */
  { id: "s8-civile", s: 8, t: "Responsabilité civile : fondamentaux",
    f: `<ul>
<li>Objectif : <b>indemniser</b> la victime — principe de <b>réparation intégrale</b> (retour à l'état antérieur).</li>
<li>3 conditions : <b>dommage</b> (réel, certain, évaluable en argent : matériel, corporel, moral, économique) + <b>fait générateur</b> (faute, négligence, manquement) + <b>lien de causalité</b> direct et certain.</li>
<li>La <b>preuve</b> est cruciale : constats, e-mails, logs, photos, témoignages, expertises.</li></ul>` },
  { id: "s8-contrat", s: 8, t: "Responsabilité contractuelle",
    f: `<ul>
<li>Inexécution ou mauvaise exécution (retards, non-conformité, services défaillants).</li>
<li><b>Obligation de résultat</b> (garantir un résultat) vs <b>de moyens</b> (mettre en œuvre tous les moyens nécessaires).</li>
<li>Clauses limitatives / exclusives de responsabilité : <b>invalides en cas de dol ou de faute lourde</b>. <b>Cap</b> (plafond), <b>clause pénale</b>, exclusion des <b>pertes indirectes</b>, <b>SLA</b>.</li>
<li><b>Force majeure</b> : événement <b>extérieur, irrésistible et imprévisible</b> (catastrophe naturelle majeure — <b>pas</b> une simple grève ou un fournisseur défaillant).</li>
<li>Ex. SaaS en panne 48 h, client réclame 50 000 €, cap à 10 000 € + exclusion des pertes indirectes → indemnisation <b>limitée</b>.</li>
<li>Remèdes : exécution forcée, réduction du prix, résolution après <b>mise en demeure</b>.</li></ul>` },
  { id: "s8-delit", s: 8, t: "Responsabilité délictuelle et concurrence déloyale",
    f: `<ul>
<li>S'applique en l'<b>absence de lien contractuel</b> entre l'auteur et la victime.</li>
<li><b>Fait personnel</b> : négligence/imprudence (sol mouillé non signalé).</li>
<li><b>Commettant-préposé</b> : l'<b>employeur</b> répond des fautes de ses salariés <b>commises dans le cadre de leurs fonctions, même sans faute de sa part</b>.</li>
<li><b>Fait des choses</b> : responsabilité du <b>gardien</b> (véhicule, machine, animal).</li>
<li><b>Produits défectueux</b> : responsabilité <b>stricte</b> du fabricant/importateur, <b>sans prouver de faute</b>.</li>
<li><b>Concurrence déloyale</b> : <b>parasitisme</b> (copier le look & feel, profiter des investissements d'autrui), <b>dénigrement</b> (informations négatives, <b>vraies ou fausses</b>), <b>désorganisation</b> (débauchage massif, rupture brutale de relations commerciales).</li></ul>` },
  { id: "s8-penal", s: 8, t: "Responsabilité pénale et infractions",
    f: `<ul>
<li>Objectif : <b>punir et dissuader</b> (≠ réparer).</li>
<li>3 éléments cumulatifs : <b>légal</b> (texte), <b>matériel</b> (actes), <b>moral</b> (intention ou négligence).</li>
<li>Personnes physiques (dirigeants, cadres, salariés) et <b>personnes morales depuis 1994</b> (infractions commises <b>pour leur compte par leurs organes ou représentants</b>).</li>
<li>Infractions : <b>abus de biens sociaux</b> (usage des biens sociaux à des fins personnelles, contraire à l'intérêt social, de mauvaise foi), <b>corruption & trafic d'influence</b>, fraude & <b>blanchiment</b>, <b>travail dissimulé</b>, santé-sécurité-environnement.</li></ul>` },
  { id: "s8-sanctions", s: 8, t: "Sanctions pénales, procédure, CJIP",
    f: `<ul>
<li>Personnes physiques : amendes (millions), prison (jusqu'à 10 ans pour les infractions graves), interdictions de gérer, confiscation.</li>
<li>Personnes morales : amendes jusqu'à <b>5 fois</b> celles des personnes physiques, dissolution, fermeture, <b>exclusion des marchés publics (5 ans max.)</b>, publication de la condamnation.</li>
<li>Procédure : enquête (perquisitions) → <b>garde à vue jusqu'à 48 h</b> (avocat dès la 1re heure) → instruction (juge d'instruction) → audience (tribunal correctionnel).</li>
<li><b>CJIP</b> : alternative au procès pour <b>corruption ou fraude fiscale</b> : l'entreprise reconnaît les faits, paie une amende, met en place un programme de conformité, répare le préjudice → <b>évite une condamnation</b>.</li></ul>` },
  { id: "s8-risques", s: 8, t: "Cartographie des risques et assurances",
    f: `<ul>
<li>Cartographie : <b>Identifier</b> → <b>Analyser</b> → <b>Planifier</b> → <b>Améliorer</b>.</li>
<li><b>RC exploitation</b> : dommages aux tiers dans l'activité quotidienne (client qui glisse).</li>
<li><b>RC produits</b> : conséquences des produits défectueux <b>après livraison</b>.</li>
<li><b>D&O</b> : responsabilité <b>personnelle des dirigeants</b> pour fautes de gestion.</li>
<li><b>Cyber-risques</b> ; <b>rappel de produits</b> (coûts de retrait du marché).</li>
<li>Négocier : notification d'incident, assurances obligatoires, caps, pénalités de retard, conformité.</li></ul>` },

  /* ---------------- SÉANCE 9 ---------------- */
  { id: "s9-intro", s: 9, t: "Contentieux et période précontentieuse",
    f: `<ul>
<li>Contentieux : litige tranché par un tiers impartial ou réglé par <b>transaction</b>. Enjeux ex ante (comportement) et ex post (coûts).</li>
<li>Majorité des litiges : nationaux. Internationaux : règles de conflit (DIP) ; le contrat peut choisir droit et juridiction (high-yield → New York).</li>
<li>Contentieux coûteux, risqués, aléatoires → incitation à <b>transiger</b>, surtout pour maintenir la relation.</li>
<li>Préparer les <b>preuves</b> (manquements + sa propre bonne foi) dès que le risque apparaît ; clauses de <b>notification</b> et de résolution précoce ; <b>investigations internes</b> ; analyse de risque (arguments, coûts, assurance).</li>
<li>Correspondance entre avocats : <b>confidentielle</b> (non produisible en justice) sauf mention <b>« officiel »</b>.</li></ul>` },
  { id: "s9-mesures", s: 9, t: "Mesures conservatoires et probatoires",
    f: `<ul>
<li><b>Conservatoires</b> : préserver le patrimoine du débiteur (ex. <b>saisies</b>).</li>
<li><b>Probatoires</b> : obtenir des informations pour un éventuel litige.</li>
<li><b>Expertise in futurum</b> : mesures (expert, production de documents) <b>avant</b> tout litige au fond.</li>
<li><b>Expertise de gestion</b> : similaire, <b>réservée aux sociétés</b> et plus restrictive.</li></ul>` },
  { id: "s9-financement", s: 9, t: "Financement de contentieux",
    f: `<ul>
<li>Pour des demandeurs sans moyens ou sans envie d'investir dans un procès.</li>
<li><b>Fonds</b> : couvre tout ou partie des frais contre une <b>fraction de l'indemnité (souvent 20 à 30 %)</b> en cas de succès.</li>
<li>Demandeurs : souvent un groupe de particuliers (pratiques anticoncurrentielles, fraude financière, produit défectueux). <b>Les avocats travaillent pour les demandeurs</b> (≠ financeurs).</li></ul>` },
  { id: "s9-arbitrage", s: 9, t: "Arbitrage",
    f: `<ul>
<li>Les parties confient le litige à un <b>arbitre</b> : <b>autonomie</b> (choix des arbitres, procédure, droit applicable).</li>
<li>Sentence <b>définitive et obligatoire</b> : les juridictions ne rejugent pas l'affaire. Mais l'intervention du juge est nécessaire pour la rendre <b>exécutoire</b> — <b>Convention de New York</b> (172 États).</li>
<li>Avantages : <b>rapidité</b>, <b>expertise</b>, <b>confidentialité</b>. Inconvénient : <b>coût</b> → affaires complexes, à fort enjeu, internationales.</li>
<li>Institutions : <b>CCI</b> (Paris), <b>LCIA</b> (Londres), <b>HKIAC</b>. Indépendance : désignation par l'institution, absence de lien avec une partie.</li>
<li>Clause compromissoire : siège, règles, nombre d'arbitres… <b>Condition de validité (droit français) : volonté des parties de recourir à l'arbitrage.</b> Droit français <b>très libéral</b> : l'absence de siège ou de modalités de désignation ne rend pas la clause invalide → <b>juge d'appui</b> (désigne l'arbitre, ne tranche pas).</li>
<li><b>Compétence-compétence</b> : les arbitres statuent sur leur propre compétence. Rôle limité des tribunaux nationaux.</li></ul>` },
  { id: "s9-actionnarial", s: 9, t: "Contentieux actionnarial",
    f: `<ul>
<li>Peu de culture de protection des investisseurs → <b>faibles chances de succès</b> ; causalité difficile (plus facile en coté : chute du cours).</li>
<li>Honoraires de résultat ≈ une fraction (≈30 %) ; honoraires fixes toujours dus (finançables par un fonds).</li>
<li><b>Article 700</b> : le perdant peut être condamné à payer une partie des frais d'avocat du gagnant (montant discrétionnaire) — lourdes condamnations d'actionnaires dans le passé.</li>
<li><b>Action personnelle</b> : préjudice <b>propre et distinct</b> du préjudice social (cas typique : <b>information trompeuse</b>). Indemnisation d'une <b>perte de chance</b> (fraction de la chute du cours). <b>Pas d'action de groupe</b>.</li>
<li><b>Action ut singuli</b> : pour le compte de la société, contre les dirigeants, pour réparer le <b>préjudice social</b> (seule voie pour celui-ci). L'indemnité va <b>à la société</b> ; les frais d'avocat restent à la charge de l'actionnaire → utile seulement pour un <b>actionnaire important</b>.</li>
<li><b>Convocation d'AG</b> : motif d'<b>urgence</b> (tout intéressé) ou <b>5 % du capital</b> + conformité à l'intérêt social.</li>
<li>Articulation : procédures pénales et AMF en parallèle ; <b>seules les décisions pénales lient le juge civil</b> (≠ sanctions AMF).</li></ul>` }
];

/* ==================== QUESTIONS ==================== */
const QUESTIONS = [
/* ---------- SÉANCE 1 ---------- */
{ id:"q101", n:"s1-normes", q:"Une société française et une société brésilienne concluent un contrat de fourniture. Quel droit régira, en principe, le fond de leur contrat ?",
  o:["Un droit national déterminé par les parties ou par les règles de conflit","Le « droit international des affaires », corps de règles de fond commun à tous les États","Le droit européen, puisque l'une des parties est établie dans l'UE","Aucun droit : seul le contrat fait la loi des parties"],
  a:0, e:"Le « droit international » désigne surtout des règles de conflit : il existe peu de règles de fond internationales. Même les transactions internationales sont soumises à un droit national." },
{ id:"q102", n:"s1-normes", q:"Dans la hiérarchie des normes présentée en cours, quel ordre est correct ?",
  o:["Constitution et droit international > droit national > contrats","Contrats > droit national > Constitution","Droit national > droit international > contrats","Soft law > droit national > contrats"],
  a:0, e:"Hiérarchie : Constitution et droit international > droit national > contrats." },
{ id:"q103", n:"s1-normes", q:"Quelle est la sanction typique du non-respect d'une norme de « soft law » (ex. code de gouvernance) ?",
  o:["Une sanction réputationnelle","Une amende pénale","La nullité automatique des décisions sociales","Une peine d'emprisonnement des dirigeants"],
  a:0, e:"La soft law est sanctionnée par la réputation (« name and shame »), non par une sanction juridique classique." },
{ id:"q104", n:"s1-op", q:"Une règle du Code de commerce peut être écartée par une clause des statuts. Il s'agit d'une règle :",
  o:["Supplétive","D'ordre public","Pénale","De soft law"],
  a:0, e:"Les règles supplétives sont modifiables par contrat (ou statuts), contrairement aux règles d'ordre public." },
{ id:"q105", n:"s1-op", q:"Par rapport à une règle technique précise (ex. une règle de majorité), un principe général comme la « loyauté » présente :",
  o:["Plus d'insécurité juridique mais moins de risque de contournement","Plus de sécurité juridique et plus de risque de contournement","Moins d'insécurité juridique et moins de contournement","Aucune différence pratique"],
  a:0, e:"Principes = interprétation potentiellement imprévisible (insécurité juridique) mais plus difficiles à contourner que des règles techniques." },
{ id:"q106", n:"s1-op", q:"Un fonds américain s'étonne que de nombreuses règles de gouvernance d'une société française ne puissent pas être aménagées par les statuts. Pourquoi ?",
  o:["Le droit français de la gouvernance comporte beaucoup de règles d'ordre public, davantage qu'aux États-Unis","Le droit français ne reconnaît pas les statuts","Les règles de gouvernance françaises sont toutes de la soft law","Le droit européen interdit toute liberté statutaire"],
  a:0, e:"Le cours souligne l'importance de l'ordre public en gouvernance en France, contre moins aux États-Unis et au Royaume-Uni." },
{ id:"q107", n:"s1-systemes", q:"Quelle affirmation sur les traditions juridiques est la plus juste ?",
  o:["En common law, les tribunaux ont un rôle « créatif » mais la distinction avec les pays civilistes est souvent exagérée","Dans les pays civilistes, le juge ne joue aucun rôle dans l'interprétation du droit","La Chine relève de la tradition de common law","Les pays de common law n'ont pas de lois écrites"],
  a:0, e:"Common law : règles issues de la jurisprudence. Mais le juge reste très important en pays civiliste, et la loi joue un rôle croissant en common law. La Chine est civiliste." },
{ id:"q108", n:"s1-systemes", q:"Lequel de ces systèmes est cité comme « à cheval » entre tradition civiliste et common law ?",
  o:["Le Québec","La France","L'Allemagne","Les États-Unis (hors Louisiane)"],
  a:0, e:"Japon, Québec et Hong Kong sont cités comme à cheval entre les deux traditions." },
{ id:"q109", n:"s1-juridictions", q:"Deux SAS s'opposent sur l'exécution d'un contrat de distribution. Quelle juridiction de première instance est en principe compétente ?",
  o:["Le tribunal de commerce","Le tribunal judiciaire","Le conseil de prud'hommes","Le tribunal administratif"],
  a:0, e:"Litige entre sociétés commerciales → tribunal de commerce, composé de juges bénévoles issus du monde des affaires (élus par leurs pairs)." },
{ id:"q110", n:"s1-juridictions", q:"Une partie perd devant la cour d'appel et estime que les faits ont été mal appréciés (sans erreur de droit). Que peut-elle attendre de la Cour de cassation ?",
  o:["Rien sur ce point : la Cour de cassation ne juge pas les faits, elle vérifie l'application de la loi","Un nouvel examen complet des faits","Une expertise judiciaire ordonnée par la Cour","La désignation d'un arbitre"],
  a:0, e:"La Cour de cassation ne rejuge pas le fond ; elle contrôle la bonne application du droit. C'est la cour d'appel qui rejuge le fond." },
{ id:"q111", n:"s1-juridictions", q:"Un salarié conteste son licenciement. Juridiction compétente ?",
  o:["Le conseil de prud'hommes","Le tribunal de commerce","Le tribunal correctionnel","Le Conseil d'État"],
  a:0, e:"Les litiges individuels entre employeurs et salariés relèvent du conseil de prud'hommes." },
{ id:"q112", n:"s1-juridictions", q:"Une entreprise conteste un redressement fiscal décidé par l'administration. Quel ordre de juridiction est en principe concerné ?",
  o:["L'ordre administratif (tribunal administratif, puis CAA, puis Conseil d'État)","Le tribunal de commerce","Le conseil de prud'hommes","La Cour de justice de l'Union européenne directement"],
  a:0, e:"Le tribunal administratif traite des litiges entre citoyens et État (fiscalité, marchés publics…) ; le Conseil d'État est l'équivalent de la Cour de cassation pour l'ordre administratif." },
{ id:"q113", n:"s1-juridictions", q:"Quelle juridiction juge les délits ?",
  o:["Le tribunal correctionnel","Le tribunal de police","La cour d'assises","Le tribunal de commerce"],
  a:0, e:"Tribunal de police : contraventions ; tribunal correctionnel : délits ; cour d'assises / cour criminelle : crimes." },
{ id:"q114", n:"s1-juridictions", q:"Quelle est la principale différence entre juges du tribunal judiciaire et juges du tribunal de commerce ?",
  o:["Les premiers sont des magistrats de carrière, les seconds des commerçants bénévoles élus par leurs pairs","Les premiers sont élus, les seconds nommés par l'AMF","Seuls les seconds peuvent être contestés en appel","Il n'y a aucune différence de statut"],
  a:0, e:"TJ : juges de carrière, forte formation juridique, peu familiers des affaires. TC : juges bénévoles ayant fait carrière dans les affaires. Dans les deux cas : appel puis cassation." },
{ id:"q115", n:"s1-resp", q:"Le directeur général d'une SA signe un contrat au nom et pour le compte de la société. Sur quel mécanisme juridique repose son pouvoir ?",
  o:["Le mandat : il est mandataire social","La cession de créance","La stipulation pour autrui","La gestion d'affaires"],
  a:0, e:"Mandat : le mandant donne au mandataire le pouvoir d'agir en son nom et pour son compte → les dirigeants sont les « mandataires sociaux »." },
{ id:"q116", n:"s1-resp", q:"Une société commet une infraction pénale de pollution qui détruit les cultures d'un agriculteur voisin. Quelle affirmation est exacte ?",
  o:["La faute pénale peut aussi constituer un délit civil ouvrant droit à réparation pour l'agriculteur","Une faute pénale exclut toute action civile","Seule l'AMF peut sanctionner","L'agriculteur doit agir sur le fondement de la responsabilité contractuelle"],
  a:0, e:"Une faute pénale, quelle que soit sa qualification, peut être un délit civil envers celui qui en subit le préjudice." },
{ id:"q117", n:"s1-resp", q:"Un manquement à la réglementation boursière est sanctionné par l'AMF. De quel type de manquement s'agit-il ?",
  o:["Un manquement administratif","Une contravention pénale","Une faute contractuelle","Un délit civil uniquement"],
  a:0, e:"Les manquements administratifs ressemblent à des fautes pénales mais sont sanctionnés par une autorité administrative (ex. AMF), parfois très durement." },
{ id:"q118", n:"s1-pros", q:"Quels magistrats engagent les poursuites pénales et bénéficient de moindres garanties d'indépendance ?",
  o:["Les magistrats du parquet","Les magistrats du siège","Les juges consulaires du tribunal de commerce","Les conseillers prud'homaux"],
  a:0, e:"Parquet : engage les poursuites, moins de garanties d'indépendance. Siège : juges au sens commun, fortes garanties d'indépendance." },
{ id:"q119", n:"s1-pros", q:"Quelle affirmation distingue le mieux l'avocat du juriste d'entreprise ?",
  o:["L'avocat est un professionnel libéral indépendant qui représente en justice ; le juriste est salarié et intégré aux fonctions de l'entreprise","Le juriste d'entreprise est seul habilité à plaider","L'avocat est obligatoirement salarié de son client","Il est interdit à un ancien avocat de devenir juriste d'entreprise"],
  a:0, e:"Statut libéral vs salarié ; rôle ponctuel et représentation en justice vs rôle stratégique intégré. Beaucoup de juristes sont d'anciens avocats." },

/* ---------- SÉANCE 2 ---------- */
{ id:"q201", n:"s2-entreprise", q:"À partir de quand une SAS acquiert-elle la personnalité morale ?",
  o:["À son immatriculation au RCS","À la signature des statuts","Au dépôt des fonds sur le compte bancaire","À la première assemblée générale"],
  a:0, e:"Les sociétés commerciales jouissent de la personnalité morale à dater de leur immatriculation au RCS (art. L. 210-6 C. com.)." },
{ id:"q202", n:"s2-entreprise", q:"Laquelle de ces structures n'a PAS la personnalité morale ?",
  o:["La société en participation","La SARL","L'association déclarée","Le GIE"],
  a:0, e:"Les sociétés en participation sont expressément exclues de la personnalité morale (art. 1842 C. civ.)." },
{ id:"q203", n:"s2-entreprise", q:"Une SARL se transforme régulièrement en SAS. Quelle conséquence ?",
  o:["Aucune création de personne morale nouvelle : c'est la même société","La SARL est dissoute et une nouvelle personne morale naît","Les contrats de la SARL deviennent caducs","La SAS doit être immatriculée comme une société nouvelle avec un nouveau patrimoine"],
  a:0, e:"« La transformation régulière d'une société n'entraîne pas la création d'une personne morale nouvelle. Il en est de même de la prorogation. »" },
{ id:"q204", n:"s2-entreprise", q:"Pour le droit de la concurrence, le droit du travail ou le droit fiscal, quelle notion est souvent visée par « réalisme » ?",
  o:["L'entreprise plutôt que la personne morale qui l'exploite","Uniquement la personne morale immatriculée","Le dirigeant personne physique","L'actionnaire majoritaire"],
  a:0, e:"Certaines branches visent l'entreprise (réalité économique) : droit du travail, de la concurrence, des entreprises en difficulté, fiscal." },
{ id:"q205", n:"s2-entreprise", q:"Comment se traduit le fait qu'une société ait son propre patrimoine ?",
  o:["Elle a ses propres actifs et passifs, retracés dans son bilan, distincts de ceux des associés","Ses dettes sont automatiquement celles de ses associés","Ses biens appartiennent en indivision aux associés","Elle ne peut pas être propriétaire de biens immobiliers"],
  a:0, e:"La société a son propre patrimoine, représenté comptablement par le bilan (actif et passif)." },
{ id:"q206", n:"s2-groupes", q:"Un groupe implante une activité en Espagne sans créer de personne morale distincte. Il s'agit :",
  o:["D'une succursale","D'une filiale","D'une holding","D'un GIE"],
  a:0, e:"La filiale a sa propre personnalité juridique, à la différence de la succursale." },
{ id:"q207", n:"s2-groupes", q:"Une société dont le seul objet est de détenir des participations dans d'autres sociétés est :",
  o:["Une holding","Une succursale","Une société en participation","Une coopérative"],
  a:0, e:"Une société mère est appelée holding si son seul objet est de détenir des participations." },
{ id:"q208", n:"s2-groupes", q:"Un entrepreneur veut que ses créanciers professionnels ne puissent pas saisir sa maison en cas d'échec. Quel avantage d'une société de capitaux répond à cet objectif ?",
  o:["La responsabilité limitée aux apports et l'autonomie patrimoniale de la société","L'obligation de distribuer des dividendes","La transparence fiscale","L'unanimité des décisions"],
  a:0, e:"La séparation (autonomie patrimoniale) et la protection du patrimoine via la responsabilité limitée aux apports sont des motifs de création de société." },
{ id:"q209", n:"s2-formes", q:"La société par actions simplifiée (SAS) est une forme sociale adaptée à la création de start-up.",
  o:["Vrai — sa grande liberté statutaire la rend privilégiée en start-up et capital-investissement","Faux — elle est réservée aux sociétés cotées","Faux — elle impose un capital minimum élevé","Faux — elle interdit les pactes d'actionnaires"],
  a:0, e:"Question du sujet d'examen type : la SAS est privilégiée pour sa flexibilité (organisation sur mesure par les statuts)." },
{ id:"q210", n:"s2-formes", q:"Laquelle de ces sociétés est une société commerciale de personnes ?",
  o:["La SNC","La SAS","La SA","La SCI"],
  a:0, e:"Sociétés commerciales de personnes : SNC, SCS. De capitaux : SARL, SAS, SA. La SCI est une société civile." },
{ id:"q211", n:"s2-formes", q:"Des investisseurs veulent faire coter leur société sur Euronext. Quelle forme est requise selon le cours ?",
  o:["La SA (moins flexible mais requise)","La SAS","La SNC","La société en participation"],
  a:0, e:"Sociétés cotées : structure SA, moins flexible mais requise. La SAS ne peut pas offrir ses titres au public pour cotation." },
{ id:"q212", n:"s2-finalite", q:"Des amis veulent créer une structure qui exploite un café associatif et se partager les bénéfices chaque année. Ils envisagent une association. Qu'en penser ?",
  o:["Inadapté : les membres d'une association ne peuvent pas percevoir de profits","Parfait : l'association est la forme type du partage de bénéfices","Possible à condition d'avoir 7 membres","Possible si l'association est reconnue d'utilité publique"],
  a:0, e:"Le but lucratif caractérise les sociétés ; les membres d'une association ne peuvent pas percevoir de profits." },
{ id:"q213", n:"s2-finalite", q:"Depuis la loi PACTE, l'article 1833 du Code civil impose que toute société soit gérée :",
  o:["Dans son intérêt social, en prenant en considération les enjeux sociaux et environnementaux de son activité","Exclusivement dans l'intérêt de ses actionnaires","Dans l'intérêt général de la Nation","Selon une raison d'être obligatoirement inscrite dans les statuts"],
  a:0, e:"Art. 1833 C. civ. (PACTE 2019) : gestion dans l'intérêt social, en prenant en considération les enjeux sociaux et environnementaux." },
{ id:"q214", n:"s2-finalite", q:"L'insertion d'une « raison d'être » dans les statuts est :",
  o:["Facultative (art. 1835 C. civ.)","Obligatoire pour toutes les sociétés","Obligatoire pour les SA cotées seulement","Interdite pour les SAS"],
  a:0, e:"Les statuts « peuvent » préciser une raison d'être : c'est facultatif. Elle est en revanche une condition de la qualité de société à mission." },
{ id:"q215", n:"s2-finalite", q:"Laquelle de ces conditions n'est PAS requise pour faire état de la qualité de société à mission ?",
  o:["Un agrément préalable délivré par l'AMF","Une raison d'être inscrite dans les statuts","Des objectifs sociaux et environnementaux statutaires et des modalités de suivi","Une vérification de l'exécution des objectifs par un organisme tiers indépendant"],
  a:0, e:"Art. L. 210-10 : raison d'être + objectifs sociaux/environnementaux + modalités de suivi + vérification par un organisme tiers indépendant. Pas d'agrément AMF." },
{ id:"q216", n:"s2-finalite", cas:1, q:"Vous lancez une entreprise d'enseignement à vocation sociale qui exige aussi d'importants investissements d'actionnaires motivés par le profit. Quelle structure permet une conciliation PARFAITE de l'attractivité financière et de la vocation sociale (la mission ne limitant jamais la rentabilité, et inversement) ?",
  o:["Une société à mission","Une association","Une société commerciale classique à actionnariat dispersé","Aucune structure ne le permet"],
  a:3, fix:1, e:"Question inspirée du sujet type : aucune structure ne supprime l'arbitrage entre profit et mission. La société à mission formalise la mission, mais ne garantit pas une conciliation « parfaite » ; l'association exclut le partage des profits." },
{ id:"q217", n:"s2-creation", q:"Laquelle de ces conditions n'est PAS propre au contrat de société ?",
  o:["La capacité des parties","La réalisation d'apports","La vocation aux bénéfices et aux pertes","L'affectio societatis"],
  a:0, e:"La capacité est une condition commune à tous les contrats. Les conditions propres aux sociétés : apports, vocation aux bénéfices et aux pertes, affectio societatis." },
{ id:"q218", n:"s2-creation", q:"Les statuts d'une SAS fixent sa durée à 120 ans. Que dire ?",
  o:["C'est impossible : la durée ne peut excéder 99 ans","C'est valable, la durée est libre en SAS","C'est obligatoire pour une SAS","La durée n'a pas à figurer dans les statuts"],
  a:0, e:"Art. L. 210-2 C. com. : la durée ne peut excéder 99 ans (prorogeable). Forme, durée, dénomination, siège, objet et capital sont fixés par les statuts." },
{ id:"q219", n:"s2-creation", cas:1, q:"Une société a pour objet statutaire « le conseil en import-export », mais son activité réelle consiste à importer des produits contrefaits. Quelle analyse ?",
  o:["L'objet doit être licite tant dans les statuts que dans la réalité : l'objet réel illicite vicie la société","Seul l'objet statutaire compte : la société est parfaitement valable","La société est valable tant qu'elle paie ses impôts","Seule l'AMF peut contester l'objet d'une société"],
  a:0, e:"Licéité de l'objet de la société : à la fois l'objet statutaire et l'objet réel. Une activité illicite ne peut pas être l'objet d'une société." },
{ id:"q220", n:"s2-creation", q:"Quel est l'ordre logique de création d'une société ?",
  o:["Statuts → apports → publicité → guichet unique → immatriculation au RCS","Immatriculation → statuts → apports → publicité","Apports → immatriculation → statuts → publicité","Publicité → immatriculation → statuts → apports"],
  a:0, e:"Idée/promesses → rédaction des statuts → réalisation des apports → formalités de publicité → guichet unique → immatriculation au RCS." },
{ id:"q221", n:"s2-creation", q:"Une SASU est constituée par un seul associé. Est-ce compatible avec l'article 1832 du Code civil ?",
  o:["Oui : la société peut être instituée par l'acte de volonté d'une seule personne dans les cas prévus par la loi","Non : une société exige toujours au moins deux associés","Oui, mais seulement si l'associé est une personne morale","Non : seules les sociétés civiles peuvent être unipersonnelles"],
  a:0, e:"Art. 1832 al. 2 : la société peut être instituée, dans les cas prévus par la loi, par l'acte de volonté d'une seule personne (EURL, SASU)." },
{ id:"q222", n:"s2-sources", q:"Une société européenne (SE) immatriculée en France est régie en priorité par :",
  o:["Le règlement CE 2157/2001, puis le Code de commerce sur la SE, puis par renvoi le droit des SA","Le droit commun des sociétés du Code civil uniquement","Ses seuls statuts","Le droit des SAS"],
  a:0, e:"Primauté du droit de l'UE, règle spéciale > règle générale, technique du renvoi (art. L. 229-1 C. com.)." },
{ id:"q223", n:"s2-sources", q:"Une règle propre aux SA contredit une règle du droit commun des sociétés (Code civil). Laquelle s'applique à une SA ?",
  o:["La règle propre aux SA : la règle spéciale prime la règle générale","La règle du Code civil, toujours supérieure","Aucune des deux","Celle choisie par le président"],
  a:0, e:"Primauté de la règle spéciale sur la règle générale." },
{ id:"q224", n:"s2-sources", q:"Comment des fondateurs peuvent-ils choisir le droit des sociétés applicable à leur entreprise ?",
  o:["Par le choix du lieu d'immatriculation de la société","Par une simple clause du pacte d'actionnaires","Par le lieu de résidence du dirigeant","C'est impossible"],
  a:0, e:"On peut choisir le droit des sociétés via le lieu d'immatriculation/incorporation (et le droit boursier via le lieu de cotation)." },

/* ---------- SÉANCE 3 ---------- */
{ id:"q301", n:"s3-concepts", q:"Selon le cours, la maximisation de la valeur actionnariale est :",
  o:["L'objectif de toute société dans les faits, mais pas en droit","L'objectif légal exclusif imposé par l'article 1833 du Code civil","Interdite en droit français","L'approche « stakeholder »"],
  a:0, e:"« Shareholder approach » : objectif de toute société dans les faits (≠ en droit), logique et quantifiable mais critiqué." },
{ id:"q302", n:"s3-concepts", q:"Quelle critique est classiquement adressée à l'approche « parties prenantes » (stakeholder) ?",
  o:["Il est difficile d'identifier les parties prenantes et d'arbitrer entre leurs intérêts divergents","Elle ignore totalement les salariés","Elle est imposée par le code AFEP-MEDEF","Elle est trop facilement quantifiable"],
  a:0, e:"Efficacité débattue : qui sont les parties prenantes ? Comment arbitrer leurs intérêts divergents ?" },
{ id:"q303", n:"s3-concepts", q:"Dans une SA, quel organe « administre » la société (et à qui rend-il des comptes) ?",
  o:["Le conseil d'administration, qui rend des comptes aux actionnaires","Le directeur général, qui rend des comptes aux salariés","Le comité d'audit, qui rend des comptes à l'AMF","L'assemblée générale, qui rend des comptes au CA"],
  a:0, e:"Contrôle par les actionnaires ; administration par le CA ; direction par le DG et les DGD ; comités consultatifs." },
{ id:"q304", n:"s3-concepts", q:"La notion d'« intérêt social » en droit français est :",
  o:["Centrale mais non clairement définie","Définie précisément comme la valeur actionnariale","Sans portée juridique","Réservée aux sociétés cotées"],
  a:0, e:"Intérêt social : central dans beaucoup de systèmes (dont la France) mais non clairement défini." },
{ id:"q305", n:"s3-sources", q:"Un pacte d'actionnaires conclu entre trois actionnaires d'une société non cotée :",
  o:["Ne s'applique qu'à ses signataires","S'impose à tous les actionnaires, signataires ou non","Doit obligatoirement être publié","Prime sur les statuts"],
  a:0, e:"Les pactes sont des arrangements privés applicables uniquement aux signataires (publics pour les sociétés cotées). Les statuts prévalent." },
{ id:"q306", n:"s3-sources", q:"Le code AFEP-MEDEF est :",
  o:["De la soft law propre aux sociétés cotées, sanctionnée par la réputation","Une loi d'ordre public applicable à toutes les sociétés","Un règlement européen","Un modèle de statuts de SAS"],
  a:0, e:"Droit souple spécifique aux sociétés cotées, sanction réputationnelle (« name and shame »)." },
{ id:"q307", n:"s3-sources", q:"Dans quelle forme sociale la loi laisse-t-elle le plus de liberté pour organiser la gouvernance ?",
  o:["La SAS","La SA","La SA cotée","Elles sont toutes identiques"],
  a:0, e:"Importance variable de la loi : plus de liberté en SAS, moins en SA." },
{ id:"q308", n:"s3-ag", q:"Dans une SA, quelle majorité est requise pour une décision d'assemblée générale extraordinaire (ex. modification des statuts) ?",
  o:["Les 2/3 des voix","La majorité simple","Les 3/4 des voix","L'unanimité"],
  a:0, e:"SA : AGE à la majorité des 2/3 (quorum 1/4 sur 1re convocation, 1/5 sur 2e). AGO : majorité simple." },
{ id:"q309", n:"s3-ag", q:"Dans une SAS, comment sont fixées les règles de majorité des décisions collectives ?",
  o:["Librement par les statuts","Par la loi : majorité simple pour tout","Par la loi : 2/3 pour tout","Par le président seul"],
  a:0, e:"SAS : règles de majorité librement fixées par les statuts." },
{ id:"q310", n:"s3-ag", q:"Dans une SNC, sauf clause contraire, les décisions des associés sont prises :",
  o:["À l'unanimité","À la majorité simple","À la majorité des 2/3","Par le gérant seul"],
  a:0, e:"Sociétés de personnes : unanimité sauf clause contraire." },
{ id:"q311", n:"s3-ag", q:"Quel quorum est requis pour une AGO de SA sur première convocation ?",
  o:["1/5 des actions ayant le droit de vote","1/4 des actions","La moitié des actions","Aucun quorum"],
  a:0, e:"SA : AGO quorum 1/5 sur 1re convocation, aucun sur 2e. AGE : 1/4 puis 1/5." },
{ id:"q312", n:"s3-ag", q:"Un actionnaire détenant 6 % du capital d'une SA souhaite réunir une assemblée générale. Peut-il agir ?",
  o:["Oui : le seuil de 5 % du capital permet de demander la convocation d'une AG","Non : il faut au moins 25 %","Non : seul le CA peut convoquer l'AG","Oui, mais uniquement en AGE"],
  a:0, e:"Droits individuels : convoquer une AG (5 % du capital), déposer des résolutions (0,5 % à 5 %). La jurisprudence exige en outre une convocation conforme à l'intérêt social." },
{ id:"q313", n:"s3-ag", q:"Lequel de ces droits n'est PAS un droit individuel de l'actionnaire présenté en cours ?",
  o:["Révoquer seul le directeur général","Poser des questions en AG et accéder aux documents sociaux","Exercer l'action ut singuli","Demander une expertise de gestion"],
  a:0, e:"Droits individuels : information, initiative (AG, résolutions), justice (ut singuli, expertise de gestion). La révocation du DG est une décision du CA." },
{ id:"q314", n:"s3-actionnaires", q:"Quel est le principe de base en matière de droits de vote dans les assemblées ?",
  o:["Une action = une voix","Un actionnaire = une voix","Les droits de vote sont proportionnels à l'ancienneté","Le vote est réservé aux actionnaires majoritaires"],
  a:0, e:"Principe d'égalité : une action = une voix. Exceptions : droits de vote multiples." },
{ id:"q315", n:"s3-actionnaires", q:"Pour quels investisseurs les « proxy advisors » sont-ils particulièrement cruciaux ?",
  o:["Les investisseurs passifs","Les fonds activistes","Les fondateurs","Les créanciers obligataires"],
  a:0, e:"Les proxy advisors formulent des recommandations de vote, cruciales pour les investisseurs passifs (« buy and hold »)." },
{ id:"q316", n:"s3-actionnaires", q:"Quel est l'avantage de la présence d'un actionnaire de contrôle, selon le cours ?",
  o:["Moins de coûts d'agence, car il est incité à contrôler étroitement les dirigeants","L'absence de tout conflit d'intérêts","Une meilleure protection automatique des minoritaires","Un cours de bourse toujours plus élevé"],
  a:0, e:"Avantage : moins de coûts d'agence. Inconvénient : risque de conflits d'intérêts avec les minoritaires." },
{ id:"q317", n:"s3-actionnaires", cas:1, q:"L'actionnaire à 70 % d'une société cotée lui fait conclure des contrats à des prix favorables à une autre société qu'il détient à 100 %. Les minoritaires envisagent une action pour abus de majorité. Quelle appréciation ?",
  o:["Recours possible mais restreint à des cas très spécifiques : les outils de protection des minoritaires sont jugés limités","Succès quasi certain : l'abus de majorité est très largement admis","Impossible : un actionnaire peut toujours voter dans son intérêt","Seule l'AMF peut agir, jamais les minoritaires"],
  a:0, e:"Conflit contrôlant / minoritaires : efficacité limitée des instruments juridiques ; l'abus de majorité n'est admis que dans des cas très spécifiques." },
{ id:"q318", n:"s3-dirigeants", q:"Laquelle de ces personnes a une fonction de représentation de la société anonyme à l'égard des tiers ?",
  o:["Le directeur général","Le président du conseil d'administration (non DG)","Les administrateurs","L'actionnaire majoritaire"],
  a:0, e:"Question du sujet type : en SA, le pouvoir de représentation appartient au DG (ou PDG) et aux DGD. Le PCA dissocié, les administrateurs et les actionnaires ne représentent pas la société." },
{ id:"q319", n:"s3-dirigeants", q:"Dans une SAS, quel dirigeant est légalement obligatoire ?",
  o:["Le président","Le directeur général","Un conseil d'administration","Un gérant"],
  a:0, e:"SAS : président obligatoire ; DG et DGD facultatifs (prévus par les statuts)." },
{ id:"q320", n:"s3-dirigeants", q:"Dans une SA à conseil d'administration, qui nomme le directeur général ?",
  o:["Le conseil d'administration","L'assemblée générale ordinaire","Le président du tribunal de commerce","Les salariés"],
  a:0, e:"SA moniste : AGO → administrateurs ; CA → PCA, DG et DGD (désignation indirecte)." },
{ id:"q321", n:"s3-dirigeants", q:"Dans une SA à directoire et conseil de surveillance, qui désigne les membres du directoire ?",
  o:["Le conseil de surveillance","L'assemblée générale","Le président du directoire","Le commissaire aux comptes"],
  a:0, e:"SA dualiste : AG → conseil de surveillance ; CS → membres et président du directoire." },
{ id:"q322", n:"s3-dirigeants", cas:1, q:"Les statuts d'une SAS prévoient que le président ne peut pas signer de contrat de plus de 1 M€ sans accord du comité stratégique. Le président signe seul un contrat de 3 M€ avec un fournisseur. La SAS est-elle engagée envers le fournisseur ?",
  o:["Oui : les limitations statutaires des pouvoirs du président sont inopposables aux tiers","Non : les statuts étant publiés, le fournisseur est présumé les connaître","Non : tout contrat de plus de 1 M€ est nul","Oui, mais seulement à hauteur de 1 M€"],
  a:0, e:"SA/SAS/SARL : les limitations tenant aux clauses statutaires sont inopposables aux tiers. Le président a commis une faute interne (responsabilité envers la société), mais la SAS est engagée." },
{ id:"q323", n:"s3-dirigeants", cas:1, q:"Le DG d'une SA conclut un acte manifestement étranger à l'objet social avec un tiers de bonne foi. La SA est-elle engagée ?",
  o:["Oui : le dépassement de l'objet social est inopposable aux tiers sauf mauvaise foi, la seule publication des statuts ne suffisant pas à la prouver","Non : l'objet social est toujours opposable aux tiers","Non : le tiers est présumé connaître l'objet social publié","Oui, seulement si l'AG ratifie l'acte"],
  a:0, e:"Sociétés de capitaux : limitation tenant à l'objet social inopposable, sauf tiers de mauvaise foi (la publication des statuts ne fait pas présumer la connaissance de l'objet social). C'est l'inverse dans les sociétés de personnes." },
{ id:"q324", n:"s3-dirigeants", q:"Dans une SNC, à défaut de désignation statutaire, qui est gérant ?",
  o:["Tous les associés","L'associé le plus âgé","Un mandataire désigné par le tribunal","Personne : la société ne peut fonctionner"],
  a:0, e:"Dans les SNC, par défaut, tous les associés sont gérants." },
{ id:"q325", n:"s3-dirigeants", cas:1, q:"Un notaire reçoit une vente signée pour une SA par une « manager de programmes ». Que doit-il vérifier ?",
  o:["Que la signataire tient son pouvoir d'une chaîne de délégations remontant à un mandataire social inscrit au Kbis","Rien : tout salarié peut engager la société","Qu'elle est actionnaire de la société","Que l'AG a approuvé la vente à l'unanimité"],
  a:0, e:"Le signataire doit disposer d'un pouvoir d'engagement tenu d'un mandataire social (nom au Kbis), via délégations et subdélégations ; le notaire « vérifie les pouvoirs » (ex. Bouygues Immobilier)." },
{ id:"q326", n:"s3-dirigeants", q:"Quel est le risque principal de la fusion des fonctions de président du CA et de DG (PDG) ?",
  o:["Des conflits d'intérêts, l'organe de contrôle étant dirigé par celui qu'il doit contrôler","Une perte d'unité de commandement","L'impossibilité de représenter la société","La nullité des décisions du CA"],
  a:0, e:"Fusion DG/Président : efficacité (unité de commandement) mais risque de conflits d'intérêts — équilibre entre direction et contrôle." },
{ id:"q327", n:"s3-incitations", q:"Quelle proportion minimale de femmes est exigée au conseil d'administration (règle de parité citée en cours) ?",
  o:["40 %","25 %","33 %","50 %"],
  a:0, e:"Règle de parité : 40 % de femmes au CA ; règles fortes en France/Allemagne, faibles aux US/UK." },
{ id:"q328", n:"s3-incitations", q:"Lequel de ces leviers relève du « bâton » pour aligner les dirigeants sur l'intérêt des actionnaires ?",
  o:["La poursuite pour abus de biens sociaux","Les stock-options","Le salaire fixe","Les actions gratuites"],
  a:0, e:"Carotte : rémunération (fixe/variable). Bâton : responsabilité politique, civile (devoirs fiduciaires), pénale (abus de biens sociaux) ; réputation." },
{ id:"q329", n:"s3-incitations", q:"Qui contrôle la sincérité des comptes publiés par une société ?",
  o:["Les commissaires aux comptes","Les proxy advisors","Le comité des rémunérations","Le CSE"],
  a:0, e:"Transparence : obligations déclaratives et contrôle par les commissaires aux comptes (et audit de durabilité)." },

/* ---------- SÉANCE 4 ---------- */
{ id:"q401", n:"s4-general", q:"Pourquoi les actionnaires, plutôt que les créanciers, contrôlent-ils la société ?",
  o:["Parce que l'equity est le financement le plus risqué, avec un retour illimité : ils sont les plus intéressés à la profitabilité","Parce que la loi leur garantit un dividende","Parce qu'ils sont payés en premier en cas de faillite","Parce que les créanciers ne peuvent jamais négocier de clauses"],
  a:0, e:"Capital : le plus risqué mais retour illimité → focus profitabilité → explique le contrôle par les actionnaires. Dette : retour limité → focus solvabilité." },
{ id:"q402", n:"s4-general", q:"Un cautionnement est :",
  o:["Une sûreté personnelle","Une sûreté réelle","Une clause de réserve de propriété","Un covenant négatif"],
  a:0, e:"Sûreté personnelle (ex. cautionnement) vs réelle (ex. hypothèque)." },
{ id:"q403", n:"s4-general", q:"La clause de réserve de propriété est :",
  o:["Une garantie au sens large, sans être une sûreté au sens strict","Une sûreté personnelle","Un titre de capital","Un covenant positif"],
  a:0, e:"« Garantie » est générique : sûretés + autres mécanismes assurant le paiement (ex. clause de réserve de propriété)." },
{ id:"q404", n:"s4-capital", q:"Une SA décide d'augmenter son capital réservé à un investisseur, actionnaire existant, en supprimant le DPS des autres. À quelles conditions ?",
  o:["Majorité renforcée de l'AG et absence de vote du bénéficiaire","Simple décision du DG","Majorité simple de l'AGO, avec vote du bénéficiaire","Accord de l'AMF uniquement"],
  a:0, e:"Suppression du DPS : majorité renforcée de l'AG et pas de vote du bénéficiaire." },
{ id:"q405", n:"s4-capital", q:"Une société lève des fonds en capital. Quelle obligation pèse sur elle envers les nouveaux actionnaires ?",
  o:["Aucune obligation légale de verser des dividendes","Verser un dividende annuel minimal légal","Rembourser les apports à une date fixe","Payer des intérêts trimestriels"],
  a:0, e:"Le capital est une source « confortable » : aucune obligation légale de payer des dividendes (mais parfois une nécessité économique)." },
{ id:"q406", n:"s4-capital", cas:1, q:"Une fondatrice détient 60 % d'une SAS. Une augmentation de capital est souscrite par un fonds ; elle n'y participe pas. Conséquence principale ?",
  o:["Elle est diluée : son pourcentage de capital et son pouvoir politique diminuent","Elle conserve automatiquement 60 % des droits de vote","Elle doit rembourser le fonds en cas d'échec","Le fonds devient créancier de la société"],
  a:0, e:"Dilution : les actionnaires qui ne souscrivent pas ont une participation moindre → perte de « pouvoir politique ». Le DPS sert à s'en protéger." },
{ id:"q407", n:"s4-capital", q:"Selon le cours, les règles de capital social minimum (ex. SA) :",
  o:["Protègent théoriquement les créanciers mais sont en réalité inefficaces","Garantissent le remboursement des créanciers","N'existent dans aucune forme sociale","Protègent les actionnaires minoritaires contre la dilution"],
  a:0, e:"Capital minimal : protection théorique des créanciers, en réalité inefficace." },
{ id:"q408", n:"s4-ipo", cas:1, q:"Une start-up propose ses actions à 120 business angels sélectionnés, sans offre au grand public. Doit-elle publier un prospectus ?",
  o:["Non en principe : il s'agit d'un placement privé (moins de 150 personnes)","Oui, toute émission d'actions exige un prospectus","Oui, car l'AMF doit approuver toute levée","Non, car les SAS sont dispensées de toute règle"],
  a:0, e:"Exception au Règlement Prospectus : offre à un cercle restreint (150 personnes max.) ou à des investisseurs qualifiés." },
{ id:"q409", n:"s4-ipo", q:"Quel est le principal inconvénient d'une introduction en bourse ?",
  o:["Les coûts de compliance (transparence, réglementation)","La perte de liquidité des titres","L'impossibilité de lever de nouveaux fonds","L'interdiction de verser des dividendes"],
  a:0, e:"IPO : accès à de nouveaux investisseurs et liquidité ; inconvénient : coûts de compliance." },
{ id:"q410", n:"s4-ipo", q:"Quelle autorité supervise les sociétés cotées en France ?",
  o:["L'Autorité des marchés financiers (AMF)","L'Autorité de la concurrence","La Banque de France exclusivement","Le tribunal de commerce"],
  a:0, e:"Régime des sociétés cotées : transparence, offres publiques, supervision par l'AMF." },
{ id:"q411", n:"s4-pref", cas:1, q:"Des fondateurs veulent introduire leur société en bourse tout en gardant le contrôle malgré leur dilution. Quel outil répond le mieux à cet objectif ?",
  o:["Des actions de préférence à droits de vote multiples","Une émission d'obligations","Un covenant négatif","Une clause de réserve de propriété"],
  a:0, e:"Actions de préférence (L. 228-11) : droits particuliers, dont votes multiples — enjeu : préserver le contrôle des fondateurs (cf. Meta, Google). Ouverture aux SA sous l'impulsion de la directive 2024/1080." },
{ id:"q412", n:"s4-pref", q:"Traditionnellement en France, les droits de vote multiples étaient limités à quelle forme sociale ?",
  o:["La SAS","La SA cotée","La SNC","La SARL"],
  a:0, e:"Droits de vote multiples traditionnellement limités aux SAS ; en voie d'ouverture aux SA cotées ou non (directive 2024/1080)." },
{ id:"q413", n:"s4-dette", q:"Lequel n'est PAS un effet du financement par la dette ?",
  o:["La dilution des actionnaires","L'effet de levier sur la rentabilité du capital","La déductibilité fiscale des intérêts","Un effet de discipline sur le management"],
  a:0, e:"La dette n'entraîne pas de dilution. Elle produit un effet de levier (et un risque de défaut accru), un avantage fiscal et un effet de discipline." },
{ id:"q414", n:"s4-dette", q:"Sur quoi les créanciers comptent-ils principalement pour protéger leurs intérêts ?",
  o:["La documentation contractuelle (clauses du prêt)","Les devoirs fiduciaires des dirigeants","Le droit de vote en AG","Le capital social minimum"],
  a:0, e:"Les créanciers ne comptent pas sur la loi mais sur le contrat (≠ actionnaires qui comptent sur les devoirs fiduciaires)." },
{ id:"q415", n:"s4-dette", q:"Dans un contrat de prêt, l'emprunteur affirme qu'« aucune procédure collective n'est en cours à son encontre ». Cette stipulation est :",
  o:["Une déclaration (representation & warranty)","Un covenant positif","Un covenant négatif","Une clause de subordination"],
  a:0, e:"Les déclarations portent sur la situation de l'emprunteur (financière, endettement, absence de procédure collective, validité de l'engagement) — à ne pas confondre avec les covenants." },
{ id:"q416", n:"s4-dette", q:"L'engagement de l'emprunteur de ne pas distribuer de dividendes au-delà de 30 % du résultat est :",
  o:["Un covenant négatif","Un covenant positif","Une déclaration","Une clause de subordination"],
  a:0, e:"Covenants négatifs : encadrement des dividendes, de l'endettement additionnel, interdiction de cessions d'actifs significatifs." },
{ id:"q417", n:"s4-dette", q:"L'engagement de maintenir un ratio dette nette / EBITDA inférieur à 3 et de transmettre ses états financiers chaque trimestre est :",
  o:["Un covenant positif","Un covenant négatif","Une déclaration","Une clause d'earn-out"],
  a:0, e:"Covenants positifs : maintien de ratios financiers, fourniture régulière d'états financiers, maintien des actionnaires principaux et dirigeants." },
{ id:"q418", n:"s4-dette", cas:1, q:"Un emprunteur viole légèrement un covenant de ratio. Le contrat prévoit l'exigibilité anticipée. Que fait typiquement la banque ?",
  o:["Elle renégocie souvent (waiver, conditions), n'ayant pas forcément intérêt à provoquer le défaut","Elle exige systématiquement le remboursement immédiat","Elle devient actionnaire de plein droit","Elle saisit l'AMF"],
  a:0, e:"L'exigibilité anticipée en cas de bris de covenant est souvent renégociée : le prêteur n'a pas forcément intérêt à provoquer le défaut de l'emprunteur." },
{ id:"q419", n:"s4-dette", q:"Une clause de subordination détermine :",
  o:["L'ordre de paiement entre créanciers concurrents","Le taux d'intérêt applicable","La juridiction compétente","La durée du prêt"],
  a:0, e:"Subordination : qui est payé en premier si plusieurs créanciers concurrents." },
{ id:"q420", n:"s4-suretes", q:"Quel est l'intérêt de la « floating charge » anglaise pour le débiteur ?",
  o:["Il conserve la libre utilisation et disposition de ses actifs","Il n'a jamais à rembourser","Elle ne porte que sur un seul bien","Elle est opposable uniquement en France"],
  a:0, e:"Floating charge : sûreté sur tout le patrimoine (avantage du créancier) tout en laissant au débiteur la libre disposition de ses actifs." },
{ id:"q421", n:"s4-suretes", q:"De quoi dépend surtout l'efficacité d'une sûreté ?",
  o:["De ses conditions de mise en œuvre, notamment en cas de procédure collective du débiteur","Du seul montant de la créance","De la nationalité du créancier","De l'accord de l'AMF"],
  a:0, e:"Risques : blocage de la sûreté par le juge, concurrence avec d'autres créanciers en procédure collective." },
{ id:"q422", n:"s4-suretes", q:"Une obligation émise par une SA est :",
  o:["Un titre de créance","Un titre de capital","Un contrat financier dérivé","Une part sociale"],
  a:0, e:"Titres financiers : titres de capital (actions), titres de créance (obligations), parts d'OPC. Contrats financiers = dérivés." },
{ id:"q423", n:"s4-suretes", q:"Les associés d'une SARL détiennent :",
  o:["Des parts sociales","Des actions","Des obligations","Des parts d'OPC"],
  a:0, e:"Parts sociales : sociétés de personnes et SARL. Actions : SA, SAS, SE, SCA." },

/* ---------- SÉANCE 5 ---------- */
{ id:"q501", n:"s5-structure", q:"Quelle est la valeur juridique du préambule d'un contrat ?",
  o:["Il présente le contexte et peut aider à l'interprétation, sans créer en soi de droits et obligations","Il prime sur toutes les clauses","Il n'a aucune utilité","Il crée les obligations principales des parties"],
  a:0, e:"Le préambule présente le contexte, peut aider à l'interprétation mais ne crée pas en soi de droits et obligations." },
{ id:"q502", n:"s5-structure", cas:1, q:"Une annexe technique d'un contrat prévoit un délai de livraison de 30 jours, alors que la clause 7 du contrat prévoit 45 jours. Quel délai prévaut ?",
  o:["45 jours : les clauses priment sur les annexes","30 jours : l'annexe, plus précise, prime","Le plus court, par principe","Aucun : le contrat est nul"],
  a:0, e:"Les annexes font partie intégrante du contrat, mais les clauses priment sur les annexes." },
{ id:"q503", n:"s5-structure", q:"Quel est le risque principal de l'utilisation de templates et de précédents ?",
  o:["Les erreurs dues à une réutilisation irréfléchie, sans adaptation à la situation","Leur nullité automatique","L'interdiction de les utiliser en droit français","Leur coût trop élevé"],
  a:0, e:"Adapter templates et précédents est essentiel : erreurs fréquentes résultant de leur réutilisation irréfléchie." },
{ id:"q504", n:"s5-structure", q:"Pourquoi le contrat pétrolier Albpetrol / Stream Oil & Gas est-il structuré en plusieurs phases avec des possibilités de sortie ?",
  o:["Pour éviter qu'une partie soit bloquée si le passage à la phase suivante est inopportun ou impossible","Pour multiplier les litiges","Parce que la loi albanaise l'impose","Pour permettre au Contractor de ne jamais payer"],
  a:0, e:"Projet risqué, long et à forts enjeux : phases avec sorties possibles, et incitations correctes de chaque partie à chaque phase." },
{ id:"q505", n:"s5-structure", cas:1, q:"Un contrat prévoit qu'« un expert tranchera tout désaccord sur la valorisation », sans autre précision. Quel est le principal défaut de rédaction ?",
  o:["Rien n'est prévu sur la désignation, le délai, la mission, la rémunération ou l'empêchement de l'expert","La clause est illicite par nature","Un expert ne peut jamais valoriser un droit","Il fallait prévoir un arbitre et non un expert"],
  a:0, e:"Clarté : qui nomme l'expert, dans quel délai, pour quelle mission, payé par qui, que faire en cas de désaccord ou d'empêchement…" },
{ id:"q506", n:"s5-risque", q:"Selon le principe d'allocation du risque présenté en cours, qui doit supporter un risque ?",
  o:["La partie la mieux à même de limiter ou d'absorber le coût du risque","Toujours la partie la plus faible","Toujours l'acheteur","La partie qui a rédigé le contrat"],
  a:0, e:"En général, la partie mieux à même de limiter ou absorber le coût du risque doit le supporter." },
{ id:"q507", n:"s5-risque", q:"Une clause permettant à l'acquéreur de se retirer en cas de « changement significatif défavorable » imprévu affectant la cible est :",
  o:["Une clause MAC / MAE","Une clause de non-concurrence","Une clause de confidentialité","Une clause compromissoire"],
  a:0, e:"MAC/MAE : changements défavorables imprévus pouvant affecter sensiblement la capacité d'exécution ; mécanisme d'allocation du risque." },
{ id:"q508", n:"s5-risque", q:"Un contrat d'approvisionnement de 15 ans indexe les quantités livrées sur le cours du pétrole. De quel mécanisme s'agit-il ?",
  o:["Une clause d'ajustement de prix / d'indexation","Une clause pénale","Une clause de cession","Une clause d'agrément"],
  a:0, e:"Clauses d'ajustement de prix / d'indexation : adaptation des conditions d'exécution aux nouvelles circonstances." },
{ id:"q509", n:"s5-perf", q:"Quel mécanisme permet à une partie de vérifier l'exactitude des informations transmises par l'autre ?",
  o:["L'audit","Le préambule","La clause de cession","La clause pénale"],
  a:0, e:"Contrôle de la performance : reporting (périodique ou ponctuel), audit (vérification), expertise (expert indépendant)." },
{ id:"q510", n:"s5-perf", q:"Quelle est la condition d'efficacité essentielle d'un mécanisme de reporting ponctuel ?",
  o:["Des critères et événements déclencheurs clairement définis","Son caractère oral","L'intervention systématique d'un juge","Sa confidentialité absolue envers les parties"],
  a:0, e:"Définition de critères et événements déclencheurs clairs (ex. franchissement d'un seuil de dette/EBITDA)." },
{ id:"q511", n:"s5-survie", q:"Laquelle de ces clauses a typiquement vocation à survivre à la résiliation du contrat ?",
  o:["La clause de confidentialité","La clause fixant le prix unitaire des livraisons","La clause de calendrier de livraison","La clause de durée initiale"],
  a:0, e:"Clauses survivantes : confidentialité, non-concurrence / non-sollicitation, propriété intellectuelle et savoir-faire." },
{ id:"q512", n:"s5-survie", cas:1, q:"Deux sociétés développent ensemble un logiciel dans le cadre d'un partenariat. Quelle clause est la plus cruciale à prévoir pour l'après-contrat ?",
  o:["La clause de propriété intellectuelle (propriété et droits d'usage du logiciel et des données)","La clause d'indexation sur le pétrole","La clause de subordination","La clause d'earn-out"],
  a:0, e:"PI et savoir-faire : clarifier propriété et droits d'usage, essentiel en cas de création conjointe d'une nouvelle technologie." },
{ id:"q513", n:"s5-survie", q:"Que doit définir une clause de confidentialité bien rédigée ?",
  o:["Son périmètre, ses exceptions (domaine public, obligation légale) et sa durée","Uniquement le montant de la pénalité","Le droit applicable seulement","L'identité des actionnaires"],
  a:0, e:"Définition du périmètre, des exceptions et de la durée pendant laquelle la clause reste en vigueur." },
{ id:"q514", n:"s5-litiges", q:"Un contrat peut-il soumettre le fond au droit anglais tout en attribuant compétence aux tribunaux français ?",
  o:["Oui : droit applicable et juridiction compétente peuvent (théoriquement) être dissociés","Non : le tribunal choisi applique toujours son propre droit","Non : seul l'arbitrage le permet","Oui, mais uniquement entre sociétés cotées"],
  a:0, e:"Choix du droit applicable et des tribunaux compétents : les deux peuvent théoriquement être dissociés." },
{ id:"q515", n:"s5-litiges", q:"Pourquoi les emprunts « high yield » sont-ils souvent soumis au droit et aux tribunaux de New York ?",
  o:["Pour l'expertise des tribunaux et la qualité du droit en la matière","Parce que la loi européenne l'impose","Parce que l'arbitrage y est interdit","Pour bénéficier de l'article 700"],
  a:0, e:"Compétence : juges compétents et règles adaptées (expertise et qualité du droit new-yorkais)." },
{ id:"q516", n:"s5-litiges", q:"Une clause prévoit : notification du manquement, puis recherche de bonne foi d'une solution, puis médiation, puis tribunaux. Il s'agit :",
  o:["D'un mécanisme de résolution des litiges en plusieurs étapes","D'une clause compromissoire","D'une clause pénale","D'une clause MAC"],
  a:0, e:"Les contrats à exécution successive contiennent souvent une résolution étagée plutôt qu'un recours immédiat aux tribunaux." },
{ id:"q517", n:"s5-cession", cas:1, q:"Un prestataire informatique veut céder son contrat de maintenance avec un client à une autre société. Le contrat est muet. Que faut-il ?",
  o:["L'accord du client (cocontractant cédé)","Rien : la cession est libre","Une autorisation de l'Autorité de la concurrence","Une décision de justice"],
  a:0, e:"La loi requiert l'accord de l'autre partie pour la cession du contrat ; le contrat peut en préciser les modalités." },
{ id:"q518", n:"s5-cession", q:"Sauf stipulation contraire, après la cession d'un contrat, le cédant :",
  o:["N'est pas libéré des dettes passées","Est libéré de toute dette","Devient garant de toutes les dettes futures","Reste partie au contrat aux côtés du cessionnaire"],
  a:0, e:"Le cédant peut ou non être libéré des dettes passées — par défaut, il ne l'est pas." },
{ id:"q519", n:"s5-cession", cas:1, q:"Le fournisseur exclusif d'une PME est racheté à 100 % par un concurrent de celle-ci. Le contrat ne contient aucune clause sur le sujet. La PME peut-elle s'y opposer sur le fondement du contrat ?",
  o:["Non : le changement de contrôle est libre par défaut ; il aurait fallu une clause (accord préalable ou résiliation)","Oui : tout changement de contrôle requiert l'accord du cocontractant","Oui : le contrat est automatiquement résilié","Non, sauf si le contrat est un contrat de vente"],
  a:0, e:"Changement de contrôle = même partie, nouveaux actionnaires : libre par défaut. Le contrat peut exiger un accord écrit voire ouvrir un droit de résiliation." },
{ id:"q520", n:"s5-cession", q:"Dans quel type de contrat l'intuitu personae (identité du cocontractant) est-il généralement le plus important ?",
  o:["Une prestation de services","Une vente de biens standardisés","Une vente au comptant d'un produit en magasin","Aucun"],
  a:0, e:"Souvent important pour une prestation de services, pas pour une vente de bien." },
{ id:"q521", n:"s5-cession", cas:1, q:"La banque B prête 1 M€ sur 10 ans à S, contrôlée par A (51 % du capital et des droits de vote). S propose la clause : « changement de contrôle si (i) A cesse de détenir directement ou indirectement plus de 50 % des droits de vote, ou (ii) un tiers acquiert le pouvoir de déterminer toute décision pouvant être prise par S ; le prêt devient alors exigible ». Cette clause protège-t-elle efficacement B ?",
  o:["Non : le (ii) exige qu'un tiers détermine « toute » décision, ce qui laisse passer une prise de contrôle effective (ex. via un pacte) tant que A garde 50 % des droits de vote","Oui : la clause couvre toutes les hypothèses","Non : une telle clause est illégale dans un contrat de prêt","Oui, car elle a été proposée par l'emprunteur"],
  a:0, e:"Question inspirée du sujet type (réponse attendue : Faux). Rédaction défaillante : un tiers peut obtenir le contrôle de fait des décisions clés sans déterminer « toute » décision ; méfiance envers une clause rédigée par la partie qu'elle est censée contraindre." },

/* ---------- SÉANCE 6 ---------- */
{ id:"q601", n:"s6-formation", q:"Lequel de ces éléments n'est PAS une condition de validité du contrat ?",
  o:["La rédaction d'un écrit signé","Le consentement","La capacité","Un contenu licite et certain"],
  a:0, e:"Conditions : consentement, capacité, contenu licite et certain. Par principe, consensualisme : pas de formalité requise." },
{ id:"q602", n:"s6-formation", cas:1, q:"Un vendeur cache volontairement à l'acheteur que la machine vendue a été accidentée, information déterminante pour l'acheteur. Quel vice du consentement ?",
  o:["Le dol","L'erreur","La violence","La lésion"],
  a:0, e:"Dol = tromperie intentionnelle ; erreur = mauvaise compréhension ; violence = pression d'une contrainte." },
{ id:"q603", n:"s6-formation", q:"Un acheteur coche « J'accepte les CGV » en ligne avant de payer. Le contrat est-il valablement formé ?",
  o:["Oui : par principe, un contrat se forme sans formalité particulière (consensualisme)","Non : il faut une signature manuscrite","Non : il faut un acte notarié","Oui, mais seulement entre consommateurs"],
  a:0, e:"Consensualisme : un contrat peut être conclu oralement voire par une action non verbalisée, ex. approbation des CGV en un clic." },
{ id:"q604", n:"s6-formation", q:"Une vente immobilière qui doit être passée par acte notarié est un exemple de contrat :",
  o:["Solennel","Consensuel","Réel","D'adhésion"],
  a:0, e:"Solennel : formé sous réserve d'une formalité (acte notarié pour un immeuble). Réel : formé par la remise d'une chose." },
{ id:"q605", n:"s6-formation", q:"Un contrat formé par la remise d'une chose est un contrat :",
  o:["Réel","Solennel","Consensuel","À exécution successive"],
  a:0, e:"Consensuel (sans formalité) / solennel (formalité) / réel (remise d'une chose)." },
{ id:"q606", n:"s6-formation", q:"Un contrat de maintenance de 3 ans est un contrat à exécution :",
  o:["Successive","Instantanée","Réelle","Solennelle"],
  a:0, e:"Exécution instantanée (ex. vente) vs successive (progressivement dans le temps)." },
{ id:"q607", n:"s6-precontrat", cas:1, q:"V1 et A signent une LOI sur la cession de 100 % de S1, avec une clause de confidentialité (sans exclusivité). A se voit proposer S2, tente de renégocier le prix de S1, essuie un refus, annonce à V1 qu'il renonce, puis acquiert S2 après des négociations confidentielles. V1 apprend l'opération par communiqué de presse. Quelle action de V1 a des chances de succès ?",
  o:["Une action pour violation d'un devoir d'exclusivité","Une action en exécution forcée de la vente de S1","Une action pour rupture brutale des négociations","Aucune de ces actions"],
  a:3, fix:1, e:"Question inspirée du sujet type. Pas de clause d'exclusivité ; aucune violation de confidentialité alléguée ; la LOI n'engage pas à conclure (art. 1112 : liberté de rompre) ; A a annoncé sa renonciation après une tentative de renégociation : pas de rupture fautive." },
{ id:"q608", n:"s6-precontrat", q:"Une lettre d'intention (LOI) signée par les deux parties :",
  o:["N'engage pas à réaliser l'opération, mais peut contenir des obligations contraignantes (confidentialité, exclusivité)","Oblige les parties à conclure la vente aux conditions indiquées","N'a jamais aucune valeur juridique","Transfère immédiatement la propriété des titres"],
  a:0, e:"Art. 1112 : liberté de rompre à tout moment. Mais la LOI peut inclure des obligations de confidentialité, d'exclusivité, etc. — conseillé d'indiquer « non contractuel »." },
{ id:"q609", n:"s6-precontrat", cas:1, q:"Un acquéreur entame des négociations avec un concurrent dans le seul but d'obtenir des informations confidentielles, sans aucune intention de conclure. Fondement de la responsabilité ?",
  o:["Responsabilité délictuelle pour faute dans les négociations (déloyauté)","Responsabilité contractuelle pour inexécution du contrat de vente","Aucune : la liberté de négocier est absolue","Responsabilité pénale pour abus de biens sociaux"],
  a:0, e:"Pas encore de contrat, mais responsabilité délictuelle possible en cas de faute ; les négociations doivent être loyales." },
{ id:"q610", n:"s6-precontrat", q:"À quel moment un NDA doit-il idéalement être signé ?",
  o:["Avant tout échange d'information sensible","Au closing","Après la due diligence","Après la signature du SPA"],
  a:0, e:"L'accord de confidentialité est signé avant tout échange d'information pour préserver le secret des discussions." },
{ id:"q611", n:"s6-op", cas:1, q:"Une société agroalimentaire (A) souscrit en ligne, sans pouvoir négocier, les « Conditions générales » d'un hébergeur cloud (B). La clause de force majeure exonère B en cas d'« événement préjudiciable que B ne pouvait raisonnablement empêcher », dont la « guerre civile ou internationale ». Une cyberattaque massive, vraisemblablement d'une puissance étrangère, détruit les données de A. Le juge écartera-t-il probablement la responsabilité de B ?",
  o:["Non : contrat d'adhésion interprété en faveur de l'adhérent, clause potentiellement abusive (déséquilibre significatif), et une cyberattaque est un risque prévisible du métier d'hébergeur","Oui : une cyberattaque étatique est un acte de guerre","Oui : la clause a été acceptée en un clic, elle s'applique telle quelle","Non, car un contrat d'adhésion entre professionnels est nul"],
  a:0, e:"Question inspirée du sujet type. Contrat d'adhésion même entre professionnels : interprétation contre celui qui impose les termes ; clauses créant un déséquilibre significatif réputées non écrites ; la force majeure suppose un événement extérieur, irrésistible et imprévisible." },
{ id:"q612", n:"s6-op", q:"Dans un contrat d'adhésion entre deux professionnels, une clause créant un déséquilibre significatif entre les droits et obligations des parties est :",
  o:["Réputée non écrite","Valable, car les professionnels sont libres","Valable si elle est en gras","Sanctionnée pénalement"],
  a:0, e:"Contrats d'adhésion (même entre professionnels) : interprétation en faveur de l'adhérent + clauses créant un déséquilibre significatif réputées non écrites." },
{ id:"q613", n:"s6-op", q:"Un contrat dont toutes les clauses ont été librement discutées entre les parties est un contrat :",
  o:["De gré à gré","D'adhésion","Solennel","Réel"],
  a:0, e:"Gré à gré : négociable ; adhésion : non négociable, imposé par une partie." },
{ id:"q614", n:"s6-op", q:"Les parties peuvent-elles écarter par contrat l'obligation d'exécuter le contrat de bonne foi ?",
  o:["Non : c'est un principe d'ordre public du droit commun des contrats","Oui, par une clause expresse","Oui, entre professionnels","Oui, si le contrat est soumis au droit français"],
  a:0, e:"Certains principes du droit commun ne peuvent pas être écartés (ex. exécution de bonne foi) — dépendance de l'interprétation du juge." },
{ id:"q615", n:"s6-pacte", cas:1, q:"Trois actionnaires d'une SAS veulent empêcher qu'un nouvel actionnaire entre au capital à l'initiative de l'un d'eux sans l'accord des autres (directement ou en rendant les cessions plus difficiles économiquement). Laquelle de ces clauses NE contribue PAS à cet objectif ?",
  o:["Le droit d'entraînement (drag along)","Le droit de préemption","La clause d'agrément","La clause d'inaliénabilité"],
  a:0, e:"Question inspirée du sujet type. Préemption, agrément, inaliénabilité (et le tag along, qui renchérit l'acquisition) freinent l'entrée d'un tiers. Le drag along facilite au contraire la vente de 100 % à un tiers." },
{ id:"q616", n:"s6-pacte", q:"Un pacte d'actionnaires prévoit que « le pacte prévaut sur les statuts en cas de contradiction ». Qu'en penser ?",
  o:["Les statuts prévalent toujours : la clause est potentiellement incohérente","La clause est valable et le pacte l'emporte","Le pacte et les statuts sont annulés","Seul le juge peut choisir au cas par cas"],
  a:0, e:"Les statuts de la société prévalent toujours sur le pacte ; prévoir la primauté du pacte est potentiellement incohérent ; seules les parties au pacte sont concernées." },
{ id:"q617", n:"s6-pacte", q:"Une clause attribuant à un associé la totalité des profits de la société est :",
  o:["Une clause léonine, interdite","Une clause d'earn-out","Un droit de préemption","Valable si tous les associés l'acceptent"],
  a:0, e:"Interdiction des clauses léonines : exclure un associé de la distribution des profits ou lui attribuer la totalité des profits." },
{ id:"q618", n:"s6-pacte", cas:1, q:"Un fonds minoritaire craint que le fondateur majoritaire vende seul sa participation à un acquéreur à un prix élevé, le laissant minoritaire face à un inconnu. Quelle clause le protège ?",
  o:["Le droit de sortie conjointe (tag along)","Le droit d'entraînement (drag along)","La clause d'inaliénabilité du fonds","La clause léonine"],
  a:0, e:"Tag along : si une partie vend ses actions, les autres peuvent céder les leurs aux mêmes conditions." },
{ id:"q619", n:"s6-pacte", cas:1, q:"Un fondateur majoritaire veut pouvoir vendre 100 % de la société à un acquéreur industriel même si quelques minoritaires refusent. Quelle clause lui faut-il ?",
  o:["Un droit d'entraînement (drag along)","Un droit de préemption","Une clause d'agrément","Un tag along"],
  a:0, e:"Drag along : la partie qui vend peut forcer les autres à vendre aux mêmes conditions." },
{ id:"q620", n:"s6-pacte", q:"Pourquoi la société elle-même est-elle parfois partie au pacte d'actionnaires ?",
  o:["Pour que le pacte lui soit opposable (ex. permettre un rachat d'actions par la société)","Pour qu'elle puisse voter en AG","Pour transformer le pacte en statuts","C'est interdit"],
  a:0, e:"La société peut être partie au pacte pour qu'il lui soit opposable — mécanisme fréquent (ex. rachat d'actions par la société)." },
{ id:"q621", n:"s6-pacte", q:"La clause imposant que tout cessionnaire soit approuvé par les autres parties est :",
  o:["Une clause d'agrément","Un droit de préemption","Une clause d'inaliénabilité","Un drag along"],
  a:0, e:"Agrément : approbation requise de tout cessionnaire. Préemption : priorité d'achat. Inaliénabilité : interdiction temporaire de céder." },
{ id:"q622", n:"s6-spa", q:"À quelle étape d'une cession d'actions les titres sont-ils effectivement transférés ?",
  o:["Au closing","Au signing","À la signature de la LOI","Pendant la due diligence"],
  a:0, e:"Signing : engagement juridique de céder/acquérir. Closing : réalisation du transfert (conditions suspensives levées, ordres de mouvement, registres)." },
{ id:"q623", n:"s6-spa", cas:1, q:"Six mois après l'acquisition d'une société, l'URSSAF lui notifie un redressement portant sur des cotisations des trois années précédant la cession. Quelle clause protège l'acquéreur ?",
  o:["La garantie d'actif et de passif","La clause d'earn-out","La clause de non-concurrence","La clause MAC"],
  a:0, e:"GAP : protège l'acquéreur contre une évolution des actifs/passifs pour des causes antérieures à la cession, avec plancher et plafond." },
{ id:"q624", n:"s6-spa", cas:1, q:"Acquéreur et cédant divergent sur la valeur de la cible car le cédant est confiant sur la croissance future. Quel mécanisme les rapproche tout en incitant le cédant à rester impliqué ?",
  o:["Un earn-out (complément de prix lié à la performance future)","Une garantie d'actif et de passif","Une clause de confidentialité","Une clause de subordination"],
  a:0, e:"Earn-out : complément de prix versé au cédant selon la performance future → incite le cédant à faire des efforts jusqu'au bout." },
{ id:"q625", n:"s6-spa", q:"Une cession de titres soumise à l'autorisation de l'Autorité de la concurrence comporte typiquement :",
  o:["Une condition suspensive","Une clause pénale","Une clause léonine","Une clause d'inaliénabilité"],
  a:0, e:"Conditions suspensives : vente réalisée sous réserve, par exemple, de l'autorisation de l'autorité de la concurrence et/ou des financements." },
{ id:"q626", n:"s6-spa", q:"Qu'est-ce que la due diligence ?",
  o:["Un audit en profondeur de la société cible, de ses activités et engagements","La signature du contrat de cession","Le transfert des titres","Une obligation de non-concurrence"],
  a:0, e:"Due diligence : audit approfondi entre la LOI et le signing." },
{ id:"q627", n:"s6-interp", q:"Face à une clause ambiguë, le juge français recherche en priorité :",
  o:["La commune intention des parties","Le sens littéral des termes","L'intérêt de la partie la plus puissante","Le sens retenu par la doctrine"],
  a:0, e:"Recherche de la commune intention des parties ; à défaut, le sens que lui donnerait une personne raisonnable placée dans la même situation." },
{ id:"q628", n:"s6-interp", q:"Si la commune intention des parties ne peut être décelée, le juge retient :",
  o:["Le sens que lui donnerait une personne raisonnable placée dans la même situation","Le sens le plus favorable au créancier","La nullité du contrat","L'interprétation de l'avocat le plus expérimenté"],
  a:0, e:"Art. 1188 C. civ. : référence à la personne raisonnable." },
{ id:"q629", n:"s6-interp", q:"Quel est l'inconvénient de l'importance accordée à la bonne foi et à l'équité dans l'interprétation ?",
  o:["Une moindre prévisibilité et une dépendance à l'interprétation du juge","Une plus grande facilité de manipulation des contrats","L'impossibilité de rédiger des contrats complexes","L'absence de protection contre les déséquilibres"],
  a:0, e:"Avantage : protection contre manipulations et déséquilibres. Inconvénient : prévisibilité et dépendance au juge." },
{ id:"q630", n:"s6-inexec", cas:1, q:"Un fournisseur refuse de livrer des pièces sur mesure prévues au contrat, alors qu'il est en mesure de le faire. Le client veut obtenir la livraison. Fondement ?",
  o:["L'exécution forcée en nature (art. 1221), sauf impossibilité ou disproportion manifeste","Uniquement des dommages-intérêts, l'exécution forcée n'existant pas en droit français","La nullité du contrat pour dol","Une action ut singuli"],
  a:0, e:"Art. 1221 : le créancier peut poursuivre l'exécution en nature sauf impossibilité ou disproportion manifeste entre son coût pour le débiteur et l'intérêt pour le créancier." },
{ id:"q631", n:"s6-inexec", q:"En l'absence de clause résolutoire, un créancier peut-il résoudre unilatéralement le contrat ?",
  o:["Oui, par notification, mais à ses risques et périls","Non, seule une décision de justice le permet","Oui, sans aucun risque","Non, jamais"],
  a:0, e:"Art. 1224 à 1230 : résolution par clause résolutoire, par décision de justice, ou par notification unilatérale (aux risques et périls du créancier)." },
{ id:"q632", n:"s6-inexec", cas:1, q:"Un contrat prévoit 500 000 € de pénalité pour tout retard de livraison, même d'un jour, alors que le préjudice réel est minime. Le juge peut-il intervenir ?",
  o:["Oui : la clause pénale peut être révisée par le juge (excès)","Non : la clause pénale est intangible","Non, sauf si le contrat est un contrat de consommation","Oui, mais uniquement pour l'augmenter"],
  a:0, e:"Clause pénale : dommages-intérêts prédéterminés, mais révisables par le juge pour éviter les déséquilibres excessifs." },

/* ---------- SÉANCE 7 ---------- */
{ id:"q701", n:"s7-intro", q:"Lequel de ces droits est le plus dominé par des règles d'ordre public ?",
  o:["Le droit de la concurrence","Le droit des contrats","Le droit des sociétés","Le droit de l'arbitrage"],
  a:0, e:"Question du sujet type : le droit de la concurrence est « logiquement d'ordre public » (il ne peut être écarté par contrat)." },
{ id:"q702", n:"s7-intro", q:"Laquelle de ces pratiques n'est PAS sanctionnée par l'Autorité de la concurrence ?",
  o:["La concurrence déloyale (dénigrement, parasitisme)","Un cartel de fixation des prix","Un abus de position dominante","Une concentration réalisée sans autorisation requise"],
  a:0, e:"Inspirée du sujet type. Les 3 catégories supervisées : cartels, abus de position dominante, concentrations. La concurrence déloyale relève de la responsabilité civile devant les tribunaux." },
{ id:"q703", n:"s7-intro", q:"En droit de la concurrence, la notion d'« entreprise » désigne :",
  o:["Toute entité exerçant une activité économique, indépendamment de son statut juridique","Uniquement les sociétés commerciales immatriculées","Uniquement les sociétés cotées","Les seules personnes physiques"],
  a:0, e:"Focus sur l'entreprise (≠ société) : société individuelle, groupe de sociétés, entité publique… Les amendes sont toutefois imposées à une personne morale." },
{ id:"q704", n:"s7-intro", q:"Quel est l'objectif central du droit de la concurrence selon la littérature et la jurisprudence ?",
  o:["Protéger l'intérêt des consommateurs","Protéger les concurrents les moins efficaces","Maximiser les recettes fiscales","Protéger les actionnaires"],
  a:0, e:"Objectif central : protéger l'intérêt des consommateurs — mentionné surtout dans la littérature et la jurisprudence (≠ la loi) ; objectif débattu." },
{ id:"q705", n:"s7-intro", q:"Quel texte de droit européen prohibe les ententes (cartels) ?",
  o:["L'article 101 TFUE","L'article 102 TFUE","Le règlement 139/2004","L'article L. 430-1 du Code de commerce"],
  a:0, e:"UE : art. 101 TFUE (cartels), art. 102 TFUE (abus de position dominante), règlement 139/2004 (concentrations). France : L. 420-1, L. 420-2, L. 430-1 s." },
{ id:"q706", n:"s7-intro", q:"Aux États-Unis, quel texte de 1890 sanctionne à la fois les cartels et les abus de position dominante ?",
  o:["Le Sherman Act","Le Clayton Act","Le Hart-Scott-Rodino Act","Le Securities Act"],
  a:0, e:"Sherman Act : section 1 (cartels), section 2 (abus/monopolisation). Clayton Act (1914) et HSR (1976) : concentrations." },
{ id:"q707", n:"s7-intro", q:"Pourquoi l'analyse économique joue-t-elle un rôle central en droit de la concurrence ?",
  o:["Les marchés n'étant jamais parfaitement concurrentiels, il faut peser les effets pro- et anti-concurrentiels de chaque pratique","Parce que la loi impose un calcul économétrique pour chaque contrat","Parce que les juges sont des économistes","Parce que la concurrence pure et parfaite existe sur la plupart des marchés"],
  a:0, e:"Réalisme : les marchés ne sont jamais parfaitement compétitifs → nécessité de mettre en balance les effets." },
{ id:"q708", n:"s7-cartels", cas:1, q:"Trois cimentiers concurrents se mettent d'accord pour se répartir les régions françaises et ne pas se faire concurrence. Qualification ?",
  o:["Une entente (cartel) prohibée par l'art. 101 TFUE / L. 420-1 C. com.","Un abus de position dominante","Une concentration","Une pratique licite de coopération"],
  a:0, e:"Fixation des prix et répartition de marchés : exemples types de cartels." },
{ id:"q709", n:"s7-cartels", q:"Laquelle n'est PAS une des quatre conditions d'exemption d'une entente (art. 101(3) TFUE) ?",
  o:["Les parties détiennent moins de 10 % du marché","L'accord contribue au progrès technique ou économique","Les utilisateurs reçoivent une partie équitable du profit","L'accord n'élimine pas la concurrence et ne comporte que des restrictions indispensables"],
  a:0, e:"4 conditions : progrès / amélioration ; partie équitable du profit aux utilisateurs ; restrictions indispensables seulement ; pas d'élimination de la concurrence." },
{ id:"q710", n:"s7-cartels", cas:1, q:"Un fabricant accorde à un distributeur l'exclusivité sur une région pour l'inciter à investir lourdement dans son réseau de distribution, au bénéfice des clients. Analyse ?",
  o:["Accord restrictif en principe, mais potentiellement exempté s'il remplit les conditions de l'art. 101(3)","Interdit en toutes circonstances","Abus de position dominante automatique","Concentration soumise à notification"],
  a:0, e:"Exemple du cours : l'exclusivité territoriale d'un distributeur peut être pro-concurrentielle." },
{ id:"q711", n:"s7-abus", q:"Une entreprise détient 65 % de parts de marché. Que peut-on en déduire ?",
  o:["Elle est présumée dominante, ce qui n'est pas illégal en soi","Elle commet nécessairement un abus","Elle doit être démantelée","Sa dominance est peu probable"],
  a:0, e:"Présomption de dominance au-delà de 50 % ; peu probable sous 40 %. La dominance n'est pas illégale en soi : seul l'abus l'est." },
{ id:"q712", n:"s7-abus", q:"Quelle est la première étape de l'analyse d'une position dominante ?",
  o:["Définir le marché pertinent","Calculer l'amende","Notifier la Commission","Identifier les actionnaires"],
  a:0, e:"Deux étapes : (i) identification du marché pertinent, (ii) position dominante sur ce marché." },
{ id:"q713", n:"s7-abus", cas:1, q:"Un opérateur mobile dominant vend ses forfaits à perte, sous son coût marginal, jusqu'à l'éviction d'un nouvel entrant, puis remonte ses prix. Qualification ?",
  o:["Abus d'éviction par prix prédateurs","Abus d'exploitation par prix excessifs","Entente","Pratique licite de concurrence par les prix"],
  a:0, e:"Prix prédateurs : prix inférieurs au coût marginal pour exclure les concurrents, rehaussement ensuite — abus d'éviction." },
{ id:"q714", n:"s7-abus", cas:1, q:"Une société de gestion de droits d'auteur en situation de monopole impose des frais de licence sans rapport avec ses coûts. Qualification ?",
  o:["Abus d'exploitation par prix excessifs, sanctionné dans l'UE (beaucoup moins aux États-Unis)","Abus d'éviction par prix prédateurs","Entente verticale","Aucun problème : le monopole est légal"],
  a:0, e:"Prix excessifs : rente de monopole, décorrélés des coûts ; sanctionnés dans l'UE, beaucoup moins aux US." },
{ id:"q715", n:"s7-abus", cas:1, q:"Une plateforme dominante empêche des développeurs d'applications concurrentes d'accéder à son système (refus d'interopérabilité) pour leur nuire. Qualification ?",
  o:["Abus de position dominante par refus de contracter","Concentration","Concurrence déloyale par dénigrement","Entente horizontale"],
  a:0, e:"Refus de contracter : refuser l'accès à des droits ou biens essentiels aux concurrents pour leur nuire." },
{ id:"q716", n:"s7-abus", q:"Les pratiques discriminatoires et la limitation de la production par une entreprise dominante sont des abus :",
  o:["D'exploitation","D'éviction","De concentration","D'entente"],
  a:0, e:"Exploitation : rente aux dépens des consommateurs (limitation de production, prix excessifs, discriminations). Éviction : écarter les entrants (exclusivités, prix prédateurs)." },
{ id:"q717", n:"s7-concentrations", q:"Quel type de concentration est habituellement considéré comme le plus problématique ?",
  o:["L'intégration horizontale (même marché)","L'intégration verticale","La concentration conglomérale","Aucune différence"],
  a:0, e:"L'intégration horizontale (même étape, même marché) est vue comme particulièrement problématique." },
{ id:"q718", n:"s7-concentrations", cas:1, q:"Deux concurrents directs fusionnent ; leur part de marché combinée atteindrait 58 %. Issue la plus probable selon le test indicatif du cours ?",
  o:["Opération généralement prohibée (ou très fortement remise en cause)","Opération généralement autorisée","Analyse au cas par cas sans présomption","Opération non soumise au contrôle"],
  a:0, e:"Test des parts de marché : > 50 % généralement prohibée ; 25–50 % au cas par cas ; < 25 % généralement autorisée." },
{ id:"q719", n:"s7-concentrations", q:"Quelle est l'issue la plus fréquente d'un contrôle des concentrations ?",
  o:["L'autorisation simple","L'interdiction","L'autorisation sous engagements","Le renvoi devant le juge pénal"],
  a:0, e:"Décisions : interdiction (très rare), autorisation sous engagements (rare), autorisation simple (grande majorité)." },
{ id:"q720", n:"s7-concentrations", q:"Le critère d'une « concentration » au sens du droit de la concurrence est :",
  o:["La possibilité d'exercer une influence déterminante sur une autre entreprise","L'acquisition de 100 % du capital uniquement","La signature d'un contrat de vente","La fusion juridique des deux sociétés uniquement"],
  a:0, e:"Concentration = possibilité d'exercer une influence déterminante (fusions, acquisitions majoritaires voire minoritaires, JV, contrats de long terme…)." },
{ id:"q721", n:"s7-concentrations", q:"Une concentration est interdite lorsqu'elle :",
  o:["Entrave de manière significative une concurrence effective","Crée un groupe de plus de 1 000 salariés","Augmente le chiffre d'affaires de l'acquéreur","Est réalisée entre sociétés de pays différents"],
  a:0, e:"Critère : entrave significative à une concurrence effective (création/renforcement de dominance, coordination, acquisition d'un concurrent potentiel). Les gains d'efficacité pour les consommateurs peuvent être pris en compte." },
{ id:"q722", n:"s7-autorites", cas:1, q:"Deux groupes réalisent un CA mondial cumulé de 8 Md€, chacun réalisant plus de 300 M€ dans l'UE, répartis dans plusieurs États membres. Qui contrôle leur fusion ?",
  o:["La Commission européenne","L'Autorité de la concurrence française","Le tribunal de commerce","L'AMF"],
  a:0, e:"Commission compétente si CA mondial cumulé > 5 Md€ et CA individuels > 250 M€, sauf si chaque entreprise réalise plus des 2/3 de son CA dans un même État membre." },
{ id:"q723", n:"s7-autorites", cas:1, q:"Même hypothèse (CA mondial cumulé 8 Md€, CA individuels > 250 M€), mais chacune des deux entreprises réalise 80 % de son CA européen en France. Qui est compétent ?",
  o:["L'autorité nationale (Autorité de la concurrence)","La Commission européenne","La CJUE","Aucune autorité"],
  a:0, e:"Exception des 2/3 : si chaque entreprise réalise plus des 2/3 de son CA dans un même État membre, l'affaire relève de l'autorité nationale." },
{ id:"q724", n:"s7-autorites", q:"Contre une décision de la Commission européenne en matière de concurrence, quel recours ?",
  o:["Le Tribunal de l'UE, puis pourvoi devant la CJUE","Le Conseil d'État","La Cour de cassation","Le tribunal de commerce de Paris"],
  a:0, e:"Recours devant le Tribunal de l'Union européenne, puis pourvoi devant la CJUE." },

/* ---------- SÉANCE 8 ---------- */
{ id:"q801", n:"s8-civile", q:"Quelles sont les trois conditions de la responsabilité civile ?",
  o:["Un dommage, un fait générateur et un lien de causalité","Un texte, un acte matériel et une intention","Une faute, une plainte et une condamnation","Un contrat, un préjudice et une mise en demeure"],
  a:0, e:"Dommage (réel, certain, évaluable) + fait générateur (faute, négligence, manquement) + lien de causalité direct et certain. Les trois éléments légal/matériel/moral concernent le pénal." },
{ id:"q802", n:"s8-civile", q:"Le principe de réparation intégrale signifie que :",
  o:["La victime doit être replacée dans la situation où elle se trouvait avant le dommage","La victime reçoit le double de son préjudice","L'auteur est puni proportionnellement à sa faute","Seul le préjudice matériel est réparé"],
  a:0, e:"La responsabilité civile vise à indemniser en restaurant la situation antérieure." },
{ id:"q803", n:"s8-civile", q:"Lequel de ces préjudices ne peut PAS être indemnisé en responsabilité civile ?",
  o:["Un préjudice purement hypothétique","Un préjudice moral","Un préjudice économique certain","Un préjudice corporel"],
  a:0, e:"Le dommage doit être réel, certain et évaluable en argent (matériel, corporel, moral, économique)." },
{ id:"q804", n:"s8-contrat", cas:1, q:"Un éditeur SaaS subit une panne de 48 h. Le client réclame 50 000 € de ventes perdues. Le contrat plafonne la responsabilité à 10 000 € et exclut les pertes indirectes. Résultat le plus probable ?",
  o:["Une indemnisation limitée (au plus 10 000 €, voire moins si les ventes perdues sont des pertes indirectes)","50 000 € intégralement","Aucune indemnisation, la panne étant un cas de force majeure","La nullité du contrat"],
  a:0, e:"Exemple du cours : cap et exclusion des pertes indirectes → indemnisation limitée (sauf dol ou faute lourde)." },
{ id:"q805", n:"s8-contrat", q:"Une clause limitative de responsabilité est inefficace :",
  o:["En cas de dol ou de faute lourde","Dès que le préjudice dépasse le plafond","Dans tout contrat entre professionnels","Si le contrat est à exécution successive"],
  a:0, e:"Clauses de limitation ou d'exclusion de responsabilité : invalides en cas de dol ou faute lourde." },
{ id:"q806", n:"s8-contrat", cas:1, q:"Un fabricant invoque la force majeure pour un retard dû à la défaillance de son sous-traitant habituel. Argument recevable ?",
  o:["Non : la défaillance d'un fournisseur n'est pas, en principe, extérieure, irrésistible et imprévisible","Oui : toute difficulté d'approvisionnement est une force majeure","Oui, si le retard dépasse un mois","Non, car la force majeure n'existe pas en droit français"],
  a:0, e:"Force majeure : événement extérieur, irrésistible et imprévisible (catastrophe naturelle majeure) — pas une simple grève ou un fournisseur défaillant." },
{ id:"q807", n:"s8-contrat", q:"Un cabinet de conseil s'engage à « tout mettre en œuvre » pour obtenir un financement à son client. Il s'agit d'une obligation :",
  o:["De moyens","De résultat","De garantie absolue","Réelle"],
  a:0, e:"Obligation de moyens : mettre en œuvre tous les moyens nécessaires ; de résultat : garantir un résultat précis." },
{ id:"q808", n:"s8-contrat", q:"Un SLA (Service Level Agreement) est :",
  o:["Un engagement de performance mesurable","Une clause de non-concurrence","Une sûreté réelle","Une convention judiciaire d'intérêt public"],
  a:0, e:"SLA : engagements de performance mesurables (disponibilité, délais d'intervention…)." },
{ id:"q809", n:"s8-contrat", q:"Avant de prononcer unilatéralement la résolution d'un contrat mal exécuté, le créancier doit en principe :",
  o:["Mettre en demeure le débiteur","Saisir l'Autorité de la concurrence","Obtenir l'accord du débiteur","Déposer plainte"],
  a:0, e:"Remèdes : exécution forcée, réduction du prix, résolution après mise en demeure." },
{ id:"q810", n:"s8-delit", cas:1, q:"Un salarié, lors d'un déjeuner d'affaires, renverse par maladresse une soupe bouillante sur un client, brûlé au 2e degré. Qui peut être tenu responsable envers le client ?",
  o:["Le salarié seul","L'employeur","Les deux, solidairement et dans tous les cas","Aucun des deux"],
  a:1, fix:1, e:"Question du sujet type. Responsabilité du commettant : l'employeur répond des fautes de ses salariés commises dans le cadre de leurs fonctions, même sans faute de sa part (et le salarié agissant dans les limites de sa mission n'engage en principe pas sa responsabilité personnelle envers la victime)." },
{ id:"q811", n:"s8-delit", cas:1, q:"Un client glisse sur le sol mouillé non signalé d'un magasin, avec lequel il n'a encore conclu aucun contrat. Fondement ?",
  o:["Responsabilité délictuelle pour fait personnel (négligence)","Responsabilité contractuelle","Responsabilité pénale pour abus de biens sociaux","Responsabilité du fait des produits défectueux"],
  a:0, e:"Exemple du cours : négligence/imprudence causant un dommage à autrui, en l'absence de lien contractuel." },
{ id:"q812", n:"s8-delit", q:"La victime d'un produit défectueux doit-elle prouver une faute du fabricant ?",
  o:["Non : responsabilité stricte du fabricant/importateur en cas de défaut de sécurité","Oui : une faute intentionnelle doit être prouvée","Oui : une faute lourde doit être prouvée","Non, mais elle doit prouver la mauvaise foi"],
  a:0, e:"Produits défectueux : responsabilité stricte, sans nécessité de prouver la faute." },
{ id:"q813", n:"s8-delit", cas:1, q:"Une start-up copie le « look & feel » et l'univers marketing d'un concurrent pour profiter de ses investissements. Qualification ?",
  o:["Concurrence déloyale par parasitisme","Abus de position dominante","Dénigrement","Entente"],
  a:0, e:"Parasitisme : copier le look & feel d'un concurrent, profiter de ses investissements marketing." },
{ id:"q814", n:"s8-delit", cas:1, q:"Une société diffuse auprès des clients d'un concurrent des informations exactes mais négatives sur la santé financière de celui-ci. Peut-il y avoir dénigrement ?",
  o:["Oui : le dénigrement peut porter sur des informations vraies ou fausses","Non : une information vraie n'est jamais fautive","Non : seul le pénal est concerné","Oui, mais seulement si les informations sont fausses"],
  a:0, e:"Dénigrement : diffuser des informations négatives sur un concurrent, vraies ou fausses." },
{ id:"q815", n:"s8-delit", cas:1, q:"Une entreprise débauche massivement l'équipe commerciale d'un concurrent pour le désorganiser. Qualification ?",
  o:["Concurrence déloyale par désorganisation","Parasitisme","Abus de biens sociaux","Contrôle des concentrations"],
  a:0, e:"Désorganisation : débauchage massif, rupture brutale de relations commerciales." },
{ id:"q816", n:"s8-delit", q:"Le chariot élévateur d'une entreprise, mal stationné, dévale une pente et endommage la voiture d'un passant. Quel régime ?",
  o:["La responsabilité du fait des choses (gardien)","La responsabilité contractuelle","La responsabilité du commettant uniquement","La concurrence déloyale"],
  a:0, e:"Fait des choses : responsabilité du gardien d'une chose qui a causé un dommage (véhicule, machine, animal)." },
{ id:"q817", n:"s8-penal", q:"Quels sont les trois éléments de l'infraction pénale ?",
  o:["Légal, matériel et moral","Dommage, faute et causalité","Offre, acceptation et cause","Plainte, enquête et jugement"],
  a:0, e:"Élément légal (texte), matériel (actes), moral (intention ou négligence)." },
{ id:"q818", n:"s8-penal", q:"Depuis quand les personnes morales sont-elles pénalement responsables en France ?",
  o:["1994","1966","2001","2019"],
  a:0, e:"Depuis 1994, pour les infractions commises pour leur compte par leurs organes ou représentants." },
{ id:"q819", n:"s8-penal", cas:1, q:"Le dirigeant d'une SA fait payer par la société la rénovation de sa résidence secondaire, en connaissance de cause. Infraction ?",
  o:["Abus de biens sociaux","Corruption","Travail dissimulé","Blanchiment"],
  a:0, e:"ABS : usage des biens de l'entreprise à des fins personnelles, contraire à l'intérêt social et de mauvaise foi." },
{ id:"q820", n:"s8-penal", cas:1, q:"Un directeur commercial offre un voyage à un élu pour obtenir l'attribution d'un marché public. Infraction ?",
  o:["Corruption","Abus de biens sociaux uniquement","Concurrence déloyale","Travail dissimulé"],
  a:0, e:"Corruption & trafic d'influence : promettre ou offrir un avantage indu pour obtenir une faveur, notamment dans les marchés publics." },
{ id:"q821", n:"s8-penal", q:"Une personne morale peut-elle être condamnée pour une infraction commise par son DG agissant pour le compte de la société ?",
  o:["Oui : infraction commise pour son compte par un organe ou représentant","Non : seules les personnes physiques sont pénalement responsables","Oui, mais uniquement pour les contraventions","Non, sauf si elle est cotée"],
  a:0, e:"Responsabilité pénale des personnes morales (depuis 1994), en parallèle de celle des personnes physiques." },
{ id:"q822", n:"s8-sanctions", q:"Quel est le montant maximal de l'amende encourue par une personne morale ?",
  o:["Jusqu'à 5 fois le montant prévu pour les personnes physiques","Le même montant que pour une personne physique","Jusqu'à 2 fois","Jusqu'à 10 % du CA mondial dans tous les cas"],
  a:0, e:"Personnes morales : amendes jusqu'à 5 fois celles des personnes physiques, dissolution, fermeture, exclusion des marchés publics (5 ans max.), publication." },
{ id:"q823", n:"s8-sanctions", cas:1, q:"Une entreprise poursuivie pour corruption veut éviter un procès et une condamnation publique, en acceptant de payer une amende et de mettre en place un programme de conformité. Quel outil ?",
  o:["La convention judiciaire d'intérêt public (CJIP)","L'arbitrage CCI","La transaction avec l'AMF","L'action ut singuli"],
  a:0, e:"CJIP : alternative au procès pour corruption ou fraude fiscale ; reconnaissance des faits, amende, programme de conformité, réparation ; évite la condamnation." },
{ id:"q824", n:"s8-sanctions", q:"Quelle est la durée de la garde à vue (hors prolongation) ?",
  o:["Jusqu'à 48 h, avec droit à un avocat dès la première heure","Jusqu'à 24 h sans avocat","Jusqu'à 7 jours","Elle n'existe pas pour les dirigeants"],
  a:0, e:"Procédure : enquête → garde à vue (jusqu'à 48 h, prolongeable, avocat dès la 1re heure) → instruction → audience." },
{ id:"q825", n:"s8-sanctions", q:"Lequel n'est PAS une sanction encourue par une personne morale ?",
  o:["L'emprisonnement","La dissolution","L'exclusion des marchés publics pour 5 ans maximum","La publication de la condamnation"],
  a:0, e:"L'emprisonnement ne concerne que les personnes physiques." },
{ id:"q826", n:"s8-risques", q:"Quelle assurance couvre la responsabilité personnelle des dirigeants pour leurs fautes de gestion ?",
  o:["L'assurance D&O (Directors & Officers)","La RC exploitation","La RC produits","L'assurance rappel de produits"],
  a:0, e:"D&O : responsabilité personnelle des dirigeants pour fautes de gestion." },
{ id:"q827", n:"s8-risques", cas:1, q:"Un appareil vendu par une société provoque un incendie chez un client, six mois après la livraison. Quelle assurance est mobilisée ?",
  o:["La RC produits","La RC exploitation","L'assurance D&O","L'assurance cyber"],
  a:0, e:"RC produits : conséquences des produits défectueux après leur livraison. RC exploitation : dommages aux tiers dans l'activité quotidienne." },
{ id:"q828", n:"s8-risques", q:"Quelles sont les étapes de la démarche de cartographie des risques présentée en cours ?",
  o:["Identifier, analyser, planifier, améliorer","Assigner, plaider, exécuter, transiger","Notifier, attendre, résilier, indemniser","Auditer, coter, distribuer, racheter"],
  a:0, e:"Identifier (activités sensibles et textes) → Analyser (contrôles, failles) → Planifier (priorités, responsables) → Améliorer." },

/* ---------- SÉANCE 9 ---------- */
{ id:"q901", n:"s9-intro", q:"Pourquoi les entreprises sont-elles souvent incitées à transiger plutôt qu'à assigner ?",
  o:["Les contentieux sont coûteux, risqués, chronophages et aléatoires, surtout si l'on veut maintenir la relation commerciale","La transaction est obligatoire en droit français","Les tribunaux refusent les litiges commerciaux","La transaction permet de faire condamner pénalement l'adversaire"],
  a:0, e:"Incitations à transiger : coût, risque, durée, aléa ; maintien de la relation." },
{ id:"q902", n:"s9-intro", cas:1, q:"Au cours d'un litige naissant, l'avocat de la société A écrit à l'avocat de la société B pour proposer un accord. La société B pourra-t-elle produire ce courrier devant le tribunal ?",
  o:["Non, sauf s'il porte la mention « officiel » : la correspondance entre avocats est en principe confidentielle","Oui, toujours","Oui, si le courrier est envoyé en recommandé","Non, jamais, même avec la mention « officiel »"],
  a:0, e:"Correspondance entre avocats : confidentielle (non produisible) ou officielle (mention expresse « officiel » permettant de la produire)." },
{ id:"q903", n:"s9-intro", q:"Que faut-il faire dès qu'un risque de contentieux apparaît ?",
  o:["Collecter et soigner les preuves (manquements et sa propre bonne foi) et la correspondance","Supprimer les e-mails internes compromettants","Cesser toute communication écrite","Saisir immédiatement la Cour de cassation"],
  a:0, e:"Collecte de preuves et comportement : permet d'être en position de force, même en cas de transaction ; investigations internes." },
{ id:"q904", n:"s9-mesures", cas:1, q:"Un créancier craint que son débiteur organise son insolvabilité avant le procès. Quelle mesure demander ?",
  o:["Une mesure conservatoire (ex. saisie)","Une expertise de gestion","Une CJIP","Une action ut singuli"],
  a:0, e:"Mesures conservatoires : préserver le patrimoine du débiteur (ex. saisies)." },
{ id:"q905", n:"s9-mesures", cas:1, q:"Une société soupçonne un ancien partenaire d'utiliser ses plans techniques. Avant toute action au fond, elle veut faire désigner un expert et obtenir la production de documents. Mesure adaptée ?",
  o:["Une expertise in futurum (mesure probatoire)","Une saisie conservatoire","Une expertise de gestion","Un arbitrage"],
  a:0, e:"Expertise in futurum : mesures spécifiques avant qu'un litige au fond soit engagé (expert, production de documents)." },
{ id:"q906", n:"s9-mesures", q:"En quoi l'expertise de gestion se distingue-t-elle de l'expertise in futurum ?",
  o:["Elle est réservée aux sociétés et plus restrictive","Elle est ouverte à tout le monde sans condition","Elle permet de condamner les dirigeants","Elle est réservée aux litiges pénaux"],
  a:0, e:"Expertise de gestion : similaire mais réservée aux sociétés et plus restrictive." },
{ id:"q907", n:"s9-financement", q:"Comment est rémunéré un fonds de financement de contentieux ?",
  o:["Par une fraction de l'indemnité obtenue en cas de succès (souvent 20 à 30 %)","Par des honoraires fixes payés par les demandeurs","Par l'État","Par la partie adverse dans tous les cas"],
  a:0, e:"Le fonds couvre tout ou partie des frais d'avocat contre une fraction de l'indemnité (souvent 20 % à 30 %)." },
{ id:"q908", n:"s9-financement", q:"Dans un contentieux financé par un tiers, pour qui travaillent les avocats ?",
  o:["Pour les demandeurs","Pour le fonds de financement","Pour le tribunal","Pour la partie adverse"],
  a:0, e:"Les avocats travaillent pour les demandeurs (≠ financeurs)." },
{ id:"q909", n:"s9-arbitrage", cas:1, q:"Une sentence arbitrale condamne la société X. Mécontente, X saisit le tribunal judiciaire pour faire rejuger l'affaire au fond. Le juge rejugera-t-il le litige ?",
  o:["Non : la sentence est définitive et obligatoire ; le juge ne rejuge pas l'affaire","Oui, le juge étatique peut toujours rejuger","Oui, si le montant dépasse 10 000 €","Oui, par la voie d'un appel classique"],
  a:0, e:"La sentence arbitrale est définitive et obligatoire ; les juridictions étatiques ne peuvent pas rejuger l'affaire. Le juge intervient pour la rendre exécutoire." },
{ id:"q910", n:"s9-arbitrage", q:"Quel texte permet l'exécution des sentences arbitrales dans 172 États ?",
  o:["La Convention de New York","Le règlement 139/2004","Le Sherman Act","Le règlement Prospectus"],
  a:0, e:"L'intervention du juge est nécessaire pour que la sentence soit exécutoire : engagement de 172 États (Convention de New York)." },
{ id:"q911", n:"s9-arbitrage", cas:1, q:"Une clause stipule : « Tout litige relatif au présent contrat sera tranché définitivement par voie d'arbitrage », sans préciser le siège ni le mode de désignation des arbitres. En droit français, cette clause est-elle valable ?",
  o:["Oui : la volonté de recourir à l'arbitrage suffit ; le juge d'appui désignera l'arbitre si besoin","Non : l'absence de siège rend la clause nulle","Non : il faut obligatoirement désigner une institution","Oui, mais le juge d'appui tranchera lui-même le litige"],
  a:0, e:"Le droit français est particulièrement libéral : condition de validité = volonté des parties de recourir à l'arbitrage ; le juge d'appui désigne l'arbitre mais ne tranche pas l'affaire." },
{ id:"q912", n:"s9-arbitrage", q:"Selon le principe « compétence-compétence » :",
  o:["Les arbitres tranchent eux-mêmes la question de leur propre compétence","Le juge étatique décide toujours de la compétence des arbitres","Les parties ne peuvent pas choisir leurs arbitres","Seule la CCI peut statuer sur la compétence"],
  a:0, e:"Principe compétence-compétence ; rôle limité des tribunaux nationaux (validité de la clause, constitution du tribunal arbitral…)." },
{ id:"q913", n:"s9-arbitrage", cas:1, q:"Une PME a un litige de 15 000 € avec un fournisseur local. Son avocat suggère un arbitrage CCI. Votre avis ?",
  o:["Peu adapté : l'arbitrage est coûteux et convient aux affaires complexes, à fort enjeu et/ou internationales","Parfait : l'arbitrage est toujours moins cher","Obligatoire pour les litiges commerciaux","Impossible : l'arbitrage est réservé aux États"],
  a:0, e:"Avantages : rapidité, expertise, confidentialité. Inconvénient : coût → mieux adapté aux affaires complexes, à forts enjeux, internationales." },
{ id:"q914", n:"s9-arbitrage", q:"Lequel n'est PAS un avantage de l'arbitrage présenté en cours ?",
  o:["Son faible coût","La confidentialité des sentences","L'expertise des arbitres choisis","La rapidité de la procédure"],
  a:0, e:"L'arbitrage est coûteux." },
{ id:"q915", n:"s9-arbitrage", q:"Comment garantir au mieux l'indépendance et l'impartialité de l'arbitre ?",
  o:["Le faire désigner par une institution d'arbitrage international et vérifier l'absence de lien avec une partie","Choisir l'avocat habituel de l'une des parties","Le faire désigner par le DG de la partie la plus puissante","Désigner un salarié de l'une des parties"],
  a:0, e:"Indépendance assurée en demandant à une institution (CCI, LCIA, HKIAC) de désigner l'arbitre, et en l'absence de lien avec une partie." },
{ id:"q916", n:"s9-actionnarial", cas:1, q:"Un actionnaire détient 25 % d'une société. Le dirigeant détourne 20 M€ d'actifs (abus de biens sociaux) ; la capitalisation baisse d'environ 20 M€. Un avocat compétent demande 100 000 € ; la probabilité de succès est élevée. Quelle action conseiller ?",
  o:["Une action en réparation de son préjudice personnel","Une action ut singuli pour le compte de la société","Une action en responsabilité contractuelle","Aucune action ne devrait être intentée"],
  a:1, fix:1, e:"Question du sujet type. Le préjudice (perte de valeur des actifs sociaux) est un préjudice social : seule l'action ut singuli permet de le réparer. L'indemnité va à la société, mais avec 25 % du capital l'actionnaire en profite indirectement (≈5 M€) pour un coût de 100 000 €." },
{ id:"q917", n:"s9-actionnarial", cas:1, q:"Un actionnaire détenant 0,01 % d'une grande société envisage une action ut singuli coûteuse contre un dirigeant fautif. Qu'en penser ?",
  o:["Peu rationnel : il supporte les frais d'avocat non remboursés alors que l'indemnité est versée à la société","Très rentable : l'indemnité lui est versée personnellement","Obligatoire pour tout actionnaire","Impossible pour un actionnaire minoritaire"],
  a:0, e:"Ut singuli : indemnisation versée à la société, frais d'avocat non indemnisés même en cas de succès → seul intérêt pour un actionnaire détenant une participation importante." },
{ id:"q918", n:"s9-actionnarial", cas:1, q:"Des actionnaires ont acheté des titres sur la base d'états financiers trompeurs ; le cours chute de 100 € lors de la révélation. En cas de succès d'une action personnelle, quelle indemnisation peuvent-ils espérer ?",
  o:["Une fraction de la chute (perte de chance de ne pas investir), par ex. 10 à 30 €","L'intégralité des 100 € par action","Le double de la chute, à titre punitif","Rien : l'information trompeuse ne cause pas de préjudice personnel"],
  a:0, e:"Indemnisation d'une perte de chance plutôt que de l'entier préjudice — critiqué comme économiquement incohérent." },
{ id:"q919", n:"s9-actionnarial", q:"Quel est le fondement typique d'une action personnelle d'un actionnaire ?",
  o:["Un préjudice personnel distinct du préjudice social, par ex. une information trompeuse","La perte de valeur des actifs sociaux","Le refus du CA de verser un dividende","L'abus de biens sociaux causant une perte à la société"],
  a:0, e:"Préjudice subi à titre personnel (cas le plus fréquent : information trompeuse) distinct du préjudice social (ex. perte de valeur de l'actif social)." },
{ id:"q920", n:"s9-actionnarial", q:"L'« article 700 » du Code de procédure civile permet :",
  o:["De condamner la partie perdante à rembourser une partie des frais d'avocat du gagnant","D'exercer une action de groupe","De convoquer une AG en urgence","D'obtenir une CJIP"],
  a:0, e:"Montant discrétionnaire ; des indemnisations très importantes ont été imposées par le passé à des actionnaires attaquant la société ou ses dirigeants." },
{ id:"q921", n:"s9-actionnarial", q:"Des milliers de petits actionnaires lésés par une fausse information veulent agir ensemble par une action de groupe en France. Est-ce possible selon le cours ?",
  o:["Non : pas d'action de groupe possible, d'où une difficulté de coordination","Oui, l'action de groupe est la voie naturelle","Oui, mais uniquement devant l'AMF","Oui, si un fonds de financement est impliqué"],
  a:0, e:"Pas d'action de groupe → potentiellement difficile de coordonner de nombreux investisseurs." },
{ id:"q922", n:"s9-actionnarial", cas:1, q:"Un dirigeant est sanctionné par l'AMF et, séparément, condamné par le tribunal correctionnel pour les mêmes faits. Quelle décision lie le juge civil saisi par les actionnaires ?",
  o:["Seule la décision pénale","Seule la sanction de l'AMF","Les deux","Aucune des deux"],
  a:0, e:"Une sanction administrative ou pénale donne des arguments aux demandeurs, mais seules les décisions pénales lient le juge civil (≠ sanctions AMF)." },
{ id:"q923", n:"s9-actionnarial", q:"Sans détenir 5 % du capital, qui peut obtenir la convocation d'une AG ?",
  o:["Tout intéressé, en cas de motif d'urgence","Personne","Uniquement l'AMF","Uniquement les salariés"],
  a:0, e:"Convocation : soit motif d'urgence (« tout intéressé », même non actionnaire), soit 5 % du capital + conformité à l'intérêt social." },
{ id:"q924", n:"s9-actionnarial", q:"Selon le cours, les chances de succès des actions d'actionnaires en France sont globalement :",
  o:["Faibles (peu de culture de protection des investisseurs, difficultés probatoires)","Très élevées","Garanties en cas de chute du cours","Identiques à celles des États-Unis"],
  a:0, e:"Pas de culture de la protection des investisseurs, causalité difficile à établir (un peu plus facile en coté)." }
];

/* ==================== FLASHCARDS ==================== */
const CARDS = [
  {n:"s1-normes", f:"« Droit international » désigne le plus souvent…", b:"Des <b>règles de conflit</b> (quelle loi nationale appliquer). Peu de règles de fond internationales ; même les transactions internationales relèvent d'un droit national."},
  {n:"s1-op", f:"Règle supplétive vs d'ordre public", b:"Supplétive : <b>modifiable par contrat</b>. Ordre public : <b>non modifiable</b>. Beaucoup d'ordre public en gouvernance en France."},
  {n:"s1-juridictions", f:"Rôle de la Cour de cassation", b:"Ne juge <b>pas les faits</b> ; vérifie la bonne application de la loi. Une seule, à Paris. La cour d'appel rejuge le fond."},
  {n:"s1-juridictions", f:"Contraventions / délits / crimes : quelles juridictions ?", b:"Tribunal de <b>police</b> / tribunal <b>correctionnel</b> / cour d'<b>assises</b> (ou cour criminelle départementale)."},
  {n:"s1-juridictions", f:"Tribunal de commerce : qui juge ?", b:"Des <b>juges bénévoles</b>, commerçants <b>élus par leurs pairs</b> — litiges entre commerçants/sociétés commerciales."},
  {n:"s1-pros", f:"Siège vs parquet", b:"Siège : juges, fortes garanties d'<b>indépendance</b>. Parquet : engage les <b>poursuites pénales</b>, moins d'indépendance."},
  {n:"s2-entreprise", f:"Naissance de la personnalité morale d'une société commerciale", b:"À l'<b>immatriculation au RCS</b> (L. 210-6 C. com.). Exception : société en participation (pas de personnalité)."},
  {n:"s2-groupes", f:"Filiale vs succursale", b:"Filiale : <b>personnalité juridique propre</b>. Succursale : <b>pas de personnalité</b> distincte."},
  {n:"s2-finalite", f:"Art. 1833 C. civ. (PACTE 2019)", b:"Objet licite, intérêt commun des associés ; gestion dans l'<b>intérêt social</b> en prenant en considération les <b>enjeux sociaux et environnementaux</b>."},
  {n:"s2-finalite", f:"Société à mission : 4 conditions", b:"1) <b>Raison d'être</b> statutaire 2) <b>objectifs</b> sociaux/environnementaux 3) modalités de <b>suivi</b> 4) vérification par un <b>organisme tiers indépendant</b>."},
  {n:"s2-creation", f:"Conditions propres au contrat de société", b:"<b>Apports</b>, <b>vocation aux bénéfices et aux pertes</b>, <b>affectio societatis</b> (+ objet licite, statutaire et réel)."},
  {n:"s2-creation", f:"Durée maximale d'une société", b:"<b>99 ans</b> (L. 210-2 C. com.), prorogeable."},
  {n:"s2-creation", f:"Mentions obligatoires des statuts", b:"Forme, durée, dénomination, siège, objet, capital (+ apports et modalités de fonctionnement). Statuts <b>écrits</b>."},
  {n:"s2-sources", f:"Règles de conflit de normes en droit des sociétés", b:"Primauté du <b>droit UE</b> ; <b>spécial > général</b> ; technique du <b>renvoi</b> (ex. SE → droit des SA)."},
  {n:"s3-concepts", f:"Diriger / administrer / contrôler (SA)", b:"Direction : <b>DG, DGD</b>. Administration : <b>CA</b>. Contrôle : <b>actionnaires</b>."},
  {n:"s3-sources", f:"Code AFEP-MEDEF", b:"<b>Soft law</b> des sociétés cotées ; sanction réputationnelle (« name and shame »)."},
  {n:"s3-ag", f:"Majorités AGO / AGE en SA", b:"AGO : <b>majorité simple</b> (quorum 1/5 puis aucun). AGE : <b>2/3</b> (quorum 1/4 puis 1/5)."},
  {n:"s3-ag", f:"Majorités en SAS et en SNC", b:"SAS : <b>librement fixées par les statuts</b>. SNC/sociétés de personnes : <b>unanimité</b> sauf clause contraire."},
  {n:"s3-ag", f:"Seuils des droits d'initiative des actionnaires", b:"Convoquer une AG : <b>5 %</b> du capital. Déposer des résolutions : <b>0,5 % à 5 %</b>."},
  {n:"s3-actionnaires", f:"Proxy advisors", b:"Recommandations de vote en AG — <b>cruciaux pour les investisseurs passifs</b>."},
  {n:"s3-dirigeants", f:"Qui représente la SA / la SAS envers les tiers ?", b:"SA : <b>PDG / DG (+ DGD)</b> ; dualiste : président du directoire ou DGU. SAS : <b>Président</b> (+ DG/DGD si statuts). Pas le PCA ni les administrateurs."},
  {n:"s3-dirigeants", f:"Limitations statutaires des pouvoirs (SA, SAS, SARL)", b:"<b>Inopposables aux tiers</b>. Objet social : inopposable sauf <b>tiers de mauvaise foi</b> (publication des statuts insuffisante)."},
  {n:"s3-dirigeants", f:"Désignation en SA moniste / dualiste", b:"Moniste : AGO → administrateurs ; CA → PCA, DG, DGD. Dualiste : AG → CS ; CS → directoire."},
  {n:"s3-incitations", f:"Parité au CA", b:"<b>40 %</b> de femmes au conseil d'administration."},
  {n:"s4-general", f:"Equity vs dette : focus de l'investisseur", b:"Equity : risque max., retour illimité → <b>profitabilité</b> (d'où le contrôle). Dette : retour limité → <b>solvabilité</b>."},
  {n:"s4-general", f:"Sûreté personnelle / réelle / garantie", b:"Personnelle : <b>cautionnement</b>. Réelle : <b>hypothèque</b>. Garantie = générique (ex. <b>réserve de propriété</b>)."},
  {n:"s4-capital", f:"Suppression du DPS : conditions", b:"<b>Majorité renforcée</b> de l'AG et <b>pas de vote du bénéficiaire</b>."},
  {n:"s4-ipo", f:"Exceptions au prospectus", b:"<b>Placement privé</b> (150 personnes max.) ou <b>investisseurs qualifiés</b>."},
  {n:"s4-pref", f:"Actions de préférence", b:"« Droits particuliers de toute nature » (<b>L. 228-11</b>) ; votes multiples (SAS, ouverture aux SA via <b>directive 2024/1080</b>) → contrôle des fondateurs."},
  {n:"s4-dette", f:"Déclarations vs covenants", b:"Déclarations (R&W) : <b>affirmations sur la situation</b> de l'emprunteur. Covenants : <b>engagements</b> de faire (positifs) ou de ne pas faire (négatifs)."},
  {n:"s4-dette", f:"Exemples de covenants négatifs", b:"Encadrer <b>dividendes</b> et <b>endettement additionnel</b> ; pas de <b>cessions d'actifs</b> significatifs."},
  {n:"s4-suretes", f:"Floating charge (UK)", b:"Sûreté sur <b>tout le patrimoine</b> ; le débiteur garde la <b>libre disposition</b> de ses actifs."},
  {n:"s4-suretes", f:"Instruments financiers", b:"Titres financiers (capital, créance, parts d'OPC) + <b>contrats financiers</b> (dérivés)."},
  {n:"s5-structure", f:"Préambule et annexes", b:"Préambule : contexte, aide à l'interprétation, <b>ne crée pas d'obligations</b>. Annexes : partie intégrante, mais <b>les clauses priment</b>."},
  {n:"s5-risque", f:"Qui doit supporter un risque ?", b:"La partie <b>la mieux à même de le limiter ou de l'absorber</b>."},
  {n:"s5-risque", f:"MAC / MAE", b:"<b>Material Adverse Change/Effect</b> : changement défavorable imprévu affectant sensiblement l'exécution → résiliation, indemnisation, ajustement."},
  {n:"s5-survie", f:"Clauses survivant à la résiliation", b:"<b>Confidentialité</b>, <b>non-concurrence / non-sollicitation</b>, <b>propriété intellectuelle</b> et savoir-faire."},
  {n:"s5-cession", f:"Cession de contrat : règles par défaut", b:"<b>Accord de l'autre partie requis</b> ; cédant <b>non libéré</b> des dettes passées par défaut."},
  {n:"s5-cession", f:"Changement de contrôle : règle par défaut", b:"<b>Libre par défaut</b> ; le contrat peut exiger un accord ou ouvrir un droit de résiliation."},
  {n:"s6-formation", f:"Vices du consentement", b:"<b>Erreur</b> (mauvaise compréhension), <b>dol</b> (tromperie intentionnelle), <b>violence</b> (contrainte)."},
  {n:"s6-formation", f:"Consensuel / solennel / réel", b:"Sans formalité / avec formalité (acte notarié) / formé par la <b>remise d'une chose</b>."},
  {n:"s6-precontrat", f:"Valeur d'une LOI (art. 1112 C. civ.)", b:"<b>N'oblige pas à conclure</b> (liberté de rompre) mais peut contenir des obligations (confidentialité, exclusivité). Rupture fautive → responsabilité <b>délictuelle</b>."},
  {n:"s6-op", f:"Contrat d'adhésion (même B2B)", b:"Interprétation <b>en faveur de l'adhérent</b> ; clauses à <b>déséquilibre significatif réputées non écrites</b>."},
  {n:"s6-pacte", f:"Pacte vs statuts", b:"<b>Les statuts prévalent toujours</b> ; le pacte ne lie que ses <b>signataires</b>. Clauses léonines interdites."},
  {n:"s6-pacte", f:"Tag along vs drag along", b:"Tag : les autres <b>peuvent</b> vendre aux mêmes conditions (protège les minoritaires). Drag : le vendeur peut <b>forcer</b> les autres à vendre."},
  {n:"s6-pacte", f:"Préemption / agrément / inaliénabilité", b:"Priorité d'achat / approbation du cessionnaire / interdiction temporaire de céder."},
  {n:"s6-spa", f:"Signing vs closing", b:"Signing : <b>engagement</b> de céder/acquérir. Closing : <b>transfert effectif</b> des titres, levée des conditions suspensives."},
  {n:"s6-spa", f:"GAP et earn-out", b:"GAP : protège contre passifs <b>de cause antérieure</b> (plancher/plafond). Earn-out : <b>complément de prix</b> selon la performance future."},
  {n:"s6-interp", f:"Méthode d'interprétation du juge", b:"<b>Commune intention</b> des parties ; à défaut, <b>personne raisonnable</b> (art. 1188 à 1192)."},
  {n:"s6-inexec", f:"Art. 1221 C. civ.", b:"<b>Exécution forcée en nature</b> sauf <b>impossibilité</b> ou <b>disproportion manifeste</b>."},
  {n:"s6-inexec", f:"Modes de résolution du contrat", b:"<b>Clause résolutoire</b>, décision de <b>justice</b>, ou <b>notification unilatérale</b> (aux risques et périls du créancier)."},
  {n:"s7-intro", f:"Les 3 catégories du droit de la concurrence et leurs textes UE", b:"Cartels : <b>art. 101 TFUE</b>. Abus de position dominante : <b>art. 102 TFUE</b>. Concentrations : <b>règlement 139/2004</b>."},
  {n:"s7-intro", f:"Textes français", b:"<b>L. 420-1</b> (ententes), <b>L. 420-2</b> (abus), <b>L. 430-1 à L. 430-10</b> (concentrations) C. com."},
  {n:"s7-cartels", f:"Art. 101(3) : 4 conditions d'exemption", b:"Progrès ; <b>partie équitable aux utilisateurs</b> ; restrictions <b>indispensables</b> ; <b>pas d'élimination</b> de la concurrence."},
  {n:"s7-abus", f:"Seuils de dominance", b:"Présomption <b>> 50 %</b> ; peu probable <b>< 40 %</b>. La dominance n'est <b>pas illégale</b> en soi."},
  {n:"s7-abus", f:"Abus d'éviction vs d'exploitation", b:"Éviction : écarter les entrants (exclusivités, <b>prix prédateurs</b>). Exploitation : rente (<b>prix excessifs</b>, limitation de production, discrimination)."},
  {n:"s7-concentrations", f:"Test des parts de marché combinées", b:"<b>> 50 %</b> : généralement prohibée ; <b>25–50 %</b> : cas par cas ; <b>< 25 %</b> : généralement autorisée."},
  {n:"s7-autorites", f:"Seuils de compétence de la Commission (concentrations)", b:"CA mondial cumulé <b>> 5 Md€</b> et CA individuels <b>> 250 M€</b>, sauf si chacune réalise <b>> 2/3</b> de son CA dans un même État membre."},
  {n:"s8-civile", f:"3 conditions de la responsabilité civile", b:"<b>Dommage</b> + <b>fait générateur</b> + <b>lien de causalité</b>. Principe de réparation intégrale."},
  {n:"s8-contrat", f:"Force majeure : critères", b:"Événement <b>extérieur, irrésistible et imprévisible</b> (pas une grève ordinaire ni un fournisseur défaillant)."},
  {n:"s8-contrat", f:"Limite des clauses limitatives de responsabilité", b:"<b>Inefficaces en cas de dol ou de faute lourde</b>."},
  {n:"s8-delit", f:"Responsabilité du commettant", b:"L'employeur répond des fautes du salarié <b>dans le cadre de ses fonctions</b>, <b>même sans faute</b> de sa part."},
  {n:"s8-delit", f:"Concurrence déloyale : 3 formes", b:"<b>Parasitisme</b>, <b>dénigrement</b> (info vraie ou fausse), <b>désorganisation</b> (débauchage massif, rupture brutale)."},
  {n:"s8-penal", f:"3 éléments de l'infraction", b:"<b>Légal</b> (texte), <b>matériel</b> (actes), <b>moral</b> (intention ou négligence)."},
  {n:"s8-penal", f:"Abus de biens sociaux", b:"Usage des biens sociaux <b>à des fins personnelles</b>, <b>contraire à l'intérêt social</b>, de <b>mauvaise foi</b>."},
  {n:"s8-sanctions", f:"CJIP", b:"Alternative au procès (<b>corruption, fraude fiscale</b>) : reconnaissance, amende, programme de conformité, réparation → <b>pas de condamnation</b>."},
  {n:"s8-sanctions", f:"Amende maximale d'une personne morale", b:"Jusqu'à <b>5 fois</b> celle d'une personne physique ; exclusion des marchés publics <b>5 ans max.</b>"},
  {n:"s8-risques", f:"D&O vs RC produits vs RC exploitation", b:"D&O : <b>dirigeants</b> (fautes de gestion). RC produits : défaut <b>après livraison</b>. RC exploitation : dommages aux tiers dans l'<b>activité quotidienne</b>."},
  {n:"s9-intro", f:"Correspondance entre avocats", b:"<b>Confidentielle</b> (non produisible) sauf mention <b>« officiel »</b>."},
  {n:"s9-mesures", f:"Mesures conservatoires vs probatoires", b:"Conservatoires : préserver le <b>patrimoine</b> du débiteur (saisies). Probatoires : obtenir des <b>preuves</b> (expertise in futurum, expertise de gestion)."},
  {n:"s9-financement", f:"Financement de contentieux", b:"Le fonds paie les frais contre <b>20 à 30 %</b> de l'indemnité ; les avocats travaillent <b>pour les demandeurs</b>."},
  {n:"s9-arbitrage", f:"Validité d'une clause compromissoire (droit français)", b:"Il suffit de montrer la <b>volonté de recourir à l'arbitrage</b> ; à défaut de modalités, le <b>juge d'appui</b> désigne l'arbitre (sans trancher)."},
  {n:"s9-arbitrage", f:"Sentence arbitrale", b:"<b>Définitive et obligatoire</b> ; exécutoire via le juge — <b>Convention de New York</b> (172 États)."},
  {n:"s9-actionnarial", f:"Action personnelle vs ut singuli", b:"Personnelle : préjudice <b>propre</b> (info trompeuse), perte de chance. Ut singuli : préjudice <b>social</b>, indemnité <b>versée à la société</b>, frais non remboursés."},
  {n:"s9-actionnarial", f:"Décisions qui lient le juge civil", b:"<b>Seules les décisions pénales</b> (pas les sanctions de l'AMF)."},
  {n:"s9-actionnarial", f:"Article 700 CPC", b:"Le perdant peut être condamné à payer une partie des <b>frais d'avocat du gagnant</b> (montant discrétionnaire)."}
];
