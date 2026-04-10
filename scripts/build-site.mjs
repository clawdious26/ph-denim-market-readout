import fs from 'fs';
import path from 'path';

const dataset = JSON.parse(fs.readFileSync(path.resolve('data/dataset.json'), 'utf8'));
const dist = path.resolve('dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

const fmtPeso = n => '₱' + n.toLocaleString('en-PH');
const fmtDollarM = n => '$' + n.toFixed(1) + 'M';
const maxImport = Math.max(...dataset.imports.map(d => d.value));
const maxPriceShare = Math.max(...dataset.priceBands.map(d => d.share));
const maxChannel = Math.max(...dataset.channels.map(d => d.value));
const maxSil = Math.max(...dataset.silhouettes.map(d => d.score));

const priceRows = dataset.priceBands.map(d => `
  <div class="bar-row">
    <div class="bar-label"><strong>${d.band}</strong><span>${fmtPeso(d.min)}–${fmtPeso(d.max)}</span></div>
    <div class="bar-track"><div class="bar-fill gold" style="width:${(d.share / maxPriceShare) * 100}%"></div></div>
    <div class="bar-value">${d.share}%</div>
  </div>`).join('');

const channelRows = dataset.channels.map(d => `
  <div class="bar-row">
    <div class="bar-label"><strong>${d.channel}</strong><span>${d.commentary}</span></div>
    <div class="bar-track"><div class="bar-fill blue" style="width:${(d.value / maxChannel) * 100}%"></div></div>
    <div class="bar-value">${d.value}</div>
  </div>`).join('');

const importRows = dataset.imports.map(d => `
  <div class="bar-row compact">
    <div class="bar-label"><strong>${d.partner}</strong></div>
    <div class="bar-track"><div class="bar-fill teal" style="width:${(d.value / maxImport) * 100}%"></div></div>
    <div class="bar-value">${fmtDollarM(d.value / 1000)}</div>
  </div>`).join('');

const silRows = dataset.silhouettes.map(d => `
  <div class="bar-row compact">
    <div class="bar-label"><strong>${d.style}</strong></div>
    <div class="bar-track"><div class="bar-fill rose" style="width:${(d.score / maxSil) * 100}%"></div></div>
    <div class="bar-value">${d.score}</div>
  </div>`).join('');

const metricCards = dataset.keyMetrics.map(m => `
  <div class="metric-card">
    <div class="metric-value">${m.value}</div>
    <div class="metric-label">${m.label}</div>
    <div class="metric-note">${m.note} · <span class="confidence">${m.confidence} confidence</span></div>
  </div>`).join('');

const findings = dataset.findings.map(f => `
  <div class="finding-card">
    <h3>${f.title}</h3>
    <p>${f.body}</p>
  </div>`).join('');

const sources = dataset.sources.map(s => `
  <li><a href="${s.url}">${s.title}</a><span>${s.note}</span></li>`).join('');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${dataset.meta.title}</title>
  <meta name="description" content="Executive readout on the Philippine denim jeans market." />
  <style>
    :root {
      --bg: #0b1020;
      --panel: rgba(19, 28, 54, 0.78);
      --panel-2: rgba(255,255,255,0.04);
      --text: #eef2ff;
      --muted: #a7b3d1;
      --line: rgba(255,255,255,0.08);
      --gold: linear-gradient(90deg, #f7c66b, #ff9f43);
      --blue: linear-gradient(90deg, #73b8ff, #3b82f6);
      --teal: linear-gradient(90deg, #5eead4, #14b8a6);
      --rose: linear-gradient(90deg, #f9a8d4, #ec4899);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: var(--text);
      background:
        radial-gradient(circle at top left, rgba(88, 122, 255, 0.24), transparent 28%),
        radial-gradient(circle at top right, rgba(20, 184, 166, 0.16), transparent 24%),
        linear-gradient(180deg, #08101d, #0b1020 50%, #0a0f1b);
      min-height: 100vh;
    }
    a { color: #9fd3ff; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .container { width: min(1180px, calc(100% - 32px)); margin: 0 auto; }
    .hero { padding: 72px 0 40px; }
    .eyebrow {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 8px 12px; border: 1px solid var(--line); border-radius: 999px;
      background: rgba(255,255,255,0.03); color: #c9d5f1; font-size: 13px;
      letter-spacing: .04em; text-transform: uppercase;
    }
    h1 { font-size: clamp(38px, 7vw, 68px); line-height: .98; margin: 18px 0 16px; max-width: 920px; }
    .subtitle { max-width: 820px; color: var(--muted); font-size: 18px; line-height: 1.65; }
    .hero-grid { display: grid; grid-template-columns: 1.6fr .95fr; gap: 20px; margin-top: 28px; }
    .panel {
      background: var(--panel); border: 1px solid var(--line); border-radius: 24px;
      padding: 24px; box-shadow: 0 18px 60px rgba(0,0,0,0.28); backdrop-filter: blur(16px);
    }
    .section { padding: 18px 0; }
    .section-head { display: flex; justify-content: space-between; gap: 16px; align-items: end; margin-bottom: 18px; }
    .section-head h2 { margin: 0; font-size: 28px; }
    .section-head p { margin: 0; color: var(--muted); max-width: 720px; }
    .metrics { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }
    .metric-card {
      background: var(--panel-2); border: 1px solid var(--line); border-radius: 18px; padding: 18px;
    }
    .metric-value { font-size: 32px; font-weight: 700; margin-bottom: 8px; }
    .metric-label { font-size: 15px; margin-bottom: 8px; }
    .metric-note, .confidence, .small { color: var(--muted); font-size: 13px; line-height: 1.5; }
    .finding-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 16px; }
    .finding-card { background: var(--panel-2); border: 1px solid var(--line); border-radius: 18px; padding: 20px; margin-bottom: 14px; }
    .finding-card h3 { margin-top: 0; margin-bottom: 10px; font-size: 20px; }
    .finding-card p { margin: 0; color: var(--muted); line-height: 1.68; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .bar-row { display: grid; grid-template-columns: 210px minmax(0,1fr) 72px; gap: 14px; align-items: center; margin-bottom: 14px; }
    .bar-row.compact { grid-template-columns: 120px minmax(0,1fr) 90px; }
    .bar-label { display: flex; flex-direction: column; gap: 4px; }
    .bar-label span { color: var(--muted); font-size: 12px; line-height: 1.45; }
    .bar-track { height: 12px; border-radius: 999px; background: rgba(255,255,255,0.06); overflow: hidden; }
    .bar-fill { height: 100%; border-radius: inherit; }
    .gold { background: var(--gold); }
    .blue { background: var(--blue); }
    .teal { background: var(--teal); }
    .rose { background: var(--rose); }
    .bar-value { text-align: right; font-size: 13px; color: #d8e1ff; }
    .callout {
      padding: 18px; border-radius: 18px; border: 1px solid rgba(247, 198, 107, 0.26);
      background: linear-gradient(180deg, rgba(247,198,107,.12), rgba(247,198,107,.04));
      color: #ffe5b2;
    }
    .pill-list { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
    .pill { border: 1px solid var(--line); border-radius: 999px; padding: 8px 12px; color: #d4defa; font-size: 13px; background: rgba(255,255,255,0.03); }
    ul.sources { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
    ul.sources li { border: 1px solid var(--line); border-radius: 16px; padding: 14px 16px; background: rgba(255,255,255,0.03); }
    ul.sources span { display: block; color: var(--muted); font-size: 13px; margin-top: 6px; line-height: 1.5; }
    footer { padding: 24px 0 60px; color: var(--muted); }
    @media (max-width: 920px) {
      .hero-grid, .metrics, .two-col, .finding-grid { grid-template-columns: 1fr; }
      .bar-row, .bar-row.compact { grid-template-columns: 1fr; }
      .bar-value { text-align: left; }
    }
  </style>
</head>
<body>
  <div class="container">
    <section class="hero">
      <div class="eyebrow">Executive readout · Philippines · Denim jeans</div>
      <h1>Philippine denim is a value-led market with clear whitespace in fit reliability, lighter-weight fabric, and upgraded mass pricing.</h1>
      <p class="subtitle">This readout synthesizes public data and observed market signals into an operator-grade view of demand, pricing, channels, trend leadership, and strategic opportunity. It is built for decision-making, not for pretending precision where the data is thin.</p>
      <div class="hero-grid">
        <div class="panel">
          <div class="section-head"><h2>Top line</h2><p>The jeans category is not cleanly reported in public Philippine data, so the market view here is triangulated. The important thing is not false precision — it is knowing where the confidence is high enough to act.</p></div>
          <div class="metrics">${metricCards}</div>
        </div>
        <div class="panel">
          <div class="section-head"><h2>Takeaway</h2></div>
          <div class="callout"><strong>The likely winning position is not luxury denim.</strong><br/><br/>It is breathable, forgiving, trend-aware jeans in the ₱800–₱1,500 zone, sold with low-friction sizing, clear fit communication, and promo-savvy marketplace execution — while preserving just enough product quality to avoid feeling disposable.</div>
          <div class="pill-list">
            <div class="pill">Value-sensitive</div>
            <div class="pill">Mall + marketplace hybrid</div>
            <div class="pill">Wide/straight silhouettes rising</div>
            <div class="pill">Ukay keeps price anchors low</div>
            <div class="pill">Climate changes denim expectations</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head"><h2>What matters most</h2><p>Five executive conclusions from the research.</p></div>
      <div class="finding-grid">${findings}</div>
    </section>

    <section class="section two-col">
      <div class="panel">
        <div class="section-head"><h2>Indicative price architecture</h2><p>Observed market structure suggests the center of gravity sits in domestic mass and lower elevated-mass pricing.</p></div>
        ${priceRows}
      </div>
      <div class="panel">
        <div class="section-head"><h2>Channel mix hypothesis</h2><p>Directional channel weights based on PH retail structure, marketplace behavior, and the continued relevance of thrift.</p></div>
        ${channelRows}
      </div>
    </section>

    <section class="section two-col">
      <div class="panel">
        <div class="section-head"><h2>Import dependency signal</h2><p>HS62 non-knit apparel imports are concentrated, with China as the dominant source. Denim sourcing sits inside this broader import logic.</p></div>
        ${importRows}
      </div>
      <div class="panel">
        <div class="section-head"><h2>Silhouette momentum</h2><p>Observed merchandising points to a post-skinny market: wide, straight, and flare are carrying more of the trend load.</p></div>
        ${silRows}
      </div>
    </section>

    <section class="section two-col">
      <div class="panel">
        <div class="section-head"><h2>Strategic implications</h2></div>
        <div class="finding-card"><h3>1. Build around fit trust</h3><p>In a price-sensitive market, returns and disappointment are expensive. A strong jeans business in the Philippines likely wins with simple fit blocks, honest photography, inseam clarity, and low-confusion sizing.</p></div>
        <div class="finding-card"><h3>2. Design for heat, not for textbook denim orthodoxy</h3><p>Lighter weights, softer finishes, stretch where it helps, and silhouettes that do not feel punishing in humidity should outperform heavy rigid defaults for everyday use.</p></div>
        <div class="finding-card"><h3>3. Use marketplaces as discovery, not as the whole brand</h3><p>TikTok Shop, Shopee, and Lazada compress discovery and promo response. That is useful for reach — but premium perception likely still benefits from controlled DTC or strong chain retail presentation.</p></div>
      </div>
      <div class="panel">
        <div class="section-head"><h2>Risks & caveats</h2></div>
        <div class="finding-card"><h3>Data sparsity</h3><p>There is no clean public Philippines-only jeans category series here. Treat all TAM-ish sizing as directional.</p></div>
        <div class="finding-card"><h3>Informal market undercount</h3><p>Ukay and resale are culturally meaningful and economically relevant, but formal measurement is weak. The result is systematic under-visibility in neat datasets.</p></div>
        <div class="finding-card"><h3>Promo dependence</h3><p>Fashion e-commerce in the Philippines is heavily trained by campaign rhythms. A brand that cannot manage promo mechanics will struggle against the market’s reference price expectations.</p></div>
      </div>
    </section>

    <section class="section">
      <div class="panel">
        <div class="section-head"><h2>Methodology & source register</h2><p>${dataset.meta.methodology}</p></div>
        <ul class="sources">${sources}</ul>
      </div>
    </section>

    <footer>
      Built from public-source desk research on ${new Date(dataset.meta.builtAt).toUTCString()}. Confidence tags are explicit because pretending certainty is for consultants with prettier invoices.
    </footer>
  </div>
</body>
</html>`;

fs.writeFileSync(path.join(dist, 'index.html'), html);
console.log('Wrote dist/index.html');
