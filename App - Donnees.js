// FasoPlast — données de démonstration partagées par les pages de l'application (Signalements, Interventions…).
// Chargé par le shell (helmet) ; chaque page a un repli synchrone si elle est ouverte seule.
window.FP_DATA = window.FP_DATA || (() => {
const TEAMS = [
  { n: "GIE Kènèya Saniya", a: 1, b: 9, tel: "70 00 00 01" },
  { n: "Association Sya Propre", a: 10, b: 17, tel: "70 00 00 02" },
  { n: "GIE Faso Djigui", a: 18, b: 25, tel: "70 00 00 03" },
  { n: "Coopérative Wassa", a: 26, b: 33, tel: "70 00 00 04" }
];
const ZONES = { z1: 0, z2: 1, z3: 2, z4: 3 };
const teamOf = s => TEAMS.findIndex(t => s >= t.a && s <= t.b);
const TYPES = ["Dépôt sauvage", "Bac qui déborde", "Caniveau bouché", "Déchets plastiques", "Autre"];
const TYW = [.34, .24, .18, .17, .07];
const CH = [["Appel", "call"], ["SMS", "sms"], ["WhatsApp", "chat"], ["Site web", "language"], ["Guichet", "person"]];
const CHW = [.31, .27, .29, .13];
const NCH = [0, 1, 2, 4];
const QTY = ["Petit", "Moyen", "Grand"];
const QTYL = ["Petit (un ou deux sacs)", "Moyen (une brouette)", "Grand (un camion)"];
const COND = ["Récent", "Ancien (plus d'une semaine)", "En décomposition", "Brûlé ou en feu", "Dispersé par le vent ou l'eau"];
const PLACES = ["devant le marché", "près de l'école primaire", "au carrefour principal", "près de la gare routière", "derrière le centre de santé", "au rond-point", "près du terrain de football", "devant la mosquée", "le long du caniveau principal", "à côté de la station-service"];
const NAMES = ["Mariam OUÉDRAOGO", "Seydou SANOU", "Aminata KONATÉ", "Boureima TRAORÉ", "Fatoumata BARRO", "Ousmane DIALLO", "Salimata OUATTARA", "Karim SOMÉ", "Awa KABORÉ", "Drissa COULIBALY", "Rasmata ZONGO", "Adama SAWADOGO"];
const DESC = [
  ["Un tas d'ordures a été déposé pendant la nuit, ça commence à sentir.", "Des gens viennent jeter leurs ordures ici depuis plusieurs jours.", "Sacs et gravats déposés au bord de la voie, les enfants passent à côté."],
  ["Le bac est plein et les déchets tombent par terre tout autour.", "Le bac n'a pas été vidé depuis la semaine dernière.", "Les animaux fouillent autour du bac qui déborde."],
  ["Le caniveau est bouché par les sachets, l'eau stagne.", "Avec la pluie l'eau ne passe plus, le caniveau est rempli de déchets.", "Odeurs fortes, le caniveau est plein de boue et de plastiques."],
  ["Beaucoup de sachets plastiques accrochés partout, le vent les disperse.", "Bouteilles et sachets d'eau jetés en grande quantité.", "Les plastiques s'accumulent au bord de l'eau."],
  ["Des déchets sont brûlés chaque soir, la fumée entre dans les maisons.", "Pneus et ordures abandonnés derrière le mur.", "Ferraille et carcasse déposées sur la voie."]
];
const REJECT = ["Hors de la commune", "Déjà traité", "Photo ou description insuffisante", "Pas un problème de déchets", "Signalement abusif", "Autre motif"];
const STEPS = ["Nouveau", "Vérifié", "Affecté", "En cours", "Traité"];
const OPEN_ST = ["Nouveau", "Vérifié", "Affecté", "En cours"];
const STC = { "Nouveau": ["#f7ece5", "#a14a26", "#f7ece5"], "Vérifié": ["#fff", "#2f5a3c", "rgba(47,90,60,0.4)"], "Affecté": ["#fff", "#7d6216", "rgba(125,98,22,0.45)"], "En cours": ["#f5efdc", "#7d6216", "#f5efdc"], "Traité": ["#e6ecd6", "#2f5a3c", "#e6ecd6"], "Rejeté": ["#eef1e6", "#5d6b60", "#eef1e6"], "Fusionné": ["#eef1e6", "#5d6b60", "#eef1e6"] };
const HOT = { 1: 1.7, 3: 1.2, 5: 1.3, 9: 1.6, 14: 1.9, 17: 1.1, 22: 2.4, 25: 1.5, 30: 1.1 };
const W = s => HOT[s] || (0.55 + (s * 7 % 5) * 0.07);
const NOW = new Date(2026, 11, 8, 10, 20).getTime(), H = 36e5;
const MO = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const DY = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const hm = d => d.getHours() + " h " + String(d.getMinutes()).padStart(2, "0");
const fDate = ts => { const d = new Date(ts); return d.getDate() + " " + MO[d.getMonth()] + " · " + hm(d); };
const fDay = ts => { const d = new Date(ts); return DY[d.getDay()] + " " + d.getDate() + " " + MO[d.getMonth()] + " à " + hm(d); };
const dayDiff = ts => { const a = new Date(NOW), b = new Date(ts); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); return Math.round((b - a) / 864e5); };
const fShort = ts => { const k = dayDiff(ts), d = new Date(ts); return (k === 0 ? "aujourd'hui" : k === 1 ? "demain" : d.getDate() + " " + MO[d.getMonth()]) + " " + hm(d); };
const rel = h => h < 1 / 60 ? "à l'instant" : h < 1 ? "il y a " + Math.round(h * 60) + " min" : h < 24 ? "il y a " + Math.round(h) + " h" : fDate(NOW - h * H);
const dur = h => h < 1 ? Math.max(1, Math.round(h * 60)) + " min" : Math.round(h) + " h";
const norm = x => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const ini = n => n.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pickW = (r, ws) => { let x = r() * ws.reduce((a, b) => a + b, 0); for (let i = 0; i < ws.length; i++) { x -= ws[i]; if (x <= 0) return i; } return ws.length - 1; };
const hash = str => { let h = 7; for (const c of str) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
const secPos = s => { const ang = s * 2.39996, rad = 0.0098 * Math.sqrt(s - 0.6); return [11.178 + rad * Math.sin(ang), -4.296 + rad * Math.cos(ang) * 1.02]; };
const distM = (a, b) => Math.round(Math.hypot((a.lat - b.lat) * 110540, (a.lng - b.lng) * 111320 * Math.cos(a.lat * Math.PI / 180)));
const fDist = m => m < 1000 ? m + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km";

const BASE = (() => {
  const r = rng(4242);
  const F = [
    { c: "FP-2519", ty: 0, s: 22, pl: "devant l'école", age: 0.07, st: "Nouveau", urgent: true, ch: 2, ph: 2, qty: 2, cond: 0, anon: false },
    { c: "FP-2521", ty: 0, s: 22, pl: "rue de l'école", age: 0.15, st: "Nouveau", dup: "FP-2519", ch: 1, ph: 0, anon: false },
    { c: "FP-2512", ty: 1, s: 14, pl: "marché du secteur", age: 3.2, st: "Nouveau", ch: 0, ph: 0, anon: false },
    { c: "FP-2498", ty: 2, s: 5, pl: "avenue de la Nation", age: 20, st: "En cours", ch: 3, ph: 1 },
    { c: "FP-2481", ty: 2, s: 22, pl: "près du marché", age: 30, st: "En cours", ch: 2, ph: 2 },
    { c: "FP-2477", ty: 3, s: 9, pl: "berges du Houet", age: 52, st: "En cours", ch: 0, ph: 0, anon: false },
    { c: "FP-2463", ty: 0, s: 25, pl: "carrefour de Colma", age: 26, st: "Traité", ch: 2, ph: 2, td: 22, anon: false }
  ];
  const PLAN = [["Nouveau", 9, 0.3, 10], ["Vérifié", 6, 1.5, 20], ["Affecté", 8, 5, 40], ["En cours", 13, 8, 70], ["Traité", 38, 24, 720], ["Rejeté", 5, 24, 480], ["Fusionné", 4, 24, 360]];
  const secW = Array.from({ length: 33 }, (_, i) => W(i + 1)), gen = [];
  PLAN.forEach(([st, n, a, b]) => { for (let i = 0; i < n; i++) gen.push({ st, s: 1 + pickW(r, secW), ty: pickW(r, TYW), pl: PLACES[Math.floor(r() * PLACES.length)], age: a + (b - a) * Math.pow(r(), 1.4), ch: pickW(r, CHW), urgent: OPEN_ST.includes(st) && r() < 0.09 }); });
  Object.assign(gen[0], { s: 14, ty: 1, pl: "marché du secteur", age: 1.4, ch: 1, dup: "FP-2512", urgent: false });
  gen.sort((x, y) => x.age - y.age);
  const taken = new Set(F.map(f => f.c)); let n = 2518;
  gen.forEach(o => { while (taken.has("FP-" + n)) n--; o.c = "FP-" + n; taken.add(o.c); n -= 1 + Math.floor(r() * 3); });
  const all = [...F, ...gen];
  all.forEach(o => {
    const q = rng(hash(o.c));
    if (o.anon === undefined) o.anon = q() < 0.33;
    o.name = NAMES[Math.floor(q() * NAMES.length)];
    o.tel = "7" + Math.floor(q() * 10) + " " + [0, 0, 0].map(() => String(Math.floor(q() * 100)).padStart(2, "0")).join(" ");
    if (o.ph === undefined) o.ph = o.ch === 2 || o.ch === 3 ? 1 + Math.floor(q() * 2.99) : q() < 0.25 ? 1 : 0;
    if (o.qty === undefined) o.qty = Math.floor(q() * 3);
    if (o.cond === undefined) o.cond = pickW(q, [.4, .25, .2, .08, .07]);
    o.desc = DESC[o.ty][Math.floor(q() * 3)];
    o.team = ["Affecté", "En cours", "Traité"].includes(o.st) ? teamOf(o.s) : null;
    const [la, ln] = secPos(o.s); o.lat = la + (q() - 0.5) * 0.006; o.lng = ln + (q() - 0.5) * 0.006;
    if (o.st === "Affecté") { const tom = q() < 0.6, d = new Date(NOW); if (tom) d.setDate(d.getDate() + 1); d.setHours(tom ? [7, 8, 9, 10, 14, 15][Math.floor(q() * 6)] : [14, 15, 16][Math.floor(q() * 3)], q() < 0.5 ? 0 : 30, 0, 0); o.iv = d.getTime(); }
    if (o.st === "Traité" && o.td === undefined) o.td = Math.min(o.age * 0.8, 5 + q() * 48);
    if (o.st === "Rejeté") o.rej = REJECT[Math.floor(q() * 5)];
  });
  const by = Object.fromEntries(all.map(o => [o.c, o]));
  Object.assign(by["FP-2521"], { lat: by["FP-2519"].lat + 0.00022, lng: by["FP-2519"].lng + 0.0002 });
  const g0 = gen.find(o => o.dup === "FP-2512"); g0.lat = by["FP-2512"].lat - 0.0003; g0.lng = by["FP-2512"].lng + 0.00025;
  all.filter(o => o.st === "Fusionné").forEach(o => {
    const t = all.find(x => x !== o && x.s === o.s && x.st !== "Fusionné" && x.age > o.age) || all.find(x => x.st === "Traité" && x.age > o.age);
    o.into = t.c; o.ty = t.ty; o.lat = t.lat + 0.0002; o.lng = t.lng - 0.0002;
  });
  return all;
})();
const BY = Object.fromEntries(BASE.map(o => [o.c, o]));

  return { TEAMS, ZONES, teamOf, TYPES, TYW, CH, CHW, NCH, QTY, QTYL, COND, PLACES, NAMES, DESC, REJECT, STEPS, OPEN_ST, STC, HOT, W, NOW, H, MO, DY, hm, fDate, fDay, dayDiff, fShort, rel, dur, norm, ini, rng, pickW, hash, secPos, distM, fDist, BASE, BY };
})();
