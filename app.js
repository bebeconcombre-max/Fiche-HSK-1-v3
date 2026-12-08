(() => {
const SEARCH_DEBOUNCE_MS = 150;

const CONFIG = {
  level: 'HSK1',
  storageKey: 'hsk1_learned_v1',
};
const STORAGE_KEY = CONFIG.storageKey;
const STROKE_CANVAS_SIZE = 172;
const TIAN_ZIGE_SIZE = 176;

const el = (id) => document.getElementById(id);

const DOM = Object.fromEntries(
  ['charModalBackdrop', 'storySection', 'strokeCounter', 'wordPopover', 'tabUnlearnedWords', 'tabAllWords', 'searchInput', 'modalCharTitle', 'charModalClose', 'catFilter', 'vocabularyContainer', 'unlearnedCountBadge', 'tianZigeBox', 'schemasGrid', 'progressText', 'progressBar', 'popZh', 'popTag', 'popPy', 'popFr', 'modalCharUsage', 'modalCharTone', 'modalCharPy', 'modalCharEtym', 'modalCharDef', 'emptyUnlearnedMsg', 'btnStoryTranslation', 'btnStoryPinyin', 'btnStepStroke', 'btnResetProgress', 'btnReplayStrokes', 'btnHidePinyin', 'btnHideMeaning']
    .map((id) => [id, el(id)])
);
const svgEl = (tag, attrs = {}) => {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};
const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

const categories = [
  {
    id: "pronoun",
    title: "1. Pronoms (Personnels, Démonstratifs & Interrogatifs)",
    range: "N° 1 à 15",
    cssClass: "cat-pronoun",
    logic: "🔗 <strong>Lien logique :</strong> En chinois, il n'y a pas de déclinaison (je/me/moi = <code>我</code>). Le pluriel des personnes s'obtient en ajoutant <code>们 (men)</code>. Les interrogatifs (8–15) se placent <strong>exactement à l'endroit de la réponse</strong> dans la phrase (pas d'inversion sujet-verbe).",
    subgroups: [
      {
        name: "Pronoms Personnels & Démonstratifs (1–7)",
        words: [
          { n: 1, zh: "我", py: "wǒ", fr: "je, me, moi", en: "I, me", tip: "Clé de la main (手) + hallebarde (戈)." },
          { n: 2, zh: "我们", py: "wǒmen", fr: "nous", en: "we, us (pl.)", tip: "我 (moi) + 们 (marque du pluriel humain)." },
          { n: 3, zh: "你", py: "nǐ", fr: "tu, te, toi", en: "you", tip: "Clé de l'homme debout (亻) à gauche." },
          { n: 4, zh: "他", py: "tā", fr: "il, lui", en: "he, him", tip: "Clé de l'homme (亻) + 也 (yě)." },
          { n: 5, zh: "她", py: "tā", fr: "elle", en: "she, her", tip: "Même prononciation que 他, mais clé de la femme (女)." },
          { n: 6, zh: "这 (这儿)", py: "zhè (zhèr)", fr: "ceci, ce / ici", en: "this (here)", tip: "Proche du locuteur. 添加 儿 (-r) = lieu (« ici »)." },
          { n: 7, zh: "那 (那儿)", py: "nà (nàr)", fr: "cela, ce / là-bas", en: "that (there)", tip: "Éloigné du locuteur. 添加 儿 (-r) = lieu (« là-bas »)." }
        ],
        examples: [
          "我: 我是中国人。(Wǒ shì Zhōngguórén. - Je suis Chinois.)",
          "我们: 我们是学生。(Wǒmen shì xuésheng. - Nous sommes étudiants.)",
          "你: 你好！(Nǐ hǎo! - Bonjour !)",
          "他: 他是医生。(Tā shì yīshēng. - Il est médecin.)",
          "她: 她是老师。(Tā shì lǎoshī. - Elle est professeure.)",
          "这: 这是一本书。(Zhè shì yī běn shū. - Ceci est un livre.)",
          "那: 那是学校。(Nà shì xuéxiào. - Ça, c'est l'école.)"
        ]
      },
      {
        name: "Pronoms Interrogatifs (8–15) — Jamais utilisés avec 吗 (ma) !",
        words: [
          { n: 8, zh: "哪", py: "nǎ", fr: "quel / lequel", en: "which", tip: "Attention au 3e ton (vs 那 nà 4e ton). Suivi d'un classificateur : 哪个." },
          { n: 9, zh: "哪儿", py: "nǎr", fr: "où", en: "where", tip: "哪 (quel) + 儿 (lieu) = quel endroit ?" },
          { n: 10, zh: "谁", py: "shéi", fr: "qui", en: "who", tip: "Clé de la parole (讠). Ex: 他是谁？(Qui est-il ?)" },
          { n: 11, zh: "什么", py: "shénme", fr: "quoi, quel (parfois pourquoi)", en: "what, why", tip: "Ex: 什么书？(Quel livre ?) / 你吃什么？(Tu manges quoi ?)" },
          { n: 12, zh: "多少", py: "duōshǎo", fr: "combien (quantité > 10 ou indéfinie)", en: "how many, how much", tip: "Littéralement « beaucoup-peu ». Classificateur facultatif." },
          { n: 13, zh: "几", py: "jǐ", fr: "combien (< 10) / quelques", en: "a few, how many", tip: "Exige un classificateur : 几个人？(Combien de personnes ?)" },
          { n: 14, zh: "怎么", py: "zěnme", fr: "comment (manière / cause)", en: "how", tip: "Se place AVANT le verbe : 怎么去？(Comment y aller ?)" },
          { n: 15, zh: "怎么样", py: "zěnmeyàng", fr: "comment est... / qu'en penses-tu ?", en: "how about", tip: "Se place en FIN de phrase pour demander un avis ou l'état." }
        ],
        examples: [
          "哪: 你是哪国人？ (Nǐ shì nǎ guórén? - De quel pays es-tu ?)",
          "哪儿: 你去哪儿？ (Nǐ qù nǎr? - Où vas-tu ?)",
          "谁: 他是谁？ (Tā shì shéi? - C'est qui ?)",
          "什么: 你吃什么？ (Nǐ chī shénme? - Qu'manges-tu ?)",
          "多少: 多少钱？ (Duōshǎo qián? - Combien ça coûte ?)",
          "几: 你几岁？ (Nǐ jǐ suì? - Quel âge as-tu ?)",
          "怎么: 你怎么去学校？ (Nǐ zěnme qù xuéxiào? - Comment vas-tu à l'école ?)",
          "怎么样: 天气 怎么样？ (Tiānqì zěnmeyàng? - Quel temps fait-il ?)"
        ]
      }
    ]
  },
  {
    id: "number",
    title: "2. Nombres (1–10) & Classificateurs / Quantificateurs",
    range: "N° 16 à 30",
    cssClass: "cat-number",
    logic: "🔗 <strong>Lien logique :</strong> De 11 à 99, tout se construit par simple addition/multiplication logique : <code>11 = 十一 (10+1)</code>, <code>20 = 二十 (2×10)</code>, <code>25 = 二十五</code>. Entre un nombre (ou 这/那/哪) et un nom, un <strong>classificateur (26–30)</strong> est obligatoire : <code>Nombre + Classificateur + Nom</code>.",
    subgroups: [
      {
        name: "Nombres cardinaux (16–25)",
        words: [
          { n: 16, zh: "一", py: "yī", fr: "un (1)", en: "one", tip: "1 trait horizontal. (Restauré du PDF source)." },
          { n: 17, zh: "二", py: "èr", fr: "deux (2)", en: "two", tip: "2 traits horizontaux. Utilisé pour compter et les numéros." },
          { n: 18, zh: "三", py: "sān", fr: "trois (3)", en: "three", tip: "3 traits horizontaux." },
          { n: 19, zh: "四", py: "sì", fr: "quatre (4)", en: "four", tip: "Homophone proche de 死 (mort) -> chiffre évité." },
          { n: 20, zh: "五", py: "wǔ", fr: "cinq (5)", en: "five", tip: "Forme croisée évoquant les 5 éléments." },
          { n: 21, zh: "六", py: "liù", fr: "six (6)", en: "six", tip: "Chiffre porte-bonheur (fluidité)." },
          { n: 22, zh: "七", py: "qī", fr: "sept (7)", en: "seven", tip: "Ressemble à un 7 inversé." },
          { n: 23, zh: "八", py: "bā", fr: "huit (8)", en: "eight", tip: "Chiffre le plus chanceux (prospérité 发)." },
          { n: 24, zh: "九", py: "jiǔ", fr: "neuf (9)", en: "nine", tip: "Symbole de longévité impériale." },
          { n: 25, zh: "十", py: "shí", fr: "dix (10)", en: "ten", tip: "Une croix (+) représentant la dizaine complète." }
        ],
        examples: [
          "一: 我有一只猫。 (Wǒ yǒu yì zhī māo. - J'ai un chat.)",
          "二: 二月。 (Èr yuè. - Février.)",
          "三: 三本书。 (Sān běn shū. - Trois livres.)",
          "四: 四个人。 (Sì gè rén. - Quatre personnes.)",
          "五: 五岁。 (Wǔ suì. - Cinq ans.)",
          "六: 六点。 (Liù diǎn. - 6 heures.)",
          "七: 七月。 (Qī yuè. - Juillet.)",
          "八: 八点。 (Bā diǎn. - 8 heures.)",
          "九: 九月。 (Jiǔ yuè. - Septembre.)",
          "十: 十个人。 (Shí gè rén. - Dix personnes.)"
        ]
      },
      {
        name: "Classificateurs & Quantificateurs (26–30)",
        words: [
          { n: 26, zh: "个", py: "gè", fr: "classificateur général (objets, personnes)", en: "(for normal objects)", tip: "Le joker universel : 一个人 (une personne), 一个苹果 (une pomme)." },
          { n: 27, zh: "岁", py: "suì", fr: "an(s) (pour l'âge)", en: "(for age)", tip: "S'utilise directement sans verbe 是 : 我二十岁 (J'ai 20 ans)." },
          { n: 28, zh: "本", py: "běn", fr: "classificateur des livres / cahiers", en: "(for books)", tip: "Clé de l'arbre (木) + trait à la racine : 一本书 (un livre)." },
          { n: 29, zh: "些", py: "xiē", fr: "quelques, certains (pluriel indéfini)", en: "some", tip: "S'utilise avec 一 (一些 = quelques), 这 (这些 = ces), 那 (那些 = ceux-là)." },
          { n: 30, zh: "块", py: "kuài", fr: "morceau / unité monétaire (yuan à l'oral)", en: "piece, chunk", tip: "Ex: 三十块钱 (30 yuans) ou 一块蛋糕 (un morceau de gâteau)." }
        ],
        examples: [
          "个: 一个人 (yī gè rén - une personne)",
          "岁: 我二十岁 (wǒ èrshí suì - J'ai 20 ans)",
          "本: 这是一本书 (zhè shì yī běn shū - C'est un livre)",
          "些: 这些书 (zhèxiē shū - Ces livres)",
          "块: 十块钱 (shí kuài qián - 10 yuans)"
        ]
      }
    ]
  },
  {
    id: "adverb",
    title: "3. Adverbes, Conjonction, Préposition, Auxiliaires & Interjection",
    range: "N° 31 à 43",
    cssClass: "cat-adverb",
    logic: "🔗 <strong>Lien logique :</strong> Les adverbes (31–36) se placent <strong>toujours AVANT le verbe ou l'adjectif</strong>. Attention : en chinois, un adjectif attribut a besoin de <code>很 (hěn)</code> comme lien neutre (ex: <code>我很好</code> = je vais bien, et non « je suis très bien »).",
    subgroups: [
      {
        name: "Adverbes de négation, degré et totalité (31–36)",
        words: [
          { n: 31, zh: "不", py: "bù", fr: "ne... pas / non (présent, futur, habitude)", en: "no", tip: "Devient bú (2e ton) devant un 4e ton : 不是 (bú shì)." },
          { n: 32, zh: "没", py: "méi", fr: "ne... pas (pour 有 yǒu et actions passées)", en: "no", tip: "On dit toujours 没有 (méiyǒu), JAMAIS 不有 !" },
          { n: 33, zh: "很", py: "hěn", fr: "très / lien grammatical devant adjectif", en: "quite, very", tip: "他很高 = Il est grand (neutralise la comparaison)." },
          { n: 34, zh: "太", py: "tài", fr: "trop / extrêmement", en: "too", tip: "Souvent encadré avec 了 : 太太 / 太过了！(C'est génial !)" },
          { n: 35, zh: "都", py: "dōu", fr: "tous / tout (totalité)", en: "all", tip: "Se place toujours APRÈS le sujet pluriel et AVANT le verbe : 我们都是学生." },
          { n: 36, zh: "一点儿", py: "yīdiǎnr", fr: "un peu / un petit peu", en: "a little bit", tip: "Se place APRÈS un verbe ou un adjectif : 大一点儿 (un peu plus grand)." }
        ],
        examples: [
          "不: 我不是医生。 (Wǒ bú shì yīshēng. - Je ne suis pas médecin.)",
          "没: 我没有猫。 (Wǒ méiyǒu māo. - Je n'ai pas de chat.)",
          "很: 天气很好。 (Tiānqì hěn hǎo. - Le temps est beau.)",
          "太: 太好了！ (Tài hǎo le! - C'est super !)",
          "都: 我们都是中国人。 (Wǒmen dōu shì Zhōngguórén. - Nous sommes tous Chinois.)",
          "一点儿: 吃一点儿。 (Chī yīdiǎnr. - Manger un petit peu.)"
        ]
      },
      {
        name: "Mots de liaison, Auxiliaires & Interjection (37–43)",
        words: [
          { n: 37, zh: "和", py: "hé", fr: "et (relie uniquement deux noms/pronoms)", en: "and", tip: "⚠️ Ne relie JAMAIS deux verbes ou deux phrases !" },
          { n: 38, zh: "在", py: "zài", fr: "à, dans, en (préposition de lieu / être à)", en: "in, at", tip: "我在家 (Je suis à la maison) / 我在家吃饭 (Je mange à la maison)." },
          { n: 39, zh: "的", py: "de", fr: "particule de possession ou de détermination", en: "(auxiliary)", tip: "Possesseur + 的 + Possédé : 妈妈的衣服 (les vêtements de maman)." },
          { n: 40, zh: "了", py: "le", fr: "particule d'accomplissement / changement", en: "(auxiliary)", tip: "Indique une action terminée ou une nouvelle situation (下雨了 = il s'est mis à pleuvoir)." },
          { n: 41, zh: "吗", py: "ma", fr: "particule interrogative (question fermée)", en: "(auxiliary)", tip: "Transforme n'importe quelle affirmation en question oui/non en fin de phrase." },
          { n: 42, zh: "呢", py: "ne", fr: "particule de rebond (« et toi ? ») / localisation", en: "(auxiliary)", tip: "我很好，你呢？(Je vais bien, et toi ?) / 我的猫呢？(Où est mon chat ?)" },
          { n: 43, zh: "喂", py: "wèi", fr: "allô (au téléphone) / hé !", en: "hello", tip: "Mot d'ouverture standard pour décrocher le téléphone." }
        ],
        examples: [
          "和: 爸爸和妈妈 (bàba hé māma - Papa et maman)",
          "在: 我在学校 (wǒ zài xuéxiào - Je suis à l'école)",
          "的: 我的书 (wǒ de shū - Mon livre)",
          "了: 下雨了 (xiàyǔ le - Il pleut / Il s'est mis à pleuvoir)",
          "吗: 你是中国人吗？ (nǐ shì Zhōngguórén ma? - Es-tu Chinois ?)",
          "呢: 你呢？ (nǐ ne? - Et toi ?)",
          "喂: 喂，你好！ (wèi, nǐ hǎo! - Allô, bonjour !)"
        ]
      }
    ]
  },
  {
    id: "noun",
    title: "4. Noms (Organisés en 6 Familles Thématiques Logiques)",
    range: "N° 44 à 105",
    cssClass: "cat-noun",
    logic: "🔗 <strong>Lien logique :</strong> Les noms chinois sont invariables (pas de genre masculin/féminin, pas de pluriel). Repérez les <strong>radicaux/morphèmes récurrents</strong> : <code>天</code> (jour/ciel), <code>午</code> (midi), <code>电</code> (électricité : télé, ordi, cinéma), <code>学</code> (étudier : école, élève, camarade).",
    subgroups: [
      {
        name: "A. Lieux & Positions Spatiales (44–55)",
        words: [
          { n: 44, zh: "家", py: "jiā", fr: "maison, foyer, famille", en: "home", tip: "Un cochon (豕) sous un toit (宀) = la prospérité du foyer." },
          { n: 45, zh: "学校", py: "xuéxiào", fr: "école", en: "school", tip: "学 (étudier) + 校 (établissement)." },
          { n: 46, zh: "饭店", py: "fàndiàn", fr: "restaurant (ou hôtel)", en: "restaurant", tip: "饭 (repas/riz) + 店 (boutique/établissement)." },
          { n: 47, zh: "商店", py: "shāngdiàn", fr: "magasin, boutique", en: "store", tip: "商 (commerce) + 店 (boutique)." },
          { n: 48, zh: "医院", py: "yīyuàn", fr: "hôpital", en: "hospital", tip: "医 (médecine) + 院 (cour/institution)." },
          { n: 49, zh: "中国", py: "Zhōngguó", fr: "Chine", en: "China", tip: "中 (milieu/centre) + 国 (pays) = « Pays du Milieu »." },
          { n: 50, zh: "北京", py: "Běijīng", fr: "Pékin", en: "Beijing", tip: "北 (nord) + 京 (capitale) = « Capitale du Nord »." },
          { n: 51, zh: "上", py: "shàng", fr: "haut, sur, dessus (ou précédent)", en: "up", tip: "Trait pointant vers le haut. Ex: 上个月 (le mois dernier)." },
          { n: 52, zh: "下", py: "xià", fr: "bas, sous, dessous (ou suivant)", en: "down", tip: "Trait pointant vers le bas. Ex: 下个星期 (la semaine prochaine)." },
          { n: 53, zh: "前面", py: "qiánmiàn", fr: "devant, avant", en: "front", tip: "前 (avant) + 面 (face/côté)." },
          { n: 54, zh: "后面", py: "hòumiàn", fr: "derrière, arrière", en: "behind", tip: "后 (arrière) + 面 (face/côté)." },
          { n: 55, zh: "里面", py: "lǐmiàn", fr: "dedans, à l'intérieur", en: "inside", tip: "Note : le tableau PDF écrit 里 avec le pinyin lǐmiàn (里 ou 里面)." }
        ],
        examples: [
          "家: 我回家。 (Wǒ huí jiā. - Je rentre à la maison.)",
          "学校: 去学校。 (Qù xuéxiào. - Aller à l'école.)",
          "饭店: 在饭店吃饭。 (Zài fàndiàn chīfàn. - Manger au restaurant.)",
          "商店: 去商店买东西。 (Qù shāngdiàn mǎi dōngxi. - Aller au magasin faire des achats.)",
          "医院: 爸爸在医院。 (Bàba zài yīyuàn. - Papa est à l'hôpital.)",
          "中国: 我在中国。 (Wǒ zài Zhōngguó. - Je suis en Chine.)",
          "北京: 我住在北京。 (Wǒ zhù zài Běijīng. - J'habite à Pékin.)",
          "上: 桌子上面。 (Zhuōzi shàngmiàn. - Sur la table.)",
          "下: 椅子下面。 (Yǐzi xiàmiàn. - Sous la chaise.)",
          "前面: 饭店前面。 (Fàndiàn qiánmiàn. - Devant le restaurant.)",
          "后面: 椅子后面。 (Yǐzi hòumiàn. - Derrière la chaise.)",
          "里面: 里面有人。 (Lǐmiàn yǒu rén. - Il y a du monde à l'intérieur.)"
        ]
      },
      {
        name: "B. Repères Temporels & Calendrier (56–69)",
        words: [
          { n: 56, zh: "今天", py: "jīntiān", fr: "aujourd'hui", en: "today", tip: "今 (présent) + 天 (jour)." },
          { n: 57, zh: "明天", py: "míngtiān", fr: "demain", en: "tomorrow", tip: "明 (lumineux : soleil 日 + lune 月) + 天 (jour)." },
          { n: 58, zh: "昨天", py: "zuótiān", fr: "hier", en: "yesterday", tip: "昨 (passé) + 天 (jour)." },
          { n: 59, zh: "上午", py: "shàngwǔ", fr: "matin (avant midi)", en: "morning", tip: "上 (avant/haut) + 午 (midi)." },
          { n: 60, zh: "中午", py: "zhōngwǔ", fr: "midi", en: "noon", tip: "中 (milieu) + 午 (midi)." },
          { n: 61, zh: "下午", py: "xiàwǔ", fr: "après-midi", en: "afternoon", tip: "下 (après/bas) + 午 (midi)." },
          { n: 62, zh: "年", py: "nián", fr: "année, an", en: "year", tip: "S'énonce chiffre par chiffre : 二〇二六年." },
          { n: 63, zh: "月", py: "yuè", fr: "mois (et lune)", en: "month", tip: "Nombre + 月 = nom du mois (一月 = janvier, 十二月 = décembre)." },
          { n: 64, zh: "号", py: "hào", fr: "jour du mois / numéro", en: "number/date", tip: "Nombre + 号 = quantième du mois à l'oral (5号 = le 5)." },
          { n: 65, zh: "星期", py: "xīngqī", fr: "semaine", en: "week", tip: "星期 + 1 à 6 = lundi à samedi ; 星期天/日 = dimanche." },
          { n: 66, zh: "点", py: "diǎn", fr: "heure (pile)", en: "o'clock", tip: "三点 = 3 heures." },
          { n: 67, zh: "分钟", py: "fēnzhōng", fr: "minute (durée ou précision)", en: "minute", tip: "Ex: 三点十分(钟) = 3h10." },
          { n: 68, zh: "现在", py: "xiànzài", fr: "maintenant", en: "now", tip: "现在几点？(Quelle heure est-il maintenant ?)" },
          { n: 69, zh: "时候", py: "shíhou", fr: "moment, temps (quand)", en: "time", tip: "什么时候？(Quand ?) / ...的时候 (au moment où...)." }
        ],
        examples: [
          "今天: 今天星期三。 (Jīntiān xīngqīsān. - Aujourd'hui, c'est mercredi.)",
          "明天: 明天去学校。 (Míngtiān qù xuéxiào. - Demain, aller à l'école.)",
          "昨天: 昨天很冷。 (Zuótiān hěn lěng. - Hier il faisait froid.)",
          "上午: 上午八点。 (Shàngwǔ bā diǎn. - 8 heures du matin.)",
          "中午: 中午吃米饭。 (Zhōngwǔ chī mǐfàn. - Manger du riz à midi.)",
          "下午: 下午三点。 (Xiàwǔ sān diǎn. - 15 heures.)",
          "年: 二〇二六年。 (èr líng èr liù nián - Année 2026)",
          "月: 九月十号。 (Jiǔ yuè shí hào. - 10 septembre.)",
          "号: 十号。 (Shí hào. - Le 10.)",
          "星期: 星期三。 (Xīngqīsān. - Mercredi.)",
          "点: 三点。 (Sān diǎn. - 3 heures.)",
          "分钟: 十分。 (Shí fēn. - 10 minutes.)",
          "现在: 现在几点？ (Xiànzài jǐ diǎn? - Quelle heure est-il ?) ",
          "时候: 吃饭的时候。 (Chīfàn de shíhou. - Pendant le repas.)"
        ]
      },
      {
        name: "C. Famille, Métiers & Titres de civilité (70–80)",
        words: [
          { n: 70, zh: "爸爸", py: "bàba", fr: "papa, père", en: "father", tip: "Redoublement affectueux avec 2e syllabe au ton neutre." },
          { n: 71, zh: "妈妈", py: "māma", fr: "maman, mère", en: "mother", tip: "Clé de la femme (女) + phonétique 马 (mǎ)." },
          { n: 72, zh: "儿子", py: "érzi", fr: "fils", en: "son", tip: "儿 (enfant) + 子 (suffixe nominal)." },
          { n: 73, zh: "女儿", py: "nǚ'ér", fr: "fille (enfant)", en: "daughter", tip: "女 (femme) + 儿 (enfant)." },
          { n: 74, zh: "老师", py: "lǎoshī", fr: "professeur, enseignant", en: "teacher", tip: "老 (vénérable) + 师 (maître). Titre très respectueux." },
          { n: 75, zh: "学生", py: "xuésheng", fr: "étudiant, élève", en: "student", tip: "学 (étudier) + 生 (personne/vie)." },
          { n: 76, zh: "同学", py: "tóngxué", fr: "camarade de classe", en: "classmate", tip: "同 (même) + 学 (étude)." },
          { n: 77, zh: "朋友", py: "péngyou", fr: "ami(e)", en: "friend", tip: "好朋友 = bon ami." },
          { n: 78, zh: "医生", py: "yīshēng", fr: "médecin, docteur", en: "doctor", tip: "医 (médecine) + 生 (professionnel)." },
          { n: 79, zh: "先生", py: "xiānsheng", fr: "Monsieur (ou mari)", en: "sir", tip: "Nom de famille + 先生 : 王先生 (Monsieur Wang)." },
          { n: 80, zh: "小姐", py: "xiǎojiě", fr: "Mademoiselle", en: "Miss", tip: "Nom de famille + 小姐 : 李小姐 (Mademoiselle Li)." }
        ],
        examples: [
          "爸爸: 我爸爸是医生。 (Wǒ bàba shì yīshēng. - Mon père est médecin.)",
          "妈妈: 我妈妈是老师。 (Wǒ māma shì lǎoshī. - Ma mère est professeure.)",
          "儿子: 他是我的儿子。 (Tā shì wǒ de érzi. - C'est mon fils.)",
          "女儿: 她是我的女儿。 (Tā shì wǒ de nǚ'ér. - C'est ma fille.)",
          "老师: 老师好！ (Lǎoshī hǎo! - Bonjour professeur !)",
          "学生: 我们是学生。 (Wǒmen shì xuésheng. - Nous sommes étudiants.)",
          "同学: 我的新同学。 (Wǒ de tóngxué. - Mon camarade.)",
          "朋友: 他是我的好朋友。 (Tā shì wǒ de péngyou. - C'est mon ami.)",
          "医生: 医生在医院。 (Yīshēng zài yīyuàn. - Le médecin est à l'hôpital.)",
          "先生: 王先生。 (Wáng xiānsheng. - Monsieur Wang.)",
          "小姐: 李小姐。 (Lǐ xiǎojiě. - Mademoiselle Li.)"
        ]
      },
      {
        name: "D. Nourriture, Boissons & Objets du quotidien (81–89)",
        words: [
          { n: 81, zh: "衣服", py: "yīfu", fr: "vêtement(s)", en: "cloth", tip: "Classificateur : 一件衣服 (un vêtement)." },
          { n: 82, zh: "水", py: "shuǐ", fr: "eau", en: "water", tip: "Pictogramme d'un cours d'eau." },
          { n: 83, zh: "菜", py: "cài", fr: "plat cuisiné, légume", en: "dish", tip: "中国菜 = cuisine chinoise / plats chinois." },
          { n: 84, zh: "米饭", py: "mǐfàn", fr: "riz cuit", en: "rice", tip: "米 (grain de riz) + 饭 (repas)." },
          { n: 85, zh: "水果", py: "shuǐguǒ", fr: "fruit(s)", en: "fruit", tip: "水 (eau/juteux) + 果 (fruit)." },
          { n: 86, zh: "苹果", py: "píngguǒ", fr: "pomme", en: "apple", tip: "Clé de l'herbe/plante (艹) en haut." },
          { n: 87, zh: "茶", py: "chá", fr: "thé", en: "tea", tip: "喝茶 = boire du thé." },
          { n: 88, zh: "杯子", py: "bēizi", fr: "tasse, verre, gobelet", en: "cup", tip: "Clé du bois (木) + 子." },
          { n: 89, zh: "钱", py: "qián", fr: "argent (monnaie)", en: "money", tip: "Clé du métal/or (钅) à gauche. 多少钱？(Combien ça coûte ?)" }
        ],
        examples: [
          "衣服: 买衣服。 (Mǎi yīfu. - Acheter des vêtements.)",
          "水: 喝水。 (Hē shuǐ. - Boire de l'eau.)",
          "菜: 吃中国菜。 (Chī Zhōngguó cài. - Manger chinois.)",
          "米饭: 吃米饭。 (Chī mǐfàn. - Manger du riz.)",
          "水果: 吃水果。 (Chī shuǐguǒ. - Manger des fruits.)",
          "苹果: 喜欢吃苹果。 (Xǐhuan chī píngguǒ. - Aimer manger des pommes.)",
          "茶: 喝茶。 (Hē chá. - Boire du thé.)",
          "杯子: 桌子上有杯子。 (Zhuōzi shàng yǒu bēizi. - Il y a une tasse sur la table.)",
          "钱: 多少钱？ (Duōshǎo qián? - Combien ça coûte ?)"
        ]
      },
      {
        name: "E. Transports, Électronique, Météo & Animaux (90–97)",
        words: [
          { n: 90, zh: "飞机", py: "fēijī", fr: "avion", en: "airplane", tip: "飞 (voler) + 机 (machine)." },
          { n: 91, zh: "出租车", py: "chūzūchē", fr: "taxi", en: "taxi", tip: "出租 (louer) + 车 (véhicule)." },
          { n: 92, zh: "电视", py: "diànshì", fr: "télévision", en: "television", tip: "电 (électricité) + 视 (regarder)." },
          { n: 93, zh: "电脑", py: "diànnǎo", fr: "ordinateur", en: "computer", tip: "电 (électricité) + 脑 (cerveau) = « cerveau électrique »." },
          { n: 94, zh: "电影", py: "diànyǐng", fr: "film, cinéma", en: "movie", tip: "电 (électricité) + 影 (ombre/image)." },
          { n: 95, zh: "天气", py: "tiānqì", fr: "temps (météo)", en: "weather", tip: "天 (ciel) + 气 (air/souffle)." },
          { n: 96, zh: "猫", py: "māo", fr: "chat", en: "cat", tip: "Clé des animaux (犭) + phonétique 苗 (miáo ~ miaou !)." },
          { n: 97, zh: "狗", py: "gǒu", fr: "chien", en: "dog", tip: "Clé des animaux (犭) + 句." }
        ],
        examples: [
          "飞机: 坐飞机去北京。 (Zuò fēijī qù Běijīng. - Prendre l'avion pour aller à Pékin.)",
          "出租车: 坐出租车。 (Zuò chūzūchē. - Prendre le taxi.)",
          "电视: 看电视。 (Kàn diànshì. - Regarder la télévision.)",
          "电脑: 椅子后面有电脑。 (Yǐzi hòumiàn yǒu diànnǎo. - Il y a un ordinateur derrière la chaise.)",
          "电影: 看电影。 (Kàn diànyǐng. - Regarder un film.)",
          "天气: 今天天气很好。 (Jīntiān tiānqì hěn hǎo. - Le temps est magnifique aujourd'hui.)",
          "猫: 我有一只小猫。 (Wǒ yǒu yī zhī xiǎo māo. - J'ai un petit chat.)",
          "狗: 我有一只大狗。 (Wǒ yǒu yì zhī dà gǒu. - J'ai un grand chien.)"
        ]
      },
      {
        name: "F. Notions générales, Études & Mobilier (98–105)",
        words: [
          { n: 98, zh: "东西", py: "dōngxi", fr: "chose, objet, truc", en: "thing", tip: "东 (est) + 西 (ouest) = tout ce qui existe entre l'est et l'ouest." },
          { n: 99, zh: "人", py: "rén", fr: "personne, être humain", en: "person", tip: "Pictogramme d'un humain marchant sur deux jambes." },
          { n: 100, zh: "名字", py: "míngzi", fr: "nom, prénom", en: "name", tip: "你叫什么名字？(Comment t'appelles-tu ?)" },
          { n: 101, zh: "书", py: "shū", fr: "livre", en: "book", tip: "Classificateur : 本 (一本书)." },
          { n: 102, zh: "汉语", py: "Hànyǔ", fr: "langue chinoise (mandarin)", en: "Mandarin Chinese", tip: "汉 (ethnie Han) + 语 (langue)." },
          { n: 103, zh: "字", py: "zì", fr: "caractère chinois, mot écrit", en: "character", tip: "汉字 = caractère chinois. 写字 = écrire des caractères." },
          { n: 104, zh: "桌子", py: "zhuōzi", fr: "table, bureau", en: "desk", tip: "Clé du bois (木) en bas." },
          { n: 105, zh: "椅子", py: "yǐzi", fr: "chaise", en: "chair", tip: "Clé du bois (木) à gauche." }
        ],
        examples: [
          "东西: 买东西。 (Mǎi dōngxi. - Faire des achats.)",
          "人: 里面有很多人。 (Lǐmiàn yǒu hěn duō rén. - Il y a beaucoup de monde à l'intérieur.)",
          "名字: 我的名字叫王明。 (Wǒ de míngzi jiào Wáng Míng. - Je m'appelle Wang Ming.)",
          "书: 看三本书。 (Kàn sān běn shū. - Lire trois livres.)",
          "汉语: 学习汉语。 (Xuéxí Hànyǔ. - Étudier le chinois.)",
          "字: 写汉字。 (Xiě Hànzì. - Écrire des caractères chinois.)",
          "桌子: 桌子上面有杯子。 (Zhuōzi shàng yǒu bēizi. - Il y a une tasse sur la table.)",
          "椅子: 椅子后面。 (Yǐzi hòumiàn. - Derrière la chaise.)"
        ]
      }
    ]
  },
  {
    id: "verb",
    title: "5. Verbes & Expressions Verbales de Politesse",
    range: "N° 106 à 141",
    cssClass: "cat-verb",
    logic: "🔗 <strong>Lien logique :</strong> Aucune conjugaison en chinois ! Le verbe reste identique à toutes les personnes et à tous les temps. On exprime le temps par les repères temporels (56–69) ou la particule <code>了</code>. Notez la différence entre <code>会</code> (savoir-faire appris) et <code>能</code> (possibilité physique/permission).",
    subgroups: [
      {
        name: "A. Formules de politesse & Interaction sociale (106–111)",
        words: [
          { n: 106, zh: "谢谢", py: "xièxie", fr: "merci, remercier", en: "thank", tip: "Réponse associée : 不客气 (107)." },
          { n: 107, zh: "不客气", py: "bú kèqi", fr: "de rien, je vous en prie", en: "you are welcome", tip: "Littéralement : « ne soyez pas cérémonieux »." },
          { n: 108, zh: "再见", py: "zàijiàn", fr: "au revoir", en: "good-bye", tip: "再 (de nouveau) + 见 (voir) = « à se revoir »." },
          { n: 109, zh: "请", py: "qǐng", fr: "s'il vous plaît / inviter", en: "please", tip: "En tête de phrase pour politesse : 请坐 (Asseyez-vous svp)." },
          { n: 110, zh: "对不起", py: "duìbuqǐ", fr: "pardon, désolé", en: "sorry", tip: "Réponse associée : 没关系 (111)." },
          { n: 111, zh: "没关系", py: "méi guānxi", fr: "ce n'est pas grave, il n'y a pas de quoi", en: "It doesn't matter", tip: "Littéralement : « pas de conséquence/relation »." }
        ],
        examples: [
          "谢谢: 谢谢你！ (Xièxie nǐ! - Merci !)",
          "不客气: 不客气。 (Bú kèqi. - De rien.)",
          "再见: 老师，再见！ (Lǎoshī, zàijiàn! - Au revoir professeur !)",
          "请: 请坐。 (Qǐng zuò. - Asseyez-vous s'il vous plaît.)",
          "对不起: 对不起！ (Duìbuqǐ! - Désolé !)",
          "没关系: 没关系。 (Méi guānxi. - Ce n'est pas grave.)"
        ]
      },
      {
        name: "B. Verbes d'état, Perception & Communication (112–120)",
        words: [
          { n: 112, zh: "是", py: "shì", fr: "être (relie deux noms)", en: "be (am, is, are)", tip: "⚠️ Jamais devant un adjectif seul ! Ex: 我是老师 (Je suis prof)." },
          { n: 113, zh: "有", py: "yǒu", fr: "avoir, posséder / il y a", en: "have", tip: "Négation unique : 没有 (méiyǒu)." },
          { n: 114, zh: "看", py: "kàn", fr: "regarder, voir, lire (un livre/film)", en: "look", tip: "看书 (lire un livre), 看电影 (regarder un film)." },
          { n: 115, zh: "听", py: "tīng", fr: "écouter", en: "listen", tip: "Clé de la bouche (口) à gauche." },
          { n: 116, zh: "说", py: "shuō", fr: "parler, dire", en: "speak", tip: "Clé de la parole (讠). 说汉语 (parler chinois)." },
          { n: 117, zh: "读", py: "dú", fr: "lire (à voix haute / étudier)", en: "read", tip: "Clé de la parole (讠) + 卖." },
          { n: 118, zh: "写", py: "xiě", fr: "écrire", en: "write", tip: "写汉字 (écrire des caractères chinois)." },
          { n: 119, zh: "看见", py: "kànjiàn", fr: "voir, apercevoir (résultat visuel)", en: "see", tip: "看 (regarder) + 见 (percevoir) = action réussie." },
          { n: 120, zh: "叫", py: "jiào", fr: "s'appeler, appeler", en: "call", tip: "(Caractère restauré du PDF). 我叫... (Je m'appelle...)." }
        ],
        examples: [
          "是: 我是中国人。 (Wǒ shì Zhōngguórén. - Je suis Chinois.)",
          "有: 我有一只猫。 (Wǒ yǒu yī zhī māo. - J'ai un chat.)",
          "看: 看书。 (Kàn shū. - Lire un livre.)",
          "听: 听老师说话。 (Tīng lǎoshī shuōhuà. - Écouter le professeur parler.)",
          "说: 说汉语。 (Shuō Hànyǔ. - Parler chinois.)",
          "读: 读汉字。 (Dú Hànzì. - Lire des caractères.)",
          "写: 写字。 (Xiě zì. - Écrire des caractères.)",
          "看见: 我看见他。 (Wǒ kànjiàn tā. - Je l'ai aperçu.)",
          "叫: 我叫王明。 (Wǒ jiào Wáng Míng. - Je m'appelle Wang Ming.)"
        ]
      },
      {
        name: "C. Mouvement, Actions quotidiennes & Vie (121–135)",
        words: [
          { n: 121, zh: "来", py: "lái", fr: "venir (vers le locuteur)", en: "come", tip: "Opposé directionnel de 去 (123)." },
          { n: 122, zh: "回", py: "huí", fr: "rentrer, retourner", en: "return", tip: "(Caractère restauré du PDF). 回家 (rentrer à la maison)." },
          { n: 123, zh: "去", py: "qù", fr: "aller (s'éloigner du locuteur)", en: "go", tip: "去学校 (aller à l'école)." },
          { n: 124, zh: "吃", py: "chī", fr: "manger", en: "eat", tip: "Clé de la bouche (口). 吃饭 (manger / prendre un repas)." },
          { n: 125, zh: "喝", py: "hē", fr: "boire", en: "drink", tip: "Clé de la bouche (口). 喝水 (boire de l'eau)." },
          { n: 126, zh: "睡觉", py: "shuìjiào", fr: "dormir", en: "sleep", tip: "Verbe séparable (睡 = dormir + 觉 = sommeil)." },
          { n: 127, zh: "打电话", py: "dǎ diànhuà", fr: "téléphoner, passer un appel", en: "make phone call", tip: "打 (frapper/composer) + 电话 (téléphone)." },
          { n: 128, zh: "做", py: "zuò", fr: "faire, fabriquer", en: "do", tip: "做饭 (cuisiner), 做工作 (faire un travail)." },
          { n: 129, zh: "买", py: "mǎi", fr: "acheter", en: "buy", tip: "买东西 (faire des achats)." },
          { n: 130, zh: "开", py: "kāi", fr: "ouvrir / conduire / allumer", en: "open", tip: "开车 (conduire une voiture), 开门 (ouvrir la porte)." },
          { n: 131, zh: "坐", py: "zuò", fr: "s'asseoir / prendre (un transport)", en: "sit", tip: "Deux personnes (人) assises sur la terre (土). 坐飞机 (prendre l'avion)." },
          { n: 132, zh: "住", py: "zhù", fr: "habiter, résider", en: "live", tip: "我在家北京 (J'habite à Pékin)." },
          { n: 133, zh: "学习", py: "xuéxí", fr: "étudier, apprendre", en: "study", tip: "学习汉语 (étudier le chinois)." },
          { n: 134, zh: "工作", py: "gōngzuò", fr: "travailler (ou travail)", en: "work", tip: "À la fois verbe et nom : 在医院工作 (travailler à l'hôpital)." },
          { n: 135, zh: "下雨", py: "xiàyǔ", fr: "pleuvoir", en: "rain", tip: "下 (tomber) + 雨 (pluie)." }
        ],
        examples: [
          "来: 来北京。 (Lái Běijīng. - Venir à Pékin.)",
          "回: 回家。 (Huí jiā. - Rentrer à la maison.)",
          "去: 去学校。 (Qù xuéxiào. - Aller à l'école.)",
          "吃: 吃饭。 (Chīfàn. - Manger.)",
          "喝: 喝茶。 (Hē chá. - Boire du thé.)",
          "睡觉: 睡觉了。 (Shuìjiào le. - Aller dormir.)",
          "打电话: 打电话。 (Dǎ diànhuà. - Téléphoner.)",
          "做: 做饭。 (Zuòfàn. - Cuisiner.)",
          "买: 买东西。 (Mǎi dōngxi. - Faire des achats.)",
          "开: 开车。 (Kāichē. - Conduire.)",
          "坐: 坐飞机。 (Zuò fēijī. - Prendre l'avion.)",
          "住: 住在北京。 (Zhù zài Běijīng. - Habiter à Pékin.)",
          "学习: 学习汉语。 (Xuéxí Hànyǔ. - Étudier le chinois.)",
          "工作: 在医院工作。 (Zài yīyuàn gōngzuò. - Travailler à l'hôpital.)",
          "下雨: 下雨了。 (Xiàyǔ le. - Il pleut.)"
        ]
      },
      {
        name: "D. Sentiments, Volonté & Verbes modaux (136–141)",
        words: [
          { n: 136, zh: "爱", py: "ài", fr: "aimer (amour fort, affection)", en: "love", tip: "我爱你 (Je t'aime)." },
          { n: 137, zh: "喜欢", py: "xǐhuan", fr: "aimer bien, apprécier", en: "love, like", tip: "Moins fort que 爱, pour les goûts : 喜欢吃苹果." },
          { n: 138, zh: "想", py: "xiǎng", fr: "vouloir, avoir envie de / penser", en: "want", tip: "我想喝茶 (J'aimerais boire du thé)." },
          { n: 139, zh: "认识", py: "rènshi", fr: "connaître (quelqu'un), faire connaissance", en: "know", tip: "认识你很高兴 (Enchanté de te connaître)." },
          { n: 140, zh: "会", py: "huì", fr: "savoir (compétence acquise) / futur probable", en: "can", tip: "我会说汉语 (Je sais parler chinois)." },
          { n: 141, zh: "能", py: "néng", fr: "pouvoir (capacité physique ou permission)", en: "can, be able to", tip: "我能坐这儿吗？(Puis-je m'asseoir ici ?)" }
        ],
        examples: [
          "爱: 我爱爸爸。 (Wǒ ài bàba. - J'aime mon père.)",
          "喜欢: 喜欢吃苹果。 (Xǐhuan chī píngguǒ. - Aimer manger des pommes.)",
          "想: 我想喝水。 (Wǒ xiǎng hē shuǐ. - Je veux boire de l'eau.)",
          "认识: 认识你很高兴。 (Rènshi nǐ hěn gāoxìng. - Enchanté de te connaître.)",
          "会: 我会说汉语。 (Wǒ huì shuō Hànyǔ. - Je sais parler chinois.)",
          "能: 我能去。 (Wǒ néng qù. - Je peux y aller.)"
        ]
      }
    ]
  },
  {
    id: "adj",
    title: "6. Adjectifs Qualificatifs (Par Paires d'Antonymes)",
    range: "N° 142 à 150",
    cssClass: "cat-adj",
    logic: "🔗 <strong>Lien logique :</strong> En chinois, les adjectifs fonctionnent comme des <strong>verbes d'état</strong> : ils ne prennent jamais <code>是</code>, mais s'accompagnent de <code>很</code> (très/neutre), <code>不</code> (négation) ou <code>太...了</code> (trop). Apprenez-les par paires opposées !",
    subgroups: [
      {
        name: "Les 9 Adjectifs du HSK 1 (142–150)",
        words: [
          { n: 142, zh: "好", py: "hǎo", fr: "bon, bien", en: "good", tip: "Clé de la femme (女) + enfant (子) = le bonheur/le bien." },
          { n: 143, zh: "大", py: "dà", fr: "grand", en: "big", tip: "Une personne (人) les bras grands ouverts. Antonyme : 小 (144)." },
          { n: 144, zh: "小", py: "xiǎo", fr: "petit", en: "small", tip: "Antonyme de 大 (143)." },
          { n: 145, zh: "多", py: "duō", fr: "nombreux, beaucoup", en: "many, much", tip: "Antonyme de 少 (146)." },
          { n: 146, zh: "少", py: "shǎo", fr: "peu nombreux, peu", en: "few, little", tip: "Antonyme de 多 (145)." },
          { n: 147, zh: "冷", py: "lěng", fr: "froid", en: "cold", tip: "Clé de la glace (冫) à gauche ! (Corrigé vs PDF)." },
          { n: 148, zh: "热", py: "rè", fr: "chaud", en: "hot", tip: "Clé des 4 gouttes de feu (灬) en bas ! (Corrigé vs PDF)." },
          { n: 149, zh: "高兴", py: "gāoxìng", fr: "content, heureux, joyeux", en: "happy", tip: "高 (haut) + 兴 (enthousiasme)." },
          { n: 150, zh: "漂亮", py: "piàoliang", fr: "joli, beau", en: "beautiful", tip: "Très utilisé pour les personnes, vêtements et lieux." }
        ],
        examples: [
          "好: 天气很好。 (Tiānqì hěn hǎo. - Le temps est beau.)",
          "大: 我有一只大狗。 (Wǒ yǒu yì zhī dà gǒu. - J'ai un grand chien.)",
          "小: 小猫。 (Xiǎo māo. - Un petit chat.)",
          "多: 里面人很多。 (Lǐmiàn rén hěn duō. - Il y a beaucoup de monde à l'intérieur.)",
          "少: 里面人很少。 (Lǐmiàn rén hěn shǎo. - Il y a peu de monde à l'intérieur.)",
          "冷: 昨天很冷。 (Zuótiān hěn lěng. - Hier il faisait froid.)",
          "热: 今天很热。 (Jīntiān hěn rè. - Aujourd'hui il fait chaud.)",
          "高兴: 我很高兴。 (Wǒ hěn gāoxìng. - Je suis très heureux.)",
          "漂亮: 衣服很漂亮。 (Yīfu hěn piàoliang. - Les vêtements sont très jolis.)"
        ]
      }
    ]
  }
];

const HSK_WORDS_COUNT = categories.reduce(
  (sum, cat) => sum + cat.subgroups.reduce((acc, sg) => acc + sg.words.length, 0),
  0
);

const loadLearnedIds = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(stored) ? stored.filter(Number.isInteger) : [];
  } catch {
    return [];
  }
};

const saveLearnedIds = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...learnedSet]));
  } catch (err) {
    console.warn('Sauvegarde de la progression impossible', err);
  }
};

const clearLearnedIds = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.warn('Effacement de la progression impossible', err);
  }
};

let learnedSet = new Set(loadLearnedIds());

document.title = 'Fiche de Révision Intelligente — ' + CONFIG.level + ' (' + HSK_WORDS_COUNT + ' Mots Complets)';
let storyLexiconReady = false;
let currentStatusTab = 'all';
let currentWriter = null;
let currentCharData = null;
let currentStepIndex = 0;
let lastFocusedElement = null;


function detectTone(syllable) {
  if (/[āēīōūǖĀĒĪŌŪǕ]/.test(syllable)) return 1;
  if (/[áéíóúǘÁÉÍÓÚǗ]/.test(syllable)) return 2;
  if (/[ǎěǐǒǔǚǍĚǏǑǓǙ]/.test(syllable)) return 3;
  if (/[àèìòùǜÀÈÌÒÙǛ]/.test(syllable)) return 4;
  return 5; // neutral tone
}

function splitPinyinSyllables(pyClean) {
  const explicitMap = {
    "women": ["wǒ", "men"],
    "wǒmen": ["wǒ", "men"],
    "zhè (zhèr)": ["zhè", "zhèr"],
    "nà (nàr)": ["nà", "nàr"],
    "nǎr": ["nǎr"],
    "shénme": ["shén", "me"],
    "duōshǎo": ["duō", "shǎo"],
    "zěnme": ["zěn", "me"],
    "zěnmeyàng": ["zěn", "me", "yàng"],
    "yīdiǎnr": ["yī", "diǎnr"],
    "xuéxiào": ["xué", "xiào"],
    "fàndiàn": ["fàn", "diàn"],
    "shāngdiàn": ["shāng", "diàn"],
    "yīyuàn": ["yī", "yuàn"],
    "Zhōngguó": ["Zhōng", "guó"],
    "Běijīng": ["Běi", "jīng"],
    "qiánmiàn": ["qián", "miàn"],
    "hòumiàn": ["hòu", "miàn"],
    "lǐmiàn": ["lǐ", "miàn"],
    "jīntiān": ["jīn", "tiān"],
    "míngtiān": ["míng", "tiān"],
    "zuótiān": ["zuó", "tiān"],
    "shàngwǔ": ["shàng", "wǔ"],
    "zhōngwǔ": ["zhōng", "wǔ"],
    "xiàwǔ": ["xià", "wǔ"],
    "xīngqī": ["xīng", "qī"],
    "fēnzhōng": ["fēn", "zhōng"],
    "xiànzài": ["xiàn", "zài"],
    "shíhou": ["shí", "hou"],
    "bàba": ["bà", "ba"],
    "māma": ["mā", "ma"],
    "érzi": ["ér", "zi"],
    "nǚ'ér": ["nǚ", "ér"],
    "lǎoshī": ["lǎo", "shī"],
    "xuésheng": ["xué", "sheng"],
    "tóngxué": ["tóng", "xué"],
    "péngyou": ["péng", "you"],
    "yīshēng": ["yī", "shēng"],
    "xiānsheng": ["xiān", "sheng"],
    "xiǎojiě": ["xiǎo", "jiě"],
    "yīfu": ["yī", "fu"],
    "mǐfàn": ["mǐ", "fàn"],
    "shuǐguǒ": ["shuǐ", "guǒ"],
    "píngguǒ": ["píng", "guǒ"],
    "bēizi": ["bēi", "zi"],
    "fēijī": ["fēi", "jī"],
    "chūzūchē": ["chū", "zū", "chē"],
    "diànshì": ["diàn", "shì"],
    "diànnǎo": ["diàn", "nǎo"],
    "diànyǐng": ["diàn", "yǐng"],
    "tiānqì": ["tiān", "qì"],
    "dōngxi": ["dōng", "xi"],
    "míngzi": ["míng", "zi"],
    "Hànyǔ": ["Hàn", "yǔ"],
    "zhuōzi": ["zhuō", "zi"],
    "yǐzi": ["yǐ", "zi"],
    "xièxie": ["xiè", "xie"],
    "bú kèqi": ["bú", "kè", "qi"],
    "zàijiàn": ["zài", "jiàn"],
    "duìbuqǐ": ["duì", "bu", "qǐ"],
    "méi guānxi": ["méi", "guān", "xi"],
    "kànjiàn": ["kàn", "jiàn"],
    "shuìjiào": ["shuì", "jiào"],
    "dǎ diànhuà": ["dǎ", "diàn", "huà"],
    "xuéxí": ["xué", "xí"],
    "gōngzuò": ["gōng", "zuò"],
    "xiàyǔ": ["xià", "yǔ"],
    "xǐhuan": ["xǐ", "huan"],
    "rènshi": ["rèn", "shi"],
    "gāoxìng": ["gāo", "xìng"],
    "piàoliang": ["piào", "liang"]
  };
  if (explicitMap[pyClean]) return explicitMap[pyClean];
  return pyClean.split(/\s+/);
}

function formatHanziWithTones(zh, py) {
  const syllables = splitPinyinSyllables(py);
  let sylIdx = 0;
  const toneSpan = (ch, tone) => `<span class="tone-char vocab-char tone-${tone}" title="Cliquer pour voir le tracé et l'étymologie" data-char="${ch}">${ch}</span>`;
  return Array.from(zh).map(ch => {
    if (!/[\u4e00-\u9fff]/.test(ch)) return ch;
    if (ch === '儿' && sylIdx > 0 && syllables[sylIdx - 1]?.endsWith('r')) {
      return toneSpan(ch, detectTone(syllables[sylIdx - 1]));
    }
    const syl = syllables[sylIdx] || syllables[syllables.length - 1] || '';
    sylIdx++;
    return toneSpan(ch, detectTone(syl));
  }).join('');
}

function renderVocabulary() {
  const container = DOM.vocabularyContainer;
  const containerFrag = document.createDocumentFragment();
  const cardTemplate = document.getElementById('word-card-template');

  const buildWordCard = (w, isLearned) => {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    card.id = `card-${w.n}`;
    card.dataset.search = `${w.n} ${w.zh} ${w.py} ${w.fr} ${w.en}`.toLowerCase();
    card.classList.toggle('learned', isLearned);
    card.querySelector('.word-num').textContent = `N\u00b0 ${w.n}`;
    card.querySelector('.check-learned').checked = isLearned;
    card.querySelector('.hanzi').innerHTML = formatHanziWithTones(w.zh, w.py);
    card.querySelector('.pinyin').textContent = w.py;
    card.querySelector('.meaning').textContent = w.fr;
    card.querySelector('.meaning-en').textContent = `(${w.en})`;
    card.querySelector('.mnemonic').textContent = `\ud83d\udca1 ${w.tip}`;
    return card;
  };

  categories.forEach(cat => {
    const section = document.createElement('section');
    section.className = `category-section ${cat.cssClass}`;
    section.dataset.cat = cat.id;

    const totalInCat = cat.subgroups.reduce((acc, sg) => acc + sg.words.length, 0);
    section.innerHTML = `
      <div class="category-header">
        <h2>${escHtml(cat.title)}</h2>
        <span class="badge-count">${escHtml(cat.range)} (${totalInCat} mots)</span>
      </div>
      <div class="logic-note">${cat.logic}</div>
    `;

    cat.subgroups.forEach(sg => {
      const allSgLearned = sg.words.length > 0 && sg.words.every(w => learnedSet.has(w.n));

      const wrapper = document.createElement('div');
      wrapper.className = 'sub-group-wrapper';
      wrapper.dataset.subgroupName = sg.name;
      if (currentStatusTab === 'unlearned' && allSgLearned) wrapper.style.display = 'none';

      const title = document.createElement('div');
      title.className = 'sub-group-title';
      title.textContent = sg.name;
      wrapper.appendChild(title);

      const grid = document.createElement('ul');
      grid.className = 'words-grid';
      sg.words.forEach(w => grid.appendChild(buildWordCard(w, learnedSet.has(w.n))));
      wrapper.appendChild(grid);

      if (sg.examples) wrapper.appendChild(buildExamplesBox(sg));

      section.appendChild(wrapper);
    });

    containerFrag.appendChild(section);
  });

  container.replaceChildren(containerFrag);

  updateProgress();

  if (storyLexiconReady) tokenizeElements('.tokenize-zh');
}

function buildExamplesBox(sg) {
  const box = document.createElement('div');
  box.className = 'cat-examples-box';

  const heading = document.createElement('h3');
  heading.textContent = 'PHRASES D\u2019EXEMPLE \u270d\ufe0f:';

  const list = document.createElement('ul');
  sg.examples.forEach((ex, idx) => {
    const wordObj = sg.words[idx];
    const hskNum = wordObj ? wordObj.n : (idx + 1);
    const colonIdx = ex.indexOf(':');
    const rest = colonIdx !== -1 ? ex.slice(colonIdx + 1).trim() : ex;
    const parenIdx = rest.indexOf('(');
    const zhPart = parenIdx !== -1 ? rest.slice(0, parenIdx).trim() : rest;
    const transPart = parenIdx !== -1 ? rest.slice(parenIdx).trim() : '';

    const li = document.createElement('li');
    li.dataset.n = hskNum;
    li.dataset.search = ex.toLowerCase();

    const label = document.createElement('span');
    label.className = 'ex-num-label';
    label.textContent = `n\u00b0${hskNum} :`;
    li.appendChild(label);
    li.appendChild(document.createTextNode(' '));

    const zh = document.createElement('span');
    zh.className = 'ex-zh-bold tokenize-zh';
    zh.textContent = zhPart;
    li.appendChild(zh);

    if (transPart) li.appendChild(document.createTextNode(` ${transPart}`));
    list.appendChild(li);
  });

  box.appendChild(heading);
  box.appendChild(list);
  return box;
}

function hidePopover() {
  const pop = DOM.wordPopover;
  if (pop) pop.style.display = 'none';
}

function setStatusTab(tab) {
  currentStatusTab = tab;
  DOM.tabAllWords.classList.toggle('active', tab === 'all');
  DOM.tabUnlearnedWords.classList.toggle('active', tab === 'unlearned');

  // L'histoire est masquée en mode « À réviser » (display:none : le DOM n'est pas touché,
  // donc ses mots restent cliquables au retour sur « Tous »)
  const story = DOM.storySection;
  if (story) story.style.display = (tab === 'unlearned') ? 'none' : '';
  hidePopover();
  document.querySelectorAll('.story-word.active-word').forEach(s => s.classList.remove('active-word'));

  filterWords();
}

function toggleLearned(num, checked) {
  learnedSet[checked ? 'add' : 'delete'](num);
  el(`card-${num}`).classList.toggle('learned', checked);
  saveLearnedIds();
  updateProgress();

  // Pas de re-render complet (sinon les phrases d'exemple perdaient leurs mots cliquables) :
  // filterWords() suffit à masquer/afficher cartes et sous-parties.
  filterWords();
}

function updateProgress() {
  const progressWrap = document.getElementById('progressWrap');
  const count = learnedSet.size;
  const remaining = HSK_WORDS_COUNT - count;
  const pct = Math.round((count / HSK_WORDS_COUNT) * 100);
  DOM.progressBar.style.width = pct + '%';
  DOM.progressText.textContent = `Progression : ${count} / ${HSK_WORDS_COUNT} mots maîtrisés (${pct}%)`;
  const badge = DOM.unlearnedCountBadge;
  if (badge) badge.textContent = remaining;
  if (progressWrap) {
    progressWrap.setAttribute('aria-valuenow', String(count));
    progressWrap.setAttribute('aria-valuemax', String(HSK_WORDS_COUNT));
  }
}

function resetProgress() {
  if (confirm("Réinitialiser toutes vos cases cochées ?")) {
    learnedSet.clear();
    clearLearnedIds();
    renderVocabulary();
    filterWords();
  }
}

const BLUR_LABELS = {
  pinyin:  { on: '🔇 Pinyin',    off: '👂 Pinyin' },
  meaning: { on: '📕 Traduction', off: '📖 Traduction' }
};

const BLUR_KINDS = {
  'hide-pinyin':   'pinyin',
  'hide-meaning':  'meaning',
  'blur-story-py': 'pinyin',
  'blur-story-fr': 'meaning'
};

function toggleBlur(scopeEl, className, btn) {
  scopeEl.classList.toggle(className);
  btn.classList.toggle('active');
  const labels = BLUR_LABELS[BLUR_KINDS[className]];
  btn.innerHTML = btn.classList.contains('active') ? labels.on : labels.off;
}

function filterWords() {
  const query = DOM.searchInput.value.toLowerCase().trim();
  const selectedCat = DOM.catFilter.value;
  let totalVisibleCards = 0;

  // Pendant une recherche : on masque les schémas 1-3 et l'histoire de synthèse
  const schemas = DOM.schemasGrid;
  if (schemas) schemas.style.display = query ? 'none' : '';
  const storySec = DOM.storySection;
  if (storySec) storySec.style.display = (query || currentStatusTab === 'unlearned') ? 'none' : '';
  if (query) hidePopover();

  document.querySelectorAll('.category-section').forEach(sec => {
    const catMatch = (selectedCat === 'all' || sec.dataset.cat === selectedCat);
    if (!catMatch) {
      sec.style.display = 'none';
      return;
    }

    let visibleCardsInSec = 0;
    sec.querySelectorAll('.sub-group-wrapper').forEach(sgWrap => {
      let visibleCardsInSg = 0;
      let allSgLearned = true;

      const visibleNums = new Set();

      sgWrap.querySelectorAll('.word-card').forEach(card => {
        const text = card.getAttribute('data-search');
        const wordNum = parseInt(card.id.replace('card-', ''), 10);
        const isLearned = learnedSet.has(wordNum);

        if (!isLearned) {
          allSgLearned = false;
        }

        // Une fiche correspond uniquement si ses propres champs (n°, hanzi, pinyin, français, anglais) contiennent la recherche.
        const queryMatch = !query || text.includes(query);
        const statusMatch = (currentStatusTab === 'all') || (!isLearned);
        if (statusMatch && queryMatch) {
          visibleNums.add(wordNum);
          card.style.display = 'flex';
          visibleCardsInSg++;
          visibleCardsInSec++;
          totalVisibleCards++;
        } else {
          card.style.display = 'none';
        }
      });

      // Pendant une recherche, on ne garde que les phrases d'exemple des fiches affichées
      sgWrap.querySelectorAll('.cat-examples-box li').forEach(li => {
        const n = parseInt(li.getAttribute('data-n'), 10);
        li.style.display = (!query || visibleNums.has(n)) ? '' : 'none';
        li.classList.toggle('ex-hit', !!query && visibleNums.has(n) && (li.getAttribute('data-search') || '').includes(query));
      });
      const exBox = sgWrap.querySelector('.cat-examples-box');
      if (exBox) exBox.style.display = (query && visibleCardsInSg === 0) ? 'none' : '';

      if (currentStatusTab === 'unlearned' && allSgLearned) {
        sgWrap.style.display = 'none';
      } else {
        sgWrap.style.display = (visibleCardsInSg > 0 || !query) ? 'block' : 'none';
      }
    });

    sec.style.display = visibleCardsInSec > 0 ? 'block' : 'none';
  });

  const emptyMsg = DOM.emptyUnlearnedMsg;
  if (emptyMsg) {
    emptyMsg.style.display = (currentStatusTab === 'unlearned' && totalVisibleCards === 0 && !query) ? 'block' : 'none';
  }
}

renderVocabulary();

// Lexique de l'histoire : dérivé du vocabulaire (source unique), complété par des overrides
// (mots composés, HSK 2, tags spécifiques) définis dans data/storyLexiconOverrides.js.
const buildStoryLexicon = () => {
  const derived = {};
  for (const cat of categories) {
    for (const sg of cat.subgroups) {
      for (const w of sg.words) {
        const zh = w.zh.replace(/\s*\(.*\)\s*/, '').trim();
        if (/^[一-鿿]+$/.test(zh) && !derived[zh]) {
          derived[zh] = { py: w.py, fr: w.fr, tag: `HSK 1 — N°${w.n}` };
        }
      }
    }
  }
  return Object.assign(derived, window.DATA.storyLexiconOverrides);
};

const storyLexicon = buildStoryLexicon();


// Clés de segmentation pré-triées UNE seule fois (du plus long au plus court) : évite
// de re-trier le lexique à chaque appel de tokenizeElements().
const TOKEN_KEYS = Object.keys(storyLexicon).sort((a, b) => b.length - a.length);

// Transforme le texte chinois des éléments ciblés en mots cliquables.
// Appelée au chargement (histoire + exemples) puis à chaque re-rendu des phrases d'exemple.
function tokenizeElements(selector) {
  document.querySelectorAll(selector).forEach(el => {
    const raw = el.textContent;
    const frag = document.createDocumentFragment();
    let i = 0;
    while (i < raw.length) {
      let matched = null;
      for (const k of TOKEN_KEYS) {
        if (raw.startsWith(k, i)) {
          matched = k;
          break;
        }
      }
      if (matched) {
        const isHsk2 = storyLexicon[matched].tag.includes("HSK 2");
        const span = document.createElement('span');
        span.className = `story-word${isHsk2 ? " hsk2-word" : ""}`;
        span.setAttribute('data-word', matched);
        span.textContent = matched;
        frag.appendChild(span);
        i += matched.length;
      } else {
        frag.appendChild(document.createTextNode(raw[i]));
        i++;
      }
    }
    el.replaceChildren(frag);
  });
}

function tokenizeStory() {
  tokenizeElements('.story-zh, .tokenize-zh');
  storyLexiconReady = true;

  // Écouteurs installés UNE seule fois (délégation sur document : valables pour les éléments recréés)
  const popover = DOM.wordPopover;
  let activeSpan = null;
  const closePopover = () => {
    popover.style.display = 'none';
    if (activeSpan) {
      activeSpan.classList.remove('active-word');
      activeSpan = null;
    }
  };

  document.addEventListener('click', (e) => {
    const target = e.target.closest('.story-word');
    if (target) {
      e.stopPropagation();
      const word = target.getAttribute('data-word');
      const info = storyLexicon[word];
      if (!info) return;

      if (activeSpan) activeSpan.classList.remove('active-word');
      if (activeSpan === target && popover.style.display === 'block') {
        popover.style.display = 'none';
        activeSpan = null;
        return;
      }

      activeSpan = target;
      target.classList.add('active-word');

      DOM.popZh.textContent = word;
      DOM.popPy.textContent = info.py;
      DOM.popFr.textContent = info.fr;
      DOM.popTag.textContent = info.tag;

      popover.style.display = 'block';
      const rect = target.getBoundingClientRect();
      const popRect = popover.getBoundingClientRect();

      let left = rect.left + (rect.width / 2) - (popRect.width / 2);
      left = Math.max(10, Math.min(left, window.innerWidth - popRect.width - 10));

      let top = rect.top - popRect.height - 8;
      if (top < 10) {
        top = rect.bottom + 8;
      }

      popover.style.left = left + 'px';
      popover.style.top = top + 'px';
    } else if (!e.target.closest('.word-popover')) {
      closePopover();
    }
  });

  window.addEventListener('scroll', () => {
    if (popover.style.display === 'block') closePopover();
  }, { passive: true });
}

tokenizeStory();


let hanziWriterLoaded = false;
(function loadHanziWriter() {
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5/dist/hanzi-writer.min.js';
  s.async = true;
  s.onload = () => { hanziWriterLoaded = true; };
  document.head.appendChild(s);
})();

const toneInfoMap = {
  1: { label: "1er ton (ā) — Haut & Plat", curve: "━━━━━ (Voix haute, stable et prolongée)" },
  2: { label: "2e ton (á) — Montant", curve: "╱ (Monte comme une question « Hein ? »)" },
  3: { label: "3e ton (ǎ) — Bas & Creusé", curve: "╲╱ (Descend grave puis remonte)" },
  4: { label: "4e ton (à) — Descendant sec", curve: "╲ (Chute nette et énergique vers le bas)" },
  5: { label: "5e ton (a) — Neutre / Léger", curve: "• (Court, doux et sans appui)" }
};

function getWordsUsingChar(ch) {
  const matches = categories
    .flatMap(cat => cat.subgroups)
    .flatMap(sg => sg.words)
    .filter(w => w.zh.includes(ch))
    .map(w => `<strong>${w.zh}</strong> (${w.py} : ${w.fr})`);
  return matches.slice(0, 4).join(' • ');
}

function renderCalligraphicTianZige(ch) {
  const box = DOM.tianZigeBox;
  const counter = DOM.strokeCounter;
  box.innerHTML = '';
  currentWriter = null;
  currentCharData = null;
  currentStepIndex = 0;

  const mid = TIAN_ZIGE_SIZE / 2;
  const gridSvg = svgEl('svg', { viewBox: `0 0 ${TIAN_ZIGE_SIZE} ${TIAN_ZIGE_SIZE}`, width: STROKE_CANVAS_SIZE, height: STROKE_CANVAS_SIZE });
  gridSvg.style.position = 'absolute';
  gridSvg.style.inset = '0';
  gridSvg.style.pointerEvents = 'none';
  gridSvg.innerHTML = `
    <line x1="${mid}" y1="0" x2="${mid}" y2="${TIAN_ZIGE_SIZE}" stroke="#fca5a5" stroke-width="1.2" stroke-dasharray="4,4"/>
    <line x1="0" y1="${mid}" x2="${TIAN_ZIGE_SIZE}" y2="${mid}" stroke="#fca5a5" stroke-width="1.2" stroke-dasharray="4,4"/>
    <line x1="0" y1="0" x2="${TIAN_ZIGE_SIZE}" y2="${TIAN_ZIGE_SIZE}" stroke="#fecaca" stroke-width="1" stroke-dasharray="3,4"/>
    <line x1="${TIAN_ZIGE_SIZE}" y1="0" x2="0" y2="${TIAN_ZIGE_SIZE}" stroke="#fecaca" stroke-width="1" stroke-dasharray="3,4"/>
  `;
  box.appendChild(gridSvg);

  const targetDiv = document.createElement('div');
  targetDiv.id = 'hanziWriterTarget';
  targetDiv.style.width = `${STROKE_CANVAS_SIZE}px`;
  targetDiv.style.height = `${STROKE_CANVAS_SIZE}px`;
  targetDiv.style.position = 'relative';
  targetDiv.style.zIndex = '2';
  box.appendChild(targetDiv);

  if (window.HanziWriter) {
    HanziWriter.loadCharacterData(ch).then(charData => {
      currentCharData = charData;
      currentStepIndex = charData.strokes.length;
      counter.textContent = `${charData.strokes.length} trait(s) calligraphique(s) • Pleins & déliés`;
      currentWriter = HanziWriter.create('hanziWriterTarget', ch, {
        width: STROKE_CANVAS_SIZE,
        height: STROKE_CANVAS_SIZE,
        padding: 10,
        showOutline: true,
        outlineColor: '#e2e8f0',
        strokeColor: '#0f172a',
        radicalColor: '#dc2626',
        strokeAnimationSpeed: 1.15,
        delayBetweenStrokes: 240
      });
      currentWriter.animateCharacter();
    }).catch(() => {
      renderFallbackCalligraphy(targetDiv, counter, ch);
    });
  } else {
    renderFallbackCalligraphy(targetDiv, counter, ch);
  }
}

function renderFallbackCalligraphy(targetDiv, counter, ch) {
  const glyphSize = Math.round(STROKE_CANVAS_SIZE * 0.73);
  targetDiv.innerHTML = `<div style="width:${STROKE_CANVAS_SIZE}px;height:${STROKE_CANVAS_SIZE}px;display:flex;align-items:center;justify-content:center;font-size:${glyphSize}px;font-family:'KaiTi','STKaiti','BiauKai','Noto Serif CJK SC',serif;color:#0f172a;line-height:1;">${ch}</div>`;
  counter.textContent = `Rendu calligraphique KaiTi (pleins & déliés)`;
}

function replayStrokes() {
  if (currentWriter && currentCharData) {
    currentStepIndex = currentCharData.strokes.length;
    DOM.strokeCounter.textContent = `Animation complète (${currentCharData.strokes.length} traits)`;
    currentWriter.animateCharacter();
  }
}

function stepStroke() {
  if (!currentCharData) return;
  const total = currentCharData.strokes.length;
  currentStepIndex = (currentStepIndex >= total) ? 1 : currentStepIndex + 1;

  const targetDiv = el('hanziWriterTarget');
  targetDiv.innerHTML = '';
  const svg = svgEl('svg', { viewBox: '0 0 1024 1024', width: STROKE_CANVAS_SIZE, height: STROKE_CANVAS_SIZE });
  const g = svgEl('g', { transform: 'scale(1, -1) translate(0, -900)' });

  currentCharData.strokes.forEach(d => g.appendChild(svgEl('path', { d, fill: '#e2e8f0' })));
  for (let i = 0; i < currentStepIndex; i++) {
    g.appendChild(svgEl('path', { d: currentCharData.strokes[i], fill: i === currentStepIndex - 1 ? '#dc2626' : '#0f172a' }));
  }
  svg.appendChild(g);

  for (let i = 0; i < currentStepIndex; i++) {
    const med = currentCharData.medians[i];
    if (!med || med.length === 0) continue;
    const [mx, my] = med[0];
    const sy = 900 - my;
    const active = i === currentStepIndex - 1;
    svg.appendChild(svgEl('circle', { cx: mx, cy: sy, r: '44', fill: active ? '#dc2626' : '#2563eb' }));
    const txt = svgEl('text', { x: mx, y: sy + 16, 'font-size': '46', 'font-weight': 'bold', 'text-anchor': 'middle', fill: '#ffffff' });
    txt.textContent = String(i + 1);
    svg.appendChild(txt);
  }

  targetDiv.appendChild(svg);
  DOM.strokeCounter.textContent = `Trait ${currentStepIndex} / ${total} (rouge = trait actif)`;
}

function openCharModal(ch) {
  try {
    const data = window.DATA.characters[ch];
    if (!data) {
      console.warn(`openCharModal : aucune donnée d'inspection pour le caractère « ${ch} »`);
      return;
    }
    const { pinyin, tone, definition, etymology } = data;
    const toneMeta = toneInfoMap[tone] || toneInfoMap[1];

    if (!DOM.charModalBackdrop || !DOM.modalCharTitle) {
      console.error('openCharModal : structure de la modale introuvable dans le DOM');
      return;
    }

    DOM.modalCharTitle.textContent = ch;
    DOM.modalCharPy.textContent = pinyin;
    DOM.modalCharTone.textContent = toneMeta.label;
    DOM.modalCharDef.textContent = definition;
    DOM.modalCharEtym.textContent = etymology;

    const usages = getWordsUsingChar(ch);
    DOM.modalCharUsage.innerHTML = usages
      ? `📌 <strong>Mots HSK 1 utilisant « ${ch} » :</strong> ${usages}`
      : `📌 <strong>Caractère officiel HSK 1 :</strong> « ${ch} » (${pinyin})`;

    lastFocusedElement = document.activeElement;
    DOM.charModalBackdrop.classList.add('open');
    const closeBtn = DOM.charModalClose;
    if (closeBtn) closeBtn.focus();
    renderCalligraphicTianZige(ch);
  } catch (err) {
    console.error(`openCharModal : échec d'ouverture de la modale pour « ${ch} »`, err);
  }
}

function closeCharModal() {
  DOM.charModalBackdrop.classList.remove('open');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
  lastFocusedElement = null;
}

function bindEvents() {
  DOM.tabAllWords.addEventListener('click', () => setStatusTab('all'));
  DOM.tabUnlearnedWords.addEventListener('click', () => setStatusTab('unlearned'));
  DOM.searchInput.addEventListener('input', debounce(filterWords, SEARCH_DEBOUNCE_MS));
  DOM.catFilter.addEventListener('change', filterWords);
  DOM.btnHidePinyin.addEventListener('click', (e) => toggleBlur(document.body, 'hide-pinyin', e.currentTarget));
  DOM.btnHideMeaning.addEventListener('click', (e) => toggleBlur(document.body, 'hide-meaning', e.currentTarget));
  DOM.btnResetProgress.addEventListener('click', resetProgress);
  DOM.btnStoryPinyin.addEventListener('click', (e) => toggleBlur(DOM.storySection, 'blur-story-py', e.currentTarget));
  DOM.btnStoryTranslation.addEventListener('click', (e) => toggleBlur(DOM.storySection, 'blur-story-fr', e.currentTarget));

  DOM.charModalClose.addEventListener('click', closeCharModal);
  DOM.btnReplayStrokes.addEventListener('click', replayStrokes);
  DOM.btnStepStroke.addEventListener('click', stepStroke);
  DOM.charModalBackdrop.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeCharModal();
  });

  // Délégation : caractères cliquables + cases « appris » (survit aux re-rendus du conteneur)
  document.addEventListener('click', (e) => {
    const charSpan = e.target.closest('.vocab-char');
    if (charSpan && charSpan.dataset.char) openCharModal(charSpan.dataset.char);
  });
  document.addEventListener('change', (e) => {
    if (!e.target.classList.contains('check-learned')) return;
    const card = e.target.closest('.word-card');
    if (card) toggleLearned(parseInt(card.id.replace('card-', ''), 10), e.target.checked);
  });

  document.addEventListener('keydown', (e) => {
    const backdrop = DOM.charModalBackdrop;
    if (!backdrop.classList.contains('open')) return;
    if (e.key === 'Escape') {
      closeCharModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = backdrop.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

bindEvents();
})();
