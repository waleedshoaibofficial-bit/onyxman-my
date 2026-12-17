#!/usr/bin/env node
/**
 * ONYXMEN.MY — INTERACTIVE MALAYSIA BUYER UTILITY TOOLS BUILDER (EN + BM)
 * Generates 4 zero-overlap, client-side interactive editorial tools:
 *   1. /tools/authenticity-checker-malaysia/
 *   2. /ms/alat/semak-botol-original-malaysia/
 *   3. /tools/formula-finder-malaysia/
 *   4. /ms/alat/kalkulator-suplemen-lelaki-malaysia/
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderLuxuryShell, DOMAIN_ORIGIN } from '../components/LuxuryShell.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..', '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const TOOLS_EDITORIAL_CSS = `
<style>
  .onyx-tool-stage {
    background: #07080B;
    color: #F4F1EA;
    padding: clamp(2rem, 4vw, 3.6rem) clamp(1.25rem, 3.5vw, 3rem) 5.5rem;
    border-top: 1px solid rgba(212, 175, 55, 0.28);
    border-bottom: 1px solid rgba(212, 175, 55, 0.22);
    margin: 0 0 2rem 0;
  }
  .onyx-tool-wrap { max-width: 1180px; margin: 0 auto; }
  .onyx-tool-kicker {
    font-family: 'Montserrat', -apple-system, sans-serif;
    font-size: 0.72rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #D4AF37;
    display: block;
    margin-bottom: 0.65rem;
  }
  .onyx-tool-title {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: clamp(1.9rem, 3.3vw, 2.85rem);
    font-weight: 500;
    line-height: 1.14;
    color: #F4F1EA;
    margin: 0 0 0.85rem 0;
  }
  .onyx-tool-lead {
    font-size: 0.98rem;
    line-height: 1.72;
    color: #C6C1B7;
    max-width: 78ch;
    margin: 0 0 2rem 0;
  }
  .onyx-tool-split {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: clamp(1.5rem, 3.5vw, 3.2rem);
    align-items: start;
  }
  @media (max-width: 880px) { .onyx-tool-split { grid-template-columns: 1fr; } }
  .onyx-tool-controls { display: flex; flex-direction: column; gap: 1.55rem; }
  .onyx-control-group { border-top: 1px solid rgba(212, 175, 55, 0.24); padding-top: 1rem; }
  .onyx-control-label {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 0.76rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #E8CA7D;
    margin-bottom: 0.75rem;
    font-weight: 600;
  }
  .onyx-opt-row { display: flex; flex-wrap: wrap; gap: 0.55rem; }
  .onyx-opt-btn {
    background: #101218;
    color: #E6E1D6;
    border: 1px solid rgba(212, 175, 55, 0.26);
    border-radius: 2px;
    padding: 0.68rem 0.95rem;
    font-family: 'Montserrat', -apple-system, sans-serif;
    font-size: 0.82rem;
    line-height: 1.35;
    cursor: pointer;
    text-align: left;
    transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
    flex: 1 1 180px;
  }
  .onyx-opt-btn:hover { border-color: #E8CA7D; background: #171A22; }
  .onyx-opt-btn[aria-pressed="true"] {
    background: rgba(212, 175, 55, 0.14);
    border-color: #D4AF37;
    color: #FFFFFF;
    box-shadow: inset 3px 0 0 #D4AF37;
  }
  .onyx-range-wrap { display: flex; flex-direction: column; gap: 0.6rem; }
  .onyx-range-slider { width: 100%; accent-color: #D4AF37; cursor: pointer; height: 6px; }
  .onyx-range-ticks { display: flex; justify-content: space-between; font-size: 0.74rem; color: #9E9A91; }
  .onyx-result-panel {
    background: #0D0F14;
    border-top: 2px solid #D4AF37;
    border-bottom: 1px solid rgba(212, 175, 55, 0.26);
    padding: clamp(1.35rem, 2.8vw, 2.1rem);
  }
  .onyx-score-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(234, 230, 223, 0.14);
    margin-bottom: 1.15rem;
  }
  .onyx-score-num {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: clamp(2.2rem, 4vw, 3.4rem);
    line-height: 1.05;
    color: #E8CA7D;
    font-weight: 600;
  }
  .onyx-verdict-tag {
    font-size: 0.72rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    padding: 0.35rem 0.7rem;
    border: 1px solid #D4AF37;
    border-radius: 2px;
    font-weight: 700;
  }
  .onyx-verdict-high { color: #FF8A7A; border-color: #FF8A7A; background: rgba(255, 92, 74, 0.12); }
  .onyx-verdict-warn { color: #F5C76B; border-color: #F5C76B; background: rgba(245, 199, 107, 0.12); }
  .onyx-verdict-safe { color: #7EE0A3; border-color: #7EE0A3; background: rgba(46, 139, 87, 0.16); }
  .onyx-meter-track { width: 100%; height: 6px; background: rgba(255, 255, 255, 0.09); margin-bottom: 1.25rem; overflow: hidden; }
  .onyx-meter-fill { height: 100%; background: #D4AF37; transition: width 0.25s ease, background-color 0.25s ease; }
  .onyx-findings-list { list-style: none; padding: 0; margin: 0 0 1.4rem 0; display: flex; flex-direction: column; gap: 0.75rem; }
  .onyx-findings-list li { font-size: 0.88rem; line-height: 1.58; color: #E3DFD6; padding-left: 1rem; border-left: 2px solid rgba(212, 175, 55, 0.45); }
  .onyx-clock-row { display: flex; justify-content: space-between; gap: 1rem; padding: 0.65rem 0; border-bottom: 1px solid rgba(234, 230, 223, 0.12); font-size: 0.86rem; color: #E3DFD6; }
  .onyx-clock-time { color: #E8CA7D; font-weight: 600; white-space: nowrap; }
  .onyx-action-bar { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.35rem; }
  .onyx-cta-gold {
    display: inline-flex; align-items: center; justify-content: center;
    background: #D4AF37; color: #07080B; border: 1px solid #D4AF37; border-radius: 2px;
    padding: 0.82rem 1.25rem; font-family: 'Montserrat', -apple-system, sans-serif;
    font-size: 0.78rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
    text-decoration: none; cursor: pointer; flex: 1 1 200px;
  }
  .onyx-cta-outline {
    display: inline-flex; align-items: center; justify-content: center;
    background: transparent; color: #F4F1EA; border: 1px solid rgba(212, 175, 55, 0.55); border-radius: 2px;
    padding: 0.82rem 1.25rem; font-family: 'Montserrat', -apple-system, sans-serif;
    font-size: 0.78rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
    text-decoration: none; cursor: pointer; flex: 1 1 200px;
  }
  .onyx-editorial-band { background: #FFFFFF; color: #141518; padding: clamp(2rem, 4vw, 3.2rem) clamp(1.25rem, 3.5vw, 3rem); border-bottom: 1px solid rgba(18, 19, 21, 0.1); }
  .onyx-editorial-band h2 { font-family: 'Cormorant Garamond', Georgia, serif; font-size: clamp(1.65rem, 2.7vw, 2.3rem); color: #121315; margin: 0 0 0.85rem 0; }
  .onyx-editorial-band h3 { font-family: 'Montserrat', -apple-system, sans-serif; font-size: 1rem; letter-spacing: 0.04em; color: #121315; margin: 1.5rem 0 0.55rem 0; }
  .onyx-editorial-band p, .onyx-editorial-band li { font-size: 0.94rem; line-height: 1.75; color: #2B2D33; margin-bottom: 0.8rem; }
  .onyx-spec-table { width: 100%; border-collapse: collapse; margin: 1.25rem 0 1.5rem 0; font-size: 0.86rem; }
  .onyx-spec-table th, .onyx-spec-table td { text-align: left; padding: 0.78rem 0.85rem; border-bottom: 1px solid rgba(18, 19, 21, 0.14); }
  .onyx-spec-table th { font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: #5C4914; background: #FAF8F2; }
  .onyx-faq-item { border-top: 1px solid rgba(18, 19, 21, 0.14); padding: 1rem 0; }
  .onyx-faq-item summary { cursor: pointer; font-weight: 600; color: #121315; font-size: 0.96rem; list-style: none; }
  .onyx-faq-item p { margin-top: 0.65rem; margin-bottom: 0; }
  .onyx-cross-links { display: flex; flex-wrap: wrap; gap: 0.85rem; margin-top: 1.4rem; }
  .onyx-cross-links a { color: #121315; border-bottom: 1px solid #D4AF37; text-decoration: none; font-size: 0.86rem; font-weight: 600; padding-bottom: 0.2rem; }
</style>
`;

function buildToolSchemaGraph({ canonicalUrl, title, description, lang, appName, appCategory, breadcrumbs, faqs }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${DOMAIN_ORIGIN}/#organization`,
        name: 'Onyxmen Malaysia',
        url: `${DOMAIN_ORIGIN}/`,
        telephone: '+60-14-298-5919',
        email: 'sales@onyxmen.my',
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { '@id': `${DOMAIN_ORIGIN}/#website` },
        datePublished: '2026-12-17',
        dateModified: '2026-12-17',
      },
      {
        '@type': 'WebApplication',
        '@id': `${canonicalUrl}#webapp`,
        name: appName,
        url: canonicalUrl,
        description,
        applicationCategory: appCategory,
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        inLanguage: lang,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'MYR' },
        publisher: { '@id': `${DOMAIN_ORIGIN}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: b.url,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}


function renderAuthenticityToolPage(isMs) {
  const canonicalPath = isMs ? '/ms/alat/semak-botol-original-malaysia/' : '/tools/authenticity-checker-malaysia/';
  const enPath = '/tools/authenticity-checker-malaysia/';
  const msPath = '/ms/alat/semak-botol-original-malaysia/';
  const canonicalUrl = `${DOMAIN_ORIGIN}${canonicalPath}`;
  const title = isMs
    ? 'Semak Botol Original vs Tiruan Malaysia [Alat Percuma 2027]'
    : 'Fake vs Original Supplement Checker Malaysia [2027 Free Tool]';
  const description = isMs
    ? '✓ Alat percuma semak risiko botol original vs tiruan Hammer of Thor, Horsemen, Grow XL & Magnum Pump XR di Malaysia: semak harga, kapsul & seal sebelum COD.'
    : '✓ Free Malaysia Fake vs Original Bottle Risk Checker for Hammer of Thor, Horsemen, Grow XL & Magnum Pump XR: check price, capsule count & seal before COD.';

  const faqs = isMs
    ? [
        { q: 'Bagaimanakah kalkulator risiko botol original vs tiruan ini mengira skor?', a: 'Alat ini menilai empat penanda fizikal dan ekonomi sebenar di Malaysia: harga ditawarkan berbanding kos ekstrak botani tulen (RM 159 rasmi), kiraan kapsul tepat mengikut SKU (20 kapsul bagi Horsemen dan Hammer of Thor; 30 kapsul bagi Grow XL dan Magnum Pump XR), kewujudan seal induksi kilang, serta perlindungan COD semak dahulu.' },
        { q: 'Mengapa harga RM 30 hingga RM 65 dalam talian mendapat skor risiko melampau?', a: 'Kos bahan mentah ekstrak berpiawai seperti Tongkat Ali 100:1, Tribulus 60% Saponin, dan sarung kapsul vegetarian HPMC kalis lembap tidak memungkinkan jualan runcit bawah RM 75. Harga terlalu murah lazimnya menandakan kapsul kanji kosong atau campuran bahan kimia terlarang.' },
        { q: 'Adakah Hammer of Thor atau Grow XL asli dijual dalam pek blister 10 biji?', a: 'Tidak pernah. Stok rasmi Malaysia hanya dibungkus dalam botol kilang kedap induksi dengan kiraan tepat: 20 kapsul (Horsemen dan Hammer of Thor) atau 30 kapsul (Grow XL dan Magnum Pump XR).' },
        { q: 'Bolehkah saya menyemak botol dahulu sebelum membayar tunai kepada kurier di Malaysia?', a: 'Ya. Setiap tempahan melalui onyxmen.my atau WhatsApp +60 14-298 5919 menyokong Cash On Delivery (COD) bungkusan polos OM Fulfilment ke semua 16 negeri termasuk Sabah dan Sarawak.' },
      ]
    : [
        { q: 'How does this Malaysia Fake vs. Original Bottle Risk Checker compute its score?', a: 'It evaluates four verifiable Malaysia market signals: quoted Ringgit price against authentic standardized extract economics (RM 159 official retail), exact factory capsule count per SKU (20 caps for Horsemen and Hammer of Thor; 30 caps for Grow XL and Magnum Pump XR), heat-sealed induction liner integrity, and buyer payment protection via Inspect-First COD.' },
        { q: 'Why do RM 30 to RM 65 marketplace listings trigger an extreme fake risk warning?', a: 'Standardized Malaysian Tongkat Ali 100:1, Bulgarian Tribulus 60% Saponins, and moisture-barrier HPMC plant shells carry fixed production costs. Listings priced below RM 75 overwhelmingly contain inert starch powder or undeclared synthetic compounds.' },
        { q: 'Are authentic Hammer of Thor, Horsemen, Grow XL, or Magnum Pump XR sold in 10-pill blisters?', a: 'Never. Genuine Onyxmen Malaysia stock arrives exclusively in factory induction-sealed bottles holding exact counts: 20 Capsules (Horsemen), 20 Veg. Capsules (Hammer of Thor), 30 Capsules (Grow XL), and 30 Black Capsules (Magnum Pump XR).' },
        { q: 'Can Malaysian buyers inspect parcel integrity before paying the courier?', a: 'Yes. Orders placed through onyxmen.my or WhatsApp +60 14-298 5919 include nationwide Inspect-First Cash On Delivery (COD) in unmarked OM Fulfilment cartons across Peninsular Malaysia, Sabah, and Sarawak.' },
      ];

  const breadcrumbs = isMs
    ? [{ name: 'Utama Malaysia', url: `${DOMAIN_ORIGIN}/ms/` }, { name: 'Panduan & Alat', url: `${DOMAIN_ORIGIN}/ms/panduan/` }, { name: 'Semak Botol Original', url: canonicalUrl }]
    : [{ name: 'Onyxmen Malaysia', url: `${DOMAIN_ORIGIN}/` }, { name: 'Guides & Tools', url: `${DOMAIN_ORIGIN}/guides/` }, { name: 'Fake vs Original Checker', url: canonicalUrl }];

  const schemaGraph = buildToolSchemaGraph({
    canonicalUrl, title, description, lang: isMs ? 'ms-MY' : 'en-MY',
    appName: isMs ? 'Alat Semakan Risiko Botol Original vs Tiruan Malaysia' : 'Onyxmen Malaysia Fake vs Original Supplement Risk Checker',
    appCategory: 'HealthApplication', breadcrumbs, faqs,
  });

  const bodyContent = `
  ${TOOLS_EDITORIAL_CSS}
  <section class="onyx-tool-stage" aria-label="${isMs ? 'Alat Semakan Risiko Botol Malaysia' : 'Interactive Bottle Authenticity Risk Diagnostic'}">
    <div class="onyx-tool-wrap">
      <span class="onyx-tool-kicker">${isMs ? 'ALAT DIAGNOSTIK PERCUMA 2027 · SEMAKAN SEBELUM BAYAR COD MALAYSIA' : 'FREE 2027 MALAYSIA DIAGNOSTIC UTILITY · PRE-PURCHASE COUNTERFEIT SCREENING'}</span>
      <h2 class="onyx-tool-title">${isMs ? 'Semak Risiko Botol Tiruan Sebelum Anda Membeli Dalam Talian.' : 'Screen Any Online Supplement Offer for Counterfeit Risk Before Paying.'}</h2>
      <p class="onyx-tool-lead">${isMs
        ? 'Pilih nama formulasi, laraskan harga yang ditawarkan penjual (RM 25 hingga RM 200), pilih format bungkusan, dan kaedah bayaran. Enjin kami mengira skor risiko tiruan 0–100 serta-merta mengikut piawaian rasmi Malaysia.'
        : 'Pick the supplement formula, slide the quoted Ringgit price (RM 25 to RM 200), choose the packaging format, and pick the seller payment method. Our browser engine immediately calculates counterfeit risk (0–100) against verified Malaysia SKU specs.'}</p>

      <div class="onyx-tool-split" id="onyx-auth-app" data-lang="${isMs ? 'ms' : 'en'}">
        <div class="onyx-tool-controls">
          <div class="onyx-control-group">
            <div class="onyx-control-label"><span>${isMs ? '01 · Pilih Formulasi Disemak' : '01 · Select Supplement SKU'}</span></div>
            <div class="onyx-opt-row" data-group="sku">
              <button type="button" class="onyx-opt-btn" data-val="hammer-of-thor" aria-pressed="true"><strong>Hammer of Thor</strong><br />20 Veg Caps · 500mg</button>
              <button type="button" class="onyx-opt-btn" data-val="horsemen" aria-pressed="false"><strong>Horsemen</strong><br />20 Caps · 500mg</button>
              <button type="button" class="onyx-opt-btn" data-val="grow-xl" aria-pressed="false"><strong>Grow XL / GrowXL</strong><br />30 Caps · 550mg</button>
              <button type="button" class="onyx-opt-btn" data-val="magnum-pump-xr" aria-pressed="false"><strong>Magnum Pump XR</strong><br />30 Black Caps · 600mg</button>
            </div>
          </div>
          <div class="onyx-control-group">
            <div class="onyx-control-label"><span>${isMs ? '02 · Harga Ditawarkan Penjual (1 Botol)' : '02 · Seller Quoted Price (1 Bottle)'}</span><strong id="auth-price-display" style="color:#FFFFFF;font-size:0.95rem;">RM 49</strong></div>
            <div class="onyx-range-wrap">
              <input id="auth-price-slider" class="onyx-range-slider" type="range" min="25" max="200" step="1" value="49" aria-label="${isMs ? 'Harga ditawarkan dalam Ringgit Malaysia' : 'Quoted price in MYR'}" />
              <div class="onyx-range-ticks"><span>RM 25</span><span>RM 65</span><span>RM 110</span><span>RM 159 (Rasmi)</span><span>RM 200</span></div>
            </div>
          </div>
          <div class="onyx-control-group">
            <div class="onyx-control-label"><span>${isMs ? '03 · Format Bungkusan & Kiraan Kapsul' : '03 · Packaging Format & Capsule Count'}</span></div>
            <div class="onyx-opt-row" data-group="pack">
              <button type="button" class="onyx-opt-btn" data-val="blister" aria-pressed="true">${isMs ? 'Pek Blister 4–10 Biji / Tiada Botol' : 'Loose 4–10 Pill Blister / No Bottle'}</button>
              <button type="button" class="onyx-opt-btn" data-val="unsealed" aria-pressed="false">${isMs ? 'Botol Tanpa Seal Induksi Kilang' : 'Bottle Missing Induction Foil Seal'}</button>
              <button type="button" class="onyx-opt-btn" data-val="sealed" aria-pressed="false">${isMs ? 'Botol Kedap Induksi (20 / 30 Kapsul Tepat)' : 'Factory Induction-Sealed Exact Count'}</button>
            </div>
          </div>
          <div class="onyx-control-group">
            <div class="onyx-control-label"><span>${isMs ? '04 · Kaedah Bayaran & Penjual' : '04 · Seller Payment & Verification'}</span></div>
            <div class="onyx-opt-row" data-group="pay">
              <button type="button" class="onyx-opt-btn" data-val="transfer" aria-pressed="true">${isMs ? 'Pindahan Bank Awal Sahaja (Tiada COD)' : 'Upfront Bank Transfer Only (No COD)'}</button>
              <button type="button" class="onyx-opt-btn" data-val="market" aria-pressed="false">${isMs ? 'Penjual Rawak Tanpa Meja Semakan' : 'Unverified Reseller / No Batch Desk'}</button>
              <button type="button" class="onyx-opt-btn" data-val="cod" aria-pressed="false">${isMs ? 'COD Semak Botol Dahulu (Onyxmen.my)' : 'Inspect-First COD (Onyxmen.my Official)'}</button>
            </div>
          </div>
        </div>
        <aside class="onyx-result-panel" aria-live="polite">
          <div class="onyx-score-header">
            <div>
              <span class="onyx-tool-kicker" style="margin-bottom:0.25rem;">${isMs ? 'INDEKS RISIKO TIRUAN' : 'COUNTERFEIT RISK INDEX'}</span>
              <div class="onyx-score-num"><span id="auth-score-val">100</span><span style="font-size:1.1rem;color:#9E9A91;"> / 100</span></div>
            </div>
            <span id="auth-verdict-badge" class="onyx-verdict-tag onyx-verdict-high">${isMs ? 'RISIKO SANGAT TINGGI' : 'EXTREME FAKE RISK'}</span>
          </div>
          <div class="onyx-meter-track"><div id="auth-meter-fill" class="onyx-meter-fill" style="width:100%;background:#FF6B5B;"></div></div>
          <h3 id="auth-summary-head" style="font-family:'Cormorant Garamond',Georgia,serif;font-size:1.45rem;color:#FFFFFF;margin:0 0 0.85rem 0;">${isMs ? 'Amaran Merah: Harga & Bungkusan Berisiko Tinggi Tiruan' : 'Red Alert: High Probability of Counterfeit or Tampered Stock'}</h3>
          <ul id="auth-findings" class="onyx-findings-list">
            <li>${isMs ? 'Harga RM 49 jauh di bawah kos pengeluaran ekstrak tulen (RM 159 rasmi).' : 'RM 49 falls far below authentic standardized extract economics (RM 159 official).'}</li>
          </ul>
          <div style="font-size:0.8rem;color:#C6C1B7;border-top:1px solid rgba(234,230,223,0.14);padding-top:0.85rem;">
            <strong style="color:#E8CA7D;">${isMs ? 'Spesifikasi Rasmi Disahkan:' : 'Verified Authentic Specification:'}</strong>
            <span id="auth-official-spec"> Hammer of Thor · SKU ONYX-HT-20 · 20 Veg. Capsules · RM 159 / RM 286 (-10%) / RM 405 (-15%)</span>
          </div>
          <div class="onyx-action-bar">
            <button type="button" id="auth-order-btn" class="onyx-cta-gold" data-quick-add="hammer" data-open-order-drawer="true" data-order-product="hammer-of-thor" data-order-qty="2">${isMs ? 'Tempah Original COD · 2 Botol RM 286 (-10%)' : 'Order Verified COD · 2 Bottles RM 286 (-10%)'}</button>
            <a id="auth-wa-link" class="onyx-cta-outline" href="https://wa.me/60142985919" target="_blank" rel="noopener noreferrer">${isMs ? 'Sahkan Foto Botol Di WhatsApp' : 'Verify Photo on KL WhatsApp Desk'}</a>
          </div>
        </aside>
      </div>
    </div>
    <script>
    (function(){
      var root = document.getElementById('onyx-auth-app'); if (!root) return;
      var isMs = root.getAttribute('data-lang') === 'ms';
      var state = { sku: 'hammer-of-thor', price: 49, pack: 'blister', pay: 'transfer' };
      var SKUS = {
        'hammer-of-thor': { name: 'Hammer of Thor', specEn: 'Hammer of Thor · SKU ONYX-HT-20 · 20 Veg. Capsules (60% Saponin Tribulus) · RM 159 / RM 286 (-10% Free COD) / RM 405 (-15%)', specMs: 'Hammer of Thor · SKU ONYX-HT-20 · 20 Kapsul Veg (60% Saponin Tribulus) · RM 159 / RM 286 (-10% COD Percuma) / RM 405 (-15%)', count: '20 Veg. Capsules' },
        'horsemen': { name: 'Horsemen 500mg', specEn: 'Horsemen · SKU ONYX-HM-20 · 20 Capsules x 500mg (150mg Tongkat Ali 100:1 & Black Maca) · RM 159 / RM 286 (-10%) / RM 405 (-15%)', specMs: 'Horsemen · SKU ONYX-HM-20 · 20 Kapsul x 500mg (150mg Tongkat Ali 100:1 & Maca Hitam) · RM 159 / RM 286 (-10%) / RM 405 (-15%)', count: '20 Capsules x 500mg' },
        'grow-xl': { name: 'Grow XL / GrowXL', specEn: 'Grow XL · SKU ONYX-GX-30 · 30 Capsules x 550mg (Extra-Strength Tongkat Ali & Maca) · RM 159 / RM 286 (-10%) / RM 405 (-15%)', specMs: 'Grow XL · SKU ONYX-GX-30 · 30 Kapsul x 550mg (Tongkat Ali Ekstra Kuat & Maca) · RM 159 / RM 286 (-10%) / RM 405 (-15%)', count: '30 Capsules x 550mg' },
        'magnum-pump-xr': { name: 'Magnum Pump XR', specEn: 'Magnum Pump XR · SKU ONYX-MP-30 · 30 Black Capsules x 600mg (0mg Caffeine L-Arginine NO) · RM 159 / RM 286 (-10%) / RM 405 (-15%)', specMs: 'Magnum Pump XR · SKU ONYX-MP-30 · 30 Kapsul Hitam x 600mg (0mg Kafein Nitrik Oksida) · RM 159 / RM 286 (-10%) / RM 405 (-15%)', count: '30 Black Capsules x 600mg' }
      };
      function recalc() {
        var s = SKUS[state.sku], score = 0, notes = [];
        if (state.price < 75) { score += 46; notes.push(isMs ? 'Amaran Harga Melampau (RM ' + state.price + '): Kos ekstrak botani tulen tidak memungkinkan harga bawah RM 75. Risiko tinggi pil kanji atau bahan kimia terlarang.' : 'Severe Price Red Flag (RM ' + state.price + '): Authentic standardized extracts cannot retail below RM 75. High risk of starch filler or undeclared synthetic drugs.'); }
        else if (state.price < 135) { score += 24; notes.push(isMs ? 'Harga Bawah Piawaian (RM ' + state.price + '): Di bawah harga rasmi 1 botol RM 159 Malaysia. Semak kod kelompok dan seal induksi dengan teliti.' : 'Below-Benchmark Price (RM ' + state.price + '): Sits under Malaysia official RM 159 single-bottle benchmark. Inspect batch print and foil seal closely.'); }
        else { score += 4; notes.push(isMs ? 'Julat Harga Munasabah (RM ' + state.price + '): Selaras dengan kos ekstrak tulen rasmi RM 159 (atau RM 143/botol pada pakej 2 botol RM 286).' : 'Realistic Retail Range (RM ' + state.price + '): Aligns with official RM 159 single bottle or RM 143/bottle on 2-pack RM 286.'); }
        if (state.pack === 'blister') { score += 36; notes.push(isMs ? 'Bungkusan Tidak Sah: ' + s.name + ' tulen TIDAK pernah dijual dalam blister 4–10 biji. Stok rasmi hanya dalam botol kedap ' + s.count + '.' : 'Invalid Packaging: Genuine ' + s.name + ' is NEVER packed in loose 4–10 pill blisters. Official stock arrives in sealed ' + s.count + ' bottles.'); }
        else if (state.pack === 'unsealed') { score += 28; notes.push(isMs ? 'Tiada Seal Induksi: Tanpa lapisan foil kedap haba di mulut botol, kapsul terdedah kepada lembapan iklim Malaysia atau pengisian semula.' : 'Missing Induction Seal: Without a factory heat-sealed foil liner under the cap, capsules risk tropical moisture spoilage or tampering.'); }
        else { score += 2; notes.push(isMs ? 'Format Botol Lulus: Botol kedap induksi kilang dengan kiraan tepat ' + s.count + ' menepati piawaian Onyxmen Malaysia.' : 'Bottle Spec Passed: Factory induction-sealed bottle with exact ' + s.count + ' count matches official Malaysia specs.'); }
        if (state.pay === 'transfer') { score += 18; notes.push(isMs ? 'Risiko Bayaran Awal: Penjual tanpa COD menafikan hak anda menyemak kotak fizikal sebelum membayar.' : 'Upfront Payment Risk: Sellers refusing Cash On Delivery remove your door-step inspection safeguard.'); }
        else if (state.pay === 'market') { score += 12; notes.push(isMs ? 'Penjual Rawak: Pengedar tidak disahkan sering mencampurkan stok lama dan tidak sekata.' : 'Unverified Reseller: Random third-party listings often mix cross-border batches without lot verification.'); }
        else { notes.push(isMs ? 'Perlindungan COD Maksimum: Bungkusan polos OM Fulfilment membolehkan anda menyemak botol dahulu sebelum membayar tunai.' : 'Maximum Buyer Protection: Inspect-First COD via OM Fulfilment protects your money until delivery.'); }
        if (score > 100) score = 100;
        document.getElementById('auth-price-display').textContent = 'RM ' + state.price;
        document.getElementById('auth-score-val').textContent = String(score);
        var fill = document.getElementById('auth-meter-fill'), badge = document.getElementById('auth-verdict-badge'), head = document.getElementById('auth-summary-head');
        fill.style.width = score + '%';
        if (score >= 60) { fill.style.background = '#FF6B5B'; badge.className = 'onyx-verdict-tag onyx-verdict-high'; badge.textContent = isMs ? 'RISIKO SANGAT TINGGI' : 'EXTREME FAKE RISK'; head.textContent = isMs ? 'Amaran Merah: Jangan Bayar Tawaran Berisiko Tiruan Ini' : 'Red Alert: High Probability of Counterfeit or Tampered Stock'; }
        else if (score >= 25) { fill.style.background = '#F5C76B'; badge.className = 'onyx-verdict-tag onyx-verdict-warn'; badge.textContent = isMs ? 'RISIKO SEDERHANA' : 'MODERATE RISK'; head.textContent = isMs ? 'Perlu Pengesahan Tambahan Sebelum Mengambil Kapsul Ini' : 'Caution: Verify Batch Print & Foil Seal Before Paying'; }
        else { fill.style.background = '#38A169'; badge.className = 'onyx-verdict-tag onyx-verdict-safe'; badge.textContent = isMs ? 'LULUS PIAWAIAN ASLI' : 'VERIFIED AUTHENTIC PROFILE'; head.textContent = isMs ? 'Menepati Penanda Ketulenan Rasmi Onyxmen Malaysia' : 'Matches Official Onyxmen Malaysia Authenticity Standards'; }
        document.getElementById('auth-findings').innerHTML = notes.map(function(n){ return '<li>' + n + '</li>'; }).join('');
        document.getElementById('auth-official-spec').textContent = ' ' + (isMs ? s.specMs : s.specEn);
        var QMAP = { 'horsemen': 'horsemen', 'hammer-of-thor': 'hammer', 'grow-xl': 'growxl', 'magnum-pump-xr': 'magnum' };
        var btn = document.getElementById('auth-order-btn');
        btn.setAttribute('data-order-product', state.sku);
        btn.setAttribute('data-quick-add', QMAP[state.sku] || 'hammer');
        btn.textContent = isMs ? 'Tempah ' + s.name + ' Original · 2 Botol RM 286 (-10%)' : 'Order Verified ' + s.name + ' · 2 Bottles RM 286 (-10%)';
        var waMsg = isMs ? 'Hi Onyxmen KL, saya guna Alat Semak Botol Original untuk ' + s.name + ' (RM ' + state.price + ', Skor ' + score + '/100). Saya ingin sahkan stok original & COD RM 286.' : 'Hi Onyxmen KL, I checked ' + s.name + ' on the Authenticity Checker (RM ' + state.price + ', Risk ' + score + '/100). Please confirm verified COD (2 Bottles RM 286).';
        document.getElementById('auth-wa-link').href = 'https://wa.me/60142985919?text=' + encodeURIComponent(waMsg);
      }
      root.querySelectorAll('.onyx-opt-row').forEach(function(row){
        var group = row.getAttribute('data-group');
        row.querySelectorAll('.onyx-opt-btn').forEach(function(btn){
          btn.addEventListener('click', function(){
            row.querySelectorAll('.onyx-opt-btn').forEach(function(b){ b.setAttribute('aria-pressed', 'false'); });
            btn.setAttribute('aria-pressed', 'true');
            state[group] = btn.getAttribute('data-val');
            recalc();
          });
        });
      });
      document.getElementById('auth-price-slider').addEventListener('input', function(){ state.price = Number(this.value); recalc(); });
      recalc();
    })();
    </script>
  </section>

  <section class="onyx-editorial-band" aria-label="${isMs ? 'Jadual Piawaian Fizikal Malaysia' : 'Official Physical Verification Benchmarks'}">
    <div class="onyx-tool-wrap">
      <h2>${isMs ? 'Jadual Piawaian Fizikal 2027: Empat Botol Sah Onyxmen Malaysia' : '2027 Physical Inspection Ledger: Verified Standards Across All 4 Flagship SKUs'}</h2>
      <p>${isMs
        ? 'Pasaran suplemen lelaki atas talian di Malaysia sering dicemari pek tiruan murah menggunakan nama jenama terkenal tetapi diisi serbuk kanji kosong atau sebatian sintetik terlarang yang menyebabkan sakit kepala berdenyut dan tekanan jantung. Semak setiap botol yang anda terima berpandukan jadual rasmi 2027 ini.'
        : 'Online supplement marketplaces in Malaysia frequently host unverified cross-border listings borrowing popular product names while substituting empty starch fillers or undeclared synthetic compounds that trigger throbbing migraines and elevated heart rate. Cross-check every parcel against this standardized 2027 reference ledger.'}</p>
      <table class="onyx-spec-table">
        <thead><tr><th>${isMs ? 'Formulasi & SKU' : 'Formula & Official SKU'}</th><th>${isMs ? 'Kiraan & Sarung Sah' : 'Verified Count & Shell'}</th><th>${isMs ? 'Penanda Bahan Aktif' : 'Standardized Bioactive Core'}</th><th>${isMs ? 'Harga Rasmi Malaysia' : 'Official Malaysia COD'}</th></tr></thead>
        <tbody>
          <tr><td><strong>Hammer of Thor</strong> (ONYX-HT-20)</td><td>20 ${isMs ? 'Kapsul Veg HPMC × 500mg' : 'Plant HPMC Veg Caps × 500mg'}</td><td>Tribulus 60% Saponins + Peruvian Maca + Zinc</td><td>RM 159 (1) · RM 286 (2, -10%) · RM 405 (3, -15%)</td></tr>
          <tr><td><strong>Horsemen</strong> (ONYX-HM-20)</td><td>20 ${isMs ? 'Kapsul Herba × 500mg' : 'Concentrated Caps × 500mg'}</td><td>150mg Tongkat Ali 100:1 + 100mg Black Maca</td><td>RM 159 (1) · RM 286 (2, -10%) · RM 405 (3, -15%)</td></tr>
          <tr><td><strong>Grow XL / GrowXL</strong> (ONYX-GX-30)</td><td>30 ${isMs ? 'Kapsul Harian × 550mg' : 'Daily Capsules × 550mg'}</td><td>Extra-Strength Tongkat Ali + Gelatinized Maca</td><td>RM 159 (1) · RM 286 (2, -10%) · RM 405 (3, -15%)</td></tr>
          <tr><td><strong>Magnum Pump XR</strong> (ONYX-MP-30)</td><td>30 ${isMs ? 'Kapsul Hitam × 600mg (0mg Kafein)' : 'Black Caps × 600mg (0mg Caffeine)'}</td><td>L-Arginine HCl + L-Citrulline + Black Ginger</td><td>RM 159 (1) · RM 286 (2, -10%) · RM 405 (3, -15%)</td></tr>
        </tbody>
      </table>
      <h3>${isMs ? 'Tiga Tanda Amaran Fisiologi Pil Tercemar Bahan Kimia' : 'Three Physiological Warning Signs of Chemically Spiked Fakes'}</h3>
      <p>${isMs
        ? 'Ekstrak herba tulen seperti Tongkat Ali, Akar Maca, dan Tribulus membina daya tahan secara berperingkat dalam tempoh 7 hingga 30 hari—bukannya melalui kejutan kimia 20 minit. Hentikan pengambilan serta-merta jika mana-mana produk luar menimbulkan sakit kepala berdenyut kuat, muka panas merah menyala, hidung tersumbat mendadak, atau degupan jantung laju ketika berehat.'
        : 'Authentic botanical extracts build physical stamina progressively over 7 to 30 days—never via a harsh 20-minute chemical surge. Stop using any unverified online product immediately if it causes severe throbbing headaches, intense facial flushing, sudden nasal congestion, or resting heart palpitations.'}</p>
      <h3>${isMs ? 'Perlindungan COD Semak Dahulu Ke Seluruh 16 Negeri Malaysia' : 'Nationwide Inspect-First COD Protection Across All 16 Malaysia States'}</h3>
      <p>${isMs
        ? 'Semua tempahan di onyxmen.my dihantar dari pusat pengedaran Kuala Lumpur (50450) dalam kotak polos OM Fulfilment Logistics ke Selangor, Johor, Pulau Pinang, Perak, Melaka, Kelantan, Sabah, dan Sarawak. Pembeli boleh mengesahkan bungkusan dan seal kilang dahulu sebelum membayar tunai kepada kurier atau bertanya terus di WhatsApp +60 14-298 5919.'
        : 'Every order via onyxmen.my dispatches from our Kuala Lumpur fulfilment desk (50450) in plain OM Fulfilment Logistics cartons across Selangor, Johor, Penang, Perak, Melaka, Kelantan, Sabah, and Sarawak—protecting Malaysian buyers with Inspect-First Cash On Delivery and live lot confirmation on WhatsApp +60 14-298 5919.'}</p>
      <div class="onyx-cross-links">
        <a href="${isMs ? '/ms/alat/kalkulator-suplemen-lelaki-malaysia/' : '/tools/formula-finder-malaysia/'}">${isMs ? '→ Buka Kalkulator Pilihan Formula & Jadual 24 Jam' : '→ Open Interactive Formula & 24-Hour Schedule Finder'}</a>
        <a href="${isMs ? '/ms/panduan/hammer-of-thor-original-vs-tiruan-malaysia/' : '/guides/hammer-of-thor-original-vs-fake-malaysia/'}">${isMs ? '→ Panduan Hammer of Thor Original vs Tiruan' : '→ Hammer of Thor Original vs Fake Guide'}</a>
        <a href="${isMs ? '/ms/panduan/grow-xl-original-vs-tiruan-malaysia/' : '/guides/grow-xl-original-vs-fake-malaysia/'}">${isMs ? '→ Panduan Grow XL Original vs Tiruan' : '→ Grow XL Original vs Fake Guide'}</a>
      </div>
    </div>
  </section>

  <section class="onyx-editorial-band" aria-label="${isMs ? 'Soalan Lazim Semakan Ketulenan' : 'Authenticity Checker FAQ'}">
    <div class="onyx-tool-wrap">
      <h2>${isMs ? 'Soalan Lazim: Semakan Botol Original & Keselamatan COD Malaysia' : 'Frequently Asked Questions: Bottle Authenticity & Malaysia COD Safety'}</h2>
      ${faqs.map((f, idx) => `<details class="onyx-faq-item"${idx === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
    </div>
  </section>
  `;

  return renderLuxuryShell({
    lang: isMs ? 'ms-MY' : 'en-MY', title, description, canonicalPath, alternatePathEn: enPath, alternatePathMs: msPath,
    ogImage: '/assets/products/lineup-hero-stage.webp', schemaGraphJson: schemaGraph, bodyContent,
    activeNav: 'guides', productSlug: 'hammer-of-thor', defaultQty: 2, includeSealStrip: true,
  });
}


function renderFormulaFinderPage(isMs) {
  const canonicalPath = isMs ? '/ms/alat/kalkulator-suplemen-lelaki-malaysia/' : '/tools/formula-finder-malaysia/';
  const enPath = '/tools/formula-finder-malaysia/';
  const msPath = '/ms/alat/kalkulator-suplemen-lelaki-malaysia/';
  const canonicalUrl = `${DOMAIN_ORIGIN}${canonicalPath}`;
  const title = isMs
    ? 'Kalkulator Suplemen Lelaki & Jadual Makan Malaysia [2027]'
    : 'Mens Vitality Formula & Daily Schedule Finder Malaysia [2027]';
  const description = isMs
    ? '✓ Kalkulator percuma pilih suplemen lelaki & jadual makan 24 jam di Malaysia: padankan umur, syif kerja & tabiat kopi dengan Horsemen, Grow XL & Hammer.'
    : '✓ Free Malaysia Men Supplement Formula & 24-Hour Schedule Calculator: match your age, shift, kopi habits & goal to Horsemen, Hammer of Thor, Grow XL & NO.';

  const faqs = isMs
    ? [
        { q: 'Bagaimanakah kalkulator ini memilih antara Horsemen, Hammer of Thor, Grow XL dan Magnum Pump XR?', a: 'Enjin padanan ini mengambil kira matlamat utama anda (tenaga harian sebulan penuh, kepekatan herba malam, sarung kapsul 100% vegetarian tumbuhan, atau pam otot gim bebas kafein), julat umur, syif kerja, dan tabiat minum kopi O atau teh tarik untuk mencadangkan formula terbaik beserta jam pengambilan tepat.' },
        { q: 'Mengapa jadual 24 jam ini meletakkan jarak 60 minit daripada kopi O atau teh tarik?', a: 'Sebatian tanin dan asid klorogenik dalam kopi O kaw dan teh tarik boleh mengikat mineral Zink Bisglycinate serta memperlahankan penyerapan herba jika ditelan serentak. Jarak 60 minit memastikan serapan nutrien kekal maksimum.' },
        { q: 'Bolehkah pekerja syif malam atau lelaki berumur 45+ tahun menggunakan jadual kalkulator ini?', a: 'Ya. Kalkulator ini menyelaraskan waktu hidangan utama syif malam supaya tidur siang tidak terganggu, dan menyertakan peringatan semakan doktor bagi pengguna berusia 45+ tahun yang mengambil ubat preskripsi kronik.' },
        { q: 'Berapakah penjimatan kos harian antara pakej 1 botol (RM 159) dan 2 botol (RM 286)?', a: 'Pakej 2 botol RM 286 menjimatkan RM 32 (Diskaun 10% + Pos COD Percuma) dan menurunkan kos harian kepada RM 4.77 sehari bagi formula 30 kapsul atau RM 7.15 sehari bagi formula 20 kapsul.' },
      ]
    : [
        { q: 'How does this calculator match me to Horsemen, Hammer of Thor, Grow XL, or Magnum Pump XR?', a: 'It evaluates your primary vitality objective (all-day 30-day stamina, concentrated evening herbal reserve, 100% plant vegetarian HPMC shell, or stimulant-free gym nitric oxide flow), age bracket, work shift, and kopi/teh tarik schedule to recommend the sharpest SKU match plus an exact 24-hour intake clock.' },
        { q: 'Why does the personalized clock schedule a 60-minute gap away from kopi O and teh tarik?', a: 'Concentrated coffee and tea tannins can chelate trace minerals like Zinc Bisglycinate and slow alkaloid uptake if swallowed simultaneously. Keeping a simple 60-minute buffer lets Malaysian men enjoy regular coffee while maximizing capsule absorption.' },
        { q: 'Is the schedule safe for night-shift workers and Malaysian men over 45?', a: 'Yes. Night-shift selections anchor intake around your main shift meal without caffeine insomnia, and men aged 45+ receive a built-in reminder to check the full ingredient list with their doctor if taking blood-pressure or cardiac prescriptions.' },
        { q: 'How much does the 2-bottle RM 286 cycle save per day compared to single bottles?', a: 'Locking in 2 bottles at RM 286 saves RM 32 instantly (10% OFF vs RM 318 plus Free Nationwide COD), cutting daily cost to RM 4.77/day on 30-capsule formulas or RM 7.15/day on 20-capsule concentrated reserves.' },
      ];

  const breadcrumbs = isMs
    ? [{ name: 'Utama Malaysia', url: `${DOMAIN_ORIGIN}/ms/` }, { name: 'Panduan & Alat', url: `${DOMAIN_ORIGIN}/ms/panduan/` }, { name: 'Kalkulator Formula & Jadual', url: canonicalUrl }]
    : [{ name: 'Onyxmen Malaysia', url: `${DOMAIN_ORIGIN}/` }, { name: 'Guides & Tools', url: `${DOMAIN_ORIGIN}/guides/` }, { name: 'Formula & Schedule Finder', url: canonicalUrl }];

  const schemaGraph = buildToolSchemaGraph({
    canonicalUrl, title, description, lang: isMs ? 'ms-MY' : 'en-MY',
    appName: isMs ? 'Kalkulator Pilihan Suplemen Lelaki & Jadual 24 Jam Malaysia' : 'Onyxmen Malaysia Personalized Formula & 24-Hour Schedule Finder',
    appCategory: 'HealthApplication', breadcrumbs, faqs,
  });

  const bodyContent = `
  ${TOOLS_EDITORIAL_CSS}
  <section class="onyx-tool-stage" aria-label="${isMs ? 'Kalkulator Pilihan Formula & Jadual Makan 24 Jam Malaysia' : 'Interactive Malaysia Formula & 24-Hour Intake Schedule Finder'}">
    <div class="onyx-tool-wrap">
      <span class="onyx-tool-kicker">${isMs ? 'KALKULATOR PERIBADI PERCUMA 2027 · PADANAN FORMULA & JAM PENGAMBILAN MALAYSIA' : 'FREE 2027 MALAYSIA PERSONALIZER · FORMULA MATCH & 24-HOUR INTAKE CLOCK'}</span>
      <h2 class="onyx-tool-title">${isMs ? 'Cari Formulasi Tepat & Bina Jadual Makan 24 Jam Mengikut Rutin Anda.' : 'Match Your Ideal Formula & Generate a Custom 24-Hour Malaysian Intake Clock.'}</h2>
      <p class="onyx-tool-lead">${isMs
        ? 'Pilih matlamat utama, lingkungan umur, waktu syif kerja, dan tabiat kopi atau teh tarik anda. Enjin kami menjana padanan botol terbaik, jadual makan mengikut jam tempatan Malaysia, sasaran air kosong, dan kiraan kos harian sebenar.'
        : 'Choose your main objective, age bracket, daily work shift, and kopi or teh tarik habit. Our tool instantly outputs your best-fit Onyxmen bottle, an exact Malaysian 24-hour intake timetable, hydration target, and real per-day Ringgit cost.'}</p>

      <div class="onyx-tool-split" id="onyx-finder-app" data-lang="${isMs ? 'ms' : 'en'}">
        <div class="onyx-tool-controls">
          <div class="onyx-control-group">
            <div class="onyx-control-label"><span>${isMs ? '01 · Matlamat Utama Anda' : '01 · Primary Vitality Objective'}</span></div>
            <div class="onyx-opt-row" data-group="goal">
              <button type="button" class="onyx-opt-btn" data-val="daily" aria-pressed="true"><strong>${isMs ? 'Tenaga Harian 30 Hari' : 'All-Day 30-Day Stamina'}</strong><br />${isMs ? 'Rutin pagi mudah sebulan penuh' : 'Effortless full-month daily drive'}</button>
              <button type="button" class="onyx-opt-btn" data-val="evening" aria-pressed="false"><strong>${isMs ? 'Kepekatan Herba Malam' : 'Evening Concentrated Reserve'}</strong><br />${isMs ? 'Tongkat Ali 100:1 + Maca Hitam' : 'Tongkat Ali 100:1 + Black Maca'}</button>
              <button type="button" class="onyx-opt-btn" data-val="veg" aria-pressed="false"><strong>${isMs ? '100% Kapsul Vegetarian' : '100% Plant Vegetarian Shell'}</strong><br />${isMs ? 'Tribulus 60% Saponin HPMC' : '60% Saponin Tribulus HPMC'}</button>
              <button type="button" class="onyx-opt-btn" data-val="gym" aria-pressed="false"><strong>${isMs ? 'Gim & Aliran Darah (0 Kafein)' : 'Gym Pump & Blood Flow (0 Caffeine)'}</strong><br />${isMs ? 'Nitrik Oksida latihan malam' : 'Stimulant-free Nitric Oxide'}</button>
            </div>
          </div>
          <div class="onyx-control-group">
            <div class="onyx-control-label"><span>${isMs ? '02 · Lingkungan Umur Anda' : '02 · Your Age Bracket'}</span></div>
            <div class="onyx-opt-row" data-group="age">
              <button type="button" class="onyx-opt-btn" data-val="21-34" aria-pressed="false">21 – 34 ${isMs ? 'Tahun' : 'Years'}</button>
              <button type="button" class="onyx-opt-btn" data-val="35-44" aria-pressed="true">35 – 44 ${isMs ? 'Tahun' : 'Years'}</button>
              <button type="button" class="onyx-opt-btn" data-val="45-54" aria-pressed="false">45 – 54 ${isMs ? 'Tahun' : 'Years'}</button>
              <button type="button" class="onyx-opt-btn" data-val="55+" aria-pressed="false">55+ ${isMs ? 'Tahun' : 'Years'}</button>
            </div>
          </div>
          <div class="onyx-control-group">
            <div class="onyx-control-label"><span>${isMs ? '03 · Rutin Kerja & Senaman Harian' : '03 · Daily Work & Training Shift'}</span></div>
            <div class="onyx-opt-row" data-group="shift">
              <button type="button" class="onyx-opt-btn" data-val="office" aria-pressed="true">${isMs ? 'Pejabat / Bisnes (9 Pagi – 6 Petang)' : 'Office / Business (9 AM – 6 PM)'}</button>
              <button type="button" class="onyx-opt-btn" data-val="night" aria-pressed="false">${isMs ? 'Syif Malam / Pemandu Jarak Jauh' : 'Night Shift / Long-Haul Driving'}</button>
              <button type="button" class="onyx-opt-btn" data-val="gym" aria-pressed="false">${isMs ? 'Gim / Futsal Malam (7:30 – 10 PM)' : 'Evening Gym / Futsal (7:30 – 10 PM)'}</button>
            </div>
          </div>
          <div class="onyx-control-group">
            <div class="onyx-control-label"><span>${isMs ? '04 · Tabiat Kopi O / Teh Tarik' : '04 · Kopi O / Teh Tarik Habit'}</span></div>
            <div class="onyx-opt-row" data-group="coffee">
              <button type="button" class="onyx-opt-btn" data-val="morning" aria-pressed="true">${isMs ? 'Kopi Pagi (7:30 – 9:00 AM)' : 'Morning Kopi (7:30 – 9:00 AM)'}</button>
              <button type="button" class="onyx-opt-btn" data-val="afternoon" aria-pressed="false">${isMs ? 'Teh Tarik Petang (2:00 – 4:00 PM)' : 'Afternoon Teh Tarik (2:00 – 4:00 PM)'}</button>
              <button type="button" class="onyx-opt-btn" data-val="none" aria-pressed="false">${isMs ? 'Tiada Kafein / Air Kosong Sahaja' : 'No Coffee / Plain Water Only'}</button>
            </div>
          </div>
        </div>
        <aside class="onyx-result-panel" aria-live="polite">
          <div class="onyx-score-header">
            <div>
              <span class="onyx-tool-kicker" style="margin-bottom:0.25rem;">${isMs ? 'PADANAN FORMULA TERBAIK ANDA' : 'YOUR PERSONALIZED FORMULA MATCH'}</span>
              <div id="finder-sku-name" class="onyx-score-num">Grow XL</div>
            </div>
            <span id="finder-daily-cost" class="onyx-verdict-tag onyx-verdict-safe">RM 4.77 / ${isMs ? 'HARI' : 'DAY'}</span>
          </div>
          <p id="finder-why" style="font-size:0.9rem;line-height:1.62;color:#E3DFD6;margin:0 0 1.15rem 0;"></p>
          <span class="onyx-tool-kicker" style="margin-bottom:0.45rem;">${isMs ? 'JADUAL PENGAMBILAN 24 JAM MALAYSIA ANDA' : 'YOUR CUSTOM 24-HOUR MALAYSIA INTAKE CLOCK'}</span>
          <div id="finder-clock"></div>
          <div id="finder-safety-note" style="font-size:0.8rem;color:#F5C76B;margin-top:0.95rem;line-height:1.55;"></div>
          <div class="onyx-action-bar">
            <button type="button" id="finder-order-btn" class="onyx-cta-gold" data-quick-add="growxl" data-open-order-drawer="true" data-order-product="grow-xl" data-order-qty="2">${isMs ? 'Tempah Grow XL · 2 Botol RM 286 (-10%)' : 'Reserve Grow XL · 2 Bottles RM 286 (-10%)'}</button>
            <a id="finder-wa-link" class="onyx-cta-outline" href="https://wa.me/60142985919" target="_blank" rel="noopener noreferrer">${isMs ? 'Hantar Jadual Ini Ke WhatsApp KL' : 'Send This Schedule to KL WhatsApp'}</a>
          </div>
        </aside>
      </div>
    </div>
    <script>
    (function(){
      var root = document.getElementById('onyx-finder-app'); if (!root) return;
      var isMs = root.getAttribute('data-lang') === 'ms';
      var state = { goal: 'daily', age: '35-44', shift: 'office', coffee: 'morning' };
      var MAP = {
        daily: { slug: 'grow-xl', name: 'Grow XL (30 Caps)', dayCost: 'RM 4.77', caps: 30, whyEn: '30 full 550mg capsules of Extra-Strength Malaysian Tongkat Ali & Peruvian Maca built for seamless 30-to-60 day daily stamina without complex scheduling.', whyMs: '30 kapsul 550mg Tongkat Ali Ekstra Kuat & Akar Maca Peru yang direka untuk stamina harian 30 hingga 60 hari tanpa jadual rumit.' },
        evening: { slug: 'horsemen', name: 'Horsemen (20 Caps)', dayCost: 'RM 7.15', caps: 20, whyEn: 'Concentrated 500mg reserve pairing 150mg Tongkat Ali 100:1, 100mg Black Maca, Epimedium & Panax Ginseng for focused evening vitality.', whyMs: 'Formulasi pekat 500mg menggabungkan 150mg Tongkat Ali 100:1, 100mg Maca Hitam, Epimedium & Ginseng Merah untuk kepekatan tenaga malam.' },
        veg: { slug: 'hammer-of-thor', name: 'Hammer of Thor (20 Veg)', dayCost: 'RM 7.15', caps: 20, whyEn: '100% plant-derived HPMC vegetarian shell anchored by 60%-saponin Bulgarian Tribulus Terrestris, Maca & chelated Zinc Bisglycinate.', whyMs: 'Sarung kapsul 100% tumbuhan vegetarian HPMC berasaskan Tribulus 60% Saponin, Akar Maca & Zink Bisglycinate tanpa gelatin haiwan.' },
        gym: { slug: 'magnum-pump-xr', name: 'Magnum Pump XR (30 Black)', dayCost: 'RM 4.77', caps: 30, whyEn: '0mg caffeine extended-release Nitric Oxide matrix (L-Arginine + L-Citrulline Malate + Black Ginger) for evening gym pumps and vascular flow with zero sleep disruption.', whyMs: 'Matriks Nitrik Oksida 0mg kafein (L-Arginine + L-Citrulline + Halia Hitam) untuk pam otot gim malam dan aliran darah lancar tanpa insomnia.' }
      };
      function update() {
        var m = MAP[state.goal];
        document.getElementById('finder-sku-name').textContent = m.name;
        document.getElementById('finder-daily-cost').textContent = m.dayCost + ' / ' + (isMs ? 'HARI (2 BOTOL)' : 'DAY (2-PACK)');
        document.getElementById('finder-why').textContent = isMs ? m.whyMs : m.whyEn;
        var rows = [];
        var isAfternoonTea = state.coffee === 'afternoon';
        var teaRow = { t: '3:00 PM', d: isMs ? 'Teh Tarik petang dibenarkan — kekalkan jarak 60 minit daripada sebarang kapsul.' : 'Afternoon teh tarik is fine — keep a 60-minute buffer from any capsule dose.' };
        if (state.shift === 'night' && state.goal === 'gym') {
          if (isAfternoonTea) rows.push(teaRow);
          rows.push({ t: '5:15 PM', d: isMs ? 'Hidangan ringan pra-gim sebelum syif malam (protein + karbohidrat sederhana).' : 'Light pre-workout meal before night shift (lean protein + moderate carbs).' });
          rows.push({ t: '6:00 PM', d: isMs ? 'Telan 1 kapsul ' + m.name + ' bersama 350ml air suhu bilik (40 min sebelum gim).' : 'Take 1 capsule ' + m.name + ' with 350ml room-temp water (40 min pre-workout).' });
          rows.push({ t: '6:45 PM', d: isMs ? 'Sesi gim pra-syif malam — aliran darah Nitrik Oksida 0mg kafein tanpa letih melampau.' : 'Pre-shift gym training — 0mg caffeine Nitric Oxide flow with zero crash during night duty.' });
          rows.push({ t: '9:00 PM+', d: isMs ? 'Mula syif malam & cukupkan 2.5L–3.0L air kosong sepanjang tugas.' : 'Begin night shift hydrated (2.5L–3.0L plain water across shift hours).' });
        } else if (state.goal === 'gym' || state.shift === 'gym') {
          if (isAfternoonTea) rows.push(teaRow);
          rows.push({ t: '6:15 PM', d: isMs ? 'Makan ringan sebelum latihan (protein + karbohidrat sederhana).' : 'Light pre-training meal (lean protein + moderate carbs).' });
          rows.push({ t: '7:30 PM', d: isMs ? 'Telan 1 kapsul ' + m.name + ' bersama 350ml air suhu bilik (40 min sebelum gim).' : 'Take 1 capsule ' + m.name + ' with 350ml room-temp water (40 min pre-workout).' });
          rows.push({ t: '8:15 PM', d: isMs ? 'Sesi gim / futsal — 0mg kafein memastikan tidur malam kekal lena.' : 'Gym / futsal session — 0mg stimulants preserve deep overnight sleep.' });
        } else if (state.shift === 'night') {
          if (isAfternoonTea) rows.push(teaRow);
          rows.push({ t: '7:00 PM', d: isMs ? 'Hidangan utama sebelum syif malam (telur, ikan, atau nasi campur).' : 'Main pre-shift meal with healthy dietary fats (eggs, fish, or nasi campur).' });
          rows.push({ t: '7:45 PM', d: isMs ? 'Telan 1 kapsul ' + m.name + ' bersama 300ml air kosong (30–45 min selepas makan).' : 'Take 1 capsule ' + m.name + ' with 300ml plain water (30–45 min post-meal).' });
          rows.push({ t: '9:00 PM+', d: isMs ? 'Jika minum kopi syif malam, tunggu sekurang-kurangnya 60 minit selepas kapsul.' : 'If drinking shift coffee, wait at least 60 minutes after swallowing your capsule.' });
        } else if (state.goal === 'daily') {
          var capTime = state.coffee === 'morning' ? '10:00 AM' : '9:00 AM';
          rows.push({ t: '8:15 AM', d: isMs ? 'Sarapan pagi seimbang' + (state.coffee === 'morning' ? ' + Kopi O / Teh Tarik pagi anda.' : ' bersama air kosong.') : 'Balanced Malaysian breakfast' + (state.coffee === 'morning' ? ' + your regular morning kopi.' : ' with plain water.') });
          rows.push({ t: capTime, d: isMs ? 'Telan 1 kapsul ' + m.name + ' bersama 300ml air suam (jarak 60 min daripada kopi).' : 'Take 1 capsule ' + m.name + ' with 300ml warm water (60-min coffee buffer).' });
          if (isAfternoonTea) rows.push(teaRow);
          rows.push({ t: '4:00 – 9:00 PM', d: isMs ? 'Cukupkan 2.5L–3.0L air kosong & elak air kelapa dalam tempoh 2 jam daripada kapsul.' : 'Reach 2.5L–3.0L plain water daily & space coconut water 2 hours away.' });
        } else {
          if (isAfternoonTea) rows.push(teaRow);
          rows.push({ t: '7:30 PM', d: isMs ? 'Makan malam berlauk dengan sumber lemak sihat untuk serapan saponin maksimum.' : 'Balanced dinner with natural dietary fats to maximize saponin bioavailability.' });
          rows.push({ t: '8:15 PM', d: isMs ? 'Telan 1 kapsul ' + m.name + ' bersama 300ml air suam (30–45 min selepas makan malam).' : 'Take 1 capsule ' + m.name + ' with 300ml warm water (30–45 min post-dinner).' });
          rows.push({ t: '11:00 PM', d: isMs ? 'Sasaran 7 jam tidur berkualiti bagi pemulihan hormon semula jadi.' : 'Target 7 hours deep sleep to amplify natural overnight recovery.' });
        }
        document.getElementById('finder-clock').innerHTML = rows.map(function(r){
          return '<div class="onyx-clock-row"><span class="onyx-clock-time">' + r.t + '</span><span>' + r.d + '</span></div>';
        }).join('');
        var ageWarn = (state.age === '45-54' || state.age === '55+')
          ? (isMs ? 'Nota Umur ' + state.age + ': Kitaran 60–90 hari (2–3 botol) memberi hasil paling mantap. Rujuk doktor dahulu jika mengambil ubat darah tinggi, jantung, atau kencing manis.' : 'Age ' + state.age + ' Note: 60–90 day continuity (2–3 bottles) yields peak adaptation. Consult your doctor first if taking blood-pressure, cardiac, or diabetes prescriptions.')
          : (isMs ? 'Nota Kitaran (' + state.age + '): Kekalkan 1 kapsul pada jam sama setiap hari selama 20–60 hari untuk hasil adaptogenik maksimum.' : 'Cycle Note (' + state.age + '): Take 1 capsule at the exact same clock hour for 20–60 consecutive days for full adaptogenic conditioning.');
        document.getElementById('finder-safety-note').textContent = ageWarn;
        var QMAP = { 'horsemen': 'horsemen', 'hammer-of-thor': 'hammer', 'grow-xl': 'growxl', 'magnum-pump-xr': 'magnum' };
        var btn = document.getElementById('finder-order-btn');
        btn.setAttribute('data-order-product', m.slug);
        btn.setAttribute('data-quick-add', QMAP[m.slug] || 'growxl');
        btn.textContent = isMs ? 'Tempah ' + m.name + ' · 2 Botol RM 286 (-10%)' : 'Reserve ' + m.name + ' · 2 Bottles RM 286 (-10%)';
        var waMsg = isMs ? 'Hi Onyxmen KL, Kalkulator Formula mencadangkan ' + m.name + ' (Umur ' + state.age + ', Syif ' + state.shift + '). Saya ingin tempah pakej 2 Botol RM 286 COD Rahsia.' : 'Hi Onyxmen KL, the Formula Finder matched me to ' + m.name + ' (Age ' + state.age + ', Shift ' + state.shift + '). I want to reserve the 2-Bottle RM 286 Discreet COD pack.';
        document.getElementById('finder-wa-link').href = 'https://wa.me/60142985919?text=' + encodeURIComponent(waMsg);
      }
      root.querySelectorAll('.onyx-opt-row').forEach(function(row){
        var group = row.getAttribute('data-group');
        row.querySelectorAll('.onyx-opt-btn').forEach(function(btn){
          btn.addEventListener('click', function(){
            row.querySelectorAll('.onyx-opt-btn').forEach(function(b){ b.setAttribute('aria-pressed', 'false'); });
            btn.setAttribute('aria-pressed', 'true');
            state[group] = btn.getAttribute('data-val');
            update();
          });
        });
      });
      update();
    })();
    </script>
  </section>

  <section class="onyx-editorial-band" aria-label="${isMs ? 'Metodologi Padanan Biologi Malaysia' : 'Malaysian Biological Matching Methodology'}">
    <div class="onyx-tool-wrap">
      <h2>${isMs ? 'Sains Di Sebalik Padanan Formula & Masa Pengambilan Di Iklim Tropika Malaysia' : 'Biochemistry Behind Formula Selection & Chronobiological Timing in Malaysia'}</h2>
      <p>${isMs
        ? 'Ramai lelaki Malaysia membeli suplemen pertama secara rawak tanpa memadankan mekanisme bahan aktif dengan gaya hidup sebenar mereka. Akibatnya, pekerja syif malam mengambil formula pagi pada masa salah, manakala penggiat gim malam mengambil serbuk berkafein tinggi yang merosakkan tidur.'
        : 'Most Malaysian men pick their first vitality bottle by guesswork without aligning botanical pharmacology to their real work hours, age, and meal habits. Matching the right capsule architecture to your daily rhythm dramatically improves consistency and physiological output.'}</p>
      <table class="onyx-spec-table">
        <thead><tr><th>${isMs ? 'Profil Pembeli Malaysia' : 'Malaysian Buyer Profile'}</th><th>${isMs ? 'Padanan Utama' : 'Primary Match'}</th><th>${isMs ? 'Tingkap Pengambilan' : 'Optimal Window'}</th><th>${isMs ? 'Kos Harian (2 Botol RM 286)' : 'Daily Cost (2-Pack RM 286)'}</th></tr></thead>
        <tbody>
          <tr><td>${isMs ? 'Pekerja Pejabat & Bapa Sibuk (30 Hari Mudah)' : 'Busy Office Professionals & Fathers (Full Month)'}</td><td><strong>Grow XL</strong> (30 Caps)</td><td>${isMs ? '30–45 min selepas sarapan' : '30–45 min post-breakfast'}</td><td>RM 4.77 / ${isMs ? 'hari' : 'day'} (60 ${isMs ? 'hari' : 'days'})</td></tr>
          <tr><td>${isMs ? 'Fokus Kepekatan Malam & Tongkat Ali 100:1' : 'Evening Concentrated Reserve & Tongkat Ali 100:1'}</td><td><strong>Horsemen</strong> (20 Caps)</td><td>${isMs ? '45 min selepas makan malam' : '45 min post-dinner'}</td><td>RM 7.15 / ${isMs ? 'hari' : 'day'} (40 ${isMs ? 'hari' : 'days'})</td></tr>
          <tr><td>${isMs ? 'Keutamaan 100% Sarung Vegetarian & Tribulus' : '100% Plant HPMC Vegetarian Shell & Tribulus'}</td><td><strong>Hammer of Thor</strong> (20 Veg)</td><td>${isMs ? '30–45 min selepas makan utama' : '30–45 min post-main meal'}</td><td>RM 7.15 / ${isMs ? 'hari' : 'day'} (40 ${isMs ? 'hari' : 'days'})</td></tr>
          <tr><td>${isMs ? 'Latihan Gim / Futsal Malam Bebas Kafein' : 'Evening Gym / Futsal Athletes (0mg Caffeine)'}</td><td><strong>Magnum Pump XR</strong> (30 Black)</td><td>${isMs ? '40–45 min sebelum senaman' : '40–45 min pre-training'}</td><td>RM 4.77 / ${isMs ? 'hari' : 'day'} (60 ${isMs ? 'hari' : 'days'})</td></tr>
        </tbody>
      </table>
      <h3>${isMs ? 'Mengapa Jarak Kopi O, Lemak Hidangan & Air 3 Liter Menentukan Keberkesanan' : 'Why Kopi Buffering, Dietary Lipids, and 3L Hydration Multiply Results'}</h3>
      <p>${isMs
        ? 'Saponin steroid dalam Tribulus Terrestris dan ginsenosida Panax Ginseng diserap jauh lebih cekap apabila wujud garam hempedu selepas hidangan berlauk Malaysia seperti telur, ikan, atau ayam. Sebaliknya, asid amino Nitrik Oksida (L-Arginine dan L-Citrulline) dalam Magnum Pump XR mencapai kepekatan plasma paling cepat apabila ditelan ketika perut lebih ringan 40 minit sebelum latihan bersama 350ml air kosong.'
        : 'Steroidal saponins in Bulgarian Tribulus and ginsenosides in Panax Ginseng achieve far higher intestinal bioavailability alongside natural meal lipids such as eggs, fish, or poultry. Conversely, free-form Nitric Oxide amino acids (L-Arginine and L-Citrulline Malate) inside Magnum Pump XR reach peak plasma levels fastest on a lighter stomach 40 minutes pre-workout with 350ml water.'}</p>
      <div class="onyx-cross-links">
        <a href="${isMs ? '/ms/alat/semak-botol-original-malaysia/' : '/tools/authenticity-checker-malaysia/'}">${isMs ? '→ Semak Risiko Botol Original vs Tiruan' : '→ Open Fake vs Original Bottle Risk Checker'}</a>
        <a href="${isMs ? '/ms/perbandingan/' : '/compare/'}">${isMs ? '→ Matriks Perbandingan Lengkap 4 Formulasi' : '→ Complete 4-Formula Comparison Matrix'}</a>
        <a href="${isMs ? '/ms/panduan/pantang-larang-makan-kapsul-herba-lelaki-kopi-air-kelapa-malaysia/' : '/guides/herbal-vitality-capsule-diet-caffeine-rules-malaysia/'}">${isMs ? '→ Panduan Pantang Larang Kopi & Air Kelapa' : '→ Herbal Capsule Diet & Caffeine Rules Guide'}</a>
      </div>
    </div>
  </section>

  <section class="onyx-editorial-band" aria-label="${isMs ? 'Soalan Lazim Kalkulator Formula' : 'Formula Finder FAQ'}">
    <div class="onyx-tool-wrap">
      <h2>${isMs ? 'Soalan Lazim: Pemilihan Formula & Jadual Makan Suplemen Malaysia' : 'Frequently Asked Questions: Formula Selection & Daily Timing in Malaysia'}</h2>
      ${faqs.map((f, idx) => `<details class="onyx-faq-item"${idx === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
    </div>
  </section>
  `;

  return renderLuxuryShell({
    lang: isMs ? 'ms-MY' : 'en-MY', title, description, canonicalPath, alternatePathEn: enPath, alternatePathMs: msPath,
    ogImage: '/assets/products/grow-xl-stage.webp', schemaGraphJson: schemaGraph, bodyContent,
    activeNav: 'guides', productSlug: 'grow-xl', defaultQty: 2, includeSealStrip: true,
  });
}

function main() {
  const outputs = [
    { rel: 'tools/authenticity-checker-malaysia/index.html', html: renderAuthenticityToolPage(false) },
    { rel: 'ms/alat/semak-botol-original-malaysia/index.html', html: renderAuthenticityToolPage(true) },
    { rel: 'tools/formula-finder-malaysia/index.html', html: renderFormulaFinderPage(false) },
    { rel: 'ms/alat/kalkulator-suplemen-lelaki-malaysia/index.html', html: renderFormulaFinderPage(true) },
  ];
  for (const item of outputs) {
    const outPath = path.join(PUBLIC_DIR, item.rel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, item.html, 'utf8');
  }
  console.log(`[BUILD-TOOLS] Generated ${outputs.length} interactive EN/BM utility pages cleanly.`);
}

main();
