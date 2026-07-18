/**
 * Vogler Marketing — Meta Ads Potenzialrechner (Shadow DOM Embed)
 * Generiert aus projects/growth-kalkulator/app (core + embeds) — NICHT von Hand editieren.
 * Quelle & Tests: Vogler-Workspace, app/tests. Katalog/Preise: nicht Teil dieses Bundles.
 *
 * Einbettung auf Webflow:
 *   <div id="vm-meta-rechner"></div>
 *   <script src="https://dustinjeff.github.io/vogler-meta-potenzial-rechner/embed.js"></script>
 */
(function() {
  'use strict';

  var mount = document.getElementById('vm-meta-rechner');
  if (!mount) return;

  if (!document.querySelector('link[href*="Didact+Gothic"]')) {
    var fl = document.createElement('link');
    fl.rel = 'stylesheet';
    fl.href = 'https://fonts.googleapis.com/css2?family=Didact+Gothic&family=JetBrains+Mono:wght@400;600;700&display=swap';
    document.head.appendChild(fl);
  }

  var shadow = mount.attachShadow({mode: 'open'});

  // Full-Bleed nutzt 100vw — Scrollbar-bedingtes Rest-Overflow der Host-Seite unterbinden
  if (!document.documentElement.style.overflowX) document.documentElement.style.overflowX = 'clip';

  function trackEvent(eventName, params) {
    window.dataLayer = window.dataLayer || [];
    var d = {event: eventName, rechner_name: (params || {}).rechner || 'meta-potenzial-rechner'};
    for (var k in params) { if (params.hasOwnProperty(k)) d['rechner_' + k] = params[k]; }
    window.dataLayer.push(d);
  }
  trackEvent('rechner_started', {rechner: 'meta-potenzial-rechner'});

  function $(id) { return shadow.querySelector('#' + id); }
  function $$(sel) { return shadow.querySelectorAll(sel); }
  var RECHNER = 'meta-potenzial-rechner';
  var CSS = ":host {\n  display: block;\n  --bg: #f5f5f0; --surface: #ffffff; --pale: #feffd9; --bg-input: #ffffff;\n  --border: #e6e2d8; --border-focus: #b8b2a4;\n  --text: #282420; --text-muted: #6f6a60; --text-dim: #9a948a;\n  --accent: #f4e75a; --accent-hover: #efe045;\n  --green: #15803d; --green-bg: rgba(34,197,94,0.12);\n  --yellow: #a16207; --yellow-bg: rgba(244,231,90,0.4);\n  --red: #dc2626; --red-bg: rgba(239,68,68,0.08);\n  --shadow: 0 12px 36px rgba(40,36,32,0.07);\n  --font: \"Didact Gothic\",-apple-system,BlinkMacSystemFont,\"Segoe UI\",system-ui,sans-serif;\n  --mono: \"JetBrains Mono\",\"SF Mono\",\"Fira Code\",monospace;\n}\n* { margin:0; padding:0; box-sizing:border-box; }\n.vm-root { font-family:var(--font); color:var(--text); line-height:1.6; -webkit-font-smoothing:antialiased; }\n.stage { background:var(--bg); width:100vw; margin-left:calc(50% - 50vw); margin-right:calc(50% - 50vw); padding:72px 0 104px; }\n.shell { max-width:1560px; margin:0 auto; padding:0 72px; }\n@media(max-width:1200px){ .shell { padding:0 40px; } }\n@media(max-width:600px){ .stage { padding:32px 0 56px; } .shell { padding:0 20px; } }\nheader { padding:24px 0 48px; text-align:center; }\nheader h1 { font-size:54px; line-height:1.15; font-weight:650; letter-spacing:-1px; margin-bottom:20px; }\nheader h1 .hl { background:var(--accent); position:relative; z-index:0; -webkit-box-decoration-break:clone; box-decoration-break:clone; padding:2px 12px 4px; border-radius:6px; }\nheader p { color:var(--text-muted); font-size:21px; line-height:1.5; max-width:760px; margin:0 auto; }\n@media(max-width:900px){ header h1 { font-size:38px; } header p { font-size:18px; } }\n@media(max-width:600px){ header { padding:8px 0 32px; } header h1 { font-size:31px; letter-spacing:-0.5px; } header p { font-size:16px; } }\n.steps-nav { display:flex; gap:0; margin:0 0 48px; border:1px solid var(--border); border-radius:12px; overflow:hidden; background:var(--surface); box-shadow:var(--shadow); }\n.step-tab { flex:1; padding:20px 18px; text-align:center; font-size:16px; font-weight:500; color:var(--text-dim); background:var(--surface); cursor:pointer; transition:all 0.2s; border-right:1px solid var(--border); user-select:none; }\n.step-tab:last-child { border-right:none; }\n.step-tab.active { background:var(--pale); color:var(--text); }\n.step-tab.completed { color:var(--green); }\n.step-tab .step-num { display:inline-block; width:26px; height:26px; line-height:26px; border-radius:50%; background:var(--bg); border:1px solid var(--border); color:var(--text-muted); font-size:13px; margin-right:10px; transition:all 0.2s; }\n.step-tab.active .step-num { background:var(--accent); border-color:var(--accent); color:var(--text); font-weight:700; }\n.step-tab.completed .step-num { background:var(--green); border-color:var(--green); color:#fff; }\n@media(max-width:700px){ .step-tab { font-size:0; padding:14px 4px; } .step-tab .step-num { margin-right:0; font-size:12px; } }\n.step-layout { display:grid; grid-template-columns:minmax(0,1fr); gap:64px; align-items:start; }\n@media(min-width:1150px){ .step-layout { grid-template-columns:minmax(0,1fr) 420px; } .step-layout.full { grid-template-columns:minmax(0,1fr); } }\n.rail { display:none; }\n@media(min-width:1150px){\n  .rail { display:block; position:sticky; top:40px; }\n  .step-layout.full .rail { display:none; }\n}\n.rail-card { background:var(--surface); border:1px solid var(--border); border-radius:16px; padding:32px 34px; box-shadow:var(--shadow); }\n.rail-title { font-size:12px; text-transform:uppercase; letter-spacing:1.8px; color:var(--text-dim); margin-bottom:22px; }\n.rail-card dl { display:block; }\n.rail-card .rail-row { display:flex; justify-content:space-between; align-items:baseline; gap:16px; padding:10px 0; border-bottom:1px solid var(--border); }\n.rail-card .rail-row:last-of-type { border-bottom:none; }\n.rail-card dt { font-size:14px; color:var(--text-muted); }\n.rail-card dd { font-family:var(--mono); font-size:16px; font-weight:600; color:var(--text); white-space:nowrap; }\n.rail-note { font-size:13px; color:var(--text-dim); line-height:1.6; margin-top:20px; padding-top:20px; border-top:1px solid var(--border); }\n.section { display:none; animation:fadeIn 0.3s ease; }\n.section.active { display:block; }\n@keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }\n.field-group { margin-bottom:36px; }\n.field-group label { display:block; font-size:19px; font-weight:500; margin-bottom:6px; line-height:1.4; }\n.field-group .hint { display:block; font-size:15px; color:var(--text-muted); margin-bottom:14px; line-height:1.5; }\n@media(max-width:600px){ .field-group label { font-size:16px; } .field-group .hint { font-size:13px; } }\n.slider-row { display:flex; align-items:center; gap:22px; }\n.slider-row input[type=\"range\"] { flex:1; }\n.slider-value { min-width:150px; text-align:center; font-family:var(--mono); font-size:19px; font-weight:600; color:var(--text); background:var(--accent); border-radius:8px; padding:4px 14px; white-space:nowrap; }\n@media(max-width:600px){ .slider-value { min-width:104px; font-size:15px; padding:3px 10px; } }\ninput[type=\"range\"] { -webkit-appearance:none; appearance:none; height:6px; background:#e3dfd3; border-radius:3px; outline:none; cursor:pointer; }\ninput[type=\"range\"]::-webkit-slider-thumb { -webkit-appearance:none; appearance:none; width:24px; height:24px; border-radius:50%; background:var(--accent); border:1px solid rgba(40,36,32,0.2); box-shadow:0 2px 6px rgba(40,36,32,0.2); cursor:pointer; transition:transform 0.15s; }\ninput[type=\"range\"]::-webkit-slider-thumb:hover { transform:scale(1.15); }\ninput[type=\"range\"]::-moz-range-thumb { width:24px; height:24px; border-radius:50%; background:var(--accent); border:1px solid rgba(40,36,32,0.2); box-shadow:0 2px 6px rgba(40,36,32,0.2); cursor:pointer; }\n.input-field { width:100%; padding:16px 20px; background:var(--bg-input); border:1px solid var(--border); border-radius:10px; color:var(--text); font-family:var(--mono); font-size:19px; outline:none; transition:border-color 0.2s, box-shadow 0.2s; }\n.input-field:focus { border-color:var(--border-focus); box-shadow:0 0 0 3px rgba(244,231,90,0.35); }\n.input-field::placeholder { color:var(--text-dim); }\n@media(max-width:600px){ .input-field { font-size:16px; padding:13px 16px; } }\n.input-row { display:grid; grid-template-columns:1fr 1fr; gap:28px; }\n@media(max-width:700px){ .input-row { grid-template-columns:1fr; gap:0; } }\nselect.input-field { cursor:pointer; -webkit-appearance:none; appearance:none; background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%236f6a60' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E\"); background-repeat:no-repeat; background-position:right 16px center; padding-right:44px; }\n.btn { display:inline-flex; align-items:center; justify-content:center; padding:18px 44px; font-size:18px; font-weight:500; border:none; border-radius:10px; cursor:pointer; transition:all 0.2s; font-family:var(--font); text-decoration:none; }\n.btn-primary { background:var(--accent); color:var(--text); box-shadow:0 4px 14px rgba(40,36,32,0.12); }\n.btn-primary:hover { background:var(--accent-hover); }\n.btn-secondary { background:var(--surface); color:var(--text-muted); border:1px solid var(--border); }\n.btn-secondary:hover { border-color:var(--border-focus); color:var(--text); }\n.btn-row { display:flex; gap:14px; margin-top:44px; justify-content:flex-end; }\n.divider { height:1px; background:var(--border); margin:44px 0; }\n.section-label { font-size:13px; text-transform:uppercase; letter-spacing:2px; color:var(--text-dim); margin-bottom:26px; }\n.results-hero { text-align:center; padding:16px 0 40px; }\n.results-hero h2 { font-size:38px; line-height:1.3; font-weight:600; margin-bottom:14px; max-width:1100px; margin-left:auto; margin-right:auto; }\n.results-hero h2 .hl { background:var(--accent); -webkit-box-decoration-break:clone; box-decoration-break:clone; padding:1px 10px 3px; border-radius:6px; white-space:nowrap; }\n.results-hero p { color:var(--text-muted); font-size:17px; max-width:640px; margin:0 auto; }\n@media(max-width:900px){ .results-hero h2 { font-size:27px; } }\n.kpi-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; margin-bottom:40px; }\n.kpi-grid.four { grid-template-columns:repeat(4,1fr); }\n@media(max-width:1000px){ .kpi-grid.four { grid-template-columns:repeat(2,1fr); } }\n@media(max-width:600px){ .kpi-grid, .kpi-grid.four { grid-template-columns:1fr; } }\n.kpi-card { background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:34px 26px; text-align:center; box-shadow:var(--shadow); }\n.kpi-card.highlight { background:var(--pale); border-color:var(--accent); }\n.kpi-card .kpi-label { font-size:13px; text-transform:uppercase; letter-spacing:1.4px; color:var(--text-dim); margin-bottom:14px; }\n.kpi-card .kpi-value { font-family:var(--mono); font-size:44px; font-weight:700; color:var(--text); line-height:1.15; }\n.kpi-card .kpi-sub { font-size:14px; color:var(--text-muted); margin-top:8px; }\n@media(max-width:900px){ .kpi-card .kpi-value { font-size:32px; } }\n.result-cols { display:grid; grid-template-columns:minmax(0,1fr); gap:48px; }\n@media(min-width:1150px){ .result-cols { grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:72px; } }\n.data-table { width:100%; border-collapse:collapse; }\n.data-table th { text-align:left; font-size:12px; text-transform:uppercase; letter-spacing:1.2px; color:var(--text-dim); padding:12px 16px; border-bottom:1px solid var(--border); font-weight:500; }\n.data-table td { padding:18px 16px; border-bottom:1px solid var(--border); font-size:17px; }\n.data-table tr:last-child td { border-bottom:none; }\n.data-table .val { font-family:var(--mono); font-weight:600; white-space:nowrap; }\n.status-badge { display:inline-flex; align-items:center; gap:8px; padding:6px 14px; border-radius:8px; font-size:15px; font-weight:500; }\n.status-badge.red { background:var(--red-bg); color:var(--red); }\n.status-badge.yellow { background:var(--yellow-bg); color:var(--yellow); }\n.status-badge.green { background:var(--green-bg); color:var(--green); }\n.status-dot { width:7px; height:7px; border-radius:50%; display:inline-block; }\n.status-dot.red { background:var(--red); } .status-dot.yellow { background:var(--yellow); } .status-dot.green { background:var(--green); }\n.status-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; margin-bottom:44px; }\n@media(max-width:900px){ .status-grid { grid-template-columns:1fr; } }\n.status-card { background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:26px 28px; box-shadow:var(--shadow); }\n.status-card .sc-label { font-size:13px; text-transform:uppercase; letter-spacing:1.4px; color:var(--text-dim); margin-bottom:14px; }\n.status-card .sc-note { font-size:15px; color:var(--text-muted); margin-top:12px; line-height:1.55; }\n.hero-number { text-align:center; padding:64px 32px; margin:44px 0; background:var(--surface); border:1px solid var(--border); border-radius:18px; box-shadow:var(--shadow); }\n.hero-number .hero-pre { font-size:17px; color:var(--text-muted); margin-bottom:20px; }\n.hero-number .hero-value { display:inline-block; font-family:var(--mono); font-size:72px; font-weight:700; color:var(--text); background:var(--accent); border-radius:14px; padding:6px 32px 10px; line-height:1.15; margin-bottom:20px; }\n@media(max-width:900px){ .hero-number .hero-value { font-size:40px; padding:4px 18px 7px; } }\n.hero-number .hero-post { font-size:18px; color:var(--text-muted); max-width:620px; margin:0 auto; line-height:1.6; }\n.next-steps { margin-bottom:40px; }\n.next-steps h3 { font-size:26px; font-weight:600; margin-bottom:22px; }\n@media(max-width:600px){ .next-steps h3 { font-size:21px; } }\n.next-steps ol { list-style:none; counter-reset: ns; }\n.next-steps li { counter-increment: ns; display:flex; gap:18px; padding:18px 0; border-bottom:1px solid var(--border); font-size:17px; color:var(--text-muted); align-items:flex-start; line-height:1.6; }\n.next-steps li:last-child { border-bottom:none; }\n.next-steps li::before { content: counter(ns); flex:0 0 30px; height:30px; line-height:30px; text-align:center; border-radius:50%; background:var(--accent); color:var(--text); font-size:14px; font-weight:700; font-family:var(--mono); }\n.big-note { font-size:17px; color:var(--text-muted); line-height:1.7; max-width:860px; }\n.cta-section { text-align:center; padding:64px 32px; margin:48px 0 8px; border:1px solid var(--border); border-radius:18px; background:var(--surface); box-shadow:var(--shadow); }\n.cta-section p { font-size:19px; color:var(--text-muted); margin-bottom:32px; max-width:640px; margin-left:auto; margin-right:auto; line-height:1.6; }\n.cta-section .btn { font-size:19px; padding:20px 56px; }\n.scenario-box { background:var(--surface); border:1px solid var(--border); border-radius:18px; padding:40px 44px 32px; margin-bottom:44px; box-shadow:var(--shadow); }\n@media(max-width:600px){ .scenario-box { padding:24px 20px; } }\n.scenario-box .sb-title { font-size:12px; text-transform:uppercase; letter-spacing:1.8px; color:var(--text-dim); margin-bottom:28px; }\n.scenario-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:40px; }\n@media(max-width:1000px){ .scenario-grid { grid-template-columns:1fr; gap:0; } }\n.scenario-grid .slider-value { min-width:96px; font-size:17px; }\n.ist-wert { font-size:13px; color:var(--text-dim); font-family:var(--mono); font-weight:400; }\nfooter { text-align:center; padding:48px 0 0; border-top:1px solid var(--border); margin-top:56px; }\nfooter p { font-size:13px; color:var(--text-dim); }\n.hidden { display:none !important; }\n.text-green { color:var(--green); } .text-red { color:var(--red); } .text-yellow { color:var(--yellow); } .text-accent { color:var(--text); }\n.disclaimer { margin:48px 0 0; padding:24px 0 0; border-top:1px solid var(--border); }\n.disclaimer p { font-size:13px; color:var(--text-dim); line-height:1.7; max-width:1100px; }\n";

  // ===== ENGINE (getestet: app/tests) =====
// Meta-Leadgen-Rechenkern — Spec Kap. 5.7 (../spezifikation-v1.0.md).
// Geld in Cent (Integer), Quoten in Basispunkten (10000 bp = 100 %).
// Pure Functions ohne DOM und Netzwerk (Spec Kap. 17.2). BigInt, damit auch
// große Eingaben (Kundenwert in Mio.) ohne Float-Präzisionsverlust rechnen.

const BP = 10000n;

function roundDivBig(zaehler, nenner) {
  if (nenner === 0n) throw new RangeError('Division durch 0');
  return Number((2n * zaehler + nenner) / (2n * nenner));
}

function pruefe(bedingung, meldung) {
  if (!bedingung) throw new RangeError(meldung);
}

function berechneMetaLeadgen(input) {
  const {
    customerValue12mCents,
    contributionMarginBp,
    retainedDbBp,
    closeRateBp,
    targetCustomers,
    mediaBudgetCents,
    fixedCostsCents,
    currentCplCents = null,
  } = input;

  pruefe(Number.isInteger(customerValue12mCents) && customerValue12mCents > 0, 'customer_value_12m muss > 0 sein');
  pruefe(Number.isInteger(contributionMarginBp) && contributionMarginBp >= 10 && contributionMarginBp <= 10000, 'contribution_margin muss zwischen 0,1 % und 100 % liegen');
  pruefe(Number.isInteger(retainedDbBp) && retainedDbBp >= 0 && retainedDbBp < 10000, 'retained_db_pct muss zwischen 0 % und unter 100 % liegen');
  pruefe(Number.isInteger(closeRateBp) && closeRateBp > 0 && closeRateBp <= 10000, 'close_rate muss zwischen über 0 % und 100 % liegen');
  pruefe(Number.isFinite(targetCustomers) && targetCustomers > 0, 'target_customers muss > 0 sein');
  pruefe(Number.isInteger(mediaBudgetCents) && mediaBudgetCents > 0, 'media_budget muss > 0 sein');
  pruefe(Number.isInteger(fixedCostsCents) && fixedCostsCents >= 0, 'fixed_acquisition_costs muss >= 0 sein');

  const wert = BigInt(customerValue12mCents);
  const marge = BigInt(contributionMarginBp);
  const retained = BigInt(retainedDbBp);
  const close = BigInt(closeRateBp);
  const ziel = BigInt(Math.round(targetCustomers * 100)); // Kunden in Hundertstel, erlaubt z. B. 2,5 Kunden/Monat
  const media = BigInt(mediaBudgetCents);
  const fix = BigInt(fixedCostsCents);
  const gesamt = media + fix;

  // D = customer_value_12m × contribution_margin
  const dCents = roundDivBig(wert * marge, BP);
  const dBig = BigInt(dCents);

  // target_total_cac = D × (1 − retained_db_pct)
  const targetTotalCacCents = roundDivBig(dBig * (BP - retained), BP);

  // required_leads = target_customers ÷ close_rate
  const requiredLeads = (targetCustomers * 10000) / closeRateBp;
  const requiredLeadsAufgerundet = Math.ceil(requiredLeads - 1e-9);

  // growth_cpl = (media_budget × close_rate) ÷ target_customers
  const growthCplCents = roundDivBig(media * close * 100n, BP * ziel);

  // economics_cpl = (media_budget × close_rate × target_total_cac) ÷ (media_budget + fixed_costs)
  const economicsCplCents = roundDivBig(media * close * BigInt(targetTotalCacCents), BP * gesamt);

  // break_even_cpl = (media_budget × close_rate × D) ÷ (media_budget + fixed_costs)
  const breakEvenCplCents = roundDivBig(media * close * dBig, BP * gesamt);

  const targetCplCents = Math.min(growthCplCents, economicsCplCents);
  const limitierenderFaktor = growthCplCents <= economicsCplCents ? 'wachstum' : 'wirtschaftlichkeit';

  // Sensitivität 75/100/125 % — laut Spec immer als Rechenbeispiel markiert
  const sensitivitaet = [7500, 10000, 12500].map((faktorBp) => ({
    faktorBp,
    cplCents: roundDivBig(BigInt(targetCplCents) * BigInt(faktorBp), BP),
  }));

  const cplDeltaCents = currentCplCents == null ? null : currentCplCents - targetCplCents;

  return {
    dCents,
    breakEvenTotalCacCents: dCents,
    targetTotalCacCents,
    requiredLeads,
    requiredLeadsAufgerundet,
    growthCplCents,
    economicsCplCents,
    breakEvenCplCents,
    targetCplCents,
    limitierenderFaktor,
    sensitivitaet,
    cplDeltaCents,
  };
}

// Umsetzungsreife — Spec Kap. 5.5 (Screen M5)
const REIFE_FRAGEN = {
  angebot_verkauft: { gewichtBp: 2000, werte: { ja: 10000, teilweise: 5000, nein: 0 } },
  neue_motive: { gewichtBp: 1500, werte: { regelmaessig: 10000, gelegentlich: 5000, nein: 0 } },
  landingpage: { gewichtBp: 1500, werte: { getestet: 10000, vorhanden: 5000, nein: 0 } },
  crm_verfolgbar: { gewichtBp: 2000, werte: { vollstaendig: 10000, nur_lead: 5000, nein: 0 } },
  erstkontakt_speed: { gewichtBp: 1500, werte: { bis_15_min: 10000, gleicher_tag: 7000, spaeter: 2000 } },
  followup_prozess: { gewichtBp: 1500, werte: { ja: 10000, teilweise: 5000, nein: 0 } },
};

function berechneUmsetzungsreife(antworten) {
  let summe = 0n;
  for (const [frage, def] of Object.entries(REIFE_FRAGEN)) {
    const antwort = antworten[frage];
    pruefe(antwort !== undefined, `Antwort fehlt: ${frage}`);
    const wertBp = def.werte[antwort];
    pruefe(wertBp !== undefined, `Ungültige Antwort "${antwort}" für ${frage}`);
    summe += BigInt(def.gewichtBp) * BigInt(wertBp);
  }
  return { scoreBp: roundDivBig(summe, BP) };
}

// Datenqualität aus Quellen-Markern (measured | estimated | missing) — v1-Regel,
// Spec definiert nur die drei Stufen high/medium/low (Kap. 18.2)
function bewerteDatenqualitaet(quellen) {
  const werte = Object.values(quellen);
  pruefe(werte.length > 0, 'Mindestens ein Quellen-Marker erforderlich');
  pruefe(werte.every((w) => ['measured', 'estimated', 'missing'].includes(w)), 'Quellen-Marker muss measured, estimated oder missing sein');
  if (werte.includes('missing')) return 'low';
  if (werte.every((w) => w === 'measured')) return 'high';
  return 'medium';
}

  // ===== UI =====
// UI Meta Ads Potenzialrechner — Screens M2–M6 (Spec Kap. 5), MVP-Regel: nur Leadgen-Route.
// Full-Bleed-Layout: Desktop bekommt Split-View mit Sticky-Eingaben-Rail, Ergebnis volle Breite.
// Erwartet im Scope: shadow, mount, $, $$, trackEvent, RECHNER, CSS sowie die Engine-Funktionen.

var HTML = '\
<div class="vm-root"><div class="stage"><div class="shell">\
  <header>\
    <h1>Was darf dich eine <span class="hl">Anfrage &uuml;ber Meta</span> kosten?</h1>\
    <p>Finde in 3 Minuten heraus, ab welchem Cost-per-Lead ein Meta-Setup f&uuml;r dich wirtschaftlich ist &mdash; berechnet aus deinen echten Zahlen, nicht aus Benchmarks.</p>\
  </header>\
  <div class="steps-nav">\
    <div class="step-tab active" data-step="1"><span class="step-num">1</span>Kundenwert</div>\
    <div class="step-tab" data-step="2"><span class="step-num">2</span>Vertrieb &amp; Ziel</div>\
    <div class="step-tab" data-step="3"><span class="step-num">3</span>Umsetzungsreife</div>\
    <div class="step-tab" data-step="4"><span class="step-num">4</span>Ergebnis</div>\
  </div>\
  <div class="step-layout" id="layout">\
  <div class="step-main">\
  <!-- STEP 1: Kundenwert (M2) -->\
  <div class="section active" id="step1">\
    <p class="section-label">Was ist dir ein Neukunde wert?</p>\
    <div class="field-group"><label>Wie viel verdienst du netto an einem Neukunden in den ersten 12 Monaten?</label><span class="hint">Sch&auml;tzung erlaubt &mdash; was bringt ein typischer Neukunde im ersten Jahr?</span><input type="number" class="input-field" id="customerValue" value="10000" min="1" placeholder="z.B. 10000"></div>\
    <div class="field-group"><label>Wie viel davon bleibt dir als Deckungsbeitrag?</label><span class="hint">Was bleibt nach direkten Leistungskosten &uuml;brig? (Material, Fremdleistung, direkte Stunden)</span><div class="slider-row"><input type="range" id="marginPct" min="10" max="90" step="5" value="60"><span class="slider-value" id="marginPct_val">60 %</span></div></div>\
    <div class="field-group"><label>Sind diese Werte gemessen oder gesch&auml;tzt?</label><select class="input-field" id="valueSource"><option value="estimated" selected>Gesch&auml;tzt</option><option value="measured">Gemessen (aus Buchhaltung/CRM)</option></select></div>\
    <div class="btn-row"><button class="btn btn-primary" data-action="goToStep" data-arg="2">Weiter</button></div>\
  </div>\
  <!-- STEP 2: Vertrieb & Ziel (M3+M4) -->\
  <div class="section" id="step2">\
    <p class="section-label">Vertrieb</p>\
    <div class="field-group"><label>Von 10 eingegangenen Anfragen &mdash; wie viele werden durchschnittlich Kunden?</label><span class="hint">Abschlussquote auf dieselbe Leaddefinition wie sp&auml;ter dein CPL.</span><div class="slider-row"><input type="range" id="closeRate" min="1" max="100" step="1" value="20"><span class="slider-value" id="closeRate_val">20 % (2 von 10)</span></div></div>\
    <div class="field-group"><label>Ist die Abschlussquote gemessen oder gesch&auml;tzt?</label><select class="input-field" id="closeSource"><option value="estimated" selected>Gesch&auml;tzt</option><option value="measured">Gemessen (CRM)</option></select></div>\
    <div class="divider"></div><p class="section-label">Ziel &amp; Kosten</p>\
    <div class="input-row">\
      <div class="field-group"><label>Wie viele Neukunden m&ouml;chtest du pro Monat gewinnen?</label><input type="number" class="input-field" id="targetCustomers" value="5" min="1" step="1"></div>\
      <div class="field-group"><label>Wie viel Werbebudget planst du monatlich f&uuml;r Meta ein?</label><span class="hint">Nur das Werbebudget an Meta.</span><input type="number" class="input-field" id="mediaBudget" value="6000" min="1"></div>\
    </div>\
    <div class="input-row">\
      <div class="field-group"><label>Was gibst du sonst noch monatlich f&uuml;r Kundengewinnung aus?</label><span class="hint">Agentur, Content, Tools &mdash; alles au&szlig;er Mediabudget.</span><input type="number" class="input-field" id="fixedCosts" value="2000" min="0"></div>\
      <div class="field-group"><label>Was kostet dich eine Anfrage heute? (optional)</label><span class="hint">Falls du schon Kampagnen f&auml;hrst &mdash; gleiche Leaddefinition.</span><input type="number" class="input-field" id="currentCpl" placeholder="leer lassen wenn unbekannt"></div>\
    </div>\
    <div class="field-group"><label>Wie viel Deckungsbeitrag soll nach der Akquise &uuml;brig bleiben?</label><span class="hint">F&uuml;r Gemeinkosten, Risiko und Gewinn &mdash; der Rest darf in die Kundengewinnung flie&szlig;en.</span><div class="slider-row"><input type="range" id="retainedDb" min="0" max="90" step="5" value="60"><span class="slider-value" id="retainedDb_val">60 %</span></div></div>\
    <div class="btn-row"><button class="btn btn-secondary" data-action="goToStep" data-arg="1">Zur&uuml;ck</button><button class="btn btn-primary" data-action="goToStep" data-arg="3">Weiter</button></div>\
  </div>\
  <!-- STEP 3: Umsetzungsreife (M5) -->\
  <div class="section" id="step3">\
    <p class="section-label">Wie startklar ist dein Setup? (Ehrliche Antworten liefern ein ehrliches Ergebnis)</p>\
    <div class="input-row">\
      <div class="field-group"><label>Wurde dein Angebot bereits nachweislich verkauft?</label><select class="input-field" id="q_verkauft"><option value="ja">Ja, regelm&auml;&szlig;ig</option><option value="teilweise">Teilweise / unregelm&auml;&szlig;ig</option><option value="nein">Noch nicht</option></select></div>\
      <div class="field-group"><label>Sind regelm&auml;&szlig;ig neue Anzeigenmotive m&ouml;glich?</label><select class="input-field" id="q_motive"><option value="regelmaessig">Ja, regelm&auml;&szlig;ig</option><option value="gelegentlich">Gelegentlich</option><option value="nein">Nein</option></select></div>\
    </div>\
    <div class="input-row">\
      <div class="field-group"><label>Landingpage oder Leadformular vorhanden?</label><select class="input-field" id="q_landingpage"><option value="getestet">Ja, bereits getestet</option><option value="vorhanden">Vorhanden, ungetestet</option><option value="nein">Nein</option></select></div>\
      <div class="field-group"><label>Sind Leads bis zum Auftrag im CRM verfolgbar?</label><select class="input-field" id="q_crm"><option value="vollstaendig">Ja, vollst&auml;ndig</option><option value="nur_lead">Nur bis zum Lead</option><option value="nein">Nein</option></select></div>\
    </div>\
    <div class="input-row">\
      <div class="field-group"><label>Wie schnell erfolgt der Erstkontakt auf eine Anfrage?</label><select class="input-field" id="q_speed"><option value="bis_15_min">Innerhalb von 15 Minuten</option><option value="gleicher_tag" selected>Am selben Tag</option><option value="spaeter">Sp&auml;ter</option></select></div>\
      <div class="field-group"><label>Gibt es einen verbindlichen Follow-up-Prozess?</label><select class="input-field" id="q_followup"><option value="ja">Ja</option><option value="teilweise" selected>Teilweise</option><option value="nein">Nein</option></select></div>\
    </div>\
    <div class="btn-row"><button class="btn btn-secondary" data-action="goToStep" data-arg="2">Zur&uuml;ck</button><button class="btn btn-primary" data-action="calculateAndShow">Ergebnis berechnen</button></div>\
  </div>\
  <!-- STEP 4: Ergebnis (M6) -->\
  <div class="section" id="step4">\
    <div class="results-hero"><h2 id="r_headline">&mdash;</h2><p>Individuell berechnet aus deinen Angaben &mdash; keine Marktversprechen, keine Pauschalwerte.</p></div>\
    <div class="kpi-grid four">\
      <div class="kpi-card highlight"><div class="kpi-label">Entscheidender Ziel-CPL</div><div class="kpi-value" id="r_targetCpl">&mdash;</div><div class="kpi-sub">maximal pro Anfrage</div></div>\
      <div class="kpi-card"><div class="kpi-label">Ziel-Gesamt-CAC</div><div class="kpi-value" id="r_cac">&mdash;</div><div class="kpi-sub">maximal pro Neukunde</div></div>\
      <div class="kpi-card"><div class="kpi-label">Ben&ouml;tigte Anfragen</div><div class="kpi-value" id="r_leads">&mdash;</div><div class="kpi-sub">pro Monat f&uuml;r dein Ziel</div></div>\
      <div class="kpi-card"><div class="kpi-label">Break-even-CPL</div><div class="kpi-value" id="r_breakEven">&mdash;</div><div class="kpi-sub">dar&uuml;ber wird es unwirtschaftlich</div></div>\
    </div>\
    <div id="r_currentCplRow" class="hidden" style="margin:-16px 0 40px;text-align:center;"><span class="status-badge" id="r_currentCplBadge"></span></div>\
    <div class="status-grid">\
      <div class="status-card"><div class="sc-label">Wirtschaftlichkeit</div><span class="status-badge" id="s_econ"></span><div class="sc-note" id="s_econ_note"></div></div>\
      <div class="status-card"><div class="sc-label">Datenqualit&auml;t</div><span class="status-badge" id="s_data"></span><div class="sc-note" id="s_data_note"></div></div>\
      <div class="status-card"><div class="sc-label">Umsetzungsreife</div><span class="status-badge" id="s_ready"></span><div class="sc-note" id="s_ready_note"></div></div>\
    </div>\
    <div class="next-steps"><h3>Dein Engpass</h3><p class="big-note" id="r_engpass"></p></div>\
    <div class="divider"></div>\
    <div class="result-cols">\
      <div class="next-steps"><h3>Was der CPL in der Praxis bedeutet (Rechenbeispiel)</h3><table class="data-table"><thead><tr><th>Szenario</th><th>CPL</th><th>Anfragen mit deinem Budget</th><th>Neukunden / Monat</th></tr></thead><tbody id="sensBody"></tbody></table></div>\
      <div class="next-steps"><h3>Deine n&auml;chsten Schritte</h3><ol id="r_steps"></ol></div>\
    </div>\
    <div class="cta-section"><p>Lass uns dein Ergebnis gemeinsam durchrechnen und pr&uuml;fen, ob die Voraussetzungen tragen. Und ehrlich gesagt: Wir m&ouml;chten dich auch kennenlernen, bevor wir &uuml;ber Zusammenarbeit sprechen.</p><a class="btn btn-primary" href="https://vogler.marketing/erstgespraech" target="_blank" rel="noopener" data-action="ctaClick" data-cta="erstgespraech">Kostenfreies Erstgespr&auml;ch buchen</a></div>\
    <div style="text-align:center;margin:40px 0 0;"><button class="btn btn-secondary" data-action="goToStep" data-arg="1">Mit anderen Zahlen nochmal rechnen</button></div>\
    <div class="disclaimer"><p><strong>Hinweis:</strong> Alle Berechnungen basieren ausschlie&szlig;lich auf deinen Eingaben. Die Ergebnisse sind Zielwerte und Szenarien, keine Garantie f&uuml;r tats&auml;chliche Kampagnenergebnisse. Ob ein Ziel-CPL erreichbar ist, h&auml;ngt von Angebot, Zielgruppe, Creatives und Wettbewerb ab &mdash; das kann kein Rechner abbilden. Dieser Rechner ersetzt keine individuelle Beratung. Alle Preise und Werte netto zzgl. USt.</p></div>\
  </div>\
  </div>\
  <aside class="rail"><div class="rail-card"><div class="rail-title">Deine Eingaben</div><dl id="railList"></dl><p class="rail-note">Alle Berechnungen laufen direkt in deinem Browser. Dein Ergebnis wartet in Schritt 4.</p></div></aside>\
  </div>\
  <footer><p>Meta Ads Potenzialrechner von Vogler Marketing</p></footer>\
</div></div></div>';

shadow.innerHTML = '<style>' + CSS + '</style>' + HTML;

// --- Formatierung ---
function fmtEurC(cents) { if (!isFinite(cents)) return '—'; return Math.round(cents / 100).toLocaleString('de-DE') + ' €'; }
function fmtEur(v) { if (!isFinite(v)) return '—'; return Math.round(v).toLocaleString('de-DE') + ' €'; }
function fmtNum(n) { if (!isFinite(n)) return '—'; return Math.round(n).toLocaleString('de-DE'); }

// --- Slider-Live-Updates ---
$('marginPct').addEventListener('input', function () { $('marginPct_val').textContent = this.value + ' %'; });
$('retainedDb').addEventListener('input', function () { $('retainedDb_val').textContent = this.value + ' %'; });
$('closeRate').addEventListener('input', function () {
  var v = parseInt(this.value);
  $('closeRate_val').textContent = v + ' % (' + (v / 10).toLocaleString('de-DE') + ' von 10)';
});

// --- Sticky-Rail: Live-Zusammenfassung der Eingaben (Desktop) ---
function railRows() {
  var rows = [
    ['Kundenwert (12 Monate)', fmtEur(parseFloat($('customerValue').value))],
    ['Deckungsbeitrag', $('marginPct').value + ' %'],
    ['Abschlussquote', $('closeRate').value + ' %'],
    ['Ziel: Neukunden / Monat', fmtNum(parseFloat($('targetCustomers').value))],
    ['Meta-Mediabudget / Monat', fmtEur(parseFloat($('mediaBudget').value))],
    ['Fixe Akquisekosten / Monat', fmtEur(parseFloat($('fixedCosts').value))],
    ['Rest-Deckungsbeitrag', $('retainedDb').value + ' %'],
  ];
  var cpl = parseFloat($('currentCpl').value);
  if (isFinite(cpl) && cpl > 0) rows.push(['Aktueller CPL', fmtEur(cpl)]);
  return rows;
}
function renderRail() {
  $('railList').innerHTML = railRows().map(function (r) {
    return '<div class="rail-row"><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>';
  }).join('');
}
shadow.addEventListener('input', renderRail);
shadow.addEventListener('change', renderRail);
renderRail();

// --- Navigation ---
function goToStep(n) {
  $$('.section').forEach(function (s) { s.classList.remove('active'); });
  $('step' + n).classList.add('active');
  $('layout').classList.toggle('full', n === 4);
  $$('.step-tab').forEach(function (t) {
    var tn = parseInt(t.getAttribute('data-step'));
    t.classList.remove('active', 'completed');
    if (tn === n) t.classList.add('active');
    if (tn < n) t.classList.add('completed');
  });
  var stepNames = { 1: 'kundenwert', 2: 'vertrieb_ziel', 3: 'umsetzungsreife', 4: 'ergebnis' };
  trackEvent('rechner_step', { rechner: RECHNER, step: n, step_name: stepNames[n] });
  mount.scrollIntoView({ behavior: 'smooth' });
}

// --- Bänder statt Rohwerte für Analytics (Spec Kap. 18.3) ---
function eurBand(cents) {
  var e = cents / 100;
  if (e < 50) return 'unter_50';
  if (e < 100) return '50_100';
  if (e < 200) return '100_200';
  if (e < 400) return '200_400';
  if (e < 800) return '400_800';
  return 'ueber_800';
}

// --- Berechnung + Ergebnis (M6) ---
function calculateAndShow() {
  var customerValue = Math.round((parseFloat($('customerValue').value) || 0) * 100);
  var marginBp = parseInt($('marginPct').value) * 100;
  var closeBp = parseInt($('closeRate').value) * 100;
  var target = parseFloat($('targetCustomers').value) || 0;
  var media = Math.round((parseFloat($('mediaBudget').value) || 0) * 100);
  var fixed = Math.round((parseFloat($('fixedCosts').value) || 0) * 100);
  var retainedBp = parseInt($('retainedDb').value) * 100;
  var currentCplRaw = parseFloat($('currentCpl').value);
  var currentCpl = isFinite(currentCplRaw) && currentCplRaw > 0 ? Math.round(currentCplRaw * 100) : null;

  if (customerValue <= 0 || target <= 0 || media <= 0) {
    alert('Bitte Kundenwert, Zielkunden und Mediabudget ausfüllen.');
    return;
  }

  var r;
  try {
    r = berechneMetaLeadgen({
      customerValue12mCents: customerValue,
      contributionMarginBp: marginBp,
      retainedDbBp: retainedBp,
      closeRateBp: closeBp,
      targetCustomers: target,
      mediaBudgetCents: media,
      fixedCostsCents: fixed,
      currentCplCents: currentCpl,
    });
  } catch (e) {
    alert('Eingaben prüfen: ' + e.message);
    return;
  }

  var reife = berechneUmsetzungsreife({
    angebot_verkauft: $('q_verkauft').value,
    neue_motive: $('q_motive').value,
    landingpage: $('q_landingpage').value,
    crm_verfolgbar: $('q_crm').value,
    erstkontakt_speed: $('q_speed').value,
    followup_prozess: $('q_followup').value,
  });
  var dq = bewerteDatenqualitaet({
    kundenwert: $('valueSource').value,
    abschlussquote: $('closeSource').value,
  });

  // Headline + KPI
  $('r_headline').innerHTML = 'Damit Meta dein Ziel wirtschaftlich erreicht, darf dich eine Anfrage höchstens <span class="hl">' + fmtEurC(r.targetCplCents) + '</span> kosten.';
  $('r_targetCpl').textContent = fmtEurC(r.targetCplCents);
  $('r_cac').textContent = fmtEurC(r.targetTotalCacCents);
  $('r_leads').textContent = fmtNum(r.requiredLeadsAufgerundet);
  $('r_breakEven').textContent = fmtEurC(r.breakEvenCplCents);

  // Aktueller CPL im Vergleich
  if (currentCpl !== null) {
    var row = $('r_currentCplRow'); row.classList.remove('hidden');
    var badge = $('r_currentCplBadge');
    var delta = r.cplDeltaCents;
    if (currentCpl > r.breakEvenCplCents) { badge.className = 'status-badge red'; badge.textContent = 'Dein aktueller CPL (' + fmtEurC(currentCpl) + ') liegt über dem Break-even — aktuell unwirtschaftlich.'; }
    else if (delta > 0) { badge.className = 'status-badge yellow'; badge.textContent = 'Dein aktueller CPL (' + fmtEurC(currentCpl) + ') liegt ' + fmtEurC(delta) + ' über dem Ziel.'; }
    else { badge.className = 'status-badge green'; badge.textContent = 'Dein aktueller CPL (' + fmtEurC(currentCpl) + ') liegt bereits im Zielbereich.'; }
  } else {
    $('r_currentCplRow').classList.add('hidden');
  }

  // Statusbereich 1: Wirtschaftlichkeit
  var econStatus, econText, econNote;
  if (currentCpl !== null && currentCpl > r.breakEvenCplCents) {
    econStatus = 'red'; econText = 'Kritisch';
    econNote = 'Dein aktueller CPL liegt über dem Break-even von ' + fmtEurC(r.breakEvenCplCents) + '.';
  } else if (r.limitierenderFaktor === 'wirtschaftlichkeit') {
    econStatus = 'yellow'; econText = 'Limitiert';
    econNote = 'Deine Fixkosten drücken den erlaubten CPL unter das, was dein Budget rechnerisch hergibt.';
  } else {
    econStatus = 'green'; econText = 'Tragfähig';
    econNote = 'Zwischen Ziel-CPL (' + fmtEurC(r.targetCplCents) + ') und Break-even (' + fmtEurC(r.breakEvenCplCents) + ') liegt Puffer.';
  }
  var se = $('s_econ'); se.className = 'status-badge ' + econStatus; se.innerHTML = '<span class="status-dot ' + econStatus + '"></span>' + econText;
  $('s_econ_note').textContent = econNote;

  // Statusbereich 2: Datenqualität
  var dqMap = { high: ['green', 'Gemessen', 'Kundenwert und Abschlussquote kommen aus echten Daten.'], medium: ['yellow', 'Teilweise geschätzt', 'Mindestens ein Kernwert ist geschätzt — Ergebnis als Orientierung behandeln.'], low: ['red', 'Lückenhaft', 'Zentrale Werte fehlen — erst messen, dann steuern.'] };
  var d = dqMap[dq];
  var sd = $('s_data'); sd.className = 'status-badge ' + d[0]; sd.innerHTML = '<span class="status-dot ' + d[0] + '"></span>' + d[1];
  $('s_data_note').textContent = d[2];

  // Statusbereich 3: Umsetzungsreife
  var rs = reife.scoreBp >= 7500 ? ['green', 'Hoch'] : reife.scoreBp >= 5000 ? ['yellow', 'Mittel'] : ['red', 'Niedrig'];
  var sr = $('s_ready'); sr.className = 'status-badge ' + rs[0]; sr.innerHTML = '<span class="status-dot ' + rs[0] + '"></span>' + rs[1] + ' (' + Math.round(reife.scoreBp / 100) + ' %)';
  $('s_ready_note').textContent = rs[0] === 'green' ? 'Dein Setup ist startklar.' : rs[0] === 'yellow' ? 'Einzelne Bausteine fehlen — siehe nächste Schritte.' : 'Erst Grundlagen schaffen, dann Budget skalieren.';

  // Engpass-Erklärung
  if (r.limitierenderFaktor === 'wachstum') {
    $('r_engpass').textContent = 'Dein Wachstumsziel limitiert: Bei ' + fmtEurC(media) + ' Budget und ' + target + ' Neukunden pro Monat muss jede Anfrage höchstens ' + fmtEurC(r.growthCplCents) + ' kosten — deine Wirtschaftlichkeit hätte bis ' + fmtEurC(r.economicsCplCents) + ' Luft. Mehr Budget oder ein kleineres Ziel entspannen den CPL.';
  } else {
    $('r_engpass').textContent = 'Deine Wirtschaftlichkeit limitiert: Nach Fixkosten von ' + fmtEurC(fixed) + ' pro Monat darf eine Anfrage höchstens ' + fmtEurC(r.economicsCplCents) + ' kosten, obwohl dein Budget rechnerisch ' + fmtEurC(r.growthCplCents) + ' erlauben würde. Hebel: Fixkosten senken, Abschlussquote verbessern oder Kundenwert steigern.';
  }

  // Sensitivität (Rechenbeispiel)
  var tbody = $('sensBody'); tbody.innerHTML = '';
  r.sensitivitaet.forEach(function (s) {
    var leads = s.cplCents > 0 ? media / s.cplCents : 0;
    var kunden = leads * (closeBp / 10000);
    var name = s.faktorBp === 10000 ? 'Ziel-CPL (100 %)' : s.faktorBp === 7500 ? 'Besser als Ziel (75 %)' : 'Teurer als Ziel (125 %)';
    var tr = document.createElement('tr');
    tr.innerHTML = '<td>' + name + '</td><td class="val">' + fmtEurC(s.cplCents) + '</td><td class="val">' + fmtNum(leads) + '</td><td class="val">' + (Math.round(kunden * 10) / 10).toLocaleString('de-DE') + '</td>';
    tbody.appendChild(tr);
  });

  // Nächste Schritte (max 3, deterministisch priorisiert)
  var steps = [];
  if (dq !== 'high') steps.push('Kundenwert und Abschlussquote messen statt schätzen — CPL und Abschlussquote brauchen dieselbe Leaddefinition.');
  var reifeTipps = [
    [$('q_crm').value !== 'vollstaendig', 'Leads bis zum Auftrag im CRM nachverfolgbar machen — sonst bleibt der echte CAC unsichtbar.'],
    [$('q_speed').value === 'spaeter', 'Reaktionszeit auf Anfragen auf unter einen Tag bringen — späte Erstkontakte entwerten jeden Lead.'],
    [$('q_landingpage').value === 'nein', 'Landingpage oder Leadformular aufsetzen, bevor Budget fließt.'],
    [$('q_motive').value === 'nein', 'Klären, wie regelmäßig neue Anzeigenmotive entstehen können — ohne frische Creatives ermüdet jede Kampagne.'],
    [$('q_followup').value === 'nein', 'Einen verbindlichen Follow-up-Prozess definieren — die meisten Abschlüsse entstehen nach dem ersten Kontakt.'],
  ];
  reifeTipps.forEach(function (t) { if (t[0] && steps.length < 3) steps.push(t[1]); });
  if (steps.length < 3 && r.limitierenderFaktor === 'wirtschaftlichkeit') steps.push('Verhältnis von Fixkosten zu Mediabudget prüfen — aktuell begrenzt die Kostenstruktur deinen CPL stärker als dein Ziel.');
  if (steps.length < 3) steps.push('Mit ' + fmtEurC(r.targetCplCents) + ' als harter Steuerungsgröße starten und wöchentlich gegen den Ist-CPL prüfen.');
  var ol = $('r_steps'); ol.innerHTML = '';
  steps.slice(0, 3).forEach(function (s) { var li = document.createElement('li'); li.textContent = s; ol.appendChild(li); });

  trackEvent('rechner_result', {
    rechner: RECHNER,
    target_cpl_band: eurBand(r.targetCplCents),
    cac_band: eurBand(r.targetTotalCacCents),
    leads_needed: r.requiredLeadsAufgerundet,
    engpass: r.limitierenderFaktor,
    datenqualitaet: dq,
    reife_band: rs[1].toLowerCase(),
  });

  goToStep(4);
}

// --- Event Delegation ---
shadow.addEventListener('click', function (e) {
  var el = e.target.closest('[data-action]');
  if (!el) return;
  switch (el.dataset.action) {
    case 'goToStep': goToStep(parseInt(el.dataset.arg)); break;
    case 'calculateAndShow': calculateAndShow(); break;
    case 'ctaClick': trackEvent('rechner_cta_clicked', { rechner: RECHNER, cta: el.dataset.cta }); break;
  }
});

})();
