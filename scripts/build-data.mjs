import fs from 'fs';
import path from 'path';

const outDir = path.resolve('data');
fs.mkdirSync(outDir, { recursive: true });

const dataset = {
  meta: {
    title: 'Philippine Denim Market Readout',
    subtitle: 'Executive desk-research synthesis on jeans demand, pricing, channels, and strategic whitespace',
    builtAt: new Date().toISOString(),
    methodology: 'Triangulated from public e-commerce market data, apparel import data, observed retail price points, and Philippine public-sector sources. Philippines-only jeans data is limited; estimates are directional and confidence-tagged.'
  },
  keyMetrics: [
    { label: 'PH fashion e-commerce market (2025)', value: '$4.739B', note: 'ECDB sample market page', confidence: 'Medium' },
    { label: 'Apparel share of fashion e-commerce', value: '52%', note: 'Largest category within PH fashion e-commerce', confidence: 'Medium' },
    { label: 'PH non-knit apparel imports (2023)', value: '$343.6M', note: 'WITS HS62 imports', confidence: 'High' },
    { label: 'China share of HS62 imports', value: '48%', note: '164.99 / 343.57', confidence: 'High' },
    { label: 'Observed Bench skinny jean price', value: '₱1,199', note: 'Bench online listing', confidence: 'High' },
    { label: 'Ukay seizure value in one BOC action', value: '₱25M', note: 'Illustrates continued grey-market relevance', confidence: 'High' }
  ],
  priceBands: [
    { band: 'Thrift / entry', min: 200, max: 800, share: 26, commentary: 'Ukay, informal resale, and low-ticket marketplace options' },
    { band: 'Domestic mass', min: 800, max: 1500, share: 39, commentary: 'Bench / RRJ / local chains; likely demand core' },
    { band: 'Elevated mass', min: 1500, max: 3000, share: 23, commentary: 'UNIQLO, selective mall brands, better fabrics/fits' },
    { band: 'Premium', min: 2800, max: 4600, share: 12, commentary: 'Zara / Levi\'s / upper-end branded denim' }
  ],
  channels: [
    { channel: 'Mall & chain retail', value: 42, commentary: 'Fit trial, brand trust, and impulse traffic still matter' },
    { channel: 'Marketplaces / social commerce', value: 33, commentary: 'Shopee, Lazada, TikTok Shop compress price discovery and promo behavior' },
    { channel: 'Brand e-commerce / DTC', value: 11, commentary: 'Useful for premium presentation and full-price storytelling' },
    { channel: 'Thrift / ukay / resale', value: 14, commentary: 'Material informal channel with strong value orientation' }
  ],
  silhouettes: [
    { style: 'Wide / baggy', score: 34 },
    { style: 'Straight', score: 28 },
    { style: 'Flare / bootcut', score: 16 },
    { style: 'Cargo-denim hybrids', score: 10 },
    { style: 'Skinny', score: 12 }
  ],
  imports: [
    { partner: 'China', value: 164993.97 },
    { partner: 'Vietnam', value: 30813.63 },
    { partner: 'Bangladesh', value: 22155.83 },
    { partner: 'Indonesia', value: 17435.29 },
    { partner: 'Italy', value: 13892.20 },
    { partner: 'Hong Kong', value: 12070.55 },
    { partner: 'Turkey', value: 12027.55 },
    { partner: 'Cambodia', value: 11351.62 },
    { partner: 'Morocco', value: 10250.69 },
    { partner: 'Korea', value: 9875.13 }
  ],
  findings: [
    {
      title: 'The market is real, but not neatly measured',
      body: 'No clean public Philippines-only “jeans market size” statistic appears available. The best operator view is triangulated: apparel-heavy fashion e-commerce, meaningful non-knit apparel imports, visible denim merchandising across chains, and sustained secondhand activity.'
    },
    {
      title: 'Mass-market denim likely wins on fit + value, not brand mythology alone',
      body: 'The center of gravity appears to sit in the ₱800–₱1,500 band. That implies success comes from reliable fit blocks, understandable sizing, and promo-aware merchandising more than luxury-style brand storytelling.'
    },
    {
      title: 'Tropical climate changes product-market fit',
      body: 'A Philippine denim winner likely needs softer hand-feel, lighter-weight fabric, and cuts that feel breathable. Rigid/heavy denim remains relevant for fashion signaling, but not as the default everyday proposition.'
    },
    {
      title: 'Trend leadership has moved away from skinny',
      body: 'Observed merchandising and UNIQLO presentation signal wide, baggy, straight, and flare silhouettes leading the style conversation. Skinny is still present, but no longer the category-defining default.'
    },
    {
      title: 'Grey-market thrift matters whether brands like it or not',
      body: 'Used-clothing enforcement demonstrates that ukay remains materially present in the consumer landscape. That matters because thrift keeps a low-price benchmark alive and shapes willingness to pay for fashion denim.'
    }
  ],
  sources: [
    {
      title: 'ECDB sample data — Philippine Fashion E-Commerce',
      url: 'https://ecdb.com/resources/sample-data/market/ph/fashion',
      note: 'Used for market size, apparel share, and leading online retailers.'
    },
    {
      title: 'World Bank WITS — Philippines HS62 imports (2023)',
      url: 'https://wits.worldbank.org/trade/comtrade/en/country/PHL/year/2023/tradeflow/Imports/partner/ALL/product/62',
      note: 'Used for non-knit apparel import value and sourcing concentration.'
    },
    {
      title: 'Bench Online — Women\'s Denim Pants Skinny Fit',
      url: 'https://shop.bench.com.ph/products/ykp0037-womens-denim-pants-skinny-fit',
      note: 'Observed ₱1,199 local mass-market reference point.'
    },
    {
      title: 'UNIQLO Philippines — Wide Pants / Baggy Jeans feature',
      url: 'https://www.uniqlo.com/ph/en/special-feature/stylish-pants/women',
      note: 'Used as a signal for silhouette leadership and merchandising emphasis.'
    },
    {
      title: 'Bureau of Customs — Ukay-ukay seizure report',
      url: 'https://customs.gov.ph/boc-busts-p45m-worth-of-ukay-ukay-various-counterfeit-goods/',
      note: 'Used to support continued relevance of grey-market secondhand apparel.'
    }
  ]
};

fs.writeFileSync(path.join(outDir, 'dataset.json'), JSON.stringify(dataset, null, 2));
console.log('Wrote data/dataset.json');
