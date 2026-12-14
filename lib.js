(function (root) {
  "use strict";
  // Illustrative feeding maths (NOT veterinary advice): RER = 70 * kg^0.75, daily kcal = RER * life-stage factor.
  var FACTORS = { puppy: 2.0, adult_neutered: 1.6, adult_active: 2.0, senior: 1.4, weight_loss: 1.0 };
  var ACTIVITY = { low: 0.9, normal: 1.0, high: 1.15 };
  var KCAL_PER_KG = 1500; // fictional recipe energy density: 1.5 kcal per gram
  var PRICE_PER_KG = { INR: 620, AUD: 17 };
  var COST_PER_KG = { INR: 330, AUD: 8.5 };
  var PLANS = { weekly: { label: "Every week", days: 7, discount: 0.15 }, fortnightly: { label: "Every 2 weeks", days: 14, discount: 0.12 }, monthly: { label: "Every 4 weeks", days: 28, discount: 0.08 } };
  var MIN_MARGIN = 0.4; // discount never takes gross margin under 40%
  function rer(kg) { return 70 * Math.pow(kg, 0.75); }
  function validate(i) {
    var e = [];
    if (!(i.weightKg >= 1 && i.weightKg <= 90)) e.push("Weight must be between 1 and 90 kg.");
    if (!FACTORS[i.stage]) e.push("Pick a life stage.");
    if (!ACTIVITY[i.activity]) e.push("Pick an activity level.");
    if (!PRICE_PER_KG[i.currency]) e.push("Pick a currency.");
    return e;
  }
  function portion(i) {
    var errs = validate(i); if (errs.length) return { errors: errs };
    var kcal = rer(i.weightKg) * FACTORS[i.stage] * ACTIVITY[i.activity];
    var grams = kcal / KCAL_PER_KG * 1000;
    return { errors: [], kcal: Math.round(kcal), gramsPerDay: Math.round(grams), mealsPerDay: i.stage === "puppy" ? 3 : 2 };
  }
    function quote(i, planKey) {
    var p = portion(i); if (p.errors.length) return p;
    var plan = PLANS[planKey]; if (!plan) return { errors: ["Unknown plan."] };
    var kg = p.gramsPerDay * plan.days / 1000;
    var list = kg * PRICE_PER_KG[i.currency];
    var cap = Math.max(0, 1 - COST_PER_KG[i.currency] / (PRICE_PER_KG[i.currency] * (1 - MIN_MARGIN)));
    var disc = Math.min(plan.discount, cap);
    var price = list * (1 - disc);
    var cost = kg * COST_PER_KG[i.currency];
    return { errors: [], kcal: p.kcal, gramsPerDay: p.gramsPerDay, mealsPerDay: p.mealsPerDay, kgPerBox: round(kg, 2), listPrice: round(list, 2), discount: round(disc, 3), discountCapped: disc < plan.discount, price: round(price, 2), perDay: round(price / plan.days, 2), margin: round((price - cost) / price, 3) };
  }
  function round(n, d) { var f = Math.pow(10, d); return Math.round(n * f) / f; }
  function leadScore(l) {
    var s = 0;
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(l.email || "")) s += 30;
    if (l.weightKg >= 1) s += 15;
    if (l.plan === "weekly") s += 25; else if (l.plan === "fortnightly") s += 20; else if (l.plan === "monthly") s += 10;
    if (l.utm && l.utm.utm_source) s += 10;
    if (l.consent) s += 20;
    return Math.min(100, s);
  }
  function parseUtm(search) {
    var out = {}; var q = String(search || "").replace(/^\?/, "");
    q.split("&").forEach(function (kv) { if (!kv) return; var p = kv.split("="); var k = decodeURIComponent(p[0]); if (/^utm_(source|medium|campaign|content|term)$/.test(k)) out[k] = decodeURIComponent((p[1] || "").replace(/\+/g, " ")); });
    return out;
  }
  function pickVariant(rand) { return ["A", "B", "C"][Math.min(2, Math.floor(rand * 3))]; }
  function zTest(a, na, b, nb) {
    var p1 = a / na, p2 = b / nb, p = (a + b) / (na + nb), se = Math.sqrt(p * (1 - p) * (1 / na + 1 / nb));
    return se === 0 ? 0 : (p2 - p1) / se;
  }
  var api = { rer: rer, portion: portion, quote: quote, leadScore: leadScore, parseUtm: parseUtm, pickVariant: pickVariant, zTest: zTest, validate: validate, PLANS: PLANS, MIN_MARGIN: MIN_MARGIN };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Pawprint = api;
})(typeof window !== "undefined" ? window : globalThis);
