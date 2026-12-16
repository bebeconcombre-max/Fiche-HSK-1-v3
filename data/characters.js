window.DATA = window.DATA || {};

// Base d'inspection des caractères : étymologie, ton, mnémo. Clé = caractère CJK.
window.DATA.characters = {
  "一": {
    "pinyin": "yī",
    "tone": 1,
    "definition": "Un (1), seul, premier",
    "etymology": "Idéogramme simple : un unique trait horizontal tracé de gauche à droite représentant l'unité fondamentale.",
    "mnemonic": "Un seul trait horizontal bien plat comme la voix du 1er ton (yī) : « Un horizon tout plat »."
  },
  "七": {
    "pinyin": "qī",
    "tone": 1,
    "definition": "Sept (7)",
    "etymology": "Pictogramme ancien d'une entaille ou d'une coupe croisée ; la barre horizontale est coupée par une courbe qui remonte.",
    "mnemonic": "Imagine un « 7 » renversé à l'envers : la barre qui file haut dans le ciel rappelle le 1er ton aigu (qī)."
  },
  "三": {
    "pinyin": "sān",
    "tone": 1,
    "definition": "Trois (3)",
    "etymology": "Idéogramme : trois traits horizontaux superposés symbolisant le Ciel (en haut), l'Homme (au milieu) et la Terre (en bas).",
    "mnemonic": "Trois marches horizontales bien droites et aiguës (1er ton sān) pour grimper jusqu'à trois."
  },
  "上": {
    "pinyin": "shàng",
    "tone": 4,
    "definition": "Haut, sur, dessus, monter",
    "etymology": "Idéogramme : un trait vertical s'élève au-dessus de la ligne d'horizon (trait du bas), indiquant la direction vers le haut.",
    "mnemonic": "Une petite flèche pointée vers le haut depuis le sol ; sa chute sèche (4e ton shàng) dictée dit « Hop, là-haut ! »."
  },
  "下": {
    "pinyin": "xià",
    "tone": 4,
    "definition": "Bas, sous, dessous, descendre",
    "etymology": "Idéogramme : un trait vertical descend sous la ligne d'horizon (trait du haut), opposé exact de 上.",
    "mnemonic": "Un clou planté sous une planche : le 4e ton descendant (xià) chute tout droit vers le bas."
  },
  "不": {
    "pinyin": "bù / bú",
    "tone": 4,
    "definition": "Ne... pas, non (négation)",
    "etymology": "Pictogramme d'un oiseau qui s'envole vers le ciel sans vouloir redescendre (ou calice d'une fleur fermé).",
    "mnemonic": "Un parapluie fermé qui refuse la pluie : « Non ! » (4e ton sec bù, sauf devant un autre 4e ton où il remonte en bú)."
  },
  "东": {
    "pinyin": "dōng",
    "tone": 1,
    "definition": "Est (point cardinal)",
    "etymology": "Pictogramme du soleil (日) se levant derrière un arbre (木) à l'horizon matinal.",
    "mnemonic": "Le soleil levant (日) à travers les branches d'un arbre (木) : le matin se lève à l'Est (1er ton haut dōng)."
  },
  "个": {
    "pinyin": "gè / ge",
    "tone": 4,
    "definition": "Classificateur général, individu",
    "etymology": "Pictogramme d'une feuille ou tige de bambou isolée, devenue l'unité de comptage universelle.",
    "mnemonic": "Un petit toit (人) au-dessus d'un poteau vertical (丨) : une unité isolée posée net au sol (4e ton gè)."
  },
  "中": {
    "pinyin": "zhōng",
    "tone": 1,
    "definition": "Milieu, centre, Chine",
    "etymology": "Idéogramme : un rectangle traversé en son exact milieu par une flèche verticale.",
    "mnemonic": "Une cible percée pile au centre par une flèche verticale : en plein dans le mille (1er ton haut zhōng) !"
  },
  "么": {
    "pinyin": "me",
    "tone": 5,
    "definition": "Suffixe interrogatif/pronominal (什么, 怎么)",
    "etymology": "Forme simplifiée d'un fil de soie minuscule (幺), utilisée aujourd'hui comme particule grammaticale légère.",
    "mnemonic": "Un petit crochet léger qui s'accroche derrière 什 ou 怎 sans jamais peser (ton neutre me)."
  },
  "九": {
    "pinyin": "jiǔ",
    "tone": 3,
    "definition": "Neuf (9)",
    "etymology": "Pictogramme d'un coude ou bras plié, emprunté phonétiquement pour le chiffre 9 (symbole de longévité).",
    "mnemonic": "Un toboggan qui plonge bas puis remonte (3e ton jiǔ) pour atteindre le chiffre 9."
  },
  "习": {
    "pinyin": "xí",
    "tone": 2,
    "definition": "S'exercer, pratiquer, étudier",
    "etymology": "Pictogramme d'un jeune oiseau battant des ailes (羽 simplifié) pour apprendre à voler.",
    "mnemonic": "Un oisillon qui bat de l'aile en montant (2e ton montant xí) : c'est en s'exerçant qu'on s'envole !"
  },
  "书": {
    "pinyin": "shū",
    "tone": 1,
    "definition": "Livre, écrit",
    "etymology": "Forme cursive simplifiée de 書 : une main tenant un pinceau au-dessus d'un récipient à encre.",
    "mnemonic": "Un marque-page vertical qui traverse les pages d'un livre posé bien à plat (1er ton shū)."
  },
  "买": {
    "pinyin": "mǎi",
    "tone": 3,
    "definition": "Acheter",
    "etymology": "Forme simplifiée de 買 : un filet (网) au-dessus d'un coquillage-monnaie (贝), ramené ici à 头.",
    "mnemonic": "Tu baisses la tête pour regarder le prix puis tu relèves ton panier (3e ton creusé mǎi) pour acheter."
  },
  "了": {
    "pinyin": "le",
    "tone": 5,
    "definition": "Particule d'action accomplie / changement",
    "etymology": "Pictogramme d'un bébé emmailloté sans bras, devenu marque grammaticale d'achèvement.",
    "mnemonic": "Un petit « 3 » ou crochet tout léger qui boucle une action terminée (ton neutre le)."
  },
  "二": {
    "pinyin": "èr",
    "tone": 4,
    "definition": "Deux (2)",
    "etymology": "Idéogramme : deux traits horizontaux parallèles (ciel et terre, ou deux unités).",
    "mnemonic": "Deux barres parallèles bien posées : on compte « un, deux ! » d'un ton ferme (4e ton èr)."
  },
  "五": {
    "pinyin": "wǔ",
    "tone": 3,
    "definition": "Cinq (5)",
    "etymology": "Idéogramme ancien représentant une croix entre deux barres, symbolisant l'intersection des 5 éléments.",
    "mnemonic": "Une chaise pliante à 5 barres où l'on s'assoit bien bas avant de se relever (3e ton wǔ)."
  },
  "些": {
    "pinyin": "xiē",
    "tone": 1,
    "definition": "Quelques, un peu (pluriel indéfini)",
    "etymology": "Composé de 此 (ceci) et 二 (deux/plusieurs) : désigne une petite quantité plurielle.",
    "mnemonic": "« Ceci » (此) posé sur « deux » (二) lignes plates : quelques éléments étalés devant soi (1er ton xiē)."
  },
  "京": {
    "pinyin": "jīng",
    "tone": 1,
    "definition": "Capitale (北京 Pékin)",
    "etymology": "Pictogramme d'un haut pavillon ou tour de guet bâti sur une colline.",
    "mnemonic": "Une haute tour de guet au sommet d'une colline, tout en haut de la voix (1er ton aigu jīng)."
  },
  "亮": {
    "pinyin": "liàng",
    "tone": 4,
    "definition": "Brillant, lumineux (漂亮 joli)",
    "etymology": "Un homme (儿) sous un toit élevé (高 abrégé) éclairé par la lumière.",
    "mnemonic": "Un phare tout en haut d'une tour qui projette un rayon vers le bas (4e ton liàng)."
  },
  "人": {
    "pinyin": "rén",
    "tone": 2,
    "definition": "Personne, être humain",
    "etymology": "Pictogramme de profil d'un être humain marchant sur ses deux jambes.",
    "mnemonic": "Deux jambes qui avancent d'un pas décidé en montant la pente (2e ton montant rén)."
  },
  "什": {
    "pinyin": "shén",
    "tone": 2,
    "definition": "Quoi (dans 什么 shénme)",
    "etymology": "Composé de l'homme (亻) et de dix (十), emprunté pour l'interrogation « quoi ? ».",
    "mnemonic": "Un homme (亻) devant dix (十) objets qui demande d'une voix montante : « Quoi ? » (2e ton shén)."
  },
  "今": {
    "pinyin": "jīn",
    "tone": 1,
    "definition": "Présent, actuel (今天 aujourd'hui)",
    "etymology": "Un toit couvrant l'instant présent, le moment qui est juste là sous nos yeux.",
    "mnemonic": "Un toit posé sur l'instant présent bien plat et stable (1er ton jīn)."
  },
  "他": {
    "pinyin": "tā",
    "tone": 1,
    "definition": "Il, lui",
    "etymology": "Clé de l'homme (亻) à gauche + 也 (yě, phonétique) : désigne une tierce personne masculine.",
    "mnemonic": "Un homme (亻) debout à côté de 也 : « Lui, là-bas ! » sur une note haute et droite (1er ton tā)."
  },
  "们": {
    "pinyin": "men",
    "tone": 5,
    "definition": "Suffixe du pluriel (humains/pronoms)",
    "etymology": "Clé de l'homme (亻) + 门 (mén, porte/phonétique) : plusieurs personnes rassemblées.",
    "mnemonic": "Des personnes (亻) qui passent la porte (门) sans faire de bruit (ton neutre men)."
  },
  "会": {
    "pinyin": "huì",
    "tone": 4,
    "definition": "Savoir-faire, pouvoir, réunion",
    "etymology": "Un couvercle/toit rassemblant des personnes autour de paroles : se réunir et maîtriser un savoir.",
    "mnemonic": "Sous un toit (人), on acquiert une compétence solide qui s'ancre fermement (4e ton huì)."
  },
  "住": {
    "pinyin": "zhù",
    "tone": 4,
    "definition": "Habiter, résider, s'arrêter",
    "etymology": "Clé de l'homme (亻) + 主 (zhǔ, maître/lampe) : l'endroit où l'homme est maître chez lui.",
    "mnemonic": "Un homme (亻) qui pose sa lampe (主) chez lui : « J'habite ici ! » (4e ton posé zhù)."
  },
  "作": {
    "pinyin": "zuò",
    "tone": 4,
    "definition": "Faire, travailler, œuvre (工作)",
    "etymology": "Clé de l'homme (亻) + 乍 (façonner) : un artisan en train de travailler.",
    "mnemonic": "Un homme (亻) au travail qui frappe l'établi d'un coup sec (4e ton zuò)."
  },
  "你": {
    "pinyin": "nǐ",
    "tone": 3,
    "definition": "Tu, te, toi",
    "etymology": "Clé de l'homme (亻) + 尔 (ěr, pronom ancien « toi ») : la personne en face de soi.",
    "mnemonic": "Une personne (亻) en face de toi à qui tu fais un signe de tête bas puis relevé (3e ton nǐ)."
  },
  "候": {
    "pinyin": "hòu",
    "tone": 4,
    "definition": "Moment, attendre (时候)",
    "etymology": "Clé de l'homme (亻) + flèche (矢) : guetter le bon moment.",
    "mnemonic": "Un guetteur (亻) avec sa flèche attend le moment précis pour tirer vers le bas (4e ton hòu)."
  },
  "做": {
    "pinyin": "zuò",
    "tone": 4,
    "definition": "Faire, fabriquer, cuisiner (做饭)",
    "etymology": "Clé de l'homme (亻) + 故 (gù, action/causatif) : réaliser une action concrète.",
    "mnemonic": "Un homme (亻) qui fabrique un objet de A à Z et le pose sur la table (4e ton zuò)."
  },
  "儿": {
    "pinyin": "ér",
    "tone": 2,
    "definition": "Enfant, fils, suffixe -r",
    "etymology": "Pictogramme d'un enfant aux jambes agiles (ou tête ouverte d'un nourrisson).",
    "mnemonic": "Deux petites jambes qui courent et grandissent vers le haut (2e ton montant ér)."
  },
  "先": {
    "pinyin": "xiān",
    "tone": 1,
    "definition": "Avant, d'abord, premier (先生)",
    "etymology": "Un pied (止) qui avance devant un homme (儿) : celui qui marche en tête.",
    "mnemonic": "Celui qui marche devant tout le monde sur un chemin plat (1er ton xiān)."
  },
  "八": {
    "pinyin": "bā",
    "tone": 1,
    "definition": "Huit (8)",
    "etymology": "Idéogramme : deux traits qui s'écartent symétriquement, évoquant la division en deux parts égales.",
    "mnemonic": "Une moustache ou un toit grand ouvert vers la prospérité (1er ton haut bā)."
  },
  "六": {
    "pinyin": "liù",
    "tone": 4,
    "definition": "Six (6)",
    "etymology": "Pictogramme d'une petite cabane avec un toit pointu et deux piliers.",
    "mnemonic": "Un petit bonhomme avec un chapeau pointu qui saute à pieds joints (4e ton sec liù)."
  },
  "关": {
    "pinyin": "guān",
    "tone": 1,
    "definition": "Fermer, relation (没关系)",
    "etymology": "Forme simplifiée de 關 : verrouiller les deux battants d'une porte.",
    "mnemonic": "Une barrière fermée par deux verrous horizontaux bien plats (1er ton guān)."
  },
  "兴": {
    "pinyin": "xìng",
    "tone": 4,
    "definition": "Enthousiasme, joie (高兴)",
    "etymology": "Quatre mains soulevant ensemble un objet dans la joie et l'entrain.",
    "mnemonic": "Des étincelles de joie qui jaillissent et retombent en feu d'artifice (4e ton xìng)."
  },
  "再": {
    "pinyin": "zài",
    "tone": 4,
    "definition": "De nouveau, encore (再见)",
    "etymology": "Évoque une structure élevée à deux étages : répéter une action une seconde fois.",
    "mnemonic": "On repasse une deuxième fois au même endroit d'un pas décidé (4e ton zài)."
  },
  "写": {
    "pinyin": "xiě",
    "tone": 3,
    "definition": "Écrire",
    "etymology": "Un toit/couvercle (冖) au-dessus d'un oiseau/support (与) : tracer des signes à l'abri.",
    "mnemonic": "Tu penches la tête sur ta feuille puis tu relèves ton stylo (3e ton creusé xiě)."
  },
  "冷": {
    "pinyin": "lěng",
    "tone": 3,
    "definition": "Froid",
    "etymology": "Clé de la glace (冫, deux gouttes gelées) à gauche + 令 (lìng, phonétique).",
    "mnemonic": "Les deux glaçons (冫) à gauche te font frissonner de bas en haut (3e ton lěng) !"
  },
  "几": {
    "pinyin": "jǐ",
    "tone": 3,
    "definition": "Combien (< 10), quelques, petite table",
    "etymology": "Pictogramme d'une petite table basse sur laquelle tiennent seulement quelques objets.",
    "mnemonic": "Une petite table basse : on regarde dessous puis dessus (3e ton jǐ) pour compter quelques objets."
  },
  "出": {
    "pinyin": "chū",
    "tone": 1,
    "definition": "Sortir, produire (出租车)",
    "etymology": "Pictogramme d'un pied sortant d'une cavité ou d'une plante poussant hors de terre.",
    "mnemonic": "Deux montagnes empilées d'où l'on sort au grand air tout en haut (1er ton chū)."
  },
  "分": {
    "pinyin": "fēn",
    "tone": 1,
    "definition": "Diviser, minute, centime (分钟)",
    "etymology": "Idéogramme : un couteau (刀) qui coupe en deux parts (八).",
    "mnemonic": "Un couteau (刀) coupe une pomme en deux parts (八) égales et nettes (1er ton fēn)."
  },
  "前": {
    "pinyin": "qián",
    "tone": 2,
    "definition": "Devant, avant (前面)",
    "etymology": "Un pied sur une barque (舟) avec un couteau (刂) : avancer vers l'avant.",
    "mnemonic": "Une barque qui fend l'eau vers l'avant en remontant le courant (2e ton montant qián)."
  },
  "北": {
    "pinyin": "běi",
    "tone": 3,
    "definition": "Nord (北京 Pékin)",
    "etymology": "Pictogramme de deux personnes assises dos à dos pour se protéger du vent glacé du Nord.",
    "mnemonic": "Deux personnes dos à dos qui grelottent en creusant le dos (3e ton běi) contre le vent du Nord."
  },
  "医": {
    "pinyin": "yī",
    "tone": 1,
    "definition": "Médecine, médecin (医生, 医院)",
    "etymology": "Une flèche (矢) rangée dans un coffre (匚) : extraire les flèches et soigner les blessures.",
    "mnemonic": "Une flèche (矢) mise en boîte (匚) : le médecin soigne avec précision (1er ton calme yī)."
  },
  "十": {
    "pinyin": "shí",
    "tone": 2,
    "definition": "Dix (10)",
    "etymology": "Idéogramme : une croix (+) réunissant les quatre directions et le centre, symbole du nombre complet 10.",
    "mnemonic": "Un grand « + » qui fait monter le compteur jusqu'à dix (2e ton montant shí) !"
  },
  "午": {
    "pinyin": "wǔ",
    "tone": 3,
    "definition": "Midi (上午, 中午, 下午)",
    "etymology": "Pictogramme d'un pilon ou d'un cadran solaire au zénith.",
    "mnemonic": "Le soleil est au zénith, c'est l'heure de la sieste (3e ton creusé wǔ) !"
  },
  "去": {
    "pinyin": "qù",
    "tone": 4,
    "definition": "Aller, partir",
    "etymology": "Un homme (大/土) quittant un lieu/cavité (厶) pour s'éloigner.",
    "mnemonic": "Une flèche qui file droit vers une destination lointaine (4e ton sec qù)."
  },
  "友": {
    "pinyin": "yǒu",
    "tone": 3,
    "definition": "Ami, compagnon (朋友)",
    "etymology": "Pictogramme de deux mains droites (又 + 又) unies pour s'entraider.",
    "mnemonic": "Deux mains qui se serrent chaleureusement avec un mouvement de balancier (3e ton yǒu)."
  },
  "叫": {
    "pinyin": "jiào",
    "tone": 4,
    "definition": "S'appeler, appeler, crier",
    "etymology": "Clé de la bouche (口) à gauche + 丩 (crier/appeler) à droite.",
    "mnemonic": "Une bouche (口) grande ouverte qui appelle quelqu'un d'une voix forte (4e ton jiào) !"
  },
  "号": {
    "pinyin": "hào",
    "tone": 4,
    "definition": "Numéro, jour du mois",
    "etymology": "Une bouche (口) poussant un cri ou signal sonore pour annoncer un rang ou une date.",
    "mnemonic": "La bouche (口) annonce le numéro du jour d'un ton net et officiel (4e ton hào)."
  },
  "吃": {
    "pinyin": "chī",
    "tone": 1,
    "definition": "Manger",
    "etymology": "Clé de la bouche (口) à gauche + 乞 (qǐ, demander/avaler) à droite.",
    "mnemonic": "La bouche (口) ouverte prête à avaler un bol de nouilles tout plat (1er ton chī)."
  },
  "同": {
    "pinyin": "tóng",
    "tone": 2,
    "definition": "Même, ensemble (同学)",
    "etymology": "Un cadre rassemblant plusieurs personnes parlant d'une même bouche (口).",
    "mnemonic": "Sous un même toit, tous parlent d'une seule voix qui s'élève ensemble (2e ton tóng)."
  },
  "名": {
    "pinyin": "míng",
    "tone": 2,
    "definition": "Nom, prénom, célèbre (名字)",
    "etymology": "Le soir tombant (夕) + la bouche (口) : dans l'obscurité, on crie son nom pour se faire reconnaître.",
    "mnemonic": "La nuit (夕), on utilise sa bouche (口) pour crier son nom en haussant la voix (2e ton míng)."
  },
  "后": {
    "pinyin": "hòu",
    "tone": 4,
    "definition": "Derrière, après (后面)",
    "etymology": "Un souverain/personne donneur d'ordres qui marche derrière le cortège pour superviser.",
    "mnemonic": "On regarde par-dessus son épaule vers l'arrière en baissant la tête (4e ton hòu)."
  },
  "吗": {
    "pinyin": "ma",
    "tone": 5,
    "definition": "Particule interrogative (oui/non)",
    "etymology": "Clé de la bouche (口) + 马 (mǎ, cheval, phonétique) : marque la question orale en fin de phrase.",
    "mnemonic": "Une petite bouche (口) avec un cheval (马) qui pose une question toute légère (ton neutre ma)."
  },
  "听": {
    "pinyin": "tīng",
    "tone": 1,
    "definition": "Écouter",
    "etymology": "Clé de la bouche (口) + 斤 (hache/phonétique) : tendre l'oreille aux paroles prononcées.",
    "mnemonic": "On tend l'oreille en silence, sans un bruit, sur une note aiguë et attentive (1er ton tīng)."
  },
  "呢": {
    "pinyin": "ne",
    "tone": 5,
    "definition": "Particule de rebond (« et toi ? ») / localisation",
    "etymology": "Clé de la bouche (口) + 尼 (ní, phonétique) : relance doucement la conversation.",
    "mnemonic": "Une bouche (口) qui relance la balle : « Et toi ? » d'un ton léger (ton neutre ne)."
  },
  "和": {
    "pinyin": "hé",
    "tone": 2,
    "definition": "Et, avec, harmonie",
    "etymology": "Clé des céréales (禾) + bouche (口) : quand chacun a du grain dans la bouche, règne l'harmonie.",
    "mnemonic": "Du grain (禾) et une bouche (口) : l'harmonie et le lien « et » qui unissent (2e ton hé)."
  },
  "哪": {
    "pinyin": "nǎ",
    "tone": 3,
    "definition": "Quel, lequel (哪儿 où)",
    "etymology": "Clé de la bouche (口) + 那 (nà, phonétique) : sert à poser une question de choix.",
    "mnemonic": "La bouche (口) demande « Lequel ? » avec une intonation interrogative creusée (3e ton nǎ)."
  },
  "商": {
    "pinyin": "shāng",
    "tone": 1,
    "definition": "Commerce, marchand (商店)",
    "etymology": "Un pavillon d'échange où l'on évalue et discute la valeur des marchandises.",
    "mnemonic": "Un étal de marché bien rangé où le marchand annonce ses prix (1er ton shāng)."
  },
  "喂": {
    "pinyin": "wèi",
    "tone": 4,
    "definition": "Allô (au téléphone), nourrir",
    "etymology": "Clé de la bouche (口) + 畏 (wèi, phonétique) : interpellation vocale au téléphone.",
    "mnemonic": "On décroche et on lance dans le combiné (口) : « Allô ! » (4e ton percutant wèi)."
  },
  "喜": {
    "pinyin": "xǐ",
    "tone": 3,
    "definition": "Aimer, joie, bonheur (喜欢)",
    "etymology": "Un tambour (壴) + une bouche (口) qui rit : célébration musicale joyeuse.",
    "mnemonic": "Un gâteau d'anniversaire à étages avec une bouche (口) qui sourit (3e ton xǐ) !"
  },
  "喝": {
    "pinyin": "hē",
    "tone": 1,
    "definition": "Boire",
    "etymology": "Clé de la bouche (口) + 曷 (hé, phonétique) : porter un liquide à sa bouche.",
    "mnemonic": "La bouche (口) aspire une gorgée de thé chaud avec un « aah » bien long (1er ton hē)."
  },
  "四": {
    "pinyin": "sì",
    "tone": 4,
    "definition": "Quatre (4)",
    "etymology": "Pictogramme d'une bouche/fenêtre divisée par deux rideaux (ou souffles).",
    "mnemonic": "Une fenêtre à 4 carreaux qui se ferme d'un coup sec (4e ton sì)."
  },
  "回": {
    "pinyin": "huí",
    "tone": 2,
    "definition": "Rentrer, revenir, fois",
    "etymology": "Pictogramme d'un tourbillon ou d'une enceinte double : faire demi-tour pour revenir au point de départ.",
    "mnemonic": "Un carré dans un carré : tu fais demi-tour et tu remontes vers la maison (2e ton huí)."
  },
  "国": {
    "pinyin": "guó",
    "tone": 2,
    "definition": "Pays, nation (中国 Chine)",
    "etymology": "Une enceinte frontalière (囗) protégeant un jade précieux (玉) : le territoire national.",
    "mnemonic": "Un trésor de jade (玉) entouré de frontières (囗) : un pays souverain (2e ton montant guó)."
  },
  "在": {
    "pinyin": "zài",
    "tone": 4,
    "definition": "Être à, dans, en (lieu/action en cours)",
    "etymology": "Une plante/pousse prenant racine dans la terre (土) : exister et se trouver en un lieu.",
    "mnemonic": "Une plante ancrée solidement dans la terre (土) : « Je suis là ! » (4e ton posé zài)."
  },
  "坐": {
    "pinyin": "zuò",
    "tone": 4,
    "definition": "S'asseoir, prendre (un transport)",
    "etymology": "Deux personnes (人 + 人) assises côte à côte sur le sol/la terre (土).",
    "mnemonic": "Deux personnes (人) s'assoient ensemble sur un banc en terre (土) (4e ton descendant zuò)."
  },
  "块": {
    "pinyin": "kuài",
    "tone": 4,
    "definition": "Morceau, yuan (monnaie)",
    "etymology": "Clé de la terre (土) + 夬 (kuài, phonétique) : une motte de terre, puis une pièce/unité.",
    "mnemonic": "Une motte de terre (土) ou une pièce posée sur le comptoir : « Ça fait 10 yuans ! » (4e ton kuài)."
  },
  "多": {
    "pinyin": "duō",
    "tone": 1,
    "definition": "Beaucoup, nombreux",
    "etymology": "Deux quartiers de lune/viande (夕 + 夕) empilés : l'abondance et la multiplicité.",
    "mnemonic": "Deux lunes (夕) empilées l'une sur l'autre : c'est beaucoup (1er ton haut duō) !"
  },
  "大": {
    "pinyin": "dà",
    "tone": 4,
    "definition": "Grand, vaste",
    "etymology": "Pictogramme d'un homme debout les bras et les jambes grands écartés pour montrer quelque chose d'immense.",
    "mnemonic": "Un géant les bras écartés qui impose sa taille d'une voix grave (4e ton dà)."
  },
  "天": {
    "pinyin": "tiān",
    "tone": 1,
    "definition": "Ciel, jour (今天, 天气)",
    "etymology": "Un trait horizontal au-dessus d'un homme (大) : la voûte céleste au-dessus de la tête.",
    "mnemonic": "La voûte du ciel tout en haut au-dessus d'un homme (大) : aigu comme le ciel (1er ton tiān)."
  },
  "太": {
    "pinyin": "tài",
    "tone": 4,
    "definition": "Trop, extrêmement",
    "etymology": "Un homme grand (大) avec un point supplémentaire en dessous : ce qui dépasse la mesure.",
    "mnemonic": "C'est tellement grand (大) qu'un point déborde en bas : « Trop bien ! » (4e ton tài)."
  },
  "女": {
    "pinyin": "nǚ",
    "tone": 3,
    "definition": "Femme, féminin (女儿)",
    "etymology": "Pictogramme d'une femme agenouillée les bras croisés avec grâce.",
    "mnemonic": "Une silhouette féminine élégante qui fait une révérence (3e ton creusé nǚ)."
  },
  "她": {
    "pinyin": "tā",
    "tone": 1,
    "definition": "Elle",
    "etymology": "Clé de la femme (女) à gauche + 也 (yě, phonétique) : pronom personnel féminin.",
    "mnemonic": "Une femme (女) à côté de 也 : « Elle » sur la même note haute que 他 (1er ton tā)."
  },
  "好": {
    "pinyin": "hǎo",
    "tone": 3,
    "definition": "Bon, bien, aimer",
    "etymology": "Clé de la femme (女) + enfant (子) : l'image universelle du bonheur et du bien.",
    "mnemonic": "Une maman (女) avec son enfant (子) dans les bras : tout va bien (3e ton doux hǎo)."
  },
  "妈": {
    "pinyin": "mā",
    "tone": 1,
    "definition": "Maman, mère (妈妈)",
    "etymology": "Clé de la femme (女) + 马 (mǎ, cheval, phonétique) : terme affectueux pour la mère.",
    "mnemonic": "La femme (女) qui galope comme un cheval (马) pour sa famille : « Māma ! » (1er ton mā)."
  },
  "姐": {
    "pinyin": "jiě",
    "tone": 3,
    "definition": "Sœur aînée, Mademoiselle (小姐)",
    "etymology": "Clé de la femme (女) + 且 (qiě, phonétique) : jeune femme ou grande sœur.",
    "mnemonic": "La grande sœur (女) toute élégante qui incline la tête (3e ton jiě)."
  },
  "子": {
    "pinyin": "zi / zǐ",
    "tone": 5,
    "definition": "Enfant, suffixe nominal (桌子, 杯子)",
    "etymology": "Pictogramme d'un nouveau-né les bras ouverts.",
    "mnemonic": "Petit suffixe tout léger qui se colle à la fin des objets (ton neutre zi)."
  },
  "字": {
    "pinyin": "zì",
    "tone": 4,
    "definition": "Caractère chinois, mot écrit (汉字)",
    "etymology": "Un enfant (子) sous un toit (宀) : apprendre à écrire et multiplier les signes à la maison.",
    "mnemonic": "Un enfant (子) sous le toit (宀) de l'école qui trace un caractère d'un trait ferme (4e ton zì)."
  },
  "学": {
    "pinyin": "xué",
    "tone": 2,
    "definition": "Étudier, apprendre (学校, 学生)",
    "etymology": "Deux mains versant le savoir sur un enfant (子) sous un toit (冖).",
    "mnemonic": "Sous le toit de l'école, l'élève (子) fait grimper son savoir (2e ton montant xué) !"
  },
  "客": {
    "pinyin": "kè",
    "tone": 4,
    "definition": "Invité, client (不客气)",
    "etymology": "Un visiteur (各) qui arrive sous le toit (宀) de l'hôte.",
    "mnemonic": "Un invité (各) franchit le seuil sous notre toit (宀) : « Bienvenue ! » (4e ton kè)."
  },
  "家": {
    "pinyin": "jiā",
    "tone": 1,
    "definition": "Maison, famille, foyer",
    "etymology": "Un cochon (豕) sous un toit (宀) : dans la Chine ancienne, posséder un cochon sous son toit signifiait avoir un foyer prospère.",
    "mnemonic": "Un petit cochon (豕) bien au chaud sous le toit (宀) de la maison familiale (1er ton paisible jiā)."
  },
  "对": {
    "pinyin": "duì",
    "tone": 4,
    "definition": "Correct, juste, envers (对不起)",
    "etymology": "Forme simplifiée de 對 : une main (寸) ajustant avec précision.",
    "mnemonic": "Un pouce levé (寸) : « C'est exact, bravo ! » (4e ton franc duì)."
  },
  "小": {
    "pinyin": "xiǎo",
    "tone": 3,
    "definition": "Petit",
    "etymology": "Pictogramme de trois minuscules grains de sable ou gouttes d'eau.",
    "mnemonic": "Trois minuscules grains de sable tout en bas (3e ton creusé xiǎo)."
  },
  "少": {
    "pinyin": "shǎo",
    "tone": 3,
    "definition": "Peu, rare",
    "etymology": "Petit (小) coupé par un trait oblique : encore moins que petit, donc peu.",
    "mnemonic": "On enlève un morceau à petit (小) : il n'en reste plus que très peu (3e ton shǎo)."
  },
  "岁": {
    "pinyin": "suì",
    "tone": 4,
    "definition": "An(s) (âge)",
    "etymology": "Forme simplifiée de 歲 : la montagne (山) et le temps qui passe au fil des saisons.",
    "mnemonic": "Une montagne (山) gravie année après année : « J'ai 20 ans ! » (4e ton suì)."
  },
  "工": {
    "pinyin": "gōng",
    "tone": 1,
    "definition": "Travail, ouvrier (工作)",
    "etymology": "Pictogramme d'une équerre de charpentier ou d'un outil d'artisan.",
    "mnemonic": "Une poutre en « I » bien droite et solide comme le travail bien fait (1er ton gōng)."
  },
  "师": {
    "pinyin": "shī",
    "tone": 1,
    "definition": "Maître, professeur (老师)",
    "etymology": "Un étendard de commandement et un tissu : celui qui guide et enseigne.",
    "mnemonic": "Le maître se tient droit devant le tableau blanc (1er ton posé et haut shī)."
  },
  "年": {
    "pinyin": "nián",
    "tone": 2,
    "definition": "Année, an (今年)",
    "etymology": "Pictogramme d'un homme portant une gerbe de blé mûr : la récolte annuelle marquait le passage d'une année.",
    "mnemonic": "La récolte de blé mûrit et monte vers le grenier chaque année (2e ton montant nián)."
  },
  "店": {
    "pinyin": "diàn",
    "tone": 4,
    "definition": "Boutique, magasin, auberge (饭店, 商店)",
    "etymology": "Un abri/toit (广) où l'on installe un comptoir (占) pour vendre.",
    "mnemonic": "Sous un auvent (广), le marchand installe son comptoir (占) sur la rue (4e ton diàn)."
  },
  "开": {
    "pinyin": "kāi",
    "tone": 1,
    "definition": "Ouvrir, conduire, allumer",
    "etymology": "Deux mains retirant le verrou d'une porte pour l'ouvrir grand.",
    "mnemonic": "Deux battants grands ouvert vers l'horizon (1er ton ouvert kāi) !"
  },
  "影": {
    "pinyin": "yǐng",
    "tone": 3,
    "definition": "Ombre, image, film (电影)",
    "etymology": "Le soleil (日) sur un pavillon (京) projetant trois rayons d'ombre (彡).",
    "mnemonic": "L'ombre projetée au sol (彡) par un bâtiment éclairé (3e ton yǐng)."
  },
  "很": {
    "pinyin": "hěn",
    "tone": 3,
    "definition": "Très (lien grammatical devant adjectif)",
    "etymology": "Clé du pas/chemin (彳) + 艮 (gěn, phonétique).",
    "mnemonic": "Un petit pas (彳) qui s'ancre bien bas pour appuyer l'adjectif qui suit (3e ton hěn)."
  },
  "怎": {
    "pinyin": "zěn",
    "tone": 3,
    "definition": "Comment (怎么, 怎么样)",
    "etymology": "乍 (comment/soudain) au-dessus du cœur (心) : s'interroger intérieurement.",
    "mnemonic": "On s'interroge au fond de son cœur (心) : « Comment faire ? » (3e ton zěn)."
  },
  "想": {
    "pinyin": "xiǎng",
    "tone": 3,
    "definition": "Penser, vouloir, avoir envie de",
    "etymology": "相 (observer/image) au-dessus du cœur (心) : garder une image dans son cœur.",
    "mnemonic": "Une image (相) gravée tout au fond du cœur (心) : on y pense et on en a envie (3e ton xiǎng)."
  },
  "我": {
    "pinyin": "wǒ",
    "tone": 3,
    "definition": "Je, me, moi",
    "etymology": "Pictogramme ancien d'une main tenant une hallebarde (arme de défense personnelle), devenu le pronom « moi ».",
    "mnemonic": "Moi, je me tiens droit avec ma hallebarde en main (3e ton ancré wǒ)."
  },
  "打": {
    "pinyin": "dǎ",
    "tone": 3,
    "definition": "Frapper, composer, jouer (打电话)",
    "etymology": "Clé de la main (扌) + 丁 (dīng, clou/phonétique) : frapper avec la main.",
    "mnemonic": "La main (扌) appuie sur les touches du téléphone : « Allô ? » (3e ton dǎ)."
  },
  "时": {
    "pinyin": "shí",
    "tone": 2,
    "definition": "Heure, temps, moment (时候)",
    "etymology": "Clé du soleil (日) + 寸 (pouce/mesure) : mesurer l'avance du soleil sur le cadran.",
    "mnemonic": "Le soleil (日) monte dans le ciel au fil des heures (2e ton montant shí)."
  },
  "明": {
    "pinyin": "míng",
    "tone": 2,
    "definition": "Lumineux, clair, demain (明天)",
    "etymology": "Le soleil (日) + la lune (月) réunis côte à côte : la pleine clarté du jour qui se lève.",
    "mnemonic": "Le soleil (日) et la lune (月) éclairent le lever de demain (2e ton montant míng) !"
  },
  "星": {
    "pinyin": "xīng",
    "tone": 1,
    "definition": "Étoile (星期 semaine)",
    "etymology": "Trois astres/soleils (日) brillant au-dessus de la vie/naissance (生).",
    "mnemonic": "Une étoile (日) qui scintille tout en haut dans le ciel nocturne (1er ton aigu xīng)."
  },
  "昨": {
    "pinyin": "zuó",
    "tone": 2,
    "definition": "Hier (昨天)",
    "etymology": "Clé du soleil (日) + 乍 (passé/écoulé) : le soleil qui s'est déjà couché.",
    "mnemonic": "Le soleil (日) d'hier qui remonte dans nos souvenirs (2e ton montant zuó)."
  },
  "是": {
    "pinyin": "shì",
    "tone": 4,
    "definition": "Être, oui, correct",
    "etymology": "Le soleil (日) au-dessus de la rectitude (正) : ce qui est clair et vrai sous le soleil.",
    "mnemonic": "Sous le soleil (日), tout est droit et clair : « Oui, c'est cela ! » (4e ton franc shì)."
  },
  "月": {
    "pinyin": "yuè",
    "tone": 4,
    "definition": "Lune, mois",
    "etymology": "Pictogramme d'un croissant de lune avec deux barres intérieures.",
    "mnemonic": "Un croissant de lune qui éclaire le calendrier du mois (4e ton posé yuè)."
  },
  "有": {
    "pinyin": "yǒu",
    "tone": 3,
    "definition": "Avoir, posséder, il y a",
    "etymology": "Une main tenant un morceau de viande (月/肉) : posséder des provisions.",
    "mnemonic": "Une main tient précieusement un trésor (月) au creux de la paume (3e ton yǒu)."
  },
  "朋": {
    "pinyin": "péng",
    "tone": 2,
    "definition": "Ami, compagnon (朋友)",
    "etymology": "Deux rangées de coquillages-monnaie (月 + 月) liées ensemble : des compagnons inséparables.",
    "mnemonic": "Deux compagnons côte à côte qui avancent ensemble (2e ton montant péng)."
  },
  "服": {
    "pinyin": "fú",
    "tone": 2,
    "definition": "Vêtement, servir (衣服)",
    "etymology": "Un vêtement ajusté au corps que l'on porte pour accomplir sa tâche.",
    "mnemonic": "On enfile son manteau en remontant le col (2e ton montant fú)."
  },
  "期": {
    "pinyin": "qī",
    "tone": 1,
    "definition": "Période, date fixée (星期 semaine)",
    "etymology": "其 (phonétique) + 月 (lune/mois) : un cycle lunaire ou hebdomadaire régulier.",
    "mnemonic": "Un cycle lunaire (月) bien régulier et plat comme un calendrier (1er ton qī)."
  },
  "本": {
    "pinyin": "běn",
    "tone": 3,
    "definition": "Racine, origine, classificateur des livres",
    "etymology": "Un arbre (木) avec un trait horizontal en bas désignant la racine.",
    "mnemonic": "Un arbre (木) avec un trait tout en bas à la racine : les feuilles d'un livre relié (3e ton běn)."
  },
  "机": {
    "pinyin": "jī",
    "tone": 1,
    "definition": "Machine, avion, opportunité (飞机)",
    "etymology": "Clé du bois (木) + 几 (mécanisme) : un mécanisme en bois, puis toute machine moderne.",
    "mnemonic": "Un avion en bois et métal qui vole à haute altitude (1er ton haut jī) !"
  },
  "来": {
    "pinyin": "lái",
    "tone": 2,
    "definition": "Venir, arriver",
    "etymology": "Pictogramme d'un épi de blé qui pousse : ce qui vient à nous (comme la récolte).",
    "mnemonic": "Un épi de blé qui pousse vers le haut et vient vers nous (2e ton montant lái)."
  },
  "杯": {
    "pinyin": "bēi",
    "tone": 1,
    "definition": "Tasse, verre, gobelet (杯子)",
    "etymology": "Clé du bois (木) + 不 (bù, phonétique) : autrefois les gobelets étaient taillés dans le bois.",
    "mnemonic": "Un gobelet en bois (木) posé bien à plat sur la table (1er ton bēi)."
  },
  "果": {
    "pinyin": "guǒ",
    "tone": 3,
    "definition": "Fruit, résultat (水果, 苹果)",
    "etymology": "Pictogramme d'un arbre (木) chargé d'un gros fruit rond (田) dans ses branches.",
    "mnemonic": "Un gros fruit rond (田) accroché aux branches d'un arbre (木) (3e ton creusé guǒ)."
  },
  "校": {
    "pinyin": "xiào",
    "tone": 4,
    "definition": "École, établissement (学校)",
    "etymology": "Clé du bois (木) + 交 (jiāo, croiser/échanger) : lieu où l'on se rencontre pour apprendre.",
    "mnemonic": "Sous les arbres (木) de la cour, les élèves se retrouvent à l'école (4e ton xiào)."
  },
  "样": {
    "pinyin": "yàng",
    "tone": 4,
    "definition": "Apparence, manière, sorte (怎么样)",
    "etymology": "Clé du bois (木) + 羊 (yáng, mouton/phonétique) : un modèle ou gabarit en bois.",
    "mnemonic": "Un modèle sculpté dans le bois (木) qui donne sa forme aux choses (4e ton yàng)."
  },
  "桌": {
    "pinyin": "zhuō",
    "tone": 1,
    "definition": "Table, bureau (桌子)",
    "etymology": "Un plateau élevé soutenu par un pied en bois (木).",
    "mnemonic": "Une table en bois (木) au plateau bien plat et horizontal (1er ton zhuō) !"
  },
  "椅": {
    "pinyin": "yǐ",
    "tone": 3,
    "definition": "Chaise, siège (椅子)",
    "etymology": "Clé du bois (木) + 奇 (qí, phonétique) : un siège fabriqué en bois.",
    "mnemonic": "Une chaise en bois (木) où l'on s'assoit bien confortablement (3e ton creusé yǐ)."
  },
  "欢": {
    "pinyin": "huan / huān",
    "tone": 1,
    "definition": "Joyeux, aimer (喜欢)",
    "etymology": "Forme simplifiée de 歡 : une main (又) et un souffle de joie (欠).",
    "mnemonic": "On ouvre la bouche (欠) de joie en battant des mains (又) (1er ton léger huan)."
  },
  "气": {
    "pinyin": "qì",
    "tone": 4,
    "definition": "Air, souffle, énergie, météo (天气)",
    "etymology": "Pictogramme de trois volutes de vapeur ou de nuages s'élevant dans l'air.",
    "mnemonic": "Trois volutes de vapeur qui s'échappent dans l'air d'un souffle (4e ton qì)."
  },
  "水": {
    "pinyin": "shuǐ",
    "tone": 3,
    "definition": "Eau, liquide",
    "etymology": "Pictogramme d'un ruisseau sinueux au centre entouré de gouttes d'eau qui jaillissent.",
    "mnemonic": "Un ruisseau qui coule au fond de la vallée puis remonte (3e ton creusé shuǐ)."
  },
  "汉": {
    "pinyin": "hàn",
    "tone": 4,
    "definition": "Chinois (ethnie Han), langue chinoise (汉语)",
    "etymology": "Clé de l'eau (氵) + 又 : désignait à l'origine la rivière Han, berceau de la dynastie Han.",
    "mnemonic": "Les trois gouttes de la rivière Han (氵) qui ont donné leur nom aux Chinois (4e ton hàn)."
  },
  "没": {
    "pinyin": "méi",
    "tone": 2,
    "definition": "Ne... pas (négation de 有 et du passé)",
    "etymology": "Clé de l'eau (氵) + plonger la main dans le tourbillon : ce qui a disparu sous l'eau.",
    "mnemonic": "Ce qui a coulé sous l'eau (氵) n'est plus là : « Il n'y en a pas ! » (2e ton montant méi)."
  },
  "漂": {
    "pinyin": "piào",
    "tone": 4,
    "definition": "Joli, beau (漂亮) / flotter",
    "etymology": "Clé de l'eau (氵) + 票 (piào, phonétique) : brillant et limpide comme l'eau claire.",
    "mnemonic": "Brillant et frais comme de l'eau claire (氵) au soleil (4e ton piào)."
  },
  "点": {
    "pinyin": "diǎn",
    "tone": 3,
    "definition": "Heure, point, un peu (一点儿)",
    "etymology": "Un fourneau noirci par quatre gouttes de feu (灬) : une petite marque ou un point précis sur le cadran.",
    "mnemonic": "Les 4 petites gouttes (灬) en bas marquent un point précis sur l'horloge (3e ton diǎn)."
  },
  "热": {
    "pinyin": "rè",
    "tone": 4,
    "definition": "Chaud, fièvre",
    "etymology": "Une main tenant une torche au-dessus de quatre flammes ardentes (灬).",
    "mnemonic": "Les 4 flammes de feu (灬) tout en bas chauffent la marmite : « C'est chaud ! » (4e ton rè)."
  },
  "爱": {
    "pinyin": "ài",
    "tone": 4,
    "definition": "Aimer (amour fort, affection)",
    "etymology": "Une main bienveillante protégeant un cœur/toit et un ami : entourer quelqu'un de son affection.",
    "mnemonic": "On ouvre ses bras pour protéger l'être aimé d'un amour profond (4e ton ài)."
  },
  "爸": {
    "pinyin": "bà",
    "tone": 4,
    "definition": "Papa, père (爸爸)",
    "etymology": "Clé du père (父, deux haches/bâtons d'autorité) + 巴 (bā, phonétique).",
    "mnemonic": "Le père (父) qui tient les rênes de la famille avec bienveillance (4e ton ferme bà)."
  },
  "狗": {
    "pinyin": "gǒu",
    "tone": 3,
    "definition": "Chien",
    "etymology": "Clé des animaux (犭) à gauche + 句 (jù, phonétique) à droite.",
    "mnemonic": "Un petit animal (犭) fidèle qui remue la queue de bas en haut (3e ton gǒu)."
  },
  "猫": {
    "pinyin": "māo",
    "tone": 1,
    "definition": "Chat",
    "etymology": "Clé des animaux (犭) + 苗 (miáo, jeune pousse — et son « miaou ! »).",
    "mnemonic": "L'animal (犭) qui fait « Miāo » tout en haut de sa voix aiguë (1er ton māo) !"
  },
  "现": {
    "pinyin": "xiàn",
    "tone": 4,
    "definition": "Maintenant, apparaître (现在)",
    "etymology": "Clé du jade/roi (王) + 见 (voir) : l'éclat du jade qui apparaît au présent.",
    "mnemonic": "Le jade (王) brille juste devant nos yeux (见) à l'instant présent (4e ton xiàn)."
  },
  "生": {
    "pinyin": "shēng",
    "tone": 1,
    "definition": "Naître, vie, élève, médecin (学生, 医生)",
    "etymology": "Pictogramme d'une jeune pousse sortant de la terre.",
    "mnemonic": "Une jeune pousse verte qui sort de terre et grandit vers le ciel (1er ton shēng)."
  },
  "电": {
    "pinyin": "diàn",
    "tone": 4,
    "definition": "Électricité, éclair (电脑, 电视, 电话)",
    "etymology": "Pictogramme d'un éclair zigzagant sortant d'un nuage d'orage.",
    "mnemonic": "Un éclair électrique qui traverse un écran et file vers le sol (4e ton sec diàn) !"
  },
  "的": {
    "pinyin": "de",
    "tone": 5,
    "definition": "Particule de possession / détermination",
    "etymology": "Blanc/clair (白) + louche (勺) : ce qui est clair et appartient précisément à quelqu'un.",
    "mnemonic": "Une petite louche (勺) blanche (白) toute légère qui relie le propriétaire à son objet (ton neutre de)."
  },
  "看": {
    "pinyin": "kàn",
    "tone": 4,
    "definition": "Regarder, voir, lire",
    "etymology": "Une main (手) placée au-dessus de l'œil (目) pour se protéger du soleil et regarder au loin.",
    "mnemonic": "Tu mets ta main (手) en visière au-dessus de ton œil (目) pour regarder au loin (4e ton kàn) !"
  },
  "睡": {
    "pinyin": "shuì",
    "tone": 4,
    "definition": "Dormir (睡觉)",
    "etymology": "Clé de l'œil (目) à gauche + 垂 (chuí, pendre/s'abaisser) : les paupières qui tombent de sommeil.",
    "mnemonic": "Les paupières de l'œil (目) tombent lourdement vers le bas (4e ton descendant shuì)."
  },
  "租": {
    "pinyin": "zū",
    "tone": 1,
    "definition": "Louer (出租车 taxi)",
    "etymology": "Clé des céréales (禾) + 且 (qiě, phonétique) : autrefois le loyer se payait en céréales.",
    "mnemonic": "On paie en sacs de grain (禾) empilés bien à plat pour louer (1er ton zū)."
  },
  "米": {
    "pinyin": "mǐ",
    "tone": 3,
    "definition": "Riz (cru), mètre (米饭)",
    "etymology": "Pictogramme de petits grains de riz séparés autour d'une tige.",
    "mnemonic": "Des petits grains de riz éparpillés dans le bol qu'on ramasse avec les baguettes (3e ton mǐ)."
  },
  "系": {
    "pinyin": "xi / xì",
    "tone": 4,
    "definition": "Lien, relation (没关系)",
    "etymology": "Pictogramme d'un fil de soie (糸) relié par une attache en haut.",
    "mnemonic": "Un fil de soie noué solidement pour attacher deux choses ensemble (4e ton xì)."
  },
  "老": {
    "pinyin": "lǎo",
    "tone": 3,
    "definition": "Vieux, expérimenté, respecté (老师)",
    "etymology": "Une personne âgée aux longs cheveux appuyée sur une canne.",
    "mnemonic": "Un sage avec ses canne qui marche doucement en se penchant (3e ton lǎo)."
  },
  "能": {
    "pinyin": "néng",
    "tone": 2,
    "definition": "Pouvoir, capacité, énergie",
    "etymology": "Pictogramme ancien d'un ours puissant, symbole de force et de capacité physique.",
    "mnemonic": "Un ours puissant qui soulève une charge en montant (2e ton montant néng) : « Je peux le faire ! »"
  },
  "脑": {
    "pinyin": "nǎo",
    "tone": 3,
    "definition": "Cerveau, esprit (电脑 ordinateur)",
    "etymology": "Clé de la chair/organe (月) à gauche + le crâne et les cheveux au-dessus.",
    "mnemonic": "L'organe (月) logé dans la boîte crânienne qui réfléchit en profondeur (3e ton nǎo)."
  },
  "苹": {
    "pinyin": "píng",
    "tone": 2,
    "definition": "Pomme (苹果)",
    "etymology": "Clé de l'herbe/plante (艹) en haut + 平 (píng, plat/phonétique).",
    "mnemonic": "Sous les feuilles (艹), le pommier fait monter ses pommes bien rondes (2e ton píng)."
  },
  "茶": {
    "pinyin": "chá",
    "tone": 2,
    "definition": "Thé",
    "etymology": "Clé de l'herbe/plante (艹) + un homme (人) sous un arbre (木) : cueillir les feuilles des théiers.",
    "mnemonic": "Des feuilles (艹) cueillies sur un arbre (木) pour infuser un thé fumant (2e ton montant chá)."
  },
  "菜": {
    "pinyin": "cài",
    "tone": 4,
    "definition": "Légume, plat cuisiné",
    "etymology": "Clé de l'herbe/plante (艹) + 采 (cǎi, cueillir) : les légumes cueillis au potager.",
    "mnemonic": "On cueille (采) des légumes verts (艹) et on les pose sur la table (4e ton cài)."
  },
  "衣": {
    "pinyin": "yī",
    "tone": 1,
    "definition": "Vêtement, habit (衣服)",
    "etymology": "Pictogramme d'une tunique traditionnelle avec col croisé et manches amples.",
    "mnemonic": "Un beau manteau suspendu bien droit sur un cintre (1er ton plat yī)."
  },
  "西": {
    "pinyin": "xī",
    "tone": 1,
    "definition": "Ouest (东西 chose)",
    "etymology": "Pictogramme d'un oiseau rentrant dans son nid au coucher du soleil, à l'Ouest.",
    "mnemonic": "Un panier ou un nid où l'oiseau se pose le soir à l'Ouest (1er ton calme xī)."
  },
  "见": {
    "pinyin": "jiàn",
    "tone": 4,
    "definition": "Voir, apercevoir, rencontrer (再见, 看见)",
    "etymology": "Un grand œil (目) monté sur deux jambes (儿) : aller voir de ses propres yeux.",
    "mnemonic": "Un grand œil sur deux jambes qui va voir quelqu'un et le salue (4e ton jiàn)."
  },
  "视": {
    "pinyin": "shì",
    "tone": 4,
    "definition": "Regarder, vision (电视 télévision)",
    "etymology": "Clé de l'autel/manifestation (礻) + 见 (voir) : porter son regard sur une image.",
    "mnemonic": "On porte son regard (见) sur l'écran de télévision (4e ton shì)."
  },
  "觉": {
    "pinyin": "jiào / jué",
    "tone": 4,
    "definition": "Sommeil (睡觉) / sentir",
    "etymology": "Un enfant/esprit qui s'éveille ou s'endort sous un toit.",
    "mnemonic": "On ferme les yeux pour plonger dans un profond sommeil (4e ton jiào)."
  },
  "认": {
    "pinyin": "rèn",
    "tone": 4,
    "definition": "Reconnaître, admettre (认识)",
    "etymology": "Clé de la parole (讠) + 人 (rén, personne) : identifier une personne en lui parlant.",
    "mnemonic": "Avec des mots (讠), on reconnaît une personne (人) d'un signe de tête affirmatif (4e ton rèn)."
  },
  "识": {
    "pinyin": "shi / shí",
    "tone": 2,
    "definition": "Connaître, savoir (认识)",
    "etymology": "Clé de la parole (讠) + 只 (zhǐ, phonétique) : la connaissance transmise par les mots.",
    "mnemonic": "Les mots (讠) qui permettent de connaître quelqu'un (ton léger shi dans 认识)."
  },
  "话": {
    "pinyin": "huà",
    "tone": 4,
    "definition": "Parole, mot, langue (打电话)",
    "etymology": "Clé de la parole (讠) + 舌 (shé, langue) : les mots prononcés par la langue.",
    "mnemonic": "La langue (舌) articule des paroles (讠) claires et précises (4e ton huà)."
  },
  "语": {
    "pinyin": "yǔ",
    "tone": 3,
    "definition": "Langue, langage (汉语)",
    "etymology": "Clé de la parole (讠) + 吾 (wú, moi/phonétique) : la langue que l'on parle.",
    "mnemonic": "Avec des mots (讠), on apprend les modulations d'une langue (3e ton yǔ)."
  },
  "说": {
    "pinyin": "shuō",
    "tone": 1,
    "definition": "Parler, dire, expliquer",
    "etymology": "Clé de la parole (讠) + 兑 (duì, échanger/joie) : échanger des paroles.",
    "mnemonic": "La bouche (讠) laisse s'envoler des paroles fluides et claires (1er ton shuō)."
  },
  "请": {
    "pinyin": "qǐng",
    "tone": 3,
    "definition": "S'il vous plaît, inviter, demander",
    "etymology": "Clé de la parole (讠) + 青 (qīng, pur/phonétique) : adresser une parole polie et respectueuse.",
    "mnemonic": "On s'incline poliment en prononçant des mots (讠) doux : « S'il vous plaît » (3e ton qǐng)."
  },
  "读": {
    "pinyin": "dú",
    "tone": 2,
    "definition": "Lire (à voix haute), étudier",
    "etymology": "Clé de la parole (讠) + 卖 (mài, phonétique) : prononcer les mots écrits à voix haute.",
    "mnemonic": "On lit les mots (讠) à voix haute en faisant monter l'intonation (2e ton montant dú)."
  },
  "谁": {
    "pinyin": "shéi",
    "tone": 2,
    "definition": "Qui",
    "etymology": "Clé de la parole (讠) + 隹 (oiseau, phonétique) : demander par la parole « Qui est-ce ? ».",
    "mnemonic": "La voix monte comme une question : « Qui est là ? » (2e ton montant shéi)."
  },
  "谢": {
    "pinyin": "xiè",
    "tone": 4,
    "definition": "Remercier (谢谢)",
    "etymology": "Clé de la parole (讠) + 射 (shè, tirer/phonétique) : exprimer sa gratitude par des mots.",
    "mnemonic": "On incline la tête en disant (讠) « Merci ! » d'un ton chaleureux (4e ton xiè)."
  },
  "起": {
    "pinyin": "qǐ",
    "tone": 3,
    "definition": "Se lever, commencer (对不起)",
    "etymology": "Clé de courir/marcher (走) + 己 (jǐ, soi-même) : se mettre debout et démarrer.",
    "mnemonic": "On prend appui sur ses jambes (走) tout en bas pour se relever (3e ton montant qǐ) !"
  },
  "车": {
    "pinyin": "chē",
    "tone": 1,
    "definition": "Véhicule, voiture (出租车)",
    "etymology": "Pictogramme vu de dessus d'un char ancien avec son essieu et ses deux roues.",
    "mnemonic": "Un véhicule vu de dessus roulant sur une route bien plate (1er ton chē)."
  },
  "这": {
    "pinyin": "zhè",
    "tone": 4,
    "definition": "Ce, ceci, ici (这儿)",
    "etymology": "Clé de la marche/déplacement (辶) + 文 (wén, signe) : ce qui est juste devant nos pas.",
    "mnemonic": "On pointe du doigt juste devant ses pieds (辶) : « Ceci ! » (4e ton ferme zhè)."
  },
  "那": {
    "pinyin": "nà",
    "tone": 4,
    "definition": "Ce, cela, là-bas (那儿)",
    "etymology": "Clé de la ville/lieu (阝) à droite : désigne un endroit éloigné de soi.",
    "mnemonic": "On montre du doigt au loin vers l'horizon : « Là-bas ! » (4e ton nà)."
  },
  "都": {
    "pinyin": "dōu",
    "tone": 1,
    "definition": "Tous, tout (totalité)",
    "etymology": "者 (celui-ci) + 阝 (ville/capitale) : l'ensemble des habitants réunis dans la capitale.",
    "mnemonic": "Tout le monde est réuni sous le même ciel tout en haut (1er ton dōu) !"
  },
  "里": {
    "pinyin": "lǐ",
    "tone": 3,
    "definition": "Dedans, à l'intérieur (里面)",
    "etymology": "Un champ (田) posé sur la terre (土) : l'espace intérieur d'un village ou d'un lieu.",
    "mnemonic": "Un champ (田) bien abrité à l'intérieur du village (土) (3e ton creusé lǐ)."
  },
  "钟": {
    "pinyin": "zhōng",
    "tone": 1,
    "definition": "Cloche, horloge, minute (分钟)",
    "etymology": "Clé du métal/or (钅) + 中 (zhōng, milieu/phonétique) : une cloche en bronze qui sonne l'heure.",
    "mnemonic": "La cloche en métal (钅) résonne d'un son pur et prolongé : « Dīng ! » (1er ton zhōng)."
  },
  "钱": {
    "pinyin": "qián",
    "tone": 2,
    "definition": "Argent, monnaie",
    "etymology": "Clé du métal/or (钅) + 戋 (jiān, pièces empilées) : les pièces de monnaie métalliques.",
    "mnemonic": "Des pièces de métal (钅) qui s'empirent et font monter le magot (2e ton montant qián) !"
  },
  "院": {
    "pinyin": "yuàn",
    "tone": 4,
    "definition": "Cour, institution, hôpital (医院)",
    "etymology": "Clé de la colline/mur (阝) + 完 (wán, complet) : une cour entourée de murs.",
    "mnemonic": "Une grande cour entourée de murs (阝) où l'on entre d'un pas décidé (4e ton yuàn)."
  },
  "雨": {
    "pinyin": "yǔ",
    "tone": 3,
    "definition": "Pluie (下雨)",
    "etymology": "Pictogramme d'un nuage sous le ciel d'où tombent quatre gouttes d'eau.",
    "mnemonic": "Sous un nuage, 4 gouttes de pluie tombent dans les flaques (3e ton creusé yǔ)."
  },
  "面": {
    "pinyin": "miàn",
    "tone": 4,
    "definition": "Face, côté, surface (前面, 后面, 里面)",
    "etymology": "Pictogramme d'un visage encadré avec l'œil au centre.",
    "mnemonic": "Un visage encadré qui regarde droit devant lui (4e ton posé miàn)."
  },
  "飞": {
    "pinyin": "fēi",
    "tone": 1,
    "definition": "Voler (飞机 avion)",
    "etymology": "Pictogramme d'un oiseau déployant ses ailes en plein vol.",
    "mnemonic": "Un oiseau qui déploie ses ailes et plane tout en haut dans les nuages (1er ton aigu fēi) !"
  },
  "饭": {
    "pinyin": "fàn",
    "tone": 4,
    "definition": "Repas, riz cuit (米饭, 吃饭, 饭店)",
    "etymology": "Clé de la nourriture (饣) + 反 (fǎn, phonétique) : l'aliment de base du repas.",
    "mnemonic": "Un bol de nourriture (饣) posé bien chaud sur la table du dîner (4e ton fàn)."
  },
  "高": {
    "pinyin": "gāo",
    "tone": 1,
    "definition": "Haut, grand, élevé (高兴)",
    "etymology": "Pictogramme d'une haute tour à deux étages avec un toit pointu et une porte.",
    "mnemonic": "Une grande tour tout en haut de la colline : sa voix est aiguë et élevée (1er ton gāo) !"
  },
  "吧": {
    "pinyin": "ba",
    "tone": 5,
    "definition": "Particule de suggestion ou de confirmation (…, d'accord ?)",
    "etymology": "Clé de la bouche (口) + 巴 (bā, phonétique) : la parole qui clôt la phrase.",
    "mnemonic": "La bouche (口) qui glisse tout légèrement à la fin de la phrase : « on y va, d'accord ? » (ton neutre ba)."
  },
  "白": {
    "pinyin": "bái",
    "tone": 2,
    "definition": "Blanc (白天 : le jour)",
    "etymology": "Caractère simple dont l'origine graphique exacte (grain de riz ou soleil levant) est débattue.",
    "mnemonic": "Un nuage blanc, léger, qui monte dans le ciel de la journée (2e ton bái)."
  },
  "百": {
    "pinyin": "bǎi",
    "tone": 3,
    "definition": "Cent (100)",
    "etymology": "Composé de 一 (un) posé sur 白 (bái, phonétique) : après 99, on compte par centaines.",
    "mnemonic": "Un (一) posé sur le blanc (白) : cent pas d'un coup, et on recommence (3e ton bǎi)."
  },
  "半": {
    "pinyin": "bàn",
    "tone": 4,
    "definition": "Moitié, demi (两点半)",
    "etymology": "À l'origine, un bœuf coupé en deux : la partie haute évoque la division (八).",
    "mnemonic": "Le gâteau coupé net en deux : la voix tombe sèchement sur la moitié (4e ton bàn)."
  },
  "包": {
    "pinyin": "bāo",
    "tone": 1,
    "definition": "Envelopper, emballer (包子 : baozi, petit pain farci)",
    "etymology": "Composé de 勹 (envelopper) autour de 巳 (fœtus) : ce qui est enveloppé, d'où « emballer ».",
    "mnemonic": "Un baozi tout chaud enveloppé dans sa pâte (1er ton bāo), encore fumant à la vapeur."
  },
  "边": {
    "pinyin": "biān",
    "tone": 1,
    "definition": "Côté, bord (这边, 那边)",
    "etymology": "Forme simplifiée de 邊 : clé du déplacement (辶) + 力.",
    "mnemonic": "La marche (辶) qui longe le bord du chemin sans jamais en sortir (1er ton biān)."
  },
  "病": {
    "pinyin": "bìng",
    "tone": 4,
    "definition": "Maladie ; être malade (生病)",
    "etymology": "Radical de la maladie (疒, un homme couché sur un lit) + 丙 (bǐng, phonétique).",
    "mnemonic": "L'homme couché sur son lit (疒) qui gémit fort (4e ton bìng) : il est malade."
  },
  "要": {
    "pinyin": "yào",
    "tone": 4,
    "definition": "Vouloir, devoir (不要 : ne pas)",
    "etymology": "Forme actuelle : 西 sur 女 ; à l'origine ce caractère désignait la taille du corps (腰), l'analyse exacte reste débattue.",
    "mnemonic": "La voix qui insiste fermement : « je veux ! » (4e ton yào), sans discussion."
  },
  "唱": {
    "pinyin": "chàng",
    "tone": 4,
    "definition": "Chanter",
    "etymology": "Clé de la bouche (口) + 昌 (chāng, phonétique).",
    "mnemonic": "La bouche (口) qui s'ouvre grand et laisse tomber la voix sur la chanson (4e ton chàng)."
  },
  "超": {
    "pinyin": "chāo",
    "tone": 1,
    "definition": "Dépasser, franchir (超市 : supermarché)",
    "etymology": "Clé du déplacement (走) + 召 (shào, phonétique) : dépasser en marchant.",
    "mnemonic": "Le marcheur (走) qui double tout le monde d'une voix haute et claire (1er ton chāo)."
  },
  "市": {
    "pinyin": "shì",
    "tone": 4,
    "definition": "Marché, ville (超市 : supermarché)",
    "etymology": "Caractère ancien lié au marché ; son origine graphique précise est débattue.",
    "mnemonic": "Au grand marché, la voix descend pour commander : « Combien ça coûte ? » (4e ton shì)."
  },
  "穿": {
    "pinyin": "chuān",
    "tone": 1,
    "definition": "Porter, mettre (un vêtement)",
    "etymology": "Composé de 穴 (trou) + 牙 (dent) : passer quelque chose à travers un trou, comme des dents qui percent.",
    "mnemonic": "Les dents (牙) percent le trou (穴) de l'aiguille pour enfiler le vêtement (1er ton chuān)."
  },
  "到": {
    "pinyin": "dào",
    "tone": 4,
    "definition": "Arriver à, jusqu'à",
    "etymology": "Composé de 至 (arriver, une flèche atteignant le sol) + 刂 (刀 dāo, phonétique).",
    "mnemonic": "La flèche (至) qui touche enfin le sol : on est arrivé, la voix chute (4e ton dào)."
  },
  "第": {
    "pinyin": "dì",
    "tone": 4,
    "definition": "Préfixe des ordinaux (第一个)",
    "etymology": "Composé de 竹 (bambou) + 弟 (dì, phonétique) : les rangs inscrits sur des lattes de bambou.",
    "mnemonic": "Sur les lattes de bambou (竹), on écrit dì (弟) : premier, deuxième, troisième… (4e ton dì)."
  },
  "弟": {
    "pinyin": "dì",
    "tone": 4,
    "definition": "Petit frère (弟弟)",
    "etymology": "Caractère ancien (probablement un fil enroulé sur un support) dont l'origine graphique est débattue.",
    "mnemonic": "Le petit frère, dernier de la liste familiale : la voix descend sur lui (4e ton dì)."
  },
  "房": {
    "pinyin": "fáng",
    "tone": 2,
    "definition": "Pièce, logement (房间 : chambre)",
    "etymology": "Clé de la porte (户) + 方 (fāng, phonétique) : la pièce derrière une porte.",
    "mnemonic": "Derrière la porte (户) de la maison carrée (方), la pièce à l'étage (2e ton fáng)."
  },
  "间": {
    "pinyin": "jiān",
    "tone": 1,
    "definition": "Entre, espace ; pièce (房间 : chambre)",
    "etymology": "Simplifié de 間 : porte (门) + soleil (日) visible à travers l'interstice, d'où « entre ».",
    "mnemonic": "Le soleil (日) qui perce entre les battants de la porte (门) (1er ton jiān)."
  },
  "非": {
    "pinyin": "fēi",
    "tone": 1,
    "definition": "Ne pas être, non (非常 : très)",
    "etymology": "Caractère simple évoquant deux ailes dos à dos ; l'interprétation exacte est débattue.",
    "mnemonic": "Deux ailes qui se tournent le dos : non, ce n'est pas ça ! (1er ton fēi)"
  },
  "常": {
    "pinyin": "cháng",
    "tone": 2,
    "definition": "Souvent, constant (非常 : très)",
    "etymology": "Composé de 尚 (shàng, phonétique) + 巾 (étoffe) : à l'origine une bannière d'étoffe, puis « habituel ».",
    "mnemonic": "Une bannière d'étoffe (巾) qu'on déploie toujours pareil, encore et encore (2e ton cháng)."
  },
  "歌": {
    "pinyin": "gē",
    "tone": 1,
    "definition": "Chanson",
    "etymology": "Composé de 哥 (gē, phonétique, « chanson » à l'origine) + 欠 (souffle, bouche ouverte).",
    "mnemonic": "Le souffle (欠) qui s'échappe en sifflant la mélodie de 哥 (gē), haut dans les airs (1er ton)."
  },
  "哥": {
    "pinyin": "gē",
    "tone": 1,
    "definition": "Grand frère (哥哥)",
    "etymology": "Composé de deux 可 empilés ; à l'origine, écriture ancienne de 歌 (chanson), réemployée pour « grand frère ».",
    "mnemonic": "Deux 可 empilés comme deux frères, l'aîné au-dessus (1er ton gē)."
  },
  "给": {
    "pinyin": "gěi",
    "tone": 3,
    "definition": "Donner à ; à, pour",
    "etymology": "Forme simplifiée de 給 : clé de la soie (纟) + 合 (hé, phonétique) : offrir de la soie.",
    "mnemonic": "De la soie (纟) qu'on rassemble (合) pour l'offrir (3e ton gěi)."
  },
  "公": {
    "pinyin": "gōng",
    "tone": 1,
    "definition": "Public, commun (公司 : entreprise)",
    "etymology": "Composé de 八 (partager) + 厶 (privé) : ce qui sort du privé et est partagé, d'où « public ».",
    "mnemonic": "Huit (八) parts qui sortent du patrimoine privé (厶) : c'est public (1er ton gōng)."
  },
  "司": {
    "pinyin": "sī",
    "tone": 1,
    "definition": "Administrer, diriger (公司 : entreprise)",
    "etymology": "Caractère ancien lié à l'administration ; son origine graphique précise est débattue.",
    "mnemonic": "Celui qui dirige et tient la voix haute et tenue (1er ton sī), comme un patron."
  },
  "贵": {
    "pinyin": "guì",
    "tone": 4,
    "definition": "Cher, coûteux",
    "etymology": "Forme traditionnelle 貴 : composé de 貝 (coquillage-monnaie) + un élément phonétique (partie haute).",
    "mnemonic": "Ce qui vaut des coquillages (貝) et pèse lourd dans la bourse : la voix pique (4e ton guì)."
  },
  "还": {
    "pinyin": "hái",
    "tone": 2,
    "definition": "Encore, aussi (你还有水吗 ?)",
    "etymology": "Forme simplifiée de 還 : clé du déplacement (辶) + phonétique (不 dans le simplifié, 睘 huán dans le traditionnel).",
    "mnemonic": "On remet les pieds (辶) sur le chemin : encore une fois ! (2e ton hái)"
  },
  "孩": {
    "pinyin": "hái",
    "tone": 2,
    "definition": "Enfant (孩子)",
    "etymology": "Composé de 子 (enfant) + 亥 (hài, phonétique).",
    "mnemonic": "Le petit enfant (子) qui grandit en montant la voix (2e ton hái)."
  },
  "玩": {
    "pinyin": "wán",
    "tone": 2,
    "definition": "Jouer, s'amuser (好玩儿 : amusant)",
    "etymology": "Composé de 王 (clé du jade, 玉) + 元 (yuán, phonétique) : manipuler du jade, s'amuser.",
    "mnemonic": "Le jade (王) qu'on fait tourner entre les mains, rond comme 元 (2e ton wán)."
  },
  "火": {
    "pinyin": "huǒ",
    "tone": 3,
    "definition": "Feu (火车 : train)",
    "etymology": "Pictogramme d'une flamme montant en pointes avec des étincelles.",
    "mnemonic": "Une flamme qui crépite et jaillit en pointes (3e ton huǒ)."
  },
  "鸡": {
    "pinyin": "jī",
    "tone": 1,
    "definition": "Poule, volaille (鸡蛋 : œuf)",
    "etymology": "Forme simplifiée de 雞 : 鸟 (oiseau) + 又 (forme de main) ; la forme traditionnelle a 奚 (xī, phonétique).",
    "mnemonic": "La poule sous la main (又) avec l'oiseau (鸟) : cocotte qui piaille d'une voix haute et claire (1er ton jī)."
  },
  "蛋": {
    "pinyin": "dàn",
    "tone": 4,
    "definition": "Œuf (鸡蛋)",
    "etymology": "Composé de 疋 (yǎ, phonétique) + 虫 (insecte) : à l'origine, les œufs des insectes.",
    "mnemonic": "Les petits œufs (虫) alignés, ronds comme une boule qu'on lâche (4e ton dàn)."
  },
  "件": {
    "pinyin": "jiàn",
    "tone": 4,
    "definition": "(Classificateur : vêtements, affaires)",
    "etymology": "Composé de 亻 (personne) + 牛 (bœuf) : à l'origine, un bœuf compté par personne, d'où « pièce, morceau ».",
    "mnemonic": "Un bœuf (牛) par personne (亻) : chaque pièce compte pour un (4e ton jiàn)."
  },
  "饺": {
    "pinyin": "jiǎo",
    "tone": 3,
    "definition": "Jiaozi, ravioli chinois (饺子)",
    "etymology": "Clé de la nourriture (饣) + 交 (jiāo, phonétique).",
    "mnemonic": "Le petit ravioli farci (饣) qu'on croque et qui fait plier la voix (3e ton jiǎo)."
  },
  "得": {
    "pinyin": "de",
    "tone": 5,
    "definition": "Particule après le verbe (说得对) ; (觉得 : trouver, penser)",
    "etymology": "Composé de 彳 (pas, marche) + 㝵 (旦 + 寸, main) : ce que la main saisit en chemin, d'où « obtenir ».",
    "mnemonic": "La main (寸) qui attrape ce qu'elle visait en marchant (彳), tout en douceur (ton neutre de dans 觉得)."
  },
  "可": {
    "pinyin": "kě",
    "tone": 3,
    "definition": "Pouvoir, approuver (可以 : pouvoir)",
    "etymology": "Composé de 口 (bouche) + 丂 (kǎo, phonétique) : la voix qui approuve.",
    "mnemonic": "La bouche (口) qui approuve d'un « oui ! » bref et pincé (3e ton kě)."
  },
  "以": {
    "pinyin": "yǐ",
    "tone": 3,
    "definition": "Avec, au moyen de (可以 : pouvoir)",
    "etymology": "Caractère ancien dont l'origine graphique précise est débattue.",
    "mnemonic": "La voix qui s'appuie et tient, comme un point d'appui (3e ton yǐ)."
  },
  "课": {
    "pinyin": "kè",
    "tone": 4,
    "definition": "Cours, leçon",
    "etymology": "Clé de la parole (讠) + 果 (guǒ, phonétique) : mettre à l'épreuve par la parole, d'où « leçon ».",
    "mnemonic": "La parole (讠) qui porte ses fruits (果) à chaque leçon (4e ton kè)."
  },
  "口": {
    "pinyin": "kǒu",
    "tone": 3,
    "definition": "Bouche ; (classificateur : personnes d'une famille)",
    "etymology": "Pictogramme d'une bouche ouverte.",
    "mnemonic": "Un carré ouvert : la bouche grande ouverte, la voix qui pique soudain (3e ton kǒu)."
  },
  "两": {
    "pinyin": "liǎng",
    "tone": 3,
    "definition": "Deux (devant un classificateur)",
    "etymology": "Pictogramme ancien d'un joug de chariot attelé de deux chevaux ; d'où le sens « deux », réservé aux comptages avec classificateur.",
    "mnemonic": "Deux jambages jumeaux sous un même toit : on dit liǎng devant un classificateur, jamais 二 (3e ton)."
  },
  "零": {
    "pinyin": "líng",
    "tone": 2,
    "definition": "Zéro (0)",
    "etymology": "雨 (pluie) + 令 (líng, phonétique) : des gouttes éparses qui tombent, d'où « fragmentaire », puis « zéro ».",
    "mnemonic": "Des gouttes de pluie (雨) qui tombent une à une jusqu'à zéro, sur un 2e ton qui s'élève (líng)."
  },
  "卖": {
    "pinyin": "mài",
    "tone": 4,
    "definition": "Vendre",
    "etymology": "Forme simplifiée : 十 au-dessus de 买 (acheter) — l'opération inverse d'acheter.",
    "mnemonic": "On empile la marchandise (十) sur ce qu'on achète (买) et on fait l'inverse : vendre (4e ton mài qui claque)."
  },
  "忙": {
    "pinyin": "máng",
    "tone": 2,
    "definition": "Occupé ; être occupé",
    "etymology": "Clé du cœur (忄) + 亡 (wáng, phonétique et « perdu ») : le cœur trop occupé qui s'en va.",
    "mnemonic": "Ton cœur (忄) s'en va (亡) tellement tu es occupé (2e ton máng qui monte)."
  },
  "事": {
    "pinyin": "shì",
    "tone": 4,
    "definition": "Affaire, chose (à faire)",
    "etymology": "Pictogramme ancien d'une main tenant un objet confié (une tâche à accomplir) ; l'analyse des composants est débattue, à retenir comme un bloc.",
    "mnemonic": "Un bloc dense d'encre : « quelque chose à faire » qui pique soudain (4e ton shì)."
  },
  "妹": {
    "pinyin": "mèi",
    "tone": 4,
    "definition": "Petite sœur",
    "etymology": "Clé de la femme (女) + 未 (wèi, phonétique) : la fille pas encore grande, la cadette.",
    "mnemonic": "Une fille (女) qui n'est pas encore (未) grande : la petite sœur (4e ton mèi)."
  },
  "条": {
    "pinyin": "tiáo",
    "tone": 2,
    "definition": "Long brin ; (classificateur : objets fins et longs)",
    "etymology": "Forme simplifiée : 夂 + 木 (arbre), évocation des longues branches d'un arbre, d'où « brin, tige ».",
    "mnemonic": "Un long rameau qui pend de l'arbre (木) : les nouilles 面条儿 (2e ton tiáo)."
  },
  "男": {
    "pinyin": "nán",
    "tone": 2,
    "definition": "Masculin, homme",
    "etymology": "田 (champ) + 力 (force) : la force au champ, l'homme.",
    "mnemonic": "La force (力) au champ (田) : l'homme au travail (2e ton nán qui monte)."
  },
  "您": {
    "pinyin": "nín",
    "tone": 2,
    "definition": "Vous (forme de politesse)",
    "etymology": "你 (tu) + 心 (cœur) : le « tu » dit avec le cœur, la politesse.",
    "mnemonic": "Tu (你) avec un cœur (心) en dessous : vous, avec respect (2e ton nín)."
  },
  "牛": {
    "pinyin": "niú",
    "tone": 2,
    "definition": "Bœuf, vache",
    "etymology": "Pictogramme d'une tête de bovin vue de face : les cornes en haut, les oreilles de chaque côté.",
    "mnemonic": "Deux cornes fièrement dressées : la vache qui mugit (2e ton niú qui monte)."
  },
  "奶": {
    "pinyin": "nǎi",
    "tone": 3,
    "definition": "Lait",
    "etymology": "Clé de la femme (女) + 乃 (nǎi, phonétique) : le lait maternel, d'où le lait.",
    "mnemonic": "La femme (女) + 乃 : le lait qu'on boit le matin avec la voix qui pique (3e ton nǎi)."
  },
  "士": {
    "pinyin": "shì",
    "tone": 4,
    "definition": "Personne de valeur ; (dans 女士 : madame)",
    "etymology": "Pictogramme ancien d'une hache d'apparat ou d'un personnage debout ; l'analyse précise est débattue.",
    "mnemonic": "Une silhouette droite et digne : la dame (女士), le lettré (4e ton shì)."
  },
  "便": {
    "pinyin": "pián",
    "tone": 2,
    "definition": "Bon marché (dans 便宜)",
    "etymology": "Clé de la personne (亻) + 更 (gèng, phonétique) : le confort de la personne.",
    "mnemonic": "Dans 便宜 (pas cher), il se lit pián (2e ton) ; ailleurs il dit le plus souvent biàn."
  },
  "宜": {
    "pinyin": "yi",
    "tone": 5,
    "definition": "Bon marché (dans 便宜)",
    "etymology": "Caractère composé de 宀 (toit) + 且 ; l'analyse précise est débattue.",
    "mnemonic": "Sous le toit (宀), tout est approprié — ici caché dans 便宜 avec un ton neutre (yi)."
  },
  "床": {
    "pinyin": "chuáng",
    "tone": 2,
    "definition": "Lit",
    "etymology": "广 (abri) + 木 (bois) : un meuble en bois à l'abri, le lit.",
    "mnemonic": "Du bois (木) sous un toit (广) : le lit qu'on quitte pour 起床 (2e ton chuáng)."
  },
  "千": {
    "pinyin": "qiān",
    "tone": 1,
    "definition": "Mille (1 000)",
    "etymology": "Pictogramme ancien d'une personne dont un trait marque la jambe, emprunté pour « mille » ; l'analyse exacte est débattue.",
    "mnemonic": "Un 一 posé sur une traverse penchée : mille pas de plus après cent (1er ton qiān tout plat)."
  },
  "问": {
    "pinyin": "wèn",
    "tone": 4,
    "definition": "Demander",
    "etymology": "门 (porte) + 口 (bouche) : une bouche qui frappe à la porte pour demander.",
    "mnemonic": "Une bouche (口) qui frappe à la porte (门) pour poser une question (4e ton wèn)."
  },
  "日": {
    "pinyin": "rì",
    "tone": 4,
    "definition": "Jour ; soleil",
    "etymology": "Pictogramme du soleil : un cercle avec un trait central.",
    "mnemonic": "Un carré traversé d'un trait : le soleil qui pique d'un coup (4e ton rì)."
  },
  "班": {
    "pinyin": "bān",
    "tone": 1,
    "definition": "Poste, service (dans 上班 : aller au travail)",
    "etymology": "Deux morceaux de jade (王) séparés par un couteau : « découper, partager », d'où « équipe, service de travail ».",
    "mnemonic": "Un couteau partage deux jades (王…王) : l'équipe qui prend son poste (1er ton bān)."
  },
  "手": {
    "pinyin": "shǒu",
    "tone": 3,
    "definition": "Main",
    "etymology": "Pictogramme d'une main avec ses doigts.",
    "mnemonic": "Cinq doigts dessinés d'un trait : la main qui fouille (3e ton shǒu)."
  },
  "它": {
    "pinyin": "tā",
    "tone": 1,
    "definition": "Il, elle (pour un animal ou une chose)",
    "etymology": "Pictogramme ancien d'un serpent (d'où 蛇), ensuite emprunté comme pronom.",
    "mnemonic": "Comme 他/她 (même 1er ton tā), mais pour le chat ou la chose."
  },
  "外": {
    "pinyin": "wài",
    "tone": 4,
    "definition": "Dehors, extérieur",
    "etymology": "夕 (soir) + 卜 (divination) : selon l'analyse traditionnelle, la divination du soir, faite au-dehors.",
    "mnemonic": "Divination (卜) au soir (夕), dehors sous les étoiles (4e ton wài)."
  },
  "晚": {
    "pinyin": "wǎn",
    "tone": 3,
    "definition": "Tard ; soir",
    "etymology": "日 (soleil) + 免 (miǎn, phonétique) : le soleil qui se retire, tard.",
    "mnemonic": "Le soleil (日) qui s'en va (免) : il est tard, le soir arrive (3e ton wǎn)."
  },
  "题": {
    "pinyin": "tí",
    "tone": 2,
    "definition": "Sujet ; (dans 问题 : question, problème)",
    "etymology": "是 (shì, phonétique) + 页 (tête) : à l'origine le front, d'où « sujet, question ».",
    "mnemonic": "Le sujet posé sur la tête (页) : la question qui tourne dans l'esprit (2e ton tí)."
  },
  "新": {
    "pinyin": "xīn",
    "tone": 1,
    "definition": "Nouveau, neuf",
    "etymology": "亲 (qīn, phonétique) + 斤 (hache) : ce qui vient d'être coupé, neuf.",
    "mnemonic": "Du bois tout juste taillé à la hache (斤) : tout neuf (1er ton xīn tout haut)."
  },
  "休": {
    "pinyin": "xiū",
    "tone": 1,
    "definition": "Se reposer (dans 休息)",
    "etymology": "Une personne (亻) appuyée contre un arbre (木) : se poser, souffler.",
    "mnemonic": "Une personne (亻) qui s'appuie sur un arbre (木) : une pause bien méritée (1er ton xiū)."
  },
  "息": {
    "pinyin": "xi",
    "tone": 5,
    "definition": "Respirer ; se reposer (dans 休息)",
    "etymology": "自 (nez) + 心 (cœur) : le souffle qui passe du nez au cœur, respirer, puis se reposer.",
    "mnemonic": "Le souffle du nez (自) qui apaise le cœur (心) : un petit repos tout léger (ton neutre xi)."
  },
  "雪": {
    "pinyin": "xuě",
    "tone": 3,
    "definition": "Neige",
    "etymology": "雨 (pluie) + 彐, trace du phonétique ancien 羽 (yǔ) : la pluie figée en flocons.",
    "mnemonic": "La pluie (雨) qui se fige en flocons blancs, la voix qui descend puis remonte (3e ton xuě)."
  },
  "也": {
    "pinyin": "yě",
    "tone": 3,
    "definition": "Aussi",
    "etymology": "Pictogramme ancien dont l'origine est débattue ; le caractère est un emprunt phonétique pour yě.",
    "mnemonic": "Lui aussi est étudiant (他也是学生) : 也 balance doucement en 3e ton (yě)."
  },
  "元": {
    "pinyin": "yuán",
    "tone": 2,
    "definition": "Yuan (unité monétaire)",
    "etymology": "Pictogramme d'une personne (儿) dont la tête est soulignée par 二 : « tête », d'où « premier » et l'unité monétaire.",
    "mnemonic": "Deux traits (二) au-dessus d'un homme (儿) : la tête, le premier yuan en poche (2e ton yuán)."
  },
  "早": {
    "pinyin": "zǎo",
    "tone": 3,
    "definition": "Tôt ; matin",
    "etymology": "日 (soleil) au-dessus d'une traverse : le soleil qui commence à monter, tôt le matin.",
    "mnemonic": "Le soleil (日) qui pointe sur la traverse (十) : « 你早 », bonjour de bonne heure (3e ton zǎo)."
  },
  "找": {
    "pinyin": "zhǎo",
    "tone": 3,
    "definition": "Chercher",
    "etymology": "Caractère composé de 扌 (main) + 戈 ; l'origine précise est débattue.",
    "mnemonic": "La main (扌) qui fouille partout jusqu'à l'arme (戈) : chercher (3e ton zhǎo)."
  },
  "真": {
    "pinyin": "zhēn",
    "tone": 1,
    "definition": "Vraiment ; vrai",
    "etymology": "Forme traditionnelle : 匕 + 目 + 乚 + 八 ; l'analyse traditionnelle (« l'être accompli ») est débattue.",
    "mnemonic": "Vraiment, c'est vrai : un ton 1 bien haut et franc (zhēn)."
  },
  "正": {
    "pinyin": "zhèng",
    "tone": 4,
    "definition": "Exactement ; (dans 正在 : être en train de)",
    "etymology": "一 (ligne) + 止 (pied) : un pas qui s'arrête droit sur la ligne, « droit, exact ».",
    "mnemonic": "Un pied (止) bien arrêté sur la ligne (一) : 正在, en train de, pile maintenant (4e ton zhèng)."
  },
  "只": {
    "pinyin": "zhī",
    "tone": 1,
    "definition": "(Classificateur : animaux, une des deux parties d'une paire)",
    "etymology": "Classificateur issu de 隻 : 隹 (oiseau) + 又 (main) — un seul oiseau dans la main.",
    "mnemonic": "Une seule bête dans la main : 一只猫 (1er ton zhī)."
  },
  "知": {
    "pinyin": "zhī",
    "tone": 1,
    "definition": "Savoir (dans 知道)",
    "etymology": "矢 (flèche) + 口 (bouche) : parler vite et juste comme une flèche, d'où « connaître ».",
    "mnemonic": "La bouche (口) qui parle droit comme une flèche (矢) : je sais (1er ton zhī)."
  },
  "道": {
    "pinyin": "dào",
    "tone": 4,
    "definition": "Chemin ; (dans 知道 : savoir)",
    "etymology": "辶 (marche) + 首 (tête) : le chemin par où passe la tête, d'où « voie, savoir ».",
    "mnemonic": "La tête (首) qui avance (辶) sur le chemin de la connaissance (4e ton dào)."
  },
  "文": {
    "pinyin": "wén",
    "tone": 2,
    "definition": "Écriture, langue (dans 中文)",
    "etymology": "Pictogramme d'un buste humain orné de motifs tatoués : les dessins, d'où « écriture ».",
    "mnemonic": "Des motifs gravés sur la poitrine : les premiers signes de l'écriture (2e ton wén)."
  }
};
