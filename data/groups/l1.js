// Structure éditoriale du niveau 1. Les mots portent cat + sub ; aucune liste de mots ici.
// Jetons : {range} (nom de sous-groupe) = « (a–b) » calculé ; {w00107} = hanzi du mot ; {w00026-w00030} = « N° 26–30 ».
HSK.addGroups(1, [
 {
  "id": "pronoun",
  "level": 1,
  "title": "Pronoms (Personnels, Démonstratifs & Interrogatifs)",
  "logic": "🔗 <strong>Lien logique :</strong> En chinois, il n'y a pas de déclinaison (je/me/moi = <code>我</code>). Le pluriel des personnes s'obtient en ajoutant <code>们 (men)</code>. Les interrogatifs ({w00008-w00015}) se placent <strong>exactement à l'endroit de la réponse</strong> dans la phrase (pas d'inversion sujet-verbe).",
  "subgroups": [
   {
    "id": "pronoun-1",
    "name": "Pronoms Personnels & Démonstratifs {range}"
   },
   {
    "id": "pronoun-2",
    "name": "Pronoms Interrogatifs {range} — Jamais utilisés avec 吗 (ma) !"
   }
  ]
 },
 {
  "id": "number",
  "level": 1,
  "title": "Nombres (1–10) & Classificateurs / Quantificateurs",
  "logic": "🔗 <strong>Lien logique :</strong> De 11 à 99, tout se construit par simple addition/multiplication logique : <code>11 = 十一 (10+1)</code>, <code>20 = 二十 (2×10)</code>, <code>25 = 二十五</code>. Entre un nombre (ou 这/那/哪) et un nom, un <strong>classificateur ({w00026-w00030})</strong> est obligatoire : <code>Nombre + Classificateur + Nom</code>.",
  "subgroups": [
   {
    "id": "number-1",
    "name": "Nombres cardinaux {range}"
   },
   {
    "id": "number-2",
    "name": "Classificateurs & Quantificateurs {range}"
   }
  ]
 },
 {
  "id": "adverb",
  "level": 1,
  "title": "Adverbes, Conjonction, Préposition, Auxiliaires & Interjection",
  "logic": "🔗 <strong>Lien logique :</strong> Les adverbes ({w00031-w00036}) se placent <strong>toujours AVANT le verbe ou l'adjectif</strong>. Attention : en chinois, un adjectif attribut a besoin de <code>很 (hěn)</code> comme lien neutre (ex: <code>我很好</code> = je vais bien, et non « je suis très bien »).",
  "subgroups": [
   {
    "id": "adverb-1",
    "name": "Adverbes de négation, degré et totalité {range}"
   },
   {
    "id": "adverb-2",
    "name": "Mots de liaison, Auxiliaires & Interjection {range}"
   }
  ]
 },
 {
  "id": "noun",
  "level": 1,
  "title": "Noms (par familles thématiques)",
  "logic": "🔗 <strong>Lien logique :</strong> Les noms chinois sont invariables (pas de genre masculin/féminin, pas de pluriel). Repérez les <strong>radicaux/morphèmes récurrents</strong> : <code>天</code> (jour/ciel), <code>午</code> (midi), <code>电</code> (électricité : télé, ordi, cinéma), <code>学</code> (étudier : école, élève, camarade).",
  "subgroups": [
   {
    "id": "noun-1",
    "name": "A. Lieux & Positions Spatiales {range}"
   },
   {
    "id": "noun-2",
    "name": "B. Repères Temporels & Calendrier {range}"
   },
   {
    "id": "noun-3",
    "name": "C. Famille, Métiers & Titres de civilité {range}"
   },
   {
    "id": "noun-4",
    "name": "D. Nourriture, Boissons & Objets du quotidien {range}"
   },
   {
    "id": "noun-5",
    "name": "E. Transports, Électronique, Météo & Animaux {range}"
   },
   {
    "id": "noun-6",
    "name": "F. Notions générales, Études & Mobilier {range}"
   }
  ]
 },
 {
  "id": "verb",
  "level": 1,
  "title": "Verbes & Expressions Verbales de Politesse",
  "logic": "🔗 <strong>Lien logique :</strong> Aucune conjugaison en chinois ! Le verbe reste identique à toutes les personnes et à tous les temps. On exprime le temps par les repères temporels ({w00056-w00069}) ou la particule <code>了</code>. Notez la différence entre <code>会</code> (savoir-faire appris) et <code>能</code> (possibilité physique/permission).",
  "subgroups": [
   {
    "id": "verb-1",
    "name": "A. Formules de politesse & Interaction sociale {range}"
   },
   {
    "id": "verb-2",
    "name": "B. Verbes d'état, Perception & Communication {range}"
   },
   {
    "id": "verb-3",
    "name": "C. Mouvement, Actions quotidiennes & Vie {range}"
   },
   {
    "id": "verb-4",
    "name": "D. Sentiments, Volonté & Verbes modaux {range}"
   }
  ]
 },
 {
  "id": "adj",
  "level": 1,
  "title": "Adjectifs Qualificatifs (Par Paires d'Antonymes)",
  "logic": "🔗 <strong>Lien logique :</strong> En chinois, les adjectifs fonctionnent comme des <strong>verbes d'état</strong> : ils ne prennent jamais <code>是</code>, mais s'accompagnent de <code>很</code> (très/neutre), <code>不</code> (négation) ou <code>太...了</code> (trop). Apprenez-les par paires opposées !",
  "subgroups": [
   {
    "id": "adj-1",
    "name": "Adjectifs {range}"
   }
  ]
 }
]);
