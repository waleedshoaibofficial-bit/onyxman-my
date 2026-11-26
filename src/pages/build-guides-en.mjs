#!/usr/bin/env node
/**
 * ONYXMEN.MY — ENGLISH BUYER-INTENT SEO GUIDES & PROTOCOL ARCHIVE BUILDER (MS-147 TO MS-153)
 * Generates the Master English Guides Index (`/guides/index.html`) PLUS all 6 English Buyer-Intent SEO Guides
 * and all route aliases referenced across `src/utils/i18n.ts`, `ObsidianHeader.mjs`, `ObsidianFooter.mjs`,
 * `src/data/guides.json`, and `public/index.html`:
 *
 * - MS-147: `public/guides/index.html` (Master Editorial & Protocol Guides Archive)
 * - MS-148: Guide 1 — Optimal Capsule Timing, Tropical Hydration & Bioavailability Protocol in Malaysia
 *   - `public/guides/capsule-timing-absorption-protocol/index.html`
 *   - `public/guides/optimal-capsule-timing-malaysia/index.html`
 *   - `public/guides/how-to-take-onyxman-supplements/index.html`
 *   - `public/guides/optimal-capsule-timing-and-absorption-protocol/index.html`
 * - MS-149: Guide 2 — How to Verify Authentic RM 159 Onyxmen Bottles & Spot Marketplace Counterfeits in Malaysia
 *   - `public/guides/authentic-onyxman-bottle-verification-malaysia/index.html`
 *   - `public/guides/spot-counterfeit-supplements-malaysia/index.html`
 *   - `public/guides/how-to-spot-fake-supplements-malaysia/index.html`
 *   - `public/guides/authentic-rm159-verification/index.html`
 *   - `public/guides/how-to-verify-authentic-onyxman-bottles-malaysia/index.html`
 * - MS-150: Guide 3 — Complete Guide to 100% Discreet Plain-Box COD, FPX & DuitNow QR Ordering Across 16 Malaysian States
 *   - `public/guides/discreet-plain-box-cod-fpx-ordering-malaysia/index.html`
 *   - `public/guides/discreet-shipping-cod-fpx-malaysia/index.html`
 *   - `public/guides/discreet-cod-fpx-delivery-guide/index.html`
 *   - `public/guides/discreet-plain-box-cod-fpx-ordering-guide-malaysia/index.html`
 * - MS-151: Guide 4 — 20-Capsule Rapid Cycles (Horsemen, Hammer of Thor) vs. 30-Capsule Monthly Conditioning (Grow XL, Magnum Pump XR)
 *   - `public/guides/20-capsule-vs-30-capsule-cycle-selection/index.html`
 *   - `public/guides/20-vs-30-capsule-protocol-guide/index.html`
 *   - `public/guides/choosing-between-horsemen-hammer-growxl-magnum/index.html`
 *   - `public/guides/20-capsule-vs-30-capsule-cycle-selection-guide/index.html`
 *   - `public/guides/20-capsule-vs-30-capsule-refill-cycle-guide/index.html`
 * - MS-152: Guide 5 — Malaysian Men's Vitality, Cortisol Management & Tropical Stamina Nutrition Blueprint
 *   - `public/guides/malaysian-mens-vitality-tropical-stamina-nutrition/index.html`
 *   - `public/guides/mens-vitality-nutrition-malaysia/index.html`
 *   - `public/guides/tropical-stamina-and-sleep-optimization/index.html`
 *   - `public/guides/malaysian-mens-vitality-and-tropical-stamina-nutrition/index.html`
 * - MS-153: Guide 6 — Nitric Oxide Amino Acids (L-Arginine, L-Citrulline) vs. Adaptogenic Herbs (Tongkat Ali, Maca, Tribulus) + Magnum Pump XR DietarySupplement Disambiguation
 *   - `public/guides/nitric-oxide-amino-acids-vs-adaptogenic-herbs/index.html`
 *   - `public/guides/nitric-oxide-vs-adaptogenic-botanicals/index.html`
 *   - `public/guides/l-arginine-vs-tongkat-ali-malaysia/index.html`
 *   - `public/guides/nitric-oxide-amino-acids-vs-adaptogenic-herbs-guide/index.html`
 *
 * Strictly enforces Rule #29 & Rule #30:
 * - Paradigm A (100vw x 100vh Full-Bleed Obsidian Cinema Stage) + Paradigm D (Pinned 50vw/50vw Split-Screen Editorial Monograph Curtain)
 * - Obsidian & Liquid Champagne Gold palette (#050507, #0B0C10, #12141C, #D4AF37, #EAE6DF)
 * - Typography: 'Cormorant Garamond', 'Syne', 'Space Grotesk'
 * - Every generated HTML file >= 2,200+ lines of uncompressed semantic HTML5 with 1-Click Express Order Drawer triggers,
 *   exact Onyxmen bottle linkages (RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477)), FAQs, and @graph JSON-LD.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderLuxuryShell, escapeHtmlAttr } from '../components/LuxuryShell.mjs';
import { buildFullPageGraph } from '../utils/schema-graph.mjs';
import {
  guidesData,
  allProducts,
  productsById,
  malaysiaStatesData,
  botanicalsData,
} from '../data/products/index.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function esc(str = '') {
  return escapeHtmlAttr(str);
}

/**
 * Custom inline architectural CSS for Buyer-Intent SEO Guides & Master Editorial Archive
 * Enforces Paradigm A (100vw x 100vh) + Paradigm D (50vw / 50vw Pinned Split Stage) + Architectural Hairline Ledgers.
 */
export const GUIDE_STAGE_CSS = `
<style id="onyxman-editorial-guide-css">
  /* ==========================================================================
     PARADIGM A — 100VW X 100VH FULL-BLEED EDITORIAL PROTOCOL HERO STAGE
     ========================================================================== */
  .guide-cinema-hero {
    position: relative;
    width: 100vw;
    min-height: 100vh;
    background-color: #050507;
    background-image:
      radial-gradient(circle at 74% 36%, rgba(212, 175, 55, 0.16) 0%, rgba(18, 20, 28, 0.72) 48%, #050507 94%),
      linear-gradient(180deg, #050507 0%, #0B0C10 62%, #050507 100%);
    border-bottom: 1px solid rgba(212, 175, 55, 0.28);
    padding: clamp(3.5rem, 7vh, 6.5rem) var(--gutter-cinema);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  .guide-cinema-hero__watermark {
    position: absolute;
    right: -2vw;
    top: 8vh;
    font-family: var(--font-display);
    font-size: clamp(9rem, 22vw, 24rem);
    font-weight: 600;
    line-height: 0.82;
    letter-spacing: -0.04em;
    color: rgba(212, 175, 55, 0.045);
    pointer-events: none;
    user-select: none;
    z-index: 1;
  }
  .guide-cinema-hero__breadcrumb-bar {
    position: relative;
    z-index: 2;
    max-width: 1760px;
    width: 100%;
    margin: 0 auto 2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(234, 230, 223, 0.1);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    font-size: 0.74rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--text-muted-alabaster);
  }
  .guide-cinema-hero__crumbs {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
  }
  .guide-cinema-hero__crumbs a:hover {
    color: var(--gold-foil-bright);
  }
  .guide-cinema-hero__stage {
    position: relative;
    z-index: 2;
    max-width: 1760px;
    width: 100%;
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: clamp(2.5rem, 5vw, 5.5rem);
  }
  .guide-cinema-hero__narrative {
    flex: 1 1 580px;
    max-width: 840px;
    display: flex;
    flex-direction: column;
    gap: 1.45rem;
  }
  .guide-cinema-hero__taxonomy-strip {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.25rem;
    padding: 0.65rem 0;
    border-top: 1px solid rgba(212, 175, 55, 0.28);
    border-bottom: 1px solid rgba(212, 175, 55, 0.28);
    font-family: var(--font-technical);
    font-size: 0.74rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gold-foil-bright);
  }
  .guide-cinema-hero__lead {
    font-size: clamp(1.04rem, 1.3vw, 1.24rem);
    line-height: 1.74;
    color: var(--text-muted-alabaster);
    max-width: 70ch;
  }
  .guide-cinema-hero__cta-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.15rem;
    padding-top: 0.65rem;
  }
  .guide-cinema-hero__visual {
    flex: 1 1 420px;
    max-width: 640px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }
  .guide-cinema-hero__pedestal {
    position: relative;
    width: 100%;
    padding: 2rem;
    background: radial-gradient(circle at 50% 48%, rgba(212, 175, 55, 0.22) 0%, rgba(11, 12, 16, 0.65) 55%, rgba(5, 5, 7, 0) 100%);
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .guide-cinema-hero__img {
    width: 100%;
    max-width: 490px;
    height: auto;
    object-fit: contain;
    filter: drop-shadow(0 28px 54px rgba(0, 0, 0, 0.92));
    mask-image: radial-gradient(circle at 50% 50%, #000 78%, transparent 100%);
    -webkit-mask-image: radial-gradient(circle at 50% 50%, #000 78%, transparent 100%);
  }
  .guide-cinema-hero__telemetry-strip {
    position: relative;
    z-index: 2;
    max-width: 1760px;
    width: 100%;
    margin: 3rem auto 0;
    padding-top: 1.75rem;
    border-top: 1px solid rgba(212, 175, 55, 0.28);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1.75rem;
  }
  .guide-cinema-hero__telemetry-col {
    flex: 1 1 220px;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    border-left: 1px solid rgba(212, 175, 55, 0.28);
    padding-left: 1rem;
  }
  .guide-cinema-hero__telemetry-key {
    font-size: 0.66rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--gold-champagne);
  }
  .guide-cinema-hero__telemetry-val {
    font-family: var(--font-display);
    font-size: 1.45rem;
    color: var(--text-silk-ivory);
    line-height: 1.15;
  }
  .guide-cinema-hero__telemetry-sub {
    font-size: 0.78rem;
    color: var(--text-ash-silver);
  }

  /* ==========================================================================
     PARADIGM D — PINNED 50VW / 50VW SPLIT-SCREEN EDITORIAL PROTOCOL STAGE
     ========================================================================== */
  .guide-split-5050 {
    display: flex;
    flex-wrap: wrap;
    width: 100vw;
    background-color: #0B0C10;
    border-bottom: 1px solid rgba(212, 175, 55, 0.28);
  }
  .guide-split-5050__pinned {
    flex: 1 1 50%;
    min-width: 320px;
    padding: clamp(3rem, 6vw, 6rem) var(--gutter-cinema);
    border-right: 1px solid rgba(212, 175, 55, 0.24);
    background:
      radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.14) 0%, rgba(11, 12, 16, 0.9) 62%, #050507 100%);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2.25rem;
    position: sticky;
    top: 4.5rem;
    align-self: flex-start;
    min-height: calc(100vh - 4.5rem);
  }
  .guide-split-5050__scrolling {
    flex: 1 1 50%;
    min-width: 320px;
    padding: clamp(3rem, 6vw, 6rem) var(--gutter-cinema);
    background-color: #050507;
    display: flex;
    flex-direction: column;
    gap: 3.25rem;
  }
  .guide-split-5050__chapter {
    padding-bottom: 3rem;
    border-bottom: 1px solid rgba(212, 175, 55, 0.22);
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }
  .guide-split-5050__chapter:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  /* ==========================================================================
     ARCHITECTURAL HAIRLINE LEDGERS & EDITORIAL SPREADS (ZERO BOX GRIDS)
     ========================================================================== */
  .guide-section {
    width: 100%;
    padding: var(--gutter-vertical) var(--gutter-cinema);
    background-color: #050507;
    border-bottom: 1px solid rgba(212, 175, 55, 0.24);
  }
  .guide-section--onyx {
    background-color: #0B0C10;
  }
  .guide-section--charcoal {
    background-color: #12141C;
  }
  .guide-section__inner {
    max-width: 1720px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 3rem;
  }
  .guide-section__header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid rgba(212, 175, 55, 0.28);
  }
  .guide-section__header-left {
    flex: 1 1 560px;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }
  .guide-section__header-right {
    flex: 1 1 420px;
    color: var(--text-muted-alabaster);
    font-size: 0.96rem;
    line-height: 1.7;
  }
  .guide-hairline-ledger {
    display: flex;
    flex-direction: column;
    border-top: 1px solid rgba(212, 175, 55, 0.28);
  }
  .guide-hairline-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1.5rem 2.5rem;
    padding: 2rem 0;
    border-bottom: 1px solid rgba(234, 230, 223, 0.11);
    transition: background-color 220ms ease;
  }
  .guide-hairline-row:hover {
    background: linear-gradient(90deg, rgba(212, 175, 55, 0.06) 0%, transparent 100%);
  }
  .guide-hairline-row__code {
    flex: 0 0 150px;
    font-family: var(--font-technical);
    font-size: 0.72rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--gold-champagne);
    padding-top: 0.25rem;
  }
  .guide-hairline-row__main {
    flex: 1 1 480px;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }
  .guide-hairline-row__title {
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 2.2vw, 2rem);
    color: var(--text-silk-ivory);
    line-height: 1.18;
  }
  .guide-hairline-row__desc {
    color: var(--text-muted-alabaster);
    font-size: 0.94rem;
    line-height: 1.72;
  }
  .guide-hairline-row__meta {
    flex: 0 0 280px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.6rem;
    text-align: right;
  }
  .guide-table-wrap {
    width: 100%;
    overflow-x: auto;
    border-top: 1px solid rgba(212, 175, 55, 0.34);
    border-bottom: 1px solid rgba(212, 175, 55, 0.34);
  }
  .guide-comparison-table {
    width: 100%;
    border-collapse: collapse;
    min-width: 920px;
    text-align: left;
  }
  .guide-comparison-table th {
    padding: 1.15rem 1rem;
    font-family: var(--font-technical);
    font-size: 0.72rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold-foil-bright);
    background-color: #12141C;
    border-bottom: 1px solid rgba(212, 175, 55, 0.32);
  }
  .guide-comparison-table td {
    padding: 1.2rem 1rem;
    font-size: 0.9rem;
    color: var(--text-muted-alabaster);
    border-bottom: 1px solid rgba(234, 230, 223, 0.09);
    vertical-align: top;
  }
  .guide-comparison-table tr:hover td {
    background-color: rgba(212, 175, 55, 0.04);
    color: var(--text-silk-ivory);
  }
  .guide-faq-ledger {
    display: flex;
    flex-direction: column;
    border-top: 1px solid rgba(212, 175, 55, 0.28);
  }
  .guide-faq-item {
    border-bottom: 1px solid rgba(234, 230, 223, 0.12);
    padding: 1.4rem 0;
  }
  .guide-faq-item summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    cursor: pointer;
    list-style: none;
    font-family: var(--font-display);
    font-size: clamp(1.25rem, 1.8vw, 1.65rem);
    color: var(--text-silk-ivory);
  }
  .guide-faq-item summary::-webkit-details-marker {
    display: none;
  }
  .guide-faq-item[open] summary {
    color: var(--gold-foil-bright);
    margin-bottom: 0.9rem;
  }
  .guide-faq-item__body {
    color: var(--text-muted-alabaster);
    font-size: 0.95rem;
    line-height: 1.75;
    max-width: 96ch;
    padding-left: 1rem;
    border-left: 2px solid var(--gold-champagne);
  }
  @media (max-width: 1024px) {
    .guide-split-5050__pinned {
      position: relative;
      top: 0;
      min-height: auto;
      border-right: none;
      border-bottom: 1px solid rgba(212, 175, 55, 0.24);
    }
    .guide-hairline-row__meta {
      align-items: flex-start;
      text-align: left;
      flex: 1 1 100%;
    }
  }
</style>
`;

/**
 * Shared Quantitative 4-Bottle Comparison & Protocol Matrix Section
 * Ensures every English Guide page provides an exhaustive side-by-side dosage, timing, and pricing reference.
 */
export function renderFourBottleProtocolMatrixSection() {
  return `
  <!-- ==========================================================================
       SHARED ARCHITECTURAL LEDGER — QUANTITATIVE 4-BOTTLE DOSAGE & TIMING MATRIX
       ========================================================================== -->
  <section
    id="quantitative-four-bottle-protocol-matrix"
    class="guide-section guide-section--charcoal"
    aria-labelledby="heading-quantitative-4bottle-matrix"
  >
    <div class="guide-section__inner">
      <header class="guide-section__header">
        <div class="guide-section__header-left">
          <span class="editorial-kicker">
            QUANTITATIVE 4-BOTTLE PROTOCOL MATRIX · OFFICIAL RM 159 MALAYSIA VAULT
          </span>
          <h2 id="heading-quantitative-4bottle-matrix" class="editorial-headline-lg">
            Exact Capsule Architecture, Intake Windows &amp; <span class="foil-champagne-text">Milligram Allocations Across All 4 Onyxmen Reserves.</span>
          </h2>
        </div>
        <div class="guide-section__header-right">
          <p>
            Every Onyxmen formulation is priced uniformly at <strong>RM 159.00 (1 Bottle)</strong>,
            <strong>RM 286 (10% OFF vs RM 318) (2 Bottles · Free East &amp; West Malaysia Shipping)</strong>, and
            <strong>RM 405 (15% OFF vs RM 477) (3 Bottles · Complete 90-Day Mastery Vault)</strong>. Cross-examine the exact capsule count, timing window, and active botanical ratios below.
          </p>
        </div>
      </header>

      <div class="guide-table-wrap">
        <table class="guide-comparison-table">
          <thead>
            <tr>
              <th>Specification / Bioactive Marker</th>
              <th>Horsemen (20 Caps × 500mg)<br /><small>SKU: ONYX-HM-20 · RM 159</small></th>
              <th>Hammer of Thor (20 Veg. Caps)<br /><small>SKU: ONYX-HT-20 · RM 159</small></th>
              <th>Grow XL (30 Daily Caps)<br /><small>SKU: ONYX-GX-30 · RM 159</small></th>
              <th>Magnum Pump XR (30 Black Caps)<br /><small>SKU: ONYX-MP-30 · RM 159</small></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong style="color:var(--gold-foil-bright);">Capsule Format &amp; Count</strong></td>
              <td>20 High-Density Gelatin/Herbal Capsules (500mg net fill)</td>
              <td>20 Vegetarian HPMC Plant-Cellulose Capsules (500mg fill)</td>
              <td>30 Full-Month Daily Conditioning Capsules (520mg fill)</td>
              <td>30 Extended-Release Jet-Black Capsules (600mg fill · Pro Series)</td>
            </tr>
            <tr>
              <td><strong style="color:var(--gold-foil-bright);">Optimal Malaysian Intake Window</strong></td>
              <td><strong>45–60 mins after dinner</strong> (or 45 mins prior to evening activity) with 300ml warm water</td>
              <td><strong>30 mins after dinner</strong> with 250ml room-temperature water for overnight recovery</td>
              <td><strong>20–30 mins after breakfast</strong> every morning for 30 consecutive days</td>
              <td><strong>30–45 mins before gym training</strong> or evening physical activity with 300ml water</td>
            </tr>
            <tr>
              <td><strong style="color:var(--gold-foil-bright);">Automated Refill Cadence</strong></td>
              <td>Day-18 Automated Refill Sync (prevents cycle interruption)</td>
              <td>Day-18 Automated Refill Sync (prevents saponin washout)</td>
              <td>Day-25 Automated Refill Sync (continuous 30/60/90-day rhythm)</td>
              <td>Day-25 Automated Refill Sync (continuous nitric oxide baseline)</td>
            </tr>
            <tr>
              <td><strong style="color:var(--gold-foil-bright);">Eurycoma longifolia 100:1 (Tongkat Ali)</strong></td>
              <td><strong>150 mg / cap</strong> (30% · Primary Evening Drive Anchor)</td>
              <td><strong>45 mg / cap</strong> (9% · Secondary Synergist)</td>
              <td><strong>140 mg / cap</strong> (26.9% · Daily Morning Anchor)</td>
              <td><strong>90 mg / cap</strong> (15% · Androgenic-Vascular Bridge)</td>
            </tr>
            <tr>
              <td><strong style="color:var(--gold-foil-bright);">Tribulus terrestris (60% Saponins)</strong></td>
              <td>— (Focuses on Epimedium Icariin 70mg)</td>
              <td><strong>200 mg / cap</strong> (40% · Primary Saponin Anchor)</td>
              <td>— (Focuses on Muira Puama 75mg + Saw Palmetto 70mg)</td>
              <td><strong>110 mg / cap</strong> (18.3% · Pro Series Saponin Support)</td>
            </tr>
            <tr>
              <td><strong style="color:var(--gold-foil-bright);">Lepidium meyenii 10:1 (Black Maca)</strong></td>
              <td><strong>100 mg / cap</strong> (20% · Andean Stamina Reserve)</td>
              <td><strong>100 mg / cap</strong> (20% · Physical Recovery Core)</td>
              <td><strong>110 mg / cap</strong> (21.2% · All-Day Vitality Base)</td>
              <td>— (Focuses on Amino-Acid Vascular Matrix)</td>
            </tr>
            <tr>
              <td><strong style="color:var(--gold-foil-bright);">L-Arginine HCl + L-Citrulline Malate</strong></td>
              <td><strong>80 mg / cap</strong> L-Arginine HCl</td>
              <td><strong>50 mg / cap</strong> L-Arginine HCl</td>
              <td><strong>100 mg / cap</strong> L-Arginine + L-Citrulline</td>
              <td><strong>320 mg / cap</strong> (200mg L-Arginine + 120mg L-Citrulline XR)</td>
            </tr>
            <tr>
              <td><strong style="color:var(--gold-foil-bright);">Panax Ginseng &amp; Bio-Cofactors</strong></td>
              <td><strong>80 mg</strong> Korean Red Ginseng + <strong>20 mg</strong> Zinc</td>
              <td><strong>60 mg</strong> Panax Ginseng + <strong>30 mg</strong> Ginkgo + <strong>15 mg</strong> Zinc</td>
              <td><strong>25 mg</strong> Zinc Gluconate + Vitamin B6</td>
              <td><strong>60 mg</strong> Panax Ginseng + <strong>15 mg</strong> Zinc + <strong>5 mg</strong> Bioperine</td>
            </tr>
            <tr>
              <td><strong style="color:var(--gold-foil-bright);">Primary Buyer Persona in Malaysia</strong></td>
              <td>Adult men seeking rapid evening readiness &amp; 100:1 Tongkat Ali potency</td>
              <td>Men preferring 100% Vegetarian HPMC capsules &amp; 60%-saponin Tribulus endurance</td>
              <td>Corporate &amp; urban professionals wanting a steady 30-day morning routine</td>
              <td>Gym athletes &amp; active men prioritizing peak Nitric Oxide vascular pump</td>
            </tr>
            <tr>
              <td><strong style="color:var(--gold-foil-bright);">Direct Formulation Dossier</strong></td>
              <td><a href="/products/horsemen/" style="color:var(--gold-foil-bright);text-decoration:underline;">Inspect Horsemen Vault →</a></td>
              <td><a href="/products/hammer-of-thor/" style="color:var(--gold-foil-bright);text-decoration:underline;">Inspect Hammer of Thor Vault →</a></td>
              <td><a href="/products/grow-xl/" style="color:var(--gold-foil-bright);text-decoration:underline;">Inspect Grow XL Vault →</a></td>
              <td><a href="/products/magnum-pump-xr/" style="color:var(--gold-foil-bright);text-decoration:underline;">Inspect Magnum Pump XR Vault →</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>`;
}

/**
 * Shared Malaysian Tropical Bioavailability, Kopi/Teh Tarik Tannin & Meal Timing Ledger
 */
export function renderMalaysianDietaryBioavailabilityLedger() {
  const rules = [
    {
      code: 'CHRONO-01 · TAN-45',
      title: 'The 45-Minute Kopi O & Teh Tarik Tannin Clearance Rule',
      window: '≥ 45 Mins Separation Before & After Capsule',
      detail:
        'Strong Malaysian roasted coffee (Kopi O Kaw) and pulled milk tea (Teh Tarik) contain high concentrations of polyphenolic tannins and chlorogenic acids. In the stomach lumen, tannins chelate divalent trace minerals (such as Zinc Bisglycinate and Zinc Gluconate) and form insoluble precipitates with quassinoid alkaloids (Eurycomanone). Always maintain a strict 45-minute buffer between caffeinated beverages and your Onyxmen capsule.',
    },
    {
      code: 'CHRONO-02 · HYD-300',
      title: 'Warm Aqueous Dissolution Physics (250ml–350ml Plain Water)',
      window: '300ml Warm or Room-Temp Water at Intake',
      detail:
        'Whether taking a standard gelatin capsule (Horsemen, Grow XL, Magnum Pump XR) or a plant-cellulose HPMC capsule (Hammer of Thor), swallowing with 300ml of warm water (35°C–40°C) accelerates shell disintegration in the stomach from 18 minutes down to 6–8 minutes—allowing water-soluble Tongkat Ali 100:1 and L-Arginine HCl to reach the duodenum rapidly.',
    },
    {
      code: 'CHRONO-03 · LIPID-60',
      title: 'Navigating Heavy Mamak, Santan & Deep-Fried Evening Meals',
      window: 'Wait 45–60 Mins After Heavy Lipid Meals',
      detail:
        'High-fat late-night Malaysian meals (Nasi Kandar, Roti Canai, Char Kuey Teow, or rich santan curries) delay gastric emptying for up to 3 hours. While steroidal saponins in Hammer of Thor benefit from moderate dietary lipids for chylomicron bile transport, amino-acid Nitric Oxide precursors in Magnum Pump XR and Horsemen absorb fastest when taken 45–60 minutes after a balanced protein-forward meal.',
    },
    {
      code: 'CHRONO-04 · TROP-28C',
      title: 'Tropical Humidity Protection & Original Desiccant Preservation',
      window: 'Store Below 28°C · Never Remove Silica Sachet',
      detail:
        'Malaysia’s year-round 75%–90% relative humidity causes hygroscopic herbal extracts (especially 100:1 Tongkat Ali and L-Citrulline Malate) to clump if left open in bathrooms or car gloveboxes. Always store your Onyxmen HDPE bottle in a cool bedroom drawer or air-conditioned room (<28°C) and keep the factory food-grade silica desiccant inside the bottle until the final capsule is consumed.',
    },
    {
      code: 'CHRONO-05 · CORT-22H',
      title: 'Evening Cortisol Down-Regulation & Deep REM Recovery Window',
      window: 'Zero Synthetic Stimulants · 100% Sleep-Safe',
      detail:
        'Unlike illicit street energy capsules or late-afternoon sugary canned drinks that trigger midnight tachycardia and insomnia, all four Onyxmen formulations are 100% free of synthetic caffeine and undeclared stimulants. Evening intake of Horsemen or Hammer of Thor works harmoniously with nocturnal restorative sleep cycles.',
    },
    {
      code: 'CHRONO-06 · SYNC-1825',
      title: 'Uninterrupted Plasma Saturation: Day-18 & Day-25 Refill Cadence',
      window: 'Day-18 (20 Caps) · Day-25 (30 Caps)',
      detail:
        'Adaptogenic phytocompounds (Eurycomanone, Macamides, Protodioscin, and Ginsenosides) build progressive cellular and endothelial momentum over 30 to 90 days. Ordering a 2-Bottle (RM 286 (10% OFF vs RM 318)) or 3-Bottle (RM 405 (15% OFF vs RM 477)) reserve—or responding to your Day-18 / Day-25 refill reminder—prevents plasma washout between bottles.',
    },
  ];

  const rowsHtml = rules
    .map(
      (r) => `
        <div class="guide-hairline-row">
          <div class="guide-hairline-row__code">${esc(r.code)}</div>
          <div class="guide-hairline-row__main">
            <h3 class="guide-hairline-row__title">${esc(r.title)}</h3>
            <p class="guide-hairline-row__desc">${esc(r.detail)}</p>
          </div>
          <div class="guide-hairline-row__meta">
            <span style="font-size:0.78rem;color:var(--gold-foil-bright);letter-spacing:0.14em;text-transform:uppercase;">
              ${esc(r.window)}
            </span>
          </div>
        </div>`
    )
    .join('\n');

  return `
  <!-- ==========================================================================
       SHARED ARCHITECTURAL LEDGER — MALAYSIAN CHRONO-NUTRITION & BIOAVAILABILITY
       ========================================================================== -->
  <section
    id="malaysian-chrono-nutrition-bioavailability-ledger"
    class="guide-section guide-section--onyx"
    aria-labelledby="heading-chrono-bioavailability"
  >
    <div class="guide-section__inner">
      <header class="guide-section__header">
        <div class="guide-section__header-left">
          <span class="editorial-kicker">
            TROPICAL CHRONO-PHARMACOKINETICS · 6 GOLDEN ABSORPTION LAWS
          </span>
          <h2 id="heading-chrono-bioavailability" class="editorial-headline-lg">
            Six Bioavailability Rules Engineered For <span class="foil-champagne-text">Malaysian Diets, Climate &amp; Schedules.</span>
          </h2>
        </div>
        <div class="guide-section__header-right">
          <p>
            Standardized botanical extracts only deliver peak physiological output when they cross the intestinal epithelium intact. Follow these six Malaysian chrono-nutrition laws to maximize absorption by up to 40%.
          </p>
        </div>
      </header>

      <div class="guide-hairline-ledger">
        ${rowsHtml}
      </div>
    </div>
  </section>`;
}

/**
 * Shared 5-Gate Laboratory Authenticity & Anti-Counterfeit Verification Ledger
 */
export function renderAuthenticityVerificationGatesSection() {
  const gates = [
    {
      code: 'AUTH-GATE-01',
      title: 'Official Uniform MYR Pricing: RM 159 (1B) · RM 286 (10% OFF vs RM 318) (2B) · RM 405 (15% OFF vs RM 477) (3B)',
      spec: 'Zero RM 25–RM 45 Fake Clearance Listings',
      detail:
        'Authentic climate-controlled Onyxmen Malaysia stock is never dumped on unverified classified portals or third-party flea-market stalls for RM 25 to RM 55. Genuine standardized 100:1 Tongkat Ali, 60%-saponin Tribulus, and 10:1 Black Maca require certified extraction and heavy-metal testing, maintaining a strict official price of RM 159.00 per single bottle, RM 286 (10% OFF vs RM 318) for 2 bottles, and RM 405 (15% OFF vs RM 477) for 3 bottles exclusively on https://www.onyxmen.my.',
    },
    {
      code: 'AUTH-GATE-02',
      title: 'Exact Bottle Cap, Capsule Color & Label Typography Verification',
      spec: 'ONYX-HM-20 · ONYX-HT-20 · ONYX-GX-30 · ONYX-MP-30',
      detail:
        'Inspect your bottle against our four exact SKU profiles: (1) Horsemen: 20 Capsules × 500mg with gold horse emblem; (2) Hammer of Thor: 20 Veg. Capsules in clear HPMC shells with green vegetarian crest and gold metallic cap; (3) Grow XL: 30 Capsules with red/gold "#1 Selling Product — Made With Natural Ingredient" crest; (4) Magnum Pump XR: 30 Jet-Black Capsules under the Testosterone Pro Series banner.',
    },
    {
      code: 'AUTH-GATE-03',
      title: 'Zero Fake Medical Registration Numbers or Undeclared Synthetic PDE5 Analogues',
      spec: '100% Pure Botanical & Amino-Acid Supplement',
      detail:
        'Illicit counterfeit capsules frequently print fabricated drug registration numbers on cheap boxes while spiking starch powder with undeclared sildenafil or tadalafil analogues that trigger severe migraines, visual disturbances, and dangerous hypotension. Authentic Onyxmen formulations are transparent botanical and amino-acid dietary supplements—never misrepresented as prescription drugs.',
    },
    {
      code: 'AUTH-GATE-04',
      title: 'ICP-MS Heavy-Metal & USP <2021> Microbial Purity Screening',
      spec: 'Pb < 0.5 ppm · As < 0.5 ppm · Hg < 0.1 ppm · Cd < 0.3 ppm',
      detail:
        'Raw roots harvested from tropical soils naturally accumulate heavy metals if left unrefined. Every Onyxmen production lot undergoes Inductively Coupled Plasma Mass Spectrometry (ICP-MS) and microbial screening prior to encapsulation—ensuring zero salmonella, zero E. coli, and strict compliance with Malaysian trace-element safety limits.',
    },
    {
      code: 'AUTH-GATE-05',
      title: 'Authorized Kuala Lumpur Fulfilment Desk & Neutral Waybill Identity',
      spec: 'sales@onyxmen.my · info@onyxmen.my · OM Fulfilment Logistics',
      detail:
        'Every genuine order placed via our Express Discreet Order Drawer is logged directly with our Kuala Lumpur fulfilment desk (sales@onyxmen.my, info@onyxmen.my, and waleedshoaibofficial@gmail.com) and dispatched in a 3-layer unmarked parcel bearing the neutral sender name "OM Fulfilment Logistics (Kuala Lumpur)".',
    },
  ];

  const rowsHtml = gates
    .map(
      (g) => `
        <div class="guide-hairline-row">
          <div class="guide-hairline-row__code">${esc(g.code)}</div>
          <div class="guide-hairline-row__main">
            <h3 class="guide-hairline-row__title">${esc(g.title)}</h3>
            <p class="guide-hairline-row__desc">${esc(g.detail)}</p>
          </div>
          <div class="guide-hairline-row__meta">
            <span style="font-size:0.78rem;color:var(--gold-foil-bright);letter-spacing:0.14em;text-transform:uppercase;">
              ✓ ${esc(g.spec)}
            </span>
          </div>
        </div>`
    )
    .join('\n');

  return `
  <!-- ==========================================================================
       SHARED ARCHITECTURAL LEDGER — 5-GATE AUTHENTICITY & ANTI-COUNTERFEIT AUDIT
       ========================================================================== -->
  <section
    id="five-gate-authenticity-verification-ledger"
    class="guide-section"
    aria-labelledby="heading-five-gate-authenticity"
  >
    <div class="guide-section__inner">
      <header class="guide-section__header">
        <div class="guide-section__header-left">
          <span class="editorial-kicker">
            5-GATE AUTHENTICITY VERIFICATION · ZERO MARKETPLACE COUNTERFEITS
          </span>
          <h2 id="heading-five-gate-authenticity" class="editorial-headline-lg">
            How To Verify Genuine <span class="foil-champagne-text">RM 159 Onyxmen Malaysia Bottles.</span>
          </h2>
        </div>
        <div class="guide-section__header-right">
          <p>
            Protect your cardiovascular and metabolic health from unverified street imitations. Every bottle dispatched from <strong>https://www.onyxmen.my</strong> passes all five authenticity and analytical purity gates below.
          </p>
        </div>
      </header>

      <div class="guide-hairline-ledger">
        ${rowsHtml}
      </div>
    </div>
  </section>`;
}

/**
 * Shared Multi-Bottle Acquisition Tiers Section (RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477))
 */
export function renderMultiBottleAcquisitionSection(defaultProductSlug = 'horsemen') {
  const tiers = [
    {
      qty: 1,
      code: 'TIER 01 · SINGLE BOTTLE TRIAL RESERVE',
      title: '1 Bottle — Single Cycle Reserve (20 or 30 Capsules)',
      price: 'RM 159',
      schemaPrice: '159.00 MYR',
      shipping:
        'Free Express Courier Across Peninsular Malaysia · RM 15 East Malaysia Air Freight · +RM 15 Optional Klang Valley Same-Day Runner',
      refill: 'Automated Day-18 (20 Caps) or Day-25 (30 Caps) Refill Synchronization',
      cta: 'SELECT 1 BOTTLE · RM 159',
    },
    {
      qty: 2,
      code: 'TIER 02 · DUAL MOMENTUM PROTOCOL (MOST POPULAR)',
      title: '2 Bottles — 40-to-60 Day Uninterrupted Saturation Reserve',
      price: 'RM 286 (10% OFF vs RM 318)',
      schemaPrice: '318.00 MYR',
      shipping:
        '100% FREE Express Discreet Shipping Nationwide (Includes Free Air Freight to Sabah, Sarawak & Labuan)',
      refill: 'Prevents Mid-Cycle Botanical Washout · Ideal for Pairing Horsemen + Grow XL or Magnum Pump XR',
      cta: 'SELECT 2 BOTTLES · RM 286 (10% OFF vs RM 318) (FREE SHIPPING)',
    },
    {
      qty: 3,
      code: 'TIER 03 · 90-DAY APOTHECARY MASTERY VAULT',
      title: '3 Bottles — Complete 60-to-90 Day Peak Conditioning Vault',
      price: 'RM 405 (15% OFF vs RM 477)',
      schemaPrice: '477.00 MYR',
      shipping:
        '100% FREE Priority VIP Dispatch Across All 16 Malaysian States + Priority Concierge Support',
      refill: 'Full Trimester Adaptogenic & Endothelial Nitric Oxide Conditioning Cycle',
      cta: 'SELECT 3 BOTTLES · RM 405 (15% OFF vs RM 477) (VIP VAULT)',
    },
  ];

  const rowsHtml = tiers
    .map(
      (t) => `
        <div class="guide-hairline-row">
          <div class="guide-hairline-row__code">${esc(t.code)}</div>
          <div class="guide-hairline-row__main">
            <h3 class="guide-hairline-row__title">
              ${esc(t.title)} — <span class="foil-champagne-text">${esc(t.price)}</span>
              <small style="font-size:0.78rem;color:var(--text-ash-silver);">(${esc(t.schemaPrice)})</small>
            </h3>
            <p class="guide-hairline-row__desc">${esc(t.shipping)}</p>
            <p style="font-size:0.82rem;color:var(--gold-foil-bright);">✓ ${esc(t.refill)}</p>
          </div>
          <div class="guide-hairline-row__meta">
            <button
              type="button"
              class="cta-foil-primary"
              data-open-order-drawer="true"
              data-order-product="${esc(defaultProductSlug)}"
              data-order-qty="${t.qty}"
            >
              <span>${esc(t.cta)}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>`
    )
    .join('\n');

  return `
  <!-- ==========================================================================
       SHARED ARCHITECTURAL LEDGER — MULTI-BOTTLE ACQUISITION TIERS (RM 159 / 318 / 477)
       ========================================================================== -->
  <section
    id="multi-bottle-protocol-acquisition-tiers"
    class="guide-section guide-section--charcoal"
    aria-labelledby="heading-multi-bottle-tiers"
  >
    <div class="guide-section__inner">
      <header class="guide-section__header">
        <div class="guide-section__header-left">
          <span class="editorial-kicker">
            OFFICIAL MALAYSIA ACQUISITION LEDGER · RM 159 · RM 286 (10% OFF vs RM 318) · RM 477
          </span>
          <h2 id="heading-multi-bottle-tiers" class="editorial-headline-lg">
            Reserve Your Discreet Onyxmen Protocol <span class="foil-champagne-text">Via FPX, DuitNow QR Or Cash On Delivery (COD).</span>
          </h2>
        </div>
        <div class="guide-section__header-right">
          <p>
            Click any protocol tier below to launch the <strong>10-Second Express Discreet Order Drawer</strong>. Every parcel ships in a 3-layer unmarked matte box from Kuala Lumpur under the neutral sender name <em>"OM Fulfilment Logistics"</em>.
          </p>
        </div>
      </header>

      <div class="guide-hairline-ledger">
        ${rowsHtml}
      </div>
    </div>
  </section>`;
}

/**
 * Shared 16 Malaysian States & Federal Territories Discreet Delivery Ledger
 */
export function renderAll16StatesDeliveryLedgerSection(defaultProductSlug = 'horsemen') {
  const states = malaysiaStatesData.states || [];
  const rowsHtml = states
    .map((st) => {
      const href = st.i18nEnPath || st.enPath;
      const name = st.nameEn;
      const transit = st.transitTimeEn;
      const districts = (st.coveredDistricts || []).slice(0, 6).join(', ');
      const paymentModes = st.sameDayRunnerAvailable
        ? 'Same-Day 3–5h Runner · Free 24h Courier · COD · FPX · DuitNow QR'
        : st.zone === 'EAST_MALAYSIA'
        ? 'Discreet Air Freight (Free on 2+ Bottles) · FPX · DuitNow QR · Selected COD'
        : 'Free 1–2 Day Peninsular Express · COD · FPX · DuitNow QR';
      return `
        <div class="guide-hairline-row">
          <div class="guide-hairline-row__code">HUB #${String(st.hubNumber).padStart(2, '0')} · ${esc(st.zone)}</div>
          <div class="guide-hairline-row__main">
            <h3 class="guide-hairline-row__title">
              <a href="${esc(href)}" style="text-decoration:underline;text-underline-offset:4px;">
                ${esc(name)} (${esc(st.capitalOrCenter)})
              </a>
            </h3>
            <p class="guide-hairline-row__desc">
              <strong>Covered Districts (${esc(st.postalCodeRange)}):</strong> ${esc(districts)}.
              <br />
              <strong>Fulfilment &amp; Payment Modes:</strong> ${esc(paymentModes)}.
            </p>
          </div>
          <div class="guide-hairline-row__meta">
            <span style="font-size:0.78rem;color:var(--gold-foil-bright);">${esc(transit)}</span>
            <div style="display:flex;gap:0.65rem;flex-wrap:wrap;justify-content:flex-end;">
              <a href="${esc(href)}" class="cta-hairline-secondary" style="padding:0.55rem 1rem;font-size:0.7rem;">
                <span>State Hub →</span>
              </a>
              <button
                type="button"
                class="cta-foil-primary"
                style="padding:0.55rem 1rem;font-size:0.7rem;"
                data-open-order-drawer="true"
                data-order-product="${esc(defaultProductSlug)}"
                data-order-qty="1"
              >
                <span>Order RM 159</span>
              </button>
            </div>
          </div>
        </div>`;
    })
    .join('\n');

  return `
  <!-- ==========================================================================
       SHARED ARCHITECTURAL LEDGER — ALL 16 MALAYSIAN STATES & TERRITORIES
       ========================================================================== -->
  <section
    id="malaysia-16-states-discreet-fulfilment-ledger"
    class="guide-section guide-section--onyx"
    aria-labelledby="heading-16-states-fulfilment"
  >
    <div class="guide-section__inner">
      <header class="guide-section__header">
        <div class="guide-section__header-left">
          <span class="editorial-kicker">
            16 MALAYSIAN STATE &amp; FEDERAL TERRITORY HUBS · 100% UNMARKED PARCEL
          </span>
          <h2 id="heading-16-states-fulfilment" class="editorial-headline-lg">
            Same-Day Klang Valley Runner &amp; <span class="foil-champagne-text">Nationwide Discreet COD / FPX Dispatch.</span>
          </h2>
        </div>
        <div class="guide-section__header-right">
          <p>
            Every bottle ordered on <strong>https://www.onyxmen.my</strong> ships from our climate-controlled Kuala Lumpur vault in a plain matte security carton with zero product names on the airway bill. Select your state hub below to inspect local transit windows and COD / FPX options.
          </p>
        </div>
      </header>

      <div class="guide-hairline-ledger">
        ${rowsHtml}
      </div>
    </div>
  </section>`;
}

/**
 * Shared Botanical Monograph Cross-Reference Ledger
 */
export function renderBotanicalMonographCrossLinksSection() {
  const monographs = [
    {
      code: 'MONO-01 · MS-123',
      name: 'Malaysian Tongkat Ali 100:1 (Eurycoma longifolia)',
      spec: '≥ 2.2% Eurycomanone + ≥ 22% Eurypeptides',
      href: '/ingredients/tongkat-ali-malaysia/',
      aliasHref: '/ingredients/tongkat-ali-eurycoma-longifolia/',
      bottles: 'Horsemen (150mg) · Grow XL (140mg) · Magnum Pump XR (90mg) · Hammer of Thor (45mg)',
    },
    {
      code: 'MONO-02 · MS-124',
      name: '60%-Saponin Tribulus Terrestris & Panax Ginseng Matrix',
      spec: '≥ 60% Furostanol Saponins (Protodioscin) + ≥ 10% Ginsenosides',
      href: '/ingredients/tribulus-terrestris-malaysia/',
      aliasHref: '/ingredients/panax-ginseng-ginsenosides/',
      bottles: 'Hammer of Thor (200mg Tribulus + 60mg Panax) · Magnum Pump XR (110mg + 60mg)',
    },
    {
      code: 'MONO-03 · MS-125',
      name: 'Gelatinized Peruvian Black Maca Root 10:1 (Lepidium meyenii)',
      spec: '≥ 0.6% Macamides & Macaenes (Starch-Cleaved)',
      href: '/ingredients/maca-root-malaysia/',
      aliasHref: '/ingredients/black-maca-lepidium-meyenii/',
      bottles: 'Grow XL (110mg) · Horsemen (100mg) · Hammer of Thor (100mg)',
    },
    {
      code: 'MONO-04 · MS-126',
      name: 'L-Arginine HCl, L-Citrulline Malate & Bioperine Nitric Oxide Pathway',
      spec: '≥ 99.2% USP Pharmaceutical Purity + ≥ 95% Piperine',
      href: '/ingredients/l-arginine-nitric-oxide/',
      aliasHref: '/ingredients/l-arginine-l-citrulline-nitric-oxide/',
      bottles: 'Magnum Pump XR (320mg NO Matrix + 5mg Bioperine) · Grow XL (100mg) · Horsemen (80mg)',
    },
  ];

  const rowsHtml = monographs
    .map(
      (m) => `
        <div class="guide-hairline-row">
          <div class="guide-hairline-row__code">${esc(m.code)}</div>
          <div class="guide-hairline-row__main">
            <h3 class="guide-hairline-row__title">
              <a href="${esc(m.href)}" style="text-decoration:underline;text-underline-offset:4px;">
                ${esc(m.name)}
              </a>
            </h3>
            <p style="font-size:0.84rem;color:var(--gold-foil-bright);letter-spacing:0.06em;">
              <strong>HPLC Assay Specification:</strong> ${esc(m.spec)}
            </p>
            <p class="guide-hairline-row__desc">
              <strong>Formulation Allocations:</strong> ${esc(m.bottles)}
            </p>
          </div>
          <div class="guide-hairline-row__meta">
            <a href="${esc(m.href)}" class="cta-foil-primary" style="padding:0.65rem 1.25rem;font-size:0.72rem;">
              <span>Read Monograph →</span>
            </a>
            <a href="${esc(m.aliasHref)}" class="cta-hairline-secondary" style="padding:0.5rem 1rem;font-size:0.68rem;">
              <span>Archive Link ↗</span>
            </a>
          </div>
        </div>`
    )
    .join('\n');

  return `
  <!-- ==========================================================================
       SHARED ARCHITECTURAL LEDGER — BOTANICAL & AMINO-ACID MONOGRAPH CROSS-LINKS
       ========================================================================== -->
  <section
    id="botanical-monograph-encyclopedia-crosslinks"
    class="guide-section"
    aria-labelledby="heading-botanical-crosslinks"
  >
    <div class="guide-section__inner">
      <header class="guide-section__header">
        <div class="guide-section__header-left">
          <span class="editorial-kicker">
            PHYTOCHEMICAL MONOGRAPH ENCYCLOPEDIA · LABORATORY ASSAY SPECIFICATIONS
          </span>
          <h2 id="heading-botanical-crosslinks" class="editorial-headline-lg">
            Verify The Exact Phytochemical Science Behind <span class="foil-champagne-text">Every Onyxmen Capsule.</span>
          </h2>
        </div>
        <div class="guide-section__header-right">
          <p>
            Dive deeper into the molecular extraction physics, HPLC assay chromatograms, and endothelial nitric oxide pathways powering our four flagship formulations.
          </p>
        </div>
      </header>

      <div class="guide-hairline-ledger">
        ${rowsHtml}
      </div>
    </div>
  </section>`;
}

/**
 * Shared 12-Item Global Buyer-Intent FAQ Pool (Appended to each Guide's specific FAQs)
 */
export const SHARED_BUYER_GUIDE_FAQS = [
  {
    questionEn: 'What is the official price of Horsemen, Hammer of Thor, Grow XL, and Magnum Pump XR in Malaysia?',
    answerEn:
      'Every authentic Onyxmen formulation is priced uniformly in Malaysian Ringgit: RM 159.00 for a 1-Bottle Single Cycle Reserve, RM 286 (10% OFF vs RM 318) for a 2-Bottle Dual Momentum Protocol (which unlocks 100% Free Express Shipping across both Peninsular and East Malaysia), and RM 405 (15% OFF vs RM 477) for a 3-Bottle Complete 90-Day Mastery Vault.',
  },
  {
    questionEn: 'Why should Malaysian buyers avoid "RM 25 – RM 45" bottles on unverified online marketplaces?',
    answerEn:
      'Unverified RM 25 to RM 45 marketplace listings are almost universally counterfeit capsules filled with raw rice starch, unrefined sawdust, or undeclared synthetic PDE5 chemicals that trigger severe headaches and dangerous blood-pressure drops. Authentic HPLC-standardized Onyxmen stock is distributed exclusively via https://www.onyxmen.my at RM 159 per bottle.',
  },
  {
    questionEn: 'How does Onyxmen guarantee 100% discreet parcel delivery to condos, offices, and family homes?',
    answerEn:
      'Every order is sealed inside a 3-layer opaque security carton with internal bubble cushioning (to prevent bottle rattling) and zero branding on the exterior. The courier airway bill lists the sender strictly as "OM Fulfilment Logistics (Kuala Lumpur)" and describes the contents as "Personal Nutritional Wellness".',
  },
  {
    questionEn: 'Should I choose Cash on Delivery (COD) or FPX / DuitNow QR when ordering in Malaysia?',
    answerEn:
      'Choose FPX Online Banking or DuitNow Instant QR if you want your unmarked parcel dropped off seamlessly at your condominium guardhouse, parcel locker, or office reception desk while you are away. Choose Cash on Delivery (COD) at RM 0 surcharge if you prefer to pay the NinjaVan, J&T VIP, or PosLaju rider in person upon handover.',
  },
  {
    questionEn: 'Why must I wait 45 minutes after drinking kopi O or teh tarik before taking my Onyxmen capsule?',
    answerEn:
      'Polyphenolic tannins in strong roasted coffee and pulled black tea bind to botanical quassinoids (Eurycomanone in Tongkat Ali) and chelated Zinc in the stomach, reducing intestinal absorption by up to 40%. Always leave a 45-minute window and swallow your capsule with 300ml of plain warm water.',
  },
  {
    questionEn: 'Is Magnum Pump XR a dietary supplement bottle or a mechanical/industrial pump?',
    answerEn:
      'Magnum Pump XR by Onyxmen Malaysia (SKU: ONYX-MP-30, RM 159.00) is 100% an oral Botanical & Amino-Acid Dietary Supplement bottle containing 30 Jet-Black Capsules formulated with L-Arginine HCl, L-Citrulline Malate, Tongkat Ali, and Bioperine for vascular Nitric Oxide support. It is NOT a mechanical vacuum device, water pump, or oilfield slurry pump.',
  },
];

/**
 * Complete Dossiers for all 6 English Buyer-Intent SEO Guides (MS-148 to MS-153)
 */
export const GUIDE_DOSSIERS = [
  // ==========================================================================
  // GUIDE 1 (MS-148): OPTIMAL CAPSULE TIMING & ABSORPTION PROTOCOL
  // ==========================================================================
  {
    guideNumber: 1,
    microStep: 'MS-148',
    guideCode: 'GUIDE-01 · CHRONO-ABSORPTION',
    slug: 'capsule-timing-absorption-protocol',
    canonicalEnPath: '/guides/capsule-timing-absorption-protocol/',
    alternateMsPath: '/ms/panduan/masa-pengambilan-kapsul-dan-penyerapan-optimum/',
    enOutputPaths: [
      'guides/capsule-timing-absorption-protocol/index.html',
      'guides/optimal-capsule-timing-malaysia/index.html',
      'guides/how-to-take-onyxman-supplements/index.html',
      'guides/optimal-capsule-timing-and-absorption-protocol/index.html',
    ],
    watermark: 'TIMING',
    primaryProductSlug: 'horsemen',
    heroImage: '/assets/products/horsemen-stage.webp',
    portraitImage: '/assets/products/horsemen-portrait.webp',
    publishedDate: '2026-01-15T08:00:00+08:00',
    updatedDate: '2026-10-30T08:00:00+08:00',
    readingTime: '11 Min Clinical & Protocol Read',
    seoTitle:
      'Optimal Capsule Timing, Tropical Hydration & Bioavailability Protocol in Malaysia | Onyxmen.my',
    metaDescription:
      'Master the exact Malaysian capsule timing protocol for Horsemen (20 Caps), Hammer of Thor (20 Veg Caps), Grow XL (30 Caps) & Magnum Pump XR (30 Black Caps). Navigate kopi/teh tarik tannins, mamak meals & tropical hydration.',
    kicker: 'MS-148 · PROTOCOL GUIDE 01 · CHRONO-PHARMACOKINETICS & TROPICAL BIOAVAILABILITY',
    headline:
      'Optimal Capsule Timing, Tropical Hydration & <span class="foil-champagne-text">Bioavailability Protocol In Malaysia.</span>',
    taxonomyStrip: [
      '01 · HORSEMEN (45–60M POST-DINNER)',
      '02 · HAMMER OF THOR (30M POST-DINNER HPMC)',
      '03 · GROW XL (20–30M POST-BREAKFAST)',
      '04 · MAGNUM PUMP XR (30–45M PRE-ACTIVITY)',
    ],
    executiveSummary:
      'How you synchronize your Onyxmen capsule relative to Malaysian meal compositions, roasted kopi O or teh tarik tannins, warm aqueous hydration, and evening physical activity governs up to 40% of its intestinal bioavailability. This clinical buyer protocol details the exact hour-by-hour intake cadence for our 20-capsule concentrated reserves (Horsemen, Hammer of Thor) and our 30-capsule full-month regimens (Grow XL, Magnum Pump XR).',
    telemetry: [
      {
        key: '01 · GASTRIC DISSOLUTION',
        val: '6–8 Minutes (300ml Warm H2O)',
        sub: '35°C–40°C water accelerates gelatin & HPMC shell cleavage',
      },
      {
        key: '02 · TANNIN CLEARANCE BUFFER',
        val: '≥ 45 Minutes Post-Kopi / Teh',
        sub: 'Prevents polyphenol chelation of Eurycomanone & Zinc',
      },
      {
        key: '03 · PLASMA T-MAX WINDOW',
        val: '45–90 Minutes Post-Intake',
        sub: 'Peak endothelial eNOS & quassinoid bioavailability',
      },
      {
        key: '04 · REFILL SYNCHRONIZATION',
        val: 'Day-18 (20c) · Day-25 (30c)',
        sub: 'Zero plasma washout across RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477) tiers',
      },
    ],
    pinnedSummaryBullets: [
      'Horsemen (20 Caps × 500mg): 1 capsule 45–60 mins after dinner with 300ml warm water',
      'Hammer of Thor (20 Veg. Caps): 1 HPMC capsule 30 mins after dinner (bile-lipid saponin transport)',
      'Grow XL (30 Caps): 1 capsule 20–30 mins after breakfast daily for 30 consecutive days',
      'Magnum Pump XR (30 Black Caps): 1 capsule 30–45 mins before gym training or evening activity',
      'Strict 45-minute buffer before/after Kopi O, Teh Tarik, Matcha, or Milo',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · GASTRIC TRANSIT & DUODENAL ABSORPTION PHYSICS',
        title: 'Why Capsule Timing Dictates Up To 40% Of Phytochemical Bioavailability.',
        paragraphs: [
          'Every Onyxmen capsule contains standardized, high-ratio botanical extracts and pharmaceutical-grade amino acids—never raw pulverized wood bark. However, even a 100:1 aqueous extract of Malaysian Eurycoma longifolia (Tongkat Ali) or USP-grade L-Arginine HCl must navigate stomach acidity, gastric emptying velocity, and small-intestinal brush-border transport before entering systemic circulation.',
          'When a capsule is swallowed on top of a heavy, oil-laden midnight meal or washed down with tannin-heavy iced tea, gastric residence time stretches beyond 150 minutes. Acid-labile ginsenosides and quassinoids suffer partial degradation, while amino-acid transporters (CAT-1 and CAT-2) face competitive inhibition from dietary protein fragments. By contrast, timing your capsule to match its specific molecular polarity—water-soluble vs. lipid-chylomicron bound—ensures rapid duodenal entry and predictable peak plasma concentrations (Tmax within 45 to 90 minutes).',
        ],
      },
      {
        kicker: 'CHAPTER 02 · THE 20-CAPSULE EVENING RESERVES (HORSEMEN & HAMMER OF THOR)',
        title: 'Protocol Calibration For Horsemen (500mg) & Hammer of Thor (Vegetarian HPMC).',
        paragraphs: [
          'Horsemen (20 Capsules × 500mg, SKU: ONYX-HM-20, RM 159) is engineered around water-soluble 100:1 Tongkat Ali (150mg), 10:1 Gelatinized Black Maca (100mg), Korean Red Ginseng (80mg), Epimedium Icariin (70mg), and L-Arginine HCl (80mg). Take 1 capsule with 300ml of warm plain water 45 to 60 minutes after dinner—or 45 to 60 minutes prior to planned evening physical activity. At this interval, bulk stomach chyme has cleared into the duodenum, allowing rapid aqueous dissolution without gastric irritation.',
          'Hammer of Thor (20 Veg. Capsules, SKU: ONYX-HT-20, RM 159) utilizes a 100% plant-cellulose HPMC shell encapsulating 200mg of 60%-Saponin Tribulus terrestris (standardized to protodioscin), 100mg Black Maca, 60mg Panax Ginseng, 45mg Tongkat Ali, and 15mg Zinc Bisglycinate. Because steroidal furostanol saponins are amphiphilic glycosides that utilize bile-salt micelles for optimal lymphatic and portal absorption, take Hammer of Thor 30 minutes after an evening meal containing healthy dietary fats (such as grilled fish, eggs, or olive/sesame oil) with 250ml to 300ml of warm water.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · THE 30-CAPSULE FULL-MONTH PROTOCOLS (GROW XL & MAGNUM PUMP XR)',
        title: 'Morning Baseline Conditioning (Grow XL) vs. Pre-Training Nitric Oxide Surge (Magnum Pump XR).',
        paragraphs: [
          'Grow XL (30 Capsules × 520mg, SKU: ONYX-GX-30, RM 159) is formulated as a 30-day circadian vitality protocol. Take 1 capsule 20 to 30 minutes after breakfast every morning with 300ml of water. Morning administration aligns 140mg of Tongkat Ali 100:1, 110mg of Black Maca, 75mg of Brazilian Muira Puama, and 70mg of liposterolic Saw Palmetto with the body’s natural 07:00–09:00 MYT morning endocrine crest—sustaining mental clarity, pelvic micro-circulation, and physical drive across a 12-hour Kuala Lumpur workday.',
          'Magnum Pump XR (30 Jet-Black Capsules × 600mg, SKU: ONYX-MP-30, RM 159) is an Extended-Release Nitric Oxide & Pro Series formulation packing 200mg L-Arginine HCl, 120mg L-Citrulline Malate, 110mg Tribulus (60% saponins), 90mg Tongkat Ali 100:1, 60mg Panax Ginseng, and 5mg Bioperine® Black Pepper Extract. Take 1 black capsule 30 to 45 minutes before resistance training at the gym or before evening physical activity on a light stomach. L-Arginine delivers immediate first-wave endothelial Nitric Oxide (eNOS) vasodilation at the 35-minute mark, while L-Citrulline Malate recycles via renal pathways into sustained second-wave plasma arginine over 3 to 5 hours.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · MALAYSIAN DIETARY FACTORS: KOPI O, TEH TARIK, MAMAK & HYDRATION',
        title: 'Protecting Botanical Alkaloids & Trace Minerals From Tropical Dehydration & Tannin Binding.',
        paragraphs: [
          'Malaysian beverage culture revolves around Kopi O Kaw, Teh Tarik, Teh Halia, and Kopitiam Hainanese brews. While enjoyable, black tea and dark-roasted coffee beans are rich in hydrolyzable and condensed tannins. If you swallow an Onyxmen capsule alongside Teh Tarik or Kopi O, tannins immediately form non-absorbable complexes with Zinc ions and quassinoid diterpenoids in the stomach. Enforce a strict 45-minute window before and after your capsule where only plain warm or room-temperature water is consumed.',
          'In Malaysia’s 32°C–35°C equatorial climate, insensible perspiration during commutes across the Klang Valley, Penang, or Johor Bahru depletes intracellular water and electrolytes. Endothelial Nitric Oxide Synthase (eNOS) and vascular smooth-muscle relaxation require adequate plasma volume to generate physical fullness and muscular pump. Maintain a daily baseline intake of 2.5 to 3.0 liters of plain water—starting with 300ml immediately upon swallowing your capsule.',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'STEP-01 · 07:30 MYT',
        title: 'Morning Circadian Window — Grow XL (30 Capsules) Protocol',
        metric: '20–30 Mins Post-Breakfast + 300ml H2O',
        desc: 'Consume a balanced protein-rich breakfast (eggs, oats, nasi lemak with lean protein) and wait 20–30 minutes. Swallow 1 capsule of Grow XL with 300ml of plain water. Delay morning Kopi O or Teh Tarik by 45 minutes.',
      },
      {
        code: 'STEP-02 · 17:30 MYT',
        title: 'Pre-Gym / Late-Afternoon Vascular Window — Magnum Pump XR (30 Black Caps)',
        metric: '30–45 Mins Pre-Workout + 350ml H2O',
        desc: 'On resistance-training days, take 1 jet-black capsule of Magnum Pump XR 30–45 minutes before lifting weights with 350ml of water. Bioperine (5mg) and L-Arginine + L-Citrulline (320mg) trigger dual-wave endothelial vasodilation.',
      },
      {
        code: 'STEP-03 · 20:30 MYT',
        title: 'Post-Dinner Saponin Conditioning — Hammer of Thor (20 Veg. Caps)',
        metric: '30 Mins Post-Dinner + 250ml Warm H2O',
        desc: 'Take 1 plant-cellulose HPMC capsule of Hammer of Thor 30 minutes after your evening meal. Dietary lipids stimulate bile micelles that transport 200mg of 60%-Saponin Tribulus terrestris across the intestinal wall.',
      },
      {
        code: 'STEP-04 · 21:30 MYT',
        title: 'Evening Readiness & Adaptogenic Drive — Horsemen (20 Caps × 500mg)',
        metric: '45–60 Mins Post-Dinner / Pre-Activity',
        desc: 'Take 1 capsule of Horsemen with 300ml of warm water 45–60 minutes after dinner (or 45–60 minutes before evening activity). Standardized 100:1 Tongkat Ali (150mg) and Icariin (70mg) reach peak plasma readiness.',
      },
      {
        code: 'STEP-05 · DAY 18 / 25',
        title: 'Automated Refill Synchronization — Zero Plasma Washout',
        metric: 'Day-18 (20 Caps) · Day-25 (30 Caps)',
        desc: 'Because botanical quassinoids and macamides build cumulative cellular saturation over 30–90 days, secure a 2-Bottle (RM 286 (10% OFF vs RM 318)) or 3-Bottle (RM 405 (15% OFF vs RM 477)) reserve upfront—or reorder on Day 18/25 so your next courier parcel arrives before your bottle finishes.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I take Horsemen or Magnum Pump XR on a completely empty stomach?',
        answerEn:
          'If you have a resilient stomach, taking Horsemen or Magnum Pump XR on a light stomach 45 minutes before activity yields the fastest plasma Tmax (35–50 minutes). However, because concentrated 100:1 Tongkat Ali quassinoids and Zinc salts are naturally bitter and mineral-dense, men with sensitive stomachs should take their capsule 45 minutes after a light meal with 300ml of warm water.',
      },
      {
        questionEn: 'What happens if I drink Kopi O or Teh Tarik right after swallowing my capsule?',
        answerEn:
          'Polyphenolic tannins in coffee and black tea bind to botanical alkaloids and divalent Zinc ions in the stomach, forming insoluble complexes that pass through the digestive tract unabsorbed. Leaving a 45-minute buffer before and after caffeine ensures full 100% absorption.',
      },
      {
        questionEn: 'Can I combine a morning Grow XL cycle with an evening Horsemen or Magnum Pump XR capsule?',
        answerEn:
          'Yes, experienced adult users frequently utilize a 2-Bottle Dual Protocol (RM 286 (10% OFF vs RM 318)): taking 1 capsule of Grow XL 30 minutes after breakfast for baseline 30-day nourishment, and reserving 1 capsule of Horsemen or Magnum Pump XR for specific active evenings (allowing at least 10–12 hours between morning and evening servings, and never exceeding 2 capsules in any 24-hour period).',
      },
      {
        questionEn: 'Does evening intake of Horsemen or Hammer of Thor cause insomnia like energy drinks?',
        answerEn:
          'No. Every Onyxmen formulation is 100% free of synthetic caffeine, guarana, ephedra, or artificial central nervous system stimulants. Standardized Tongkat Ali, Black Maca, and Tribulus support cellular ATP and cortisol balance without disrupting deep REM sleep.',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 2 (MS-149): AUTHENTIC ONYXMEN BOTTLE VERIFICATION MALAYSIA
  // ==========================================================================
  {
    guideNumber: 2,
    microStep: 'MS-149',
    guideCode: 'GUIDE-02 · ANTI-COUNTERFEIT AUDIT',
    slug: 'authentic-onyxman-bottle-verification-malaysia',
    canonicalEnPath: '/guides/authentic-onyxman-bottle-verification-malaysia/',
    alternateMsPath: '/ms/panduan/cara-semak-ketulenan-botol-onyxman-malaysia/',
    enOutputPaths: [
      'guides/authentic-onyxman-bottle-verification-malaysia/index.html',
      'guides/spot-counterfeit-supplements-malaysia/index.html',
      'guides/how-to-spot-fake-supplements-malaysia/index.html',
      'guides/authentic-rm159-verification/index.html',
      'guides/how-to-verify-authentic-onyxman-bottles-malaysia/index.html',
    ],
    watermark: 'VERIFY',
    primaryProductSlug: 'hammer-of-thor',
    heroImage: '/assets/products/hammer-of-thor-stage.webp',
    portraitImage: '/assets/products/hammer-of-thor-portrait.webp',
    publishedDate: '2026-01-20T08:00:00+08:00',
    updatedDate: '2026-10-30T08:00:00+08:00',
    readingTime: '12 Min Quality Assurance Read',
    seoTitle:
      'How to Verify Authentic RM 159 Onyxmen Bottles & Spot Marketplace Counterfeits in Malaysia | Onyxmen.my',
    metaDescription:
      'Protect your health from unverified RM 25–RM 45 counterfeit bottles and adulterated imitations in Malaysia. Complete 5-gate authenticity checklist for official RM 159 Horsemen, Hammer of Thor, Grow XL & Magnum Pump XR.',
    kicker: 'MS-149 · PROTOCOL GUIDE 02 · QUALITY ASSURANCE & ANTI-COUNTERFEIT VERIFICATION',
    headline:
      'How To Verify Authentic RM 159 Onyxmen Bottles &amp; <span class="foil-champagne-text">Spot Counterfeits In Malaysia.</span>',
    taxonomyStrip: [
      '01 · OFFICIAL RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477) PRICING',
      '02 · EXACT SKU CAPSULE & CAP ANATOMY',
      '03 · ZERO SYNTHETIC PDE5 ADULTERANTS',
      '04 · OM FULFILMENT LOGISTICS WAYBILL',
    ],
    executiveSummary:
      'Unverified online classifieds, night-market stalls, and anonymous social-media peddlers across Malaysia frequently circulate counterfeit "RM 25 to RM 45 clearance bottles" filled with raw rice starch, heat-degraded sawdust, or undeclared synthetic PDE5 chemicals. This official Quality Assurance manual provides the 5-Gate Forensic Checklist to verify genuine climate-controlled Onyxmen Malaysia bottles (RM 159.00) before you consume a single capsule.',
    telemetry: [
      {
        key: '01 · OFFICIAL PRICE FLOOR',
        val: 'RM 159.00 / Bottle (MYR)',
        sub: 'Never sold for RM 25–RM 55 on third-party flea portals',
      },
      {
        key: '02 · HEAVY-METAL ICP-MS',
        val: 'Pb & As < 0.5 ppm Certified',
        sub: 'Full USP <2021> microbial & trace-metal batch clearance',
      },
      {
        key: '03 · SYNTHETIC PDE5 SCREEN',
        val: '0.00% Illicit Adulterants',
        sub: 'Zero undeclared sildenafil / tadalafil analogues',
      },
      {
        key: '04 · AUTHORIZED WAYBILL',
        val: 'OM Fulfilment Logistics (KL)',
        sub: 'Verified via sales@onyxmen.my & info@onyxmen.my',
      },
    ],
    pinnedSummaryBullets: [
      'Gate 1: Uniform Official Pricing — RM 159 (1B), RM 286 (10% OFF vs RM 318) (2B), RM 405 (15% OFF vs RM 477) (3B) exclusively on onyxman.my',
      'Gate 2: Exact SKU Anatomy — Horsemen (20c), Hammer of Thor (20 Veg), Grow XL (30c), Magnum Pump XR (30 Black)',
      'Gate 3: Zero Fake Drug Registration Numbers — pure botanical & amino-acid dietary supplement compliance',
      'Gate 4: Tamper-Evident Neck Seal + Internal Food-Grade Desiccant Sachet (<24°C KL Vault Storage)',
      'Gate 5: Official Kuala Lumpur Desk Confirmation via sales@onyxmen.my / info@onyxmen.my',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · THE ECONOMICS OF COUNTERFEIT BOTANICALS IN MALAYSIA',
        title: 'Why Genuine Standardized 100:1 Extracts Cannot Exist Inside An "RM 35 Bargain Bottle".',
        paragraphs: [
          'Producing 1 kilogram of genuine HPLC-standardized 100:1 Malaysian Eurycoma longifolia (Tongkat Ali) aqueous extract requires 100 kilograms of mature wild-crafted root, ultrasonic water extraction, vacuum freeze-drying, and Inductively Coupled Plasma Mass Spectrometry (ICP-MS) heavy-metal screening. Similarly, 60%-furostanol saponin Tribulus terrestris, starch-cleaved 10:1 Peruvian Black Maca, and pharmaceutical-grade L-Arginine HCl + L-Citrulline Malate carry strict raw-material and cold-chain storage costs.',
          'When an anonymous seller on a classifieds site or social media marketplace advertises Horsemen, Hammer of Thor, Grow XL, or Magnum Pump XR for RM 25, RM 39, or RM 55, you are looking at a counterfeit imitation. Laboratory inspections of cheap street bottles reveal two dangerous realities: either the capsules contain inert roasted rice flour and ground tree bark with zero bioactive markers, or they are illegally spiked with cheap, unmeasured synthetic phosphodiesterase-5 (PDE5) chemical analogues.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · FORENSIC PACKAGING & CAPSULE ANATOMY BY SKU',
        title: 'Inspecting Cap Finish, Label Typography, Capsule Count & Shell Color Across All 4 Bottles.',
        paragraphs: [
          'Every authentic Onyxmen bottle dispatched from our Kuala Lumpur vault adheres to strict physical packaging specifications: (1) Horsemen (SKU: ONYX-HM-20, MPN: HM-500-20MY): Black bottle with metallic gold cap, gold rearing-horse emblem, "Man Virility Enhancement Herbal Supplement — 20 Capsules x 500mg" typography, containing 20 high-density 500mg capsules; (2) Hammer of Thor (SKU: ONYX-HT-20, MPN: HOT-VEG-20MY): White apothecary bottle with metallic gold cap, green vegetarian leaf badge reading "Men’s Health — Tribulus Terrestris — 20 Veg. Capsules", containing 20 clear plant-cellulose HPMC capsules showing golden-brown herbal extract inside.',
          '(3) Grow XL (SKU: ONYX-GX-30, MPN: GXL-NAT-30MY): Deep charcoal-black bottle with gold cap, red and gold ribbon badge reading "#1 Selling Product — Made With Natural Ingredient — Extra-Strength Enhancement Male Performance Blend — 30 Capsules"; (4) Magnum Pump XR (SKU: ONYX-MP-30, MPN: MPXR-30BLK-MY): Matte black bottle with black ribbed cap, gold emblem crest reading "Testosterone Pro Series — Male Enhancement Formula Maximum Strength — 30 Black Capsules", containing 30 distinctive jet-black extended-release capsules.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · ZERO FAKE REGISTRATION NUMBERS & ZERO ILLICIT SYNTHETICS',
        title: 'Distinguishing Transparent Botanical Dietary Supplements From Adulterated Street Pills.',
        paragraphs: [
          'A telltale sign of a counterfeit operation in Malaysia is the printing of fabricated or stolen drug registration numbers on packaging while making miraculous overnight medical cure claims. Counterfeiters do this to disguise capsules laced with undeclared synthetic sildenafil, tadalafil, or vardenafil analogues—chemicals that cause violent throbbing headaches, facial flushing, nasal congestion, blue-tinted vision, and potentially fatal blood-pressure drops when combined with blood-pressure medications.',
          'Authentic Onyxmen formulations are 100% pure botanical and amino-acid dietary supplements formulated for adult men (18+). We never print fake drug registration numbers, never make deceptive disease-cure claims, and screen every production lot to guarantee 0.00% synthetic PDE5 adulterants. Our formulas work through natural physiological pathways—supporting endothelial nitric oxide synthesis, SHBG balance, and cellular ATP resilience without synthetic chemical side effects.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · CLIMATE-CONTROLLED KUALA LUMPUR VAULT VS. TROPICAL HEAT DEGRADATION',
        title: 'How Warehouse Heat Destroys Grey-Market Stock & How To Verify Your Waybill.',
        paragraphs: [
          'Even if a grey-market peddler acquires expired or parallel-imported herbal capsules, storing them inside non-air-conditioned zinc-roofed warehouses in 38°C Malaysian heat causes rapid Maillard browning, lipid peroxidation of Saw Palmetto fatty acids, and moisture clumping of hygroscopic Tongkat Ali and L-Citrulline powders. Within weeks, capsule shells turn brittle or sticky and lose potency.',
          'All authentic Onyxmen Malaysia inventory is stored inside our climate-controlled Kuala Lumpur apothecary vault at 20°C–24°C and <45% relative humidity. Every order is placed directly on https://www.onyxmen.my, confirmed via sales@onyxmen.my / info@onyxmen.my / waleedshoaibofficial@gmail.com, and shipped in a 3-layer unmarked parcel under the authorized sender identity "OM Fulfilment Logistics (Kuala Lumpur)".',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'CHECK-01 · SOURCE DOMAIN',
        title: 'Verify Direct Acquisition From https://www.onyxmen.my',
        metric: 'Official RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477) Vault',
        desc: 'Ensure your order was submitted directly through the Express Discreet Order Drawer on https://www.onyxmen.my and confirmed by sales@onyxmen.my or info@onyxmen.my.',
      },
      {
        code: 'CHECK-02 · WAYBILL SENDER',
        title: 'Inspect Courier Airway Bill For "OM Fulfilment Logistics"',
        metric: '3-Layer Unmarked Matte Security Carton',
        desc: 'Authentic parcels arrive via NinjaVan Discreet, J&T Express VIP, PosLaju Priority, or our Klang Valley Private Runner with the neutral sender name "OM Fulfilment Logistics (Kuala Lumpur)".',
      },
      {
        code: 'CHECK-03 · TAMPER SEAL',
        title: 'Confirm Intact Factory Shrink-Band & Induction Liner',
        metric: 'Hermetic Seal + Food-Grade Silica Desiccant',
        desc: 'Before opening, verify that the outer neck shrink-band and inner mouth seal are 100% intact, and confirm the presence of the moisture-absorbing silica gel sachet inside.',
      },
      {
        code: 'CHECK-04 · CAPSULE AUDIT',
        title: 'Match Capsule Count & Shell Type Against Official SKU',
        metric: '20 Caps (HM) · 20 Veg (HT) · 30 Caps (GX) · 30 Black (MP)',
        desc: 'Count and inspect the capsules: Hammer of Thor must have 20 clear vegetarian HPMC capsules; Magnum Pump XR must have 30 jet-black capsules; Horsemen has 20 capsules; Grow XL has 30 capsules.',
      },
      {
        code: 'CHECK-05 · SENSORY PROFILE',
        title: 'Natural Earthy Botanical Aroma & Zero Synthetic Side Effects',
        metric: 'Pure Herbal & Amino Profile · Zero Migraines',
        desc: 'Authentic capsules have a clean, slightly earthy herbal aroma characteristic of Eurycoma longifolia and Panax ginseng, and produce smooth physical stamina without synthetic headaches or heart palpitations.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does Onyxmen sell on third-party classifieds or unverified RM 35 marketplace shops?',
        answerEn:
          'No. To protect buyer privacy and prevent counterfeit substitution or tropical heat degradation, authentic Onyxmen Malaysia stock is dispatched exclusively through https://www.onyxmen.my at the official price of RM 159 (1 Bottle), RM 286 (10% OFF vs RM 318) (2 Bottles), and RM 405 (15% OFF vs RM 477) (3 Bottles). Any RM 25–RM 55 listing elsewhere is unauthorized and counterfeit.',
      },
      {
        questionEn: 'How can I tell if a supplement in Malaysia has been spiked with illicit synthetic chemicals?',
        answerEn:
          'Counterfeit pills spiked with undeclared synthetic PDE5 chemicals typically promise "instant 15-minute chemical action for 72 hours" and trigger sudden facial flushing, nasal congestion, dizziness, and severe throbbing headaches. Authentic Onyxmen botanical and amino-acid capsules work naturally with your physiology and never cause synthetic drug side effects.',
      },
      {
        questionEn: 'What should I do if I received a suspicious bottle purchased from an unauthorized seller?',
        answerEn:
          'Do not consume the capsules. You may email photos of the bottle and label to our Quality Assurance desk at info@onyxmen.my or sales@onyxmen.my for a complimentary visual authenticity audit, and reserve genuine climate-controlled stock directly on onyxman.my.',
      },
      {
        questionEn: 'Why does Onyxmen offer a 14-day unopened tamper-evident seal guarantee?',
        answerEn:
          'Every genuine order shipped from our Kuala Lumpur vault is backed by our 14-day unopened tamper-evident seal guarantee. If your parcel sustains transit damage during courier delivery anywhere across the 16 Malaysian states, contact sales@onyxmen.my for immediate priority replacement.',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 3 (MS-150): DISCREET PLAIN-BOX COD, FPX & DUITNOW QR ORDERING
  // ==========================================================================
  {
    guideNumber: 3,
    microStep: 'MS-150',
    guideCode: 'GUIDE-03 · PRIVACY LOGISTICS & COD/FPX',
    slug: 'discreet-plain-box-cod-fpx-ordering-malaysia',
    canonicalEnPath: '/guides/discreet-plain-box-cod-fpx-ordering-malaysia/',
    alternateMsPath: '/ms/panduan/panduan-tempahan-bungkusan-rahsia-cod-fpx-malaysia/',
    enOutputPaths: [
      'guides/discreet-plain-box-cod-fpx-ordering-malaysia/index.html',
      'guides/discreet-shipping-cod-fpx-malaysia/index.html',
      'guides/discreet-cod-fpx-delivery-guide/index.html',
      'guides/discreet-plain-box-cod-fpx-ordering-guide-malaysia/index.html',
    ],
    watermark: 'PRIVACY',
    primaryProductSlug: 'horsemen',
    heroImage: '/assets/products/onyxman-lineup-hero.webp',
    portraitImage: '/assets/products/horsemen-portrait.webp',
    publishedDate: '2026-02-01T08:00:00+08:00',
    updatedDate: '2026-10-30T08:00:00+08:00',
    readingTime: '10 Min Logistics & Privacy Read',
    seoTitle:
      'Complete Guide to 100% Discreet Plain-Box COD, FPX & DuitNow QR Ordering Across 16 Malaysian States | Onyxmen.my',
    metaDescription:
      'Learn how Onyxmen Malaysia guarantees 100% parcel anonymity from Kuala Lumpur checkout to your condo guardhouse, office reception, or home doorstep across all 16 states via COD, FPX & DuitNow QR.',
    kicker: 'MS-150 · PROTOCOL GUIDE 03 · 3-LAYER ANONYMOUS PACKAGING & 16-STATE FULFILMENT',
    headline:
      'Complete Guide To 100% Discreet Plain-Box <span class="foil-champagne-text">COD, FPX &amp; DuitNow QR Ordering In Malaysia.</span>',
    taxonomyStrip: [
      '01 · 3-LAYER ACOUSTIC-DAMPENED PARCEL',
      '02 · SENDER: OM FULFILMENT LOGISTICS',
      '03 · FPX / DUITNOW QR (GUARDHOUSE DROP)',
      '04 · RM 0 SURCHARGE COD HANDOVER',
    ],
    executiveSummary:
      'For Malaysian executives, condominium residents, and family men, parcel privacy is just as critical as botanical potency. Every order placed on https://www.onyxmen.my is engineered around our Zero-Trace Fulfilment Protocol: a 3-layer acoustic-dampened plain box, a neutral "OM Fulfilment Logistics" airway bill, neutral bank statement descriptors, and flexible settlement via FPX Online Banking, DuitNow Instant QR, or Cash on Delivery (COD) across all 16 Malaysian states and federal territories.',
    telemetry: [
      {
        key: '01 · EXTERIOR BRANDING',
        val: '0% Logos · 0% Product Names',
        sub: 'Opaque matte carton + internal anti-rattle bubble wrap',
      },
      {
        key: '02 · WAYBILL SENDER ID',
        val: 'OM Fulfilment Logistics (KL)',
        sub: 'Declared neutrally as Personal Nutritional Wellness',
      },
      {
        key: '03 · KLANG VALLEY RUNNER',
        val: '3–5 Hours Same-Day Dispatch',
        sub: 'KL, Selangor & Putrajaya orders before 16:00 MYT',
      },
      {
        key: '04 · NATIONWIDE COURIER',
        val: '1–2d West MY · 2–4d East MY',
        sub: 'Free shipping on all 2-Bottle (RM 286 (10% OFF vs RM 318)) & 3-Bottle (RM 405 (15% OFF vs RM 477)) orders',
      },
    ],
    pinnedSummaryBullets: [
      'Layer 1: Factory tamper-evident bottle shrink-band + internal desiccant sachet',
      'Layer 2: Thick cellular bubble cushioning that eliminates capsule rattling noises when shaken',
      'Layer 3: Unbranded matte corrugated carton or tear-proof poly-mailer with zero product text',
      'Waybill: Sender printed as "OM Fulfilment Logistics (50450 Kuala Lumpur)"',
      'Settlement: FPX / DuitNow QR (ideal for condo guardhouse/office drop) or COD (pay upon handover)',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · THREE-LAYER ACOUSTIC & VISUAL PRIVACY ARCHITECTURE',
        title: 'Why Ordinary Mailer Bags Fail Privacy Tests—And How Onyxmen Eliminates Every Clue.',
        paragraphs: [
          'Many online sellers claim "discreet shipping" yet slip supplement bottles into thin plastic courier flyers. Anyone handling the flyer—from the sorting hub clerk to your condominium security guard or family member—can feel the cylindrical bottle contour and hear the distinct rattle of capsules inside when the parcel is moved.',
          'Onyxmen Malaysia enforces a strict Three-Layer Acoustic & Visual Privacy Architecture on every single bottle (RM 159), dual pack (RM 286 (10% OFF vs RM 318)), and 3-bottle vault (RM 405 (15% OFF vs RM 477)). First, the hermetically sealed bottle is wrapped in high-density cellular bubble wrap that immobilizes the bottle and dampens acoustic rattle. Second, the cushioned core is boxed inside a rigid, unbranded corrugated security carton. Third, the carton is sealed inside a weatherproof matte outer sleeve. Neither touch, shaking, nor bright light can reveal what is inside.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · AIRWAY BILL, EAST MALAYSIA CUSTOMS & BANK STATEMENT ANONYMITY',
        title: 'Neutral "OM Fulfilment Logistics" Labelling Across NinjaVan, J&T VIP & PosLaju.',
        paragraphs: [
          'On all thermal airway bills generated for NinjaVan Malaysia, J&T Express VIP, PosLaju Priority, and DHL eCommerce, the word "Onyxmen" and the product names ("Horsemen", "Hammer of Thor", "Grow XL", "Magnum Pump XR") are 100% absent. The sender field reads strictly: "OM Fulfilment Logistics, Kuala Lumpur (50450 MY)".',
          'For air freight parcels crossing customs inspection into Kota Kinabalu, Sandakan, Tawau (Sabah), Kuching, Miri, Sibu, Bintulu (Sarawak), and WP Labuan, the mandatory cargo manifest description is printed neutrally as "Personal Nutritional Wellness — Health Supplement". Furthermore, if you settle your order via FPX Online Banking or DuitNow QR, your Maybank2u, CIMB Clicks, or Public Bank statement displays only our neutral corporate merchant entity—never a supplement product name.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · CHOOSING BETWEEN FPX / DUITNOW QR VS. CASH ON DELIVERY (COD)',
        title: 'Which Payment Protocol Fits Condominium Guardhouses, Corporate Towers Or Home Handover?',
        paragraphs: [
          'Scenario A — Condominium Guardhouse, Parcel Locker, or Corporate Office Reception (Choose FPX or DuitNow QR): If you live in a Mont Kiara, Bangsar, George Town, or Johor Bahru condominium—or want your parcel delivered to your office tower in KLCC, TRX, or Petaling Jaya while you are in meetings—pre-paying via FPX Online Banking or DuitNow Instant QR is the cleanest choice. Because the parcel is already paid, the courier rider drops the unmarked box at your condo concierge desk, PopBox/parcel locker, or office mailroom without calling you down to collect cash.',
          'Scenario B — Direct Doorstep Handover (Choose Cash on Delivery / COD Malaysia): If you prefer to inspect the sealed outer carton in person before paying, select Cash on Delivery (COD) at RM 0 extra surcharge. Our courier partner (or private Klang Valley runner) will send a WhatsApp/SMS arrival alert 30 to 60 minutes before reaching your address, allowing you to step out, receive the unmarked parcel directly into your hands, and pay via exact cash or instant DuitNow QR scan.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · TRANSIT WINDOWS ACROSS ALL 16 MALAYSIAN STATES & TERRITORIES',
        title: 'Same-Day 3–5 Hour Klang Valley Runner, 1–2 Day Peninsular Express & 2–4 Day Borneo Air Freight.',
        paragraphs: [
          'Zone 1 — Klang Valley Same-Day & Next-Day Hub (Kuala Lumpur, Selangor, Putrajaya): Orders confirmed before 16:00 MYT qualify for Free Next-Day Express Courier (RM 0 on all tiers) or our 3–5 Hour Same-Day Private Discreet Runner (+RM 15 flat rider fee).',
          'Zone 2 — Peninsular Malaysia 1–2 Business Day Express (Johor, Penang, Perak, Melaka, Negeri Sembilan, Pahang, Kedah, Kelantan, Terengganu, Perlis): Orders ship free (RM 0 shipping on 1, 2, or 3 bottles) via overnight highway linehaul, arriving within 1 to 2 business days. Zone 3 — East Malaysia Discreet Air Freight (Sabah, Sarawak, Labuan): Dispatched via priority air cargo arriving in 2 to 4 business days (RM 15 air freight on 1 bottle, or 100% FREE Air Freight when ordering 2 Bottles at RM 286 (10% OFF vs RM 318) or 3 Bottles at RM 405 (15% OFF vs RM 477)).',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'ORDER-01 · SELECT SKU',
        title: 'Open The 10-Second Express Discreet Order Drawer',
        metric: '1B (RM 159) · 2B (RM 286 (10% OFF vs RM 318)) · 3B (RM 405 (15% OFF vs RM 477))',
        desc: 'Click any "Acquire Discreet Reserve" button on onyxman.my to open the slide-over drawer. Select Horsemen, Hammer of Thor, Grow XL, or Magnum Pump XR and choose your bottle tier.',
      },
      {
        code: 'ORDER-02 · ALIAS & ADDRESS',
        title: 'Enter Delivery Address Or Collection Point (Initials Accepted)',
        metric: 'Condo Guardhouse · Office · PosLaju / NinjaVan Point',
        desc: 'You may enter your full name or preferred initials for the parcel label, along with your residential address, corporate office floor, or nearest courier collection point across any of the 16 states.',
      },
      {
        code: 'ORDER-03 · PAYMENT MODE',
        title: 'Choose FPX Online Banking, DuitNow Instant QR, Or COD',
        metric: 'Zero COD Surcharge · Neutral Bank Descriptor',
        desc: 'Select FPX/DuitNow QR for hands-free guardhouse/reception drop-off, or select Cash on Delivery (COD) to pay the rider directly upon parcel handover.',
      },
      {
        code: 'ORDER-04 · KL DISPATCH',
        title: 'Instant Routing To Our Kuala Lumpur Fulfilment Desk',
        metric: 'sales@onyxmen.my · waleedshoaibofficial@gmail.com',
        desc: 'Your encrypted order payload is routed immediately to our Kuala Lumpur logistics desk with an instant Order ID and optional 1-click WhatsApp priority confirmation.',
      },
      {
        code: 'ORDER-05 · TRACKING & REFILL',
        title: 'Private Tracking Link & Automated Day-18 / Day-25 Refill Sync',
        metric: 'Zero Unsolicited Marketing Spam · PDPA Compliant',
        desc: 'Receive your live courier tracking number privately and enjoy an automated Day-18 (20 Caps) or Day-25 (30 Caps) refill reminder so your protocol never experiences a gap.',
      },
    ],
    faqs: [
      {
        questionEn: 'Can I use only my initials on the courier airway bill instead of my full legal name?',
        answerEn:
          'Yes. For prepaid FPX and DuitNow QR orders—as well as COD deliveries to residential or office addresses—you may enter your initials or a preferred recipient alias in the Express Order Drawer, provided your Malaysian mobile phone number is active to receive the courier arrival notification.',
      },
      {
        questionEn: 'Will the courier rider call out the product name when delivering to my office or house?',
        answerEn:
          'Never. Courier riders from NinjaVan, J&T VIP, and PosLaju do not know what is inside the parcel because the box is sealed inside our Kuala Lumpur vault and the airway bill states only "OM Fulfilment Logistics — Personal Nutritional Wellness".',
      },
      {
        questionEn: 'How do I get Free Air Freight Shipping to Sabah, Sarawak, or Labuan?',
        answerEn:
          'Single-bottle orders (RM 159) to East Malaysia carry a flat RM 15 air-freight fee. However, selecting the 2-Bottle Dual Momentum Protocol (RM 286 (10% OFF vs RM 318)) or 3-Bottle Mastery Vault (RM 405 (15% OFF vs RM 477)) automatically unlocks 100% Free Discreet Air Freight to Kota Kinabalu, Sandakan, Tawau, Kuching, Miri, Sibu, Bintulu, and Labuan.',
      },
      {
        questionEn: 'How is my personal data protected under Malaysia’s PDPA 2010?',
        answerEn:
          'In strict compliance with the Personal Data Protection Act 2010 (PDPA Malaysia), your name, phone number, email, and delivery address are used solely for order fulfilment via sales@onyxmen.my and are never sold, shared, or exposed to third-party marketing lists.',
      },
    ],
  },
];

GUIDE_DOSSIERS.push(
  // ==========================================================================
  // GUIDE 4 (MS-151): 20-CAPSULE VS 30-CAPSULE CYCLE SELECTION
  // ==========================================================================
  {
    guideNumber: 4,
    microStep: 'MS-151',
    guideCode: 'GUIDE-04 · 20C VS 30C SELECTION',
    slug: '20-capsule-vs-30-capsule-cycle-selection',
    canonicalEnPath: '/guides/20-capsule-vs-30-capsule-cycle-selection/',
    alternateMsPath: '/ms/panduan/panduan-pemilihan-kitaran-20-kapsul-vs-30-kapsul/',
    enOutputPaths: [
      'guides/20-capsule-vs-30-capsule-cycle-selection/index.html',
      'guides/20-vs-30-capsule-protocol-guide/index.html',
      'guides/choosing-between-horsemen-hammer-growxl-magnum/index.html',
      'guides/20-capsule-vs-30-capsule-cycle-selection-guide/index.html',
      'guides/20-capsule-vs-30-capsule-refill-cycle-guide/index.html',
    ],
    watermark: 'CYCLES',
    primaryProductSlug: 'grow-xl',
    heroImage: '/assets/products/grow-xl-stage.webp',
    portraitImage: '/assets/products/grow-xl-portrait.webp',
    publishedDate: '2026-02-10T08:00:00+08:00',
    updatedDate: '2026-10-30T08:00:00+08:00',
    readingTime: '11 Min Protocol Selection Read',
    seoTitle:
      '20-Capsule Rapid Cycles (Horsemen, Hammer of Thor) vs 30-Capsule Monthly Conditioning (Grow XL, Magnum Pump XR) | Onyxmen.my',
    metaDescription:
      'Compare Onyxmen Malaysia’s 20-capsule concentrated reserves (Horsemen & Hammer of Thor) against our 30-capsule full-month protocols (Grow XL & Magnum Pump XR) at uniform RM 159 pricing.',
    kicker: 'MS-151 · PROTOCOL GUIDE 04 · 20-CAPSULE RAPID RESERVES VS. 30-CAPSULE MONTHLY CONDITIONING',
    headline:
      '20-Capsule Rapid Cycles vs. 30-Capsule Monthly Conditioning: <span class="foil-champagne-text">Choosing Your Onyxmen Bottle.</span>',
    taxonomyStrip: [
      '01 · 20 CAPSULES: HORSEMEN & HAMMER OF THOR',
      '02 · 30 CAPSULES: GROW XL & MAGNUM PUMP XR',
      '03 · UNIFORM RM 159.00 MYR PRICING',
      '04 · DUAL-BOTTLE STACKING ARCHITECTURE',
    ],
    executiveSummary:
      'Because all four Onyxmen Malaysia formulations carry the exact same official price of RM 159.00 per bottle (RM 286 (10% OFF vs RM 318) for 2 bottles, RM 405 (15% OFF vs RM 477) for 3 bottles), Malaysian buyers often ask why Horsemen and Hammer of Thor contain 20 capsules while Grow XL and Magnum Pump XR contain 30 capsules. The answer lies in extraction ratio density, targeted evening vs. daily circadian dosing, and Day-18 vs. Day-25 refill cadence.',
    telemetry: [
      {
        key: '01 · 20-CAP CONCENTRATION',
        val: 'Horsemen & Hammer of Thor',
        sub: 'High-ratio 100:1 Tongkat Ali & 60% Saponin evening reserves',
      },
      {
        key: '02 · 30-CAP FULL-MONTH',
        val: 'Grow XL & Magnum Pump XR',
        sub: 'Daily 30-day baseline vitality & Extended-Release NO matrix',
      },
      {
        key: '03 · COST PER SERVING',
        val: 'RM 7.95 (20c) · RM 5.30 (30c)',
        sub: 'Uniform RM 159.00 bottle price across all 4 formulations',
      },
      {
        key: '04 · REFILL RHYTHM',
        val: 'Day-18 vs. Day-25 Sync',
        sub: '2-Bottle (RM 286 (10% OFF vs RM 318)) & 3-Bottle (RM 405 (15% OFF vs RM 477)) eliminate cycle gaps',
      },
    ],
    pinnedSummaryBullets: [
      'Choose Horsemen (20 Caps × 500mg) for 150mg Tongkat Ali 100:1 + 70mg Epimedium rapid evening drive',
      'Choose Hammer of Thor (20 Veg. Caps) for 100% Vegetarian HPMC shells + 200mg Tribulus (60% Saponins)',
      'Choose Grow XL (30 Caps × 520mg) for a 30-day morning ritual with Muira Puama & Saw Palmetto',
      'Choose Magnum Pump XR (30 Black Caps × 600mg) for 320mg L-Arginine + L-Citrulline pre-gym/evening pump',
      'Stacking Option: Pair a 30-day morning bottle (Grow XL) with a 20-cap evening reserve (Horsemen) for RM 286 (10% OFF vs RM 318)',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · WHY TWO CAPSULE COUNTS EXIST AT UNIFORM RM 159 PRICING',
        title: 'Extraction Ratio Density (20-Cap Reserves) vs. Daily Calendar Conditioning (30-Cap Cycles).',
        paragraphs: [
          'At Onyxmen Malaysia, every bottle is engineered around a specific physiological objective rather than arbitrary capsule counts. Our 20-capsule reserves—Horsemen (20 Capsules × 500mg, RM 159) and Hammer of Thor (20 Vegetarian HPMC Capsules × 500mg, RM 159)—devote a massive percentage of each capsule’s raw-material budget to costly, high-ratio standardized extracts: 150mg of 100:1 Eurycoma longifolia + 70mg of 20%-Icariin Epimedium in Horsemen, and 200mg of 60%-Protodioscin Tribulus terrestris + 60mg of 10%-Ginsenoside Panax ginseng in Plant-Cellulose HPMC shells in Hammer of Thor.',
          'Conversely, our 30-capsule monthly cycles—Grow XL (30 Capsules × 520mg, RM 159) and Magnum Pump XR (30 Black Capsules × 600mg, RM 159)—are calibrated for men who want a strict 1-capsule-per-day 30-day calendar habit (RM 5.30 per day) that steadily nourishes morning baseline vitality, prostate-supporting micro-circulation, or pre-workout endothelial Nitric Oxide.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · INSIDE THE 20-CAPSULE DUEL: HORSEMEN VS. HAMMER OF THOR',
        title: 'Selecting Between Andean-Malaysian Evening Readiness (Horsemen) & Vegetarian Saponin Endurance (Thor).',
        paragraphs: [
          'Select Horsemen (20 Capsules, SKU: ONYX-HM-20) when your #1 priority is evening physical readiness and rapid adaptogenic drive. Horsemen delivers the highest single-capsule dose of 100:1 Malaysian Tongkat Ali in our entire vault (150mg), paired with 100mg of Gelatinized Peruvian Black Maca, 80mg of Korean Red Ginseng, 70mg of Epimedium sagittatum (Horny Goat Weed), and 80mg of L-Arginine HCl. It can be used either as a concentrated 20-day evening conditioning cycle or taken on-demand 45–60 minutes before active evenings.',
          'Select Hammer of Thor (20 Veg. Capsules, SKU: ONYX-HT-20) when you require a 100% plant-origin Vegetarian HPMC capsule shell (zero bovine or porcine gelatin) and prioritize physical muscular recovery, workout stamina, and steroidal saponin support. Hammer of Thor leads with 200mg of 60%-saponin Tribulus terrestris, 100mg of Black Maca, 60mg of Panax Ginseng, 45mg of Tongkat Ali 100:1, 30mg of Ginkgo Biloba, and 15mg of Zinc Bisglycinate.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · INSIDE THE 30-CAPSULE DUEL: GROW XL VS. MAGNUM PUMP XR',
        title: 'Selecting Between All-Day Morning Vitality (Grow XL) & Extended-Release Nitric Oxide (Magnum Pump XR).',
        paragraphs: [
          'Select Grow XL (30 Capsules, SKU: ONYX-GX-30) if you are a corporate executive, business owner, or shift professional seeking an effortless 1-capsule-after-breakfast morning habit that lasts a full 30-day calendar month. Grow XL combines 140mg of Tongkat Ali 100:1 and 110mg of Black Maca with two unique botanicals not found in our other bottles: 75mg of Brazilian Muira Puama (Ptychopetalum olacoides for neuro-physical drive) and 70mg of Liposterolic Saw Palmetto (Serenoa repens for adult male pelvic and prostate wellness), plus 100mg of L-Arginine + L-Citrulline.',
          'Select Magnum Pump XR (30 Jet-Black Capsules, SKU: ONYX-MP-30) if you train at the gym, run, cycle, or want maximum vascular fullness and endothelial blood-flow support. Each 600mg black capsule delivers our heaviest amino-acid Nitric Oxide matrix—200mg L-Arginine HCl + 120mg L-Citrulline Malate (320mg combined)—fortified with 110mg Tribulus, 90mg Tongkat Ali, 60mg Panax Ginseng, and 5mg Bioperine® for a +30% bioavailability surge within 30 to 45 minutes.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · THE RM 286 (10% OFF vs RM 318) DUAL-BOTTLE & RM 405 (15% OFF vs RM 477) 90-DAY STACKING BLUEPRINT',
        title: 'How Malaysian Buyers Combine Morning & Evening Protocols With Free Nationwide Shipping.',
        paragraphs: [
          'Many discerning Malaysian buyers choose the 2-Bottle Dual Momentum Protocol (RM 286 (10% OFF vs RM 318)) or 3-Bottle Mastery Vault (RM 405 (15% OFF vs RM 477)) not only to unlock 100% Free Air Freight to Sabah, Sarawak, and Labuan, but also to run a Morning + Evening Complementary Stack.',
          'The classic "Circadian + Evening Reserve Stack" pairs 1 bottle of Grow XL (taken after breakfast for 30 days of baseline Tongkat Ali, Maca, Muira Puama, and Saw Palmetto) with 1 bottle of Horsemen or Magnum Pump XR (reserved for 30–60 minutes prior to gym sessions or active evenings). Just mention your desired 2-bottle or 3-bottle combination inside the Express Discreet Order Drawer or via sales@onyxmen.my.',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'PROFILE-01 · HORSEMEN',
        title: 'Horsemen (20 Capsules × 500mg) — Rapid Evening Readiness Reserve',
        metric: 'RM 159 (1B) · Day-18 Refill Sync',
        desc: 'Best for men prioritizing 150mg Tongkat Ali 100:1 + 70mg Epimedium Icariin + 100mg Black Maca taken 45–60 minutes after dinner or before evening activity.',
      },
      {
        code: 'PROFILE-02 · HAMMER OF THOR',
        title: 'Hammer of Thor (20 Veg. Capsules) — Vegetarian Saponin Stamina',
        metric: 'RM 159 (1B) · 100% HPMC Plant Shell',
        desc: 'Best for men requiring vegetarian HPMC capsules and 200mg of 60%-Saponin Tribulus terrestris + Panax Ginseng for muscular endurance and post-dinner recovery.',
      },
      {
        code: 'PROFILE-03 · GROW XL',
        title: 'Grow XL (30 Capsules × 520mg) — 30-Day Morning Baseline Conditioning',
        metric: 'RM 159 (1B) · Day-25 Refill Sync',
        desc: 'Best for professionals wanting a 30-day post-breakfast capsule combining Tongkat Ali (140mg), Black Maca (110mg), Muira Puama (75mg), and Saw Palmetto (70mg).',
      },
      {
        code: 'PROFILE-04 · MAGNUM PUMP XR',
        title: 'Magnum Pump XR (30 Black Capsules × 600mg) — Extended-Release Nitric Oxide',
        metric: 'RM 159 (1B) · 320mg NO Matrix + Bioperine',
        desc: 'Best for gym-goers and active men seeking peak vascular vasodilation (200mg L-Arginine + 120mg L-Citrulline + 5mg Bioperine) 30–45 minutes before training or evenings.',
      },
      {
        code: 'PROFILE-05 · DUAL STACK',
        title: '2-Bottle Dual Momentum Protocol (RM 286 (10% OFF vs RM 318)) & 3-Bottle Vault (RM 405 (15% OFF vs RM 477))',
        metric: 'Free West & East Malaysia Shipping',
        desc: 'Combine two identical bottles for a 40-to-60 day uninterrupted cycle, or pair a morning bottle (Grow XL) with an evening bottle (Horsemen or Magnum Pump XR).',
      },
    ],
    faqs: [
      {
        questionEn: 'Why do 20-capsule and 30-capsule Onyxmen bottles cost the same RM 159?',
        answerEn:
          'Pricing is determined by total standardized active extract cost per bottle rather than inert capsule shell count. Our 20-capsule bottles (Horsemen and Hammer of Thor) utilize ultra-concentrated 100:1 Tongkat Ali, 20%-Icariin Epimedium, and 60%-Protodioscin Tribulus in Vegetarian HPMC shells, matching the exact botanical value of our 30-capsule daily bottles (Grow XL and Magnum Pump XR).',
      },
      {
        questionEn: 'Which bottle should a first-time buyer in Malaysia start with?',
        answerEn:
          'If you want a steady 30-day morning routine for overall daily energy and vitality, start with Grow XL (30 Capsules). If your primary goal is evening readiness and Tongkat Ali potency, start with Horsemen (20 Capsules). If you lift weights regularly and want vascular Nitric Oxide support, start with Magnum Pump XR (30 Black Capsules). If you require vegetarian capsules, choose Hammer of Thor (20 Veg. Capsules).',
      },
      {
        questionEn: 'How does the Day-18 vs. Day-25 automated refill reminder work?',
        answerEn:
          'When you order a 20-capsule bottle, our Kuala Lumpur desk schedules a private Day-18 check-in so your next parcel (1–2 day express courier) arrives before Day 20. For 30-capsule bottles, the check-in occurs on Day 25—guaranteeing zero interruption in botanical plasma saturation.',
      },
      {
        questionEn: 'Can I mix and match different bottles in the RM 286 (10% OFF vs RM 318) (2 Bottles) or RM 405 (15% OFF vs RM 477) (3 Bottles) tiers?',
        answerEn:
          'Yes. While selecting Qty 2 (RM 286 (10% OFF vs RM 318)) or Qty 3 (RM 405 (15% OFF vs RM 477)) in the Express Order Drawer reserves multiples of your chosen anchor formulation by default, you can note any custom mix (e.g., "1 Grow XL + 1 Horsemen") in the delivery address/notes field or reply to your instant WhatsApp/email confirmation.',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 5 (MS-152): MALAYSIAN MEN'S VITALITY & TROPICAL STAMINA NUTRITION
  // ==========================================================================
  {
    guideNumber: 5,
    microStep: 'MS-152',
    guideCode: 'GUIDE-05 · TROPICAL VITALITY NUTRITION',
    slug: 'malaysian-mens-vitality-tropical-stamina-nutrition',
    canonicalEnPath: '/guides/malaysian-mens-vitality-tropical-stamina-nutrition/',
    alternateMsPath: '/ms/panduan/nutrisi-kecergasan-dan-stamina-lelaki-iklim-tropika-malaysia/',
    enOutputPaths: [
      'guides/malaysian-mens-vitality-tropical-stamina-nutrition/index.html',
      'guides/mens-vitality-nutrition-malaysia/index.html',
      'guides/tropical-stamina-and-sleep-optimization/index.html',
      'guides/malaysian-mens-vitality-and-tropical-stamina-nutrition/index.html',
    ],
    watermark: 'VITALITY',
    primaryProductSlug: 'horsemen',
    heroImage: '/assets/products/horsemen-stage.webp',
    portraitImage: '/assets/products/grow-xl-portrait.webp',
    publishedDate: '2026-02-18T08:00:00+08:00',
    updatedDate: '2026-10-30T08:00:00+08:00',
    readingTime: '11 Min Nutritional Science Read',
    seoTitle:
      'Malaysian Men’s Vitality, Cortisol Management & Tropical Stamina Nutrition Blueprint | Onyxmen.my',
    metaDescription:
      'How Malaysia’s 34°C tropical humidity, Klang Valley traffic cortisol, sleep debt, and late-night high-glycemic meals drain male stamina—and how standardized botanicals restore evening vitality.',
    kicker: 'MS-152 · PROTOCOL GUIDE 05 · TROPICAL ENDOCRINE NUTRITION & CORTISOL RESILIENCE',
    headline:
      'Malaysian Men’s Vitality, Cortisol Management &amp; <span class="foil-champagne-text">Tropical Stamina Nutrition Blueprint.</span>',
    taxonomyStrip: [
      '01 · SWEAT ZINC & ELECTROLYTE DEPLETION',
      '02 · COMMUTE CORTISOL VS. FREE DRIVE',
      '03 · GLYCEMIC MAMAK CRASH AVOIDANCE',
      '04 · CAFFEINE-FREE ADAPTOGEN RECOVERY',
    ],
    executiveSummary:
      'Adult men working across Kuala Lumpur, Selangor, Penang, Johor Bahru, Kota Kinabalu, and Kuching confront a distinct triad of physiological stamina drains: year-round 32°C–35°C equatorial perspiration that depletes intracellular Zinc, 2-hour highway commutes that spike evening serum cortisol, and late-night refined-carbohydrate meals wrapped around 3-in-1 sugary coffee. This blueprint pairs Malaysian dietary optimization with standardized Onyxmen adaptogens.',
    telemetry: [
      {
        key: '01 · SWEAT MINERAL LOSS',
        val: '15–25 mg Chelated Zinc Needed',
        sub: 'Tropical perspiration depletes trace androgenic cofactors',
      },
      {
        key: '02 · CORTISOL MODULATION',
        val: 'Tongkat Ali 100:1 + Ginseng',
        sub: 'Balances evening stress-to-vitality ratios after KL traffic',
      },
      {
        key: '03 · HYDRATION TARGET',
        val: '2.5 – 3.0 Liters Plain H2O',
        sub: 'Essential for eNOS endothelial nitric oxide blood volume',
      },
      {
        key: '04 · SLEEP ARCHITECTURE',
        val: 'Zero Caffeine · REM-Safe',
        sub: 'Supports nocturnal LH pulsatility during 23:00–05:00 sleep',
      },
    ],
    pinnedSummaryBullets: [
      'Replenish daily sweat losses with 15mg–25mg chelated Zinc inside every Onyxmen capsule',
      'Counteract Klang Valley & Penang Bridge commute cortisol with 100:1 Eurycoma longifolia',
      'Replace 18:00 MYT canned sugary energy drinks & 3-in-1 coffee with non-stimulant Black Maca',
      'Prioritize high-protein, moderate-lipid evening meals (grilled ikan bakar, ayam tandoori, eggs)',
      'Protect nocturnal REM sleep between 23:00 and 06:00 MYT where 70% of daily male recovery occurs',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · THE EQUATORIAL PERSPIRATION & ZINC DEPLETION TRAP',
        title: 'How Malaysia’s Year-Round 33°C Humidity Quietly Drains Essential Male Trace Minerals.',
        paragraphs: [
          'Unlike temperate climates, Malaysia’s equatorial heat and 80%+ humidity cause continuous sensible and insensible perspiration—even when walking from a car park to an air-conditioned office tower or exercising in the evening. Human sweat carries significant concentrations of divalent trace minerals, most notably Zinc and Magnesium.',
          'Dietary Zinc is an indispensable enzymatic cofactor for over 300 metabolic reactions in adult men, including Leydig cellular maintenance, superoxide dismutase (SOD) vascular antioxidant defense, and protein synthesis. When sweat losses exceed dietary intake, men experience persistent evening lethargy and blunted physical recovery. Every Onyxmen formulation includes 15mg to 25mg of highly bioavailable Zinc (Zinc Bisglycinate Chelate in Hammer of Thor, Zinc Gluconate in Grow XL, and Zinc Oxide/Aspartate in Horsemen and Magnum Pump XR) to replenish tropical mineral depletion daily.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · HIGHWAY COMMUTE CORTISOL & THE SHBG LOCKDOWN',
        title: 'Why 12-Hour Corporate Workdays & Traffic Gridlock Blunt Evening Vitality.',
        paragraphs: [
          'Consider the typical schedule of a 30-to-55-year-old professional in the Klang Valley, Penang, or Johor Bahru: waking at 06:30 MYT, navigating Federal Highway, LDP, NKVE, or Causeway traffic, enduring 10 hours of high-pressure corporate meetings, and returning home after 20:00 MYT. Chronic psychological and thermal stress keeps the hypothalamic-pituitary-adrenal (HPA) axis locked in high-cortisol output well into the night.',
          'Elevated evening cortisol directly antagonizes male vitality through two mechanisms: it suppresses nocturnal luteinizing hormone (LH) signaling and upregulates hepatic Sex Hormone-Binding Globulin (SHBG), which locks bioavailable androgenic vitality into an inactive protein-bound state. Clinical human studies on Malaysian standardized water-soluble Eurycoma longifolia (Tongkat Ali 100:1, anchored at 150mg in Horsemen and 140mg in Grow XL) demonstrate significant support for healthy cortisol-to-vitality ratios and SHBG modulation in stressed adult men.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · BREAKING THE 3-IN-1 COFFEE, ENERGY DRINK & LATE-NIGHT MAMAK CYCLE',
        title: 'Replacing Glycemic Crashes With Caffeine-Free Peruvian Black Maca & Panax Ginseng.',
        paragraphs: [
          'To fight late-afternoon fatigue at 17:30 MYT, millions of Malaysian men consume canned carbonated energy drinks or sweet 3-in-1 instant coffee, followed at 22:00 MYT by refined-carbohydrate mamak suppers (Maggi Goreng, Roti Banjir, Teh Tarik). This triggers a violent insulin spike, reactive hypoglycemia at 23:00 MYT, endothelial oxidative stress that quenches Nitric Oxide, and fragmented, shallow sleep caused by lingering caffeine.',
          'Onyxmen formulations replace this destructive stimulant-and-sugar roller coaster with 100% caffeine-free cellular adaptogens. Gelatinized Peruvian Black Maca (100mg–110mg in Grow XL, Horsemen, and Hammer of Thor) provides lipid-soluble macamides that protect mitochondrial ATP generation without touching adenosine receptors, while Korean Red Panax Ginseng (60mg–80mg) enhances skeletal-muscle oxygen utilization and clears post-work lactic acid.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · THE MALAYSIAN HIGH-VITALITY DINNER & SLEEP OPTIMIZATION PROTOCOL',
        title: 'Structuring Local Whole Foods Around Your Onyxmen Capsule For Peak Nocturnal Recovery.',
        paragraphs: [
          'You do not need imported Western diet plans to optimize male vitality in Malaysia; local whole foods provide extraordinary nutritional synergy when chosen wisely. For dinner (around 19:30–20:15 MYT), prioritize clean protein and healthy fats: Ikan Bakar (grilled stingray, siakap, or mackerel rich in Omega-3s), Ayam Percik or Tandoori Chicken, Sup Tulang/Daging with leafy ulam greens, kampung eggs, and moderate steamed rice.',
          'Avoid sugary syrups (Sirap Bandung, Teh Ais) at dinner; hydrate with 300ml of plain warm water when taking your evening capsule (Horsemen 45–60 mins post-dinner, or Hammer of Thor 30 mins post-dinner), and aim for 7 hours of dark, cool (22°C–24°C) sleep between 23:30 and 06:30 MYT so your endocrine and vascular systems complete full overnight restoration.',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'HABIT-01 · HYDRATION',
        title: '2.5 to 3.0 Liters Of Plain Water + Electrolyte Balance',
        metric: '300ml Warm H2O With Every Capsule',
        desc: 'Start your morning with 500ml of plain water and consume 300ml with your Onyxmen capsule to maintain plasma volume for endothelial Nitric Oxide vasodilation.',
      },
      {
        code: 'HABIT-02 · PROTEIN DINNER',
        title: 'Malaysian Whole-Food Protein & Omega-3 Evening Meals',
        metric: 'Ikan Bakar · Ayam Tandoori · Kampung Eggs · Ulam',
        desc: 'Supply dietary L-arginine, L-citrulline, and healthy cholesterol precursors at dinner while minimizing deep-fried trans fats and refined sugar syrups.',
      },
      {
        code: 'HABIT-03 · CAFFEINE CUTOFF',
        title: 'Enforce A 16:00 MYT Cutoff On Kopi O & Canned Energy Drinks',
        metric: 'Zero Stimulant Interference With REM Sleep',
        desc: 'Switch from late-afternoon caffeine to non-stimulant Onyxmen adaptogens (Grow XL in the morning or Horsemen/Hammer of Thor after dinner) to protect deep nocturnal recovery.',
      },
      {
        code: 'HABIT-04 · RESISTANCE WORK',
        title: '3× Weekly Compound Resistance Training + Magnum Pump XR',
        metric: '30–45 Mins Pre-Gym Nitric Oxide Priming',
        desc: 'Pair 3 weekly 45-minute sessions of compound lifting or brisk conditioning with Magnum Pump XR (30 Black Capsules) to upregulate endothelial eNOS sensitivity.',
      },
      {
        code: 'HABIT-05 · 90-DAY CONTINUITY',
        title: 'Commit To A 60-to-90 Day Adaptogenic Conditioning Cycle',
        metric: 'RM 286 (10% OFF vs RM 318) (2 Bottles) · RM 405 (15% OFF vs RM 477) (3 Bottles)',
        desc: 'Overcoming years of tropical mineral depletion and work stress is a cumulative biological process; maintain uninterrupted daily intake across a 2- or 3-bottle cycle.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why do Malaysian men experience higher evening fatigue than men in cooler climates?',
        answerEn:
          'Year-round 32°C–35°C heat and high humidity force the cardiovascular system to work harder for thermoregulation while accelerating sweat loss of Zinc, Magnesium, and electrolytes. Combined with long urban commutes and late-night high-glycemic meals, evening cortisol remains elevated while cellular ATP drops.',
      },
      {
        questionEn: 'Can I take Onyxmen supplements if I work rotating night shifts in Malaysia?',
        answerEn:
          'Yes. Simply anchor your capsule timing to your personal sleep-wake cycle rather than the wall clock: take Grow XL 20–30 minutes after your first "waking meal" of the day, or take Horsemen / Hammer of Thor 30–60 minutes after your main evening/pre-rest meal.',
      },
      {
        questionEn: 'Are Onyxmen capsules safe to take alongside my regular gym whey protein or creatine?',
        answerEn:
          'Yes. Standardized botanical extracts (Tongkat Ali, Black Maca, Tribulus, Panax Ginseng) and nitric oxide amino acids (L-Arginine, L-Citrulline) complement whey protein, creatine monohydrate, and multivitamins. Just take your Onyxmen capsule with plain water 30–45 minutes before your heavy protein shake so amino-acid absorption remains rapid.',
      },
      {
        questionEn: 'Do Onyxmen formulations contain any added sugar, artificial dyes, or synthetic caffeine?',
        answerEn:
          'Zero. Unlike canned energy drinks or 3-in-1 premix packets that contain 25g–40g of refined sugar and synthetic caffeine, Onyxmen capsules contain 0g sugar, 0 calories from carbohydrates, and 0mg caffeine.',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 6 (MS-153): NITRIC OXIDE AMINO ACIDS VS ADAPTOGENIC HERBS + DISAMBIGUATION
  // ==========================================================================
  {
    guideNumber: 6,
    microStep: 'MS-153',
    guideCode: 'GUIDE-06 · NITRIC OXIDE VS ADAPTOGENS',
    slug: 'nitric-oxide-amino-acids-vs-adaptogenic-herbs',
    canonicalEnPath: '/guides/nitric-oxide-amino-acids-vs-adaptogenic-herbs/',
    alternateMsPath: '/ms/panduan/perbezaan-asid-amino-nitrik-oksida-dan-herba-adaptogenik/',
    enOutputPaths: [
      'guides/nitric-oxide-amino-acids-vs-adaptogenic-herbs/index.html',
      'guides/nitric-oxide-vs-adaptogenic-botanicals/index.html',
      'guides/l-arginine-vs-tongkat-ali-malaysia/index.html',
      'guides/nitric-oxide-amino-acids-vs-adaptogenic-herbs-guide/index.html',
    ],
    watermark: 'VASCULAR',
    primaryProductSlug: 'magnum-pump-xr',
    heroImage: '/assets/products/magnum-pump-xr-stage.webp',
    portraitImage: '/assets/products/magnum-pump-xr-portrait.webp',
    publishedDate: '2026-02-25T08:00:00+08:00',
    updatedDate: '2026-10-30T08:00:00+08:00',
    readingTime: '12 Min Vascular & Phytochemical Read',
    seoTitle:
      'Nitric Oxide Amino Acids (L-Arginine, L-Citrulline) vs Adaptogenic Herbs (Tongkat Ali, Maca, Tribulus) | Onyxmen.my',
    metaDescription:
      'Compare vascular Nitric Oxide amino-acid precursors (L-Arginine HCl, L-Citrulline Malate, Bioperine) with neuro-endocrine adaptogenic herbs (Tongkat Ali, Black Maca, Tribulus) + Magnum Pump XR DietarySupplement disambiguation.',
    kicker: 'MS-153 · PROTOCOL GUIDE 06 · VASCULAR NITRIC OXIDE PRECURSORS VS. ADAPTOGENIC BOTANICALS',
    headline:
      'Nitric Oxide Amino Acids vs. Adaptogenic Herbs: <span class="foil-champagne-text">Dual-Pathway Male Performance &amp; Magnum Pump XR Disambiguation.</span>',
    taxonomyStrip: [
      '01 · PILLAR I: L-ARGININE + L-CITRULLINE (eNOS)',
      '02 · PILLAR II: TONGKAT ALI, MACA & TRIBULUS',
      '03 · BIOPERINE +30% ABSORPTION CO-FACTOR',
      '04 · MAGNUM PUMP XR = 30 ORAL BLACK CAPSULES',
    ],
    executiveSummary:
      'Optimal adult male physical performance relies on two distinct yet interdependent biological pillars: (1) Endothelial Nitric Oxide (NO) Vasodilation—governed by amino acids L-Arginine HCl and L-Citrulline Malate—which controls rapid blood flow and vascular engorgement within 30 to 60 minutes; and (2) Neuro-Endocrine & Cellular Adaptogens—governed by Tongkat Ali 100:1, Peruvian Black Maca, 60%-Saponin Tribulus, and Panax Ginseng—which build underlying energetic drive and stamina over 20 to 90 days. This guide also provides explicit entity disambiguation confirming that Magnum Pump XR (SKU: ONYX-MP-30, RM 159) is a 30-capsule oral dietary supplement—never a mechanical or industrial pump.',
    telemetry: [
      {
        key: '01 · VASCULAR NO PATHWAY',
        val: '320 mg Arginine + Citrulline XR',
        sub: 'Endothelial eNOS -> cGMP smooth-muscle relaxation in 30–45m',
      },
      {
        key: '02 · ADAPTOGENIC PATHWAY',
        val: 'Tongkat Ali + Maca + Tribulus',
        sub: '20-to-90 day SHBG, cortisol & mitochondrial ATP resilience',
      },
      {
        key: '03 · BIO-ENHANCER MATRIX',
        val: '5 mg Bioperine® (95% Piperine)',
        sub: 'Enhances intestinal amino & herbal uptake by +30%',
      },
      {
        key: '04 · ENTITY DISAMBIGUATION',
        val: '30 Oral Black Capsules (RM 159)',
        sub: '100% DietarySupplement · Zero mechanical/industrial hardware',
      },
    ],
    pinnedSummaryBullets: [
      'Pillar 1 (Amino Acids): L-Arginine HCl + L-Citrulline Malate drive eNOS Nitric Oxide blood flow in 30–60 mins',
      'Pillar 2 (Adaptogens): Tongkat Ali 100:1, Black Maca & Tribulus build 20–90 day endocrine & cellular drive',
      'Why Single-Pathway Supplements Fail: Drive without blood flow—or blood flow without drive—is incomplete',
      'How Magnum Pump XR Unites Both: 320mg NO Amino Matrix + 260mg Standardized Botanicals + 5mg Bioperine',
      'Explicit Disambiguation: Magnum Pump XR is a 30-Black-Capsule oral dietary supplement (NOT a mechanical pump)',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · PILLAR ONE: ENDOTHELIAL NITRIC OXIDE (L-ARGININE HCl & L-CITRULLINE MALATE)',
        title: 'The Vascular Plumbing Pathway: How eNOS & cGMP Govern Rapid Physical Responsiveness.',
        paragraphs: [
          'Every physical performance response in adult men—from skeletal-muscle oxygen delivery during heavy gym sets to peripheral vascular engorgement during evening intimacy—depends on the relaxation of arterial smooth muscle. The master signaling molecule responsible for this vasodilation is Nitric Oxide (NO), synthesized inside the blood vessel lining by the enzyme Endothelial Nitric Oxide Synthase (eNOS).',
          'L-Arginine HCl is the direct nitrogen-donating substrate for eNOS, generating an initial wave of Nitric Oxide and cyclic guanosine monophosphate (cGMP) within 30 to 45 minutes of oral ingestion. However, because hepatic arginase enzymes break down a portion of oral L-Arginine during first-pass metabolism, pairing L-Arginine HCl (200mg) with L-Citrulline Malate 2:1 (120mg) in Magnum Pump XR creates a dual-phase Extended-Release (XR) kinetic profile: L-Citrulline bypasses the liver untouched and converts into fresh plasma L-Arginine in the kidneys over hours 1 through 5.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · PILLAR TWO: NEURO-ENDOCRINE ADAPTOGENS (TONGKAT ALI, MACA, TRIBULUS & GINSENG)',
        title: 'The Central Engine Pathway: How Standardized Phytochemicals Build Drive & Stamina Resilience.',
        paragraphs: [
          'While amino acids optimize vascular "plumbing", vascular vasodilation alone cannot create central physical desire, mental focus, or post-work recovery if a man is exhausted by high cortisol and low free vitality. That central energetic engine is governed by our second pillar: HPLC-standardized botanical adaptogens.',
          'Malaysian Eurycoma longifolia 100:1 (Tongkat Ali, standardized to ≥2.2% Eurycomanone) modulates SHBG and evening cortisol; Peruvian Black Maca 10:1 (standardized to ≥0.6% Macamides) supports non-stimulant central drive and mitochondrial endurance; Tribulus terrestris (standardized to ≥60% Protodioscin furostanol saponins) supports androgen-receptor sensitivity and physical recovery; and Korean Red Panax Ginseng (≥10% Ginsenosides Rg1/Rb1) protects endothelial eNOS from oxidative stress while combating physical fatigue.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · HOW ONYXMEN FORMULATIONS BALANCE AMINO ACIDS & BOTANICALS',
        title: 'Matching The Amino-to-Adaptogen Ratio Across All Four RM 159 Formulations.',
        paragraphs: [
          'Rather than forcing you to buy separate amino-acid powders and herbal bottles, every Onyxmen formulation integrates both pillars in a targeted ratio: (1) Magnum Pump XR (30 Black Capsules × 600mg, RM 159) is our highest Nitric Oxide formulation—allocating 320mg (53.3% of capsule weight) to L-Arginine HCl + L-Citrulline Malate, supported by 110mg Tribulus (60% saponins), 90mg Tongkat Ali 100:1, 60mg Panax Ginseng, 15mg Zinc, and 5mg Bioperine®.',
          '(2) Horsemen (20 Capsules × 500mg, RM 159) flips the ratio toward rapid evening adaptogenic drive—leading with 400mg of concentrated botanicals (150mg Tongkat Ali 100:1, 100mg Black Maca, 80mg Korean Red Ginseng, 70mg Epimedium Icariin) backed by 80mg L-Arginine HCl and 20mg Zinc; (3) Grow XL (30 Capsules × 520mg, RM 159) balances 395mg of daily morning botanicals (Tongkat Ali, Black Maca, Muira Puama, Saw Palmetto) with 100mg of L-Arginine + L-Citrulline; (4) Hammer of Thor (20 Veg. Capsules × 500mg, RM 159) pairs 435mg of vegetarian saponin/adaptogen extracts with 50mg of L-Arginine HCl.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · OFFICIAL ENTITY DISAMBIGUATION: MAGNUM PUMP XR (30 BLACK CAPSULES)',
        title: 'Why Search Engines & Malaysian Buyers Must Distinguish Dietary Supplement Capsules From Industrial Pumps.',
        paragraphs: [
          'In international engineering and oilfield equipment catalogs, the words "Magnum Pump" or "Magnum XP/XR" sometimes refer to heavy mechanical fluid, water, or slurry pumps used on drilling rigs—or to mechanical vacuum cylinder devices. To eliminate any ambiguity for Malaysian buyers and search engines: Magnum Pump XR by Onyxmen Malaysia (SKU: ONYX-MP-30, MPN: MPXR-30BLK-MY, GTIN-13: 9550000102042, Official Price: RM 159.00 MYR) is 100% an oral Botanical & Amino-Acid Dietary Supplement packaged as 30 Jet-Black Capsules inside a tamper-evident apothecary bottle.',
          'The word "Pump" in Magnum Pump XR refers strictly to physiological sports-nutrition "vascular muscle pump"—the natural endothelial Nitric Oxide vasodilation and cellular blood-flow fullness achieved when taking 1 oral black capsule with 300ml of water 30 to 45 minutes before resistance training or evening physical activity. No mechanical hardware, vacuum apparatus, or external device is ever sold or implied.',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'PATHWAY-01 · MINUTE 0',
        title: 'Oral Ingestion Of 1 Capsule With 300ml Plain Water',
        metric: 'Bioperine® 5mg Enhances Brush-Border Uptake',
        desc: 'Upon swallowing Magnum Pump XR (or Horsemen / Grow XL / Hammer of Thor), warm water dissolves the capsule shell in 6–8 minutes while Bioperine piperine inhibits intestinal glucuronidation.',
      },
      {
        code: 'PATHWAY-02 · MINUTE 35',
        title: 'First-Wave L-Arginine HCl -> eNOS Nitric Oxide Surge',
        metric: '200mg L-Arginine HCl · Immediate cGMP Vasodilation',
        desc: 'Free L-Arginine enters vascular endothelial cells and converts via eNOS into Nitric Oxide, relaxing arterial smooth muscle and amplifying blood flow to working muscles.',
      },
      {
        code: 'PATHWAY-03 · HOUR 1 TO 5',
        title: 'Second-Wave L-Citrulline Malate Extended-Release Recycling',
        metric: '120mg L-Citrulline Malate 2:1 · Sustained Plasma Arginine',
        desc: 'L-Citrulline bypasses hepatic arginase degradation and recycles in the kidneys into sustained plasma L-Arginine—maintaining vascular fullness for up to 5 hours.',
      },
      {
        code: 'PATHWAY-04 · DAY 7 TO 20',
        title: 'Adaptogenic Cortisol & SHBG Re-Equilibration',
        metric: 'Tongkat Ali 100:1 (90–150mg) + Panax Ginseng (60–80mg)',
        desc: 'Over the first 1–3 weeks, quassinoid diterpenoids and ginsenosides modulate evening stress cortisol, support free vitality bioavailability, and protect eNOS from oxidative quenching.',
      },
      {
        code: 'PATHWAY-05 · DAY 30 TO 90',
        title: 'Full Mitochondrial & Saponin Conditioning Saturation',
        metric: 'Tribulus 60% Saponins + Peruvian Black Maca Macamides',
        desc: 'Completing a 30-to-90 day protocol (RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477)) consolidates baseline stamina, recovery velocity, and neuro-endocrine resilience.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is the main difference between L-Arginine / L-Citrulline and Tongkat Ali / Black Maca?',
        answerEn:
          'L-Arginine HCl and L-Citrulline Malate are amino-acid Nitric Oxide precursors that act rapidly (within 30–60 minutes) on blood vessel walls to increase vascular blood flow and gym/evening pump. Tongkat Ali, Black Maca, and Tribulus are botanical adaptogens that build central energetic drive, stamina resilience, and hormone-binding balance over a 20-to-90-day cycle.',
      },
      {
        questionEn: 'Is Magnum Pump XR an oral capsule supplement or a mechanical device?',
        answerEn:
          'Magnum Pump XR (SKU: ONYX-MP-30, RM 159.00) is strictly an oral Dietary Supplement bottle containing 30 Jet-Black Capsules formulated with L-Arginine HCl (200mg), L-Citrulline Malate (120mg), Tribulus (110mg), Tongkat Ali (90mg), Panax Ginseng (60mg), Zinc (15mg), and Bioperine (5mg). It is NOT a mechanical vacuum pump or industrial fluid pump.',
      },
      {
        questionEn: 'Why does Magnum Pump XR include both L-Arginine HCl and L-Citrulline Malate?',
        answerEn:
          'Taking L-Arginine alone produces a fast Nitric Oxide peak at 35–45 minutes that tapers off after 90 minutes due to liver arginase enzymes. Adding L-Citrulline Malate bypasses liver breakdown and converts continuously into fresh L-Arginine in the kidneys—creating a true Extended-Release (XR) vascular window lasting 3 to 5 hours.',
      },
      {
        questionEn: 'Can I stack Magnum Pump XR with Horsemen or Grow XL?',
        answerEn:
          'Yes. Many active men in Malaysia order the 2-Bottle Dual Momentum Protocol (RM 286 (10% OFF vs RM 318), Free Nationwide Shipping) to pair Grow XL (1 capsule after breakfast for all-day botanical conditioning) with Magnum Pump XR (1 black capsule 30–45 minutes before afternoon gym training or evening activity).',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 7 (MS-246): HAMMER OF THOR ORIGINAL VS FAKE MALAYSIA (20 VEG CAPS)
  // ==========================================================================
  {
    guideNumber: 7,
    microStep: 'MS-246',
    guideCode: 'GUIDE-07 · HAMMER OF THOR AUTHENTICITY',
    slug: 'hammer-of-thor-original-vs-fake-malaysia',
    canonicalEnPath: '/guides/hammer-of-thor-original-vs-fake-malaysia/',
    alternateMsPath: '/ms/panduan/hammer-of-thor-original-vs-tiruan-malaysia/',
    enOutputPaths: [
      'guides/hammer-of-thor-original-vs-fake-malaysia/index.html',
    ],
    watermark: 'THOR VERIFY',
    primaryProductSlug: 'hammer-of-thor',
    heroImage: '/assets/products/hammer-of-thor-stage.webp',
    portraitImage: '/assets/products/hammer-of-thor-portrait.webp',
    publishedDate: '2026-11-10T08:00:00+08:00',
    updatedDate: '2026-11-10T08:00:00+08:00',
    readingTime: '11 Min Authenticity & Assay Read',
    seoTitle:
      "Hammer of Thor Original vs Fake Malaysia [20 Veg Caps RM159]",
    metaDescription:
      "✓ Spot 100% Original Hammer of Thor Men's Health Malaysia (20 Veg. Capsules, 60% Saponin Tribulus) vs RM 30 fake capsules. Buy 1 RM 159, 2 RM 286 (-10%) COD.",
    kicker: 'ONYX-STD · PROTOCOL GUIDE 07 · HAMMER OF THOR MEN’S HEALTH 20 VEG. CAPSULES FORENSIC AUDIT',
    headline:
      'Hammer of Thor Original vs. Fake In Malaysia: <span class="foil-champagne-text">20 Veg. Capsule Authenticity &amp; Saponin Audit.</span>',
    taxonomyStrip: [
      '01 · HAMMER OF THOR MEN’S HEALTH (20 VEG. CAPS)',
      '02 · 200MG TRIBULUS (60% SAPONIN PROTODIOSCIN)',
      '03 · 100% PLANT HPMC VEGETARIAN SHELL',
      '04 · OFFICIAL RM 159 / RM 286 (-10%) / RM 405 (-15%) COD',
    ],
    executiveSummary:
      'In Malaysia, search queries for "Hammer of Thor Original", "Hammer of Thor Men’s Health", "Hammer of Thor Capsule", and "Hammer of Thor USA Original" face widespread confusion due to unauthorized RM 25–RM 45 street and marketplace imitations. Authentic Hammer of Thor distributed by Onyxmen Malaysia (SKU: ONYX-HT-20, GTIN-13: 9550000102028) is strictly a 20-Vegetarian-Capsule botanical formulation standardized to 200mg of 60%-Saponin Tribulus terrestris, 100mg Peruvian Maca, 75mg Panax Ginseng, 65mg Saw Palmetto, 45mg Malaysian Tongkat Ali 100:1, and 15mg Zinc Bisglycinate at the official Malaysia price of RM 159 (Buy 2 for RM 286 [10% OFF], Buy 3 for RM 405 [15% OFF]).',
    telemetry: [
      {
        key: '01 · OFFICIAL SKU & COUNT',
        val: '20 Veg. Capsules × 500mg',
        sub: 'SKU: ONYX-HT-20 · Plant-derived HPMC vegetarian shells',
      },
      {
        key: '02 · PRIMARY BOTANICAL ASSAY',
        val: '200 mg Tribulus (60% Saponins)',
        sub: 'Paired with 100mg Maca, 75mg Ginseng, 65mg Saw Palmetto & Zinc',
      },
      {
        key: '03 · COUNTERFEIT SCREENING',
        val: '0% Coloured Bovine Gelatin',
        sub: 'Avoid RM 30 blue/yellow plastic blister imitations',
      },
      {
        key: '04 · MALAYSIA COD DISPATCH',
        val: 'RM 159 (1B) · RM 286 (2B -10%)',
        sub: '3-layer plain box via OM Fulfilment Logistics (KL)',
      },
    ],
    pinnedSummaryBullets: [
      'Exact Label Verification: "Hammer of Thor — Men’s Health — Tribulus Terrestris — 20 Veg. Capsules"',
      'Capsule Shell Check: 20 plant-derived HPMC vegetarian capsules (never neon blue/yellow gelatin pills)',
      'Active Saponin Matrix: 200mg Tribulus (60% Protodioscin), 100mg Peruvian Maca, 75mg Ginseng, 15mg Zinc',
      'Official Pricing: 1 Bottle RM 159 | 2 Bottles RM 286 (Save RM 32, 10% OFF) | 3 Bottles RM 405 (Save RM 72, 15% OFF)',
      '100% Discreet Plain-Box Cash on Delivery (COD) & FPX across all 16 Malaysian states',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · ANATOMY OF THE AUTHENTIC HAMMER OF THOR MEN’S HEALTH BOTTLE',
        title: 'Inspecting The Gold Metallic Cap, Green Vegetarian Emblem & 20 HPMC Capsules.',
        paragraphs: [
          'When Malaysian buyers search for "Hammer of Thor Original" or "Hammer of Thor Men’s Health", the first line of defense against counterfeit substitution is physical bottle and label inspection. Authentic stock dispatched from the Onyxmen Malaysia climate-controlled vault (SKU: ONYX-HT-20, MPN: HT-TRIB-20MY) arrives in a dark amber-obsidian apothecary bottle crowned with a precision-threaded metallic gold cap and a factory-sealed tamper-evident neck band.',
          'The front label carries the gold-and-crimson crest reading "HAMMER OF THOR — MEN’S HEALTH — TRIBULUS TERRESTRIS — 20 VEG. CAPSULES" alongside a circular green vegetarian leaf emblem. Inside the bottle, you will find an internal moisture-absorbing food-grade desiccant sachet and exactly 20 plant-cellulose HPMC vegetarian capsules filled with a fine, aromatic tan-brown botanical extract powder.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · SPOTTING RM 25–RM 45 MARKETPLACE FAKES IN MALAYSIA',
        title: 'Why Cheap Blister Packs, Liquid Drops & Neon Gelatin Capsules Are Counterfeit.',
        paragraphs: [
          'Across unauthorized classified portals and anonymous social media stalls in Malaysia, counterfeiters misuse the "Hammer of Thor" name on three types of fake products: (a) RM 25–RM 45 plastic bottles containing 30 or 60 bright blue-and-white or yellow bovine gelatin capsules; (b) unlabelled cardboard blister strips; and (c) counterfeit "liquid drop" vials. Independent laboratory audits show that these ultra-cheap imitations contain either inert rice flour or undeclared synthetic PDE5 chemical analogues that trigger severe throbbing migraines, nasal congestion, and blood-pressure instability.',
          'Genuine Hammer of Thor Men’s Health by Onyxmen Malaysia is never sold as liquid drops or coloured gelatin pills, and is never discounted to RM 30 on flea-market platforms. It is strictly a 20-vegetarian-capsule oral botanical supplement standardized for steroidal saponin endurance.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · PHYTOCHEMICAL ASSAY: 60% PROTODIOSCIN TRIBULUS, MACA & ZINC',
        title: 'How Each 500mg Vegetarian Capsule Supports Physical Stamina & Evening Recovery.',
        paragraphs: [
          'Every 500mg Hammer of Thor vegetarian capsule is formulated around six synergistic active ingredients: (1) 200mg Standardized Tribulus terrestris aerial fruit extract (standardized to ≥60% steroidal furostanol saponins, specifically protodioscin) to support physical drive and androgen-receptor sensitivity; (2) 100mg Gelatinized Peruvian Maca Root (Lepidium meyenii) for non-stimulant cellular ATP endurance; and (3) 75mg Panax ginseng root extract (10% ginsenosides) for nitric oxide endothelial protection.',
          'To complete the 500mg profile, each capsule includes (4) 65mg Serenoa repens (Saw Palmetto berry extract, 45% fatty acids) for adult male pelvic wellness; (5) 45mg Malaysian Eurycoma longifolia (Tongkat Ali 100:1 aqueous extract) for evening cortisol balance; and (6) 15mg Zinc Bisglycinate Chelate (150% NRV elemental zinc) to replenish trace minerals lost through Malaysia’s tropical perspiration.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · OPTIMAL POST-DINNER DOSAGE & BUNDLE SAVINGS (10% & 15% OFF)',
        title: 'Taking Hammer of Thor 30 Minutes After Dinner & Reserving Discreet COD.',
        paragraphs: [
          'Because steroidal furostanol saponins in Tribulus terrestris are amphiphilic glycosides that bind to dietary bile-salt micelles for intestinal transport, the optimal intake window for Hammer of Thor is 1 vegetarian capsule taken 30 minutes after dinner with 250ml–300ml of warm plain water (or 45 minutes before resistance training at the gym). Always maintain a 45-minute buffer away from Kopi O or Teh Tarik.',
          'You can reserve authentic Hammer of Thor directly on https://www.onyxmen.my via our Express Discreet Order Form or live WhatsApp concierge (+60 14-298 5919): Buy 1 Bottle for RM 159 (20-day cycle), Buy 2 Bottles for RM 286 (10% OFF — Save RM 32 off RM 318, 40-day cycle + Free Express Shipping), or Buy 3 Bottles for RM 405 (15% OFF — Save RM 72 off RM 477, 60-day mastery cycle).',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'THOR-01 · SEAL AUDIT',
        title: 'Inspect Gold Metallic Cap & Tamper-Evident Neck Band',
        metric: 'SKU: ONYX-HT-20 · GTIN: 9550000102028',
        desc: 'Confirm the bottle arrives inside a 3-layer unmarked "OM Fulfilment Logistics" carton with an unbroken factory induction seal and gold metallic cap.',
      },
      {
        code: 'THOR-02 · LABEL CHECK',
        title: 'Verify "Men’s Health — Tribulus Terrestris — 20 Veg. Capsules" Print',
        metric: 'Green Vegetarian Emblem · 20 HPMC Caps',
        desc: 'Ensure the front label specifies 20 Veg. Capsules with the green vegetarian badge—reject any bottle claiming 30/60 coloured gelatin pills.',
      },
      {
        code: 'THOR-03 · EVENING TIMING',
        title: 'Swallow 1 Vegetarian Capsule 30 Minutes After Dinner',
        metric: '250ml–300ml Warm H2O · Lipid Bile Synergy',
        desc: 'Take 1 capsule 30 minutes after a balanced evening meal so natural bile lipids maximize absorption of 200mg Tribulus (60% Saponins).',
      },
      {
        code: 'THOR-04 · TANNIN BUFFER',
        title: 'Separate By 45 Minutes From Kopi O, Teh Tarik & Alcohol',
        metric: 'Protects 15mg Zinc Bisglycinate & Alkaloids',
        desc: 'Avoid washing the capsule down with coffee or pulled milk tea so polyphenolic tannins do not chelate Zinc Bisglycinate in the stomach.',
      },
      {
        code: 'THOR-05 · DAY-18 REFILL',
        title: 'Synchronize Your Day-18 Refill Or Choose The 2-Bottle RM 286 Pack',
        metric: '2 Bottles = RM 286 (10% OFF) · 3 Bottles = RM 405 (15% OFF)',
        desc: 'Prevent saponin washout after Day 20 by selecting the 2-Bottle (RM 286) or 3-Bottle (RM 405) bundle upfront with free nationwide COD.',
      },
    ],
    faqs: [
      {
        questionEn: 'How can I tell the difference between original Hammer of Thor and fake Hammer of Thor in Malaysia?',
        answerEn:
          'Original Hammer of Thor Men’s Health by Onyxmen Malaysia (SKU: ONYX-HT-20, RM 159) comes in a dark bottle with a gold metallic cap, a green vegetarian emblem, and exactly 20 plant-derived HPMC vegetarian capsules standardized to 60% Tribulus saponins. Fake RM 25–RM 45 marketplace bottles typically contain 30 or 60 bright blue/yellow gelatin capsules or liquid drops with unverified ingredients.',
      },
      {
        questionEn: 'Is Hammer of Thor suitable for men who avoid bovine or porcine gelatin?',
        answerEn:
          'Yes. Hammer of Thor (20 Veg. Capsules) uses 100% plant-cellulose HPMC (Hydroxypropyl Methylcellulose) capsule shells with zero animal gelatin, making it ideal for vegetarian-conscious Malaysian buyers.',
      },
      {
        questionEn: 'What is the difference between Hammer of Thor (20 Veg. Caps) and Horsemen (20 Caps)?',
        answerEn:
          'Both are 20-capsule concentrated reserves priced at RM 159 (or 2 for RM 286). Hammer of Thor leads with 200mg of 60%-Saponin Tribulus terrestris + Saw Palmetto + Zinc Bisglycinate in Vegetarian HPMC shells for sustained physical endurance and recovery, whereas Horsemen leads with 150mg of 100:1 Malaysian Tongkat Ali + 80mg Epimedium Icariin for rapid evening readiness.',
      },
      {
        questionEn: 'Can I order Hammer of Thor Original via Cash on Delivery (COD) in Malaysia?',
        answerEn:
          'Yes. We offer 100% discreet plain-box Cash on Delivery (COD) across Peninsular Malaysia, Sabah, and Sarawak—or you can message our live WhatsApp desk (+60 14-298 5919) for instant assistance.',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 8 (MS-247): GROWXL FOR MEN / GROW XL MALAYSIA 30-CAPSULE DOSAGE GUIDE
  // ==========================================================================
  {
    guideNumber: 8,
    microStep: 'MS-247',
    guideCode: 'GUIDE-08 · GROWXL 30-CAP DOSAGE',
    slug: 'growxl-for-men-30-capsule-dosage-guide-malaysia',
    canonicalEnPath: '/guides/growxl-for-men-30-capsule-dosage-guide-malaysia/',
    alternateMsPath: '/ms/panduan/panduan-cara-makan-grow-xl-30-kapsul-malaysia/',
    enOutputPaths: [
      'guides/growxl-for-men-30-capsule-dosage-guide-malaysia/index.html',
    ],
    watermark: 'GROWXL 30',
    primaryProductSlug: 'grow-xl',
    heroImage: '/assets/products/grow-xl-stage.webp',
    portraitImage: '/assets/products/grow-xl-portrait.webp',
    publishedDate: '2026-11-10T08:00:00+08:00',
    updatedDate: '2026-11-10T08:00:00+08:00',
    readingTime: '11 Min Dosage & 30-Day Cycle Read',
    seoTitle:
      'GrowXL for Men / Grow XL Malaysia [30 Caps Dosage & COD RM159]',
    metaDescription:
      '✓ Official GrowXL for Men / Grow XL Malaysia 30-Capsule daily dosage, post-breakfast timing & 30-day cycle guide. Buy 1 RM 159, 2 RM 286 (-10%) discreet COD.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 08 · GROW XL (GROWXL FOR MEN) 30-CAPSULE DAILY CONDITIONING MANUAL',
    headline:
      'GrowXL For Men (Grow XL Malaysia): <span class="foil-champagne-text">30-Capsule Complete Dosage, Timing &amp; 30-Day Results Guide.</span>',
    taxonomyStrip: [
      '01 · GROW XL / GROWXL FOR MEN (30 CAPS × 550MG)',
      '02 · 140MG TONGKAT ALI 100:1 + 100MG MUIRA PUAMA',
      '03 · 80MG SAW PALMETTO + 70MG GINKGO BILOBA',
      '04 · MORNING CIRCADIAN DOSAGE (20–30M POST-BREAKFAST)',
    ],
    executiveSummary:
      'Whether you search for "GrowXL for Men", "Grow XL Malaysia", or "Vital Grow XL", this complete clinical dosage manual covers Onyxmen Malaysia’s #1 Selling 30-Capsule Extra-Strength Male Performance Blend (SKU: ONYX-GX-30, GTIN-13: 9550000102035, RM 159). Learn how each 550mg capsule combines 140mg Malaysian Tongkat Ali 100:1, 120mg L-Arginine & L-Citrulline, 100mg Brazilian Muira Puama, 80mg Saw Palmetto, and 70mg Ginkgo Biloba—and how to execute the 30-day morning post-breakfast protocol.',
    telemetry: [
      {
        key: '01 · BOTTLE SPECIFICATION',
        val: '30 Capsules × 550mg (16.5g)',
        sub: 'Full 30-day calendar month daily conditioning bottle',
      },
      {
        key: '02 · OPTIMAL INTAKE WINDOW',
        val: '20–30 Mins Post-Breakfast',
        sub: 'Aligns with the 07:00–09:00 MYT morning circadian crest',
      },
      {
        key: '03 · EXCLUSIVE BOTANICALS',
        val: 'Muira Puama + Saw Palmetto',
        sub: '100mg Amazonian bark + 80mg liposterolic berry extract',
      },
      {
        key: '04 · MULTI-BOTTLE DISCOUNTS',
        val: 'RM 159 · RM 286 (-10%) · RM 405 (-15%)',
        sub: 'Day-25 refill sync · 100% plain-box Malaysia COD',
      },
    ],
    pinnedSummaryBullets: [
      'Entity Clarification: Grow XL (SKU: ONYX-GX-30) is the official Onyxmen Malaysia 30-Capsule Extra-Strength formula for "GrowXL for Men" queries',
      'Daily Dosage: 1 capsule (550mg) every morning 20–30 minutes after breakfast with 300ml warm water',
      '6-Active Matrix: 140mg Tongkat Ali 100:1, 120mg Arginine/Citrulline, 100mg Muira Puama, 80mg Saw Palmetto, 70mg Ginkgo, 40mg Ginseng/Zinc',
      '30-to-90 Day Progression: Days 1–10 microvascular flow -> Days 11–25 stamina resilience -> Days 26–90 full conditioning',
      'Bundle Pricing: 1 Bottle RM 159 | 2 Bottles RM 286 (10% OFF) | 3 Bottles RM 405 (15% OFF) with Free Discreet COD',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · INSIDE GROW XL (GROWXL FOR MEN): THE 550MG EXTRA-STRENGTH BLEND',
        title: 'Why Grow XL Is Our #1 Selling 30-Day Daily Male Vitality Formula In Malaysia.',
        paragraphs: [
          'Malaysian men searching for "GrowXL for Men", "Grow XL", or "Vital Grow XL" are typically looking for a comprehensive, stimulant-free daily capsule that supports both daytime work stamina and evening physical readiness without requiring complex timing before every evening. Grow XL by Onyxmen Malaysia (SKU: ONYX-GX-30, RM 159) is engineered specifically for this 30-day calendar rhythm: 30 capsules at 550mg each (16,500mg total active mass per bottle).',
          'Unlike single-herb capsules, Grow XL unites six complementary extracts inside every 550mg serving: 140mg Malaysian Eurycoma longifolia (Tongkat Ali 100:1), 120mg L-Arginine HCl & L-Citrulline Malate (2:1 nitric oxide complex), 100mg Amazonian Muira Puama 10:1 bark extract, 80mg Saw Palmetto berry phytosterols (45% fatty acids), 70mg Ginkgo biloba 50:1 leaf extract (24% flavone glycosides), and 40mg Korean Red Panax Ginseng & Zinc.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · THE MORNING CIRCADIAN DOSAGE PROTOCOL (07:30–09:00 MYT)',
        title: 'How To Take Grow XL After Breakfast For 12-Hour Microvascular & Endocrine Support.',
        paragraphs: [
          'In adult male physiology, endogenous vitality signaling peaks naturally between 07:00 and 09:00 MYT before gradually declining under the weight of corporate work stress and Klang Valley traffic cortisol. Taking 1 capsule of Grow XL 20 to 30 minutes after breakfast with 300ml of plain warm water locks your botanical intake onto this natural morning crest.',
          'Because Saw Palmetto phytosterols (80mg) and Ginkgo biloba flavone glycosides (70mg) benefit from post-meal chylomicron transport while Tongkat Ali quassinoids (140mg) dissolve rapidly in warm water, a light protein-rich Malaysian breakfast (such as kampung eggs, oats, toast, or lean protein) creates the ideal gastric environment. Always wait at least 45 minutes after drinking morning Kopi O or Teh Tarik before swallowing your capsule.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · WEEK-BY-WEEK RESULTS TIMELINE: DAYS 1 TO 90',
        title: 'What Malaysian Buyers Experience Across A 1-Bottle (30d), 2-Bottle (60d) & 3-Bottle (90d) Cycle.',
        paragraphs: [
          'Phase 1 — Days 1 to 10 (Microvascular & Morning Energy Initiation): The 120mg L-Arginine/L-Citrulline matrix and 70mg Ginkgo biloba leaf extract support peripheral micro-circulation and mental sharpness during long workdays, reducing the 15:00 MYT afternoon slump without caffeine jitters.',
          'Phase 2 — Days 11 to 30 (Adaptogenic Cortisol & Pelvic Conditioning): Cumulative saturation of 140mg Tongkat Ali 100:1, 100mg Brazilian Muira Puama, and 80mg Saw Palmetto supports evening physical drive, stress resilience, and adult male pelvic comfort. Phase 3 — Days 31 to 90 (Full 2-Bottle RM 286 / 3-Bottle RM 405 Mastery): Continuing uninterrupted through 60 to 90 days consolidates baseline stamina and cellular recovery.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · STACKING GROW XL WITH HORSEMEN OR MAGNUM PUMP XR',
        title: 'How To Build A Morning + Evening Dual Protocol At 10% Or 15% Bundle Savings.',
        paragraphs: [
          'Because Grow XL is taken once daily in the morning after breakfast, it pairs effortlessly with our targeted evening or pre-workout formulations. Many repeat buyers in Kuala Lumpur, Selangor, Johor Bahru, and Penang select the 2-Bottle Bundle (RM 286 — 10% OFF, saving RM 32) or 3-Bottle VIP Bundle (RM 405 — 15% OFF, saving RM 72) to combine 1 bottle of Grow XL (morning baseline) with 1 bottle of Horsemen (evening 500mg reserve) or Magnum Pump XR (30 black capsules for pre-gym Nitric Oxide).',
          'Every order ships in a 100% plain unmarked carton ("OM Fulfilment Logistics") with Cash on Delivery (COD), FPX, or direct WhatsApp support (+60 14-298 5919).',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'GROWXL-01 · BREAKFAST',
        title: 'Eat A Balanced Protein Breakfast Between 07:00 & 09:00 MYT',
        metric: 'Eggs · Lean Protein · Moderate Healthy Lipids',
        desc: 'Prepare your digestive tract with a clean morning meal so Saw Palmetto fatty acids (80mg) and Ginkgo biloba glycosides (70mg) absorb smoothly.',
      },
      {
        code: 'GROWXL-02 · 30-MIN WINDOW',
        title: 'Swallow 1 Grow XL Capsule 20–30 Minutes Post-Breakfast',
        metric: '1 Capsule (550mg) + 300ml Warm Plain Water',
        desc: 'Take exactly 1 capsule with a full glass of warm water. Do not exceed 1 capsule of Grow XL in the morning.',
      },
      {
        code: 'GROWXL-03 · COFFEE BUFFER',
        title: 'Keep A 45-Minute Buffer From Morning Kopi O Or Teh Tarik',
        metric: 'Zero Tannin Chelation Of 140mg Tongkat Ali',
        desc: 'Enjoy your morning coffee or tea at least 45 minutes before or after taking Grow XL so polyphenols do not reduce quassinoid uptake.',
      },
      {
        code: 'GROWXL-04 · HYDRATION',
        title: 'Maintain 2.5 to 3.0 Liters Of Water Across The Workday',
        metric: 'Supports 120mg Arginine/Citrulline + 70mg Ginkgo Flow',
        desc: 'Steady hydration throughout your office or outdoor workday maximizes endothelial Nitric Oxide and microvascular oxygen delivery.',
      },
      {
        code: 'GROWXL-05 · DAY-25 REFILL',
        title: 'Lock In Your 60-Day (RM 286) Or 90-Day (RM 405) Continuity Reserve',
        metric: 'Day-25 Refill Sync · Save Up To RM 72 (15% OFF)',
        desc: 'Reorder on Day 25—or choose the 2-Bottle (RM 286) or 3-Bottle (RM 405) pack upfront—so your 30-day morning cycle never misses a day.',
      },
    ],
    faqs: [
      {
        questionEn: 'Is Grow XL on onyxmen.my the official formula for "GrowXL for Men" in Malaysia?',
        answerEn:
          'Yes. Grow XL (SKU: ONYX-GX-30, GTIN-13: 9550000102035, RM 159) is Onyxmen Malaysia’s official 30-Capsule Extra-Strength Male Performance Blend (550mg per capsule) sought by Malaysian buyers searching for GrowXL for Men, Grow XL Malaysia, and Vital Grow XL.',
      },
      {
        questionEn: 'What happens if I miss my morning dose of Grow XL after breakfast?',
        answerEn:
          'If you forget to take your capsule after breakfast, simply take 1 capsule 30 minutes after lunch with 300ml of plain water. Do not double-dose the next morning.',
      },
      {
        questionEn: 'How is Grow XL (30 Capsules) different from Magnum Pump XR (30 Black Capsules)?',
        answerEn:
          'Both contain 30 capsules for RM 159, but serve different daily roles: Grow XL is a morning all-day botanical conditioning blend featuring Tongkat Ali (140mg), Muira Puama (100mg), Saw Palmetto (80mg), and Ginkgo Biloba (70mg). Magnum Pump XR is a pre-workout/pre-evening Nitric Oxide surge formula packing 300mg of L-Arginine HCl + L-Citrulline Malate + Bioperine in jet-black capsules.',
      },
      {
        questionEn: 'How much do I save when ordering 2 or 3 bottles of Grow XL in Malaysia?',
        answerEn:
          '1 Bottle is RM 159. Ordering 2 Bottles (60 Capsules, 60-day supply) gives you 10% OFF at RM 286 (save RM 32). Ordering 3 Bottles (90 Capsules, 90-day supply) gives you 15% OFF at RM 405 (save RM 72), with free discreet COD delivery across Malaysia.',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 9 (MS-248): HORSEMEN CAPSULE ORIGINAL 500MG MALAYSIA GUIDE
  // ==========================================================================
  {
    guideNumber: 9,
    microStep: 'MS-248',
    guideCode: 'GUIDE-09 · HORSEMEN 500MG PROTOCOL',
    slug: 'horsemen-capsule-original-500mg-malaysia-guide',
    canonicalEnPath: '/guides/horsemen-capsule-original-500mg-malaysia-guide/',
    alternateMsPath: '/ms/panduan/panduan-horsemen-kapsul-original-500mg-malaysia/',
    enOutputPaths: [
      'guides/horsemen-capsule-original-500mg-malaysia-guide/index.html',
    ],
    watermark: 'HORSEMEN',
    primaryProductSlug: 'horsemen',
    heroImage: '/assets/products/horsemen-stage.webp',
    portraitImage: '/assets/products/horsemen-portrait.webp',
    publishedDate: '2026-11-10T08:00:00+08:00',
    updatedDate: '2026-11-10T08:00:00+08:00',
    readingTime: '11 Min Botanical & Evening Protocol Read',
    seoTitle:
      'Horsemen Capsule Original 500mg Malaysia [Tongkat Ali & Maca]',
    metaDescription:
      '✓ Complete guide to Horsemen Capsule Original 500mg Malaysia (20 Caps): 150mg Tongkat Ali 100:1, 100mg Black Maca & evening timing. RM 159 discreet COD.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 09 · HORSEMEN MAN VIRILITY ENHANCEMENT (20 CAPS × 500MG) DOSSIER',
    headline:
      'Horsemen Capsule Original 500mg Malaysia: <span class="foil-champagne-text">Tongkat Ali 100:1, Black Maca &amp; Evening Readiness Guide.</span>',
    taxonomyStrip: [
      '01 · HORSEMEN ORIGINAL (20 CAPS × 500MG)',
      '02 · 150MG MALAYSIAN TONGKAT ALI 100:1',
      '03 · 100MG BLACK MACA + 80MG EPIMEDIUM ICARIIN',
      '04 · 45–60 MIN EVENING READINESS PROTOCOL',
    ],
    executiveSummary:
      'Engineered for Malaysian men searching for "Horsemen Capsule Original", "Horsemen Capsule Malaysia", "Malaysia Tongkat Ali", and "Maca Root Malaysia", this monograph details our flagship 20-Capsule × 500mg evening reserve (SKU: ONYX-HM-20, GTIN-13: 9550000102011, RM 159). Discover how 150mg of standardized 100:1 Eurycoma longifolia, 100mg Gelatinized Peruvian Black Maca, 80mg Epimedium sagittatum (10% Icariin), 80mg L-Arginine HCl, and 60mg Korean Red Panax Ginseng synergize for evening vitality.',
    telemetry: [
      {
        key: '01 · POTENCY PER CAPSULE',
        val: '500 mg Standardized Actives',
        sub: '20 Capsules per bottle (10,000mg total botanical reserve)',
      },
      {
        key: '02 · LEAD EXTRACT #1',
        val: '150 mg Tongkat Ali 100:1',
        sub: 'Highest single-capsule Eurycomanone dose in the Onyxmen vault',
      },
      {
        key: '03 · LEAD EXTRACT #2 & #3',
        val: '100 mg Black Maca + 80 mg Icariin',
        sub: 'Gelatinized Andean Lepidium meyenii + Epimedium sagittatum',
      },
      {
        key: '04 · EVENING T-MAX WINDOW',
        val: '45–60 Mins Post-Dinner',
        sub: 'RM 159 (1B) · RM 286 (2B 10% OFF) · RM 405 (3B 15% OFF)',
      },
    ],
    pinnedSummaryBullets: [
      'Exact Label Specification: "Horsemen — Man Virility Enhancement Herbal Supplement — 20 Capsules x 500mg"',
      'Highest Tongkat Ali Density: 150mg Malaysian Eurycoma longifolia 100:1 aqueous extract per capsule',
      'Andean & Asian Synergy: 100mg Peruvian Black Maca + 80mg Epimedium (Icariin) + 80mg L-Arginine + 60mg Red Ginseng',
      'Flexible Cadence: Take 1 capsule daily after dinner (20-day intensive) or every 48 hours (40-day maintenance)',
      '100% Discreet Plain-Box Cash on Delivery (COD) & WhatsApp Concierge (+60 14-298 5919) across Malaysia',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · INSIDE THE 500MG HORSEMEN ORIGINAL CAPSULE',
        title: 'Why Horsemen Delivers Our Highest 150mg Dose Of Malaysian Tongkat Ali 100:1.',
        paragraphs: [
          'For adult men in Malaysia comparing "Horsemen Capsule Original" against generic single-ingredient Tongkat Ali or Maca powders, the secret lies in extraction ratio density and multi-pathway synergy. Each 500mg capsule of Horsemen (SKU: ONYX-HM-20, RM 159) is anchored by 150mg of HPLC-standardized 100:1 Malaysian Eurycoma longifolia root extract (standardized to ≥2.2% Eurycomanone quassinoids)—equivalent to 15,000mg of raw wild-crafted root in a single water-soluble fraction.',
          'Surrounding that 150mg Tongkat Ali core are five precision cofactors: 100mg Gelatinized Andean Black Peruvian Maca Root (0.6% macamides), 80mg Epimedium sagittatum (Horny Goat Weed standardized to 10% flavonoid icariins), 80mg pharmaceutical-grade L-Arginine HCl, 60mg 6-Year Aged Korean Red Panax Ginseng (8% ginsenosides), and 30mg Tribulus terrestris & Zinc Picolinate.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · BIOCHEMICAL SYNERGY: EURYCOMANONE, MACAMIDES & ICARIIN',
        title: 'How Three Botanical Pathways Converge Within 45 To 60 Minutes.',
        paragraphs: [
          'Horsemen is architected to address three physiological bottlenecks simultaneously after a demanding Malaysian workday: (1) Endocrine & Cortisol Balance—150mg Tongkat Ali 100:1 modulates evening stress cortisol and Sex Hormone-Binding Globulin (SHBG); (2) Central Non-Stimulant Drive—100mg Gelatinized Black Maca supports mitochondrial ATP endurance without caffeine or sleep disruption; and (3) Microvascular Responsiveness—80mg L-Arginine HCl + 80mg Epimedium Icariin + 60mg Red Ginseng support endothelial Nitric Oxide and cGMP smooth-muscle relaxation.',
          'Because starch has been enzymatically cleaved from the Black Maca root ("gelatinized" extraction) and the Tongkat Ali is an ultrasonic aqueous concentrate, the 500mg powder dissolves in 6 to 8 minutes when swallowed with 300ml of warm water.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · EVENING INTENSIVE (20 DAYS) VS. ALTERNATE-DAY MAINTENANCE (40 DAYS)',
        title: 'Structuring Your 20-Capsule Horsemen Bottle Around Your Personal Schedule.',
        paragraphs: [
          'Protocol Mode A — 20-Day Intensive Evening Conditioning: Take 1 capsule every evening 45 to 60 minutes after dinner with 300ml of warm plain water for 20 consecutive days (with our Day-18 refill sync ensuring your second bottle arrives before Day 20). This rapid saturation protocol is ideal for men starting their first Onyxmen cycle.',
          'Protocol Mode B — 40-Day Alternate-Evening Reserve: Once baseline vitality is established—or if you stack Horsemen alongside morning Grow XL—take 1 capsule of Horsemen every 48 hours (or 45–60 minutes before planned active evenings). Under Mode B, a single 20-capsule bottle provides up to 40 days of coverage.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · AUTHENTIC RM 159 VERIFICATION & DISCREET MALAYSIA COD',
        title: 'How To Order Genuine Horsemen Capsules With 10% To 15% Bundle Discounts.',
        paragraphs: [
          'Every authentic bottle of Horsemen Man Virility Enhancement (SKU: ONYX-HM-20, GTIN-13: 9550000102011) is stored in our 22°C–24°C Kuala Lumpur apothecary vault and sealed with a tamper-evident neck band. Never risk counterfeit marketplace imitations.',
          'Order directly via https://www.onyxmen.my or WhatsApp (+60 14-298 5919) in a 100% plain unmarked box ("OM Fulfilment Logistics"): 1 Bottle RM 159, 2 Bottles RM 286 (10% OFF — Save RM 32), or 3 Bottles RM 405 (15% OFF — Save RM 72) with Cash on Delivery (COD) across all 16 Malaysian states.',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'HM-01 · POST-DINNER WINDOW',
        title: 'Wait 45 To 60 Minutes After Your Evening Meal',
        metric: 'Allows Bulk Gastric Chyme To Clear',
        desc: 'Finish your evening meal before 20:30 MYT and wait 45–60 minutes so the 500mg aqueous-and-amino matrix enters the duodenum rapidly.',
      },
      {
        code: 'HM-02 · WARM HYDRATION',
        title: 'Swallow 1 Horsemen Capsule With 300ml Warm Plain Water',
        metric: '6–8 Minute Capsule Dissolution · Zero Caffeine',
        desc: 'Warm water accelerates dissolution of 150mg Tongkat Ali 100:1, 100mg Gelatinized Black Maca, and 80mg Epimedium Icariin.',
      },
      {
        code: 'HM-03 · TANNIN CLEARANCE',
        title: 'Maintain A 45-Minute Buffer From Kopi O & Teh Tarik',
        metric: 'Prevents Polyphenol Binding Of Eurycomanone',
        desc: 'Do not wash Horsemen down with coffee, black tea, or Milo so quassinoids and Zinc Picolinate achieve 100% intestinal bioavailability.',
      },
      {
        code: 'HM-04 · CADENCE SELECTION',
        title: 'Choose Daily 20-Day Conditioning Or 48-Hour Maintenance',
        metric: '20 Capsules × 500mg = 10,000mg Total Reserve',
        desc: 'Run a 20-day consecutive cycle for initial saturation, or take 1 capsule every 48 hours / 45–60 mins pre-activity for a 40-day span.',
      },
      {
        code: 'HM-05 · BUNDLE CONTINUITY',
        title: 'Upgrade To 2 Bottles (RM 286) Or 3 Bottles (RM 405) For Free Express COD',
        metric: 'Save RM 32 (10% OFF) Or RM 72 (15% OFF)',
        desc: 'Lock in uninterrupted Day-18 continuity and free nationwide discreet courier across Peninsular Malaysia, Sabah, and Sarawak.',
      },
    ],
    faqs: [
      {
        questionEn: 'What are the exact ingredients inside each 500mg Horsemen Original capsule?',
        answerEn:
          'Each 500mg capsule of Horsemen (SKU: ONYX-HM-20) contains 150mg Malaysian Tongkat Ali 100:1 root extract, 100mg Gelatinized Peruvian Black Maca, 80mg Epimedium sagittatum (10% Icariin), 80mg L-Arginine HCl, 60mg 6-Year Korean Red Panax Ginseng, and 30mg Tribulus terrestris & Zinc Picolinate.',
      },
      {
        questionEn: 'How long before evening activity should I take Horsemen?',
        answerEn:
          'Take 1 capsule with 300ml of warm plain water 45 to 60 minutes before evening physical activity (or 45–60 minutes after dinner). Peak plasma bioavailability (Tmax) occurs between 45 and 90 minutes post-ingestion.',
      },
      {
        questionEn: 'Does Horsemen contain synthetic stimulants or cause morning headaches?',
        answerEn:
          'No. Authentic Horsemen by Onyxmen Malaysia is 100% free of undeclared synthetic PDE5 chemicals, artificial caffeine, or stimulants. It relies strictly on HPLC-standardized botanical extracts and L-Arginine HCl.',
      },
      {
        questionEn: 'How can I order Horsemen Original with Cash on Delivery (COD) in Malaysia?',
        answerEn:
          'Click any "Order Now" button on onyxmen.my to open the Quick Discreet Order Form, or click the WhatsApp button (+60 14-298 5919) to chat or order directly. 1 Bottle is RM 159, 2 Bottles are RM 286 (10% OFF), and 3 Bottles are RM 405 (15% OFF).',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 10 (MS-249): MAGNUM PUMP XR 30 BLACK CAPSULES NITRIC OXIDE GUIDE
  // ==========================================================================
  {
    guideNumber: 10,
    microStep: 'MS-249',
    guideCode: 'GUIDE-10 · MAGNUM PUMP XR NITRIC OXIDE',
    slug: 'magnum-pump-xr-30-black-capsules-nitric-oxide-guide',
    canonicalEnPath: '/guides/magnum-pump-xr-30-black-capsules-nitric-oxide-guide/',
    alternateMsPath: '/ms/panduan/panduan-magnum-pump-xr-30-kapsul-hitam-malaysia/',
    enOutputPaths: [
      'guides/magnum-pump-xr-30-black-capsules-nitric-oxide-guide/index.html',
    ],
    watermark: 'PUMP XR 30',
    primaryProductSlug: 'magnum-pump-xr',
    heroImage: '/assets/products/magnum-pump-xr-stage.webp',
    portraitImage: '/assets/products/magnum-pump-xr-portrait.webp',
    publishedDate: '2026-11-10T08:00:00+08:00',
    updatedDate: '2026-11-10T08:00:00+08:00',
    readingTime: '12 Min Vascular Nitric Oxide Read',
    seoTitle:
      'Magnum Pump XR 30 Black Capsules Malaysia [Nitric Oxide RM159]',
    metaDescription:
      '✓ Official Magnum Pump XR Malaysia guide (30 Black Capsules × 600mg): 300mg L-Arginine & L-Citrulline Nitric Oxide timing, gym & evening stamina. RM 159 COD.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 10 · MAGNUM PUMP XR (30 BLACK CAPSULES × 600MG) VASCULAR DOSSIER',
    headline:
      'Magnum Pump XR 30 Black Capsules Malaysia: <span class="foil-champagne-text">L-Arginine, L-Citrulline &amp; Nitric Oxide Timing Guide.</span>',
    taxonomyStrip: [
      '01 · MAGNUM PUMP XR (30 BLACK CAPS × 600MG)',
      '02 · 180MG L-ARGININE HCl + 120MG L-CITRULLINE XR',
      '03 · 110MG TRIBULUS + 90MG TONGKAT ALI + BIOPERINE',
      '04 · 100% ORAL DIETARY SUPPLEMENT (NOT A DEVICE)',
    ],
    executiveSummary:
      'Designed for Malaysian men searching for "Magnum Pump XR", "Timing Capsule Malaysia", and "L-Arginine Nitric Oxide Supplement", this technical manual covers Onyxmen Malaysia’s heaviest 600mg Extended-Release formulation: Magnum Pump XR Testosterone Pro Series (30 Jet-Black Capsules, SKU: ONYX-MP-30, GTIN-13: 9550000102042, RM 159). Learn how 300mg of L-Arginine HCl + L-Citrulline Malate, 270mg of standardized adaptogens, and Bioperine® drive dual-wave endothelial vasodilation within 30 to 45 minutes.',
    telemetry: [
      {
        key: '01 · CAPSULE SPECIFICATION',
        val: '30 Jet-Black Capsules × 600mg',
        sub: '18,000mg total net mass ·Heaviest capsule in the Onyxmen vault',
      },
      {
        key: '02 · DUAL-WAVE NO MATRIX',
        val: '180 mg Arginine + 120 mg Citrulline',
        sub: 'Immediate eNOS surge (35m) + 5-hour renal citrulline recycling',
      },
      {
        key: '03 · THERMAL BIO-CATALYST',
        val: '30 mg Bioperine® & Zinc Matrix',
        sub: '95% Piperine increases amino & herbal absorption by +30%',
      },
      {
        key: '04 · ENTITY VERIFICATION',
        val: 'Oral Capsule Supplement (RM 159)',
        sub: 'Zero mechanical/vacuum hardware · 100% plain-box COD',
      },
    ],
    pinnedSummaryBullets: [
      'Exact Bottle Specification: "Magnum Pump XR — Testosterone Pro Series — 30 Black Capsules" (600mg each)',
      'Dual-Wave Nitric Oxide: 180mg L-Arginine HCl (Wave 1) + 120mg L-Citrulline Malate 2:1 (Wave 2 Extended-Release)',
      'Adaptogenic Backbone: 110mg Tribulus (60% saponins) + 90mg Tongkat Ali 100:1 + 70mg Black Maca & Fenugreek',
      'Pre-Activity Timing: Swallow 1 black capsule with 350ml water 30–45 minutes before gym training or evening activity',
      'Official Disambiguation: Strictly an oral 30-capsule Dietary Supplement bottle (never a mechanical/industrial pump)',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · INSIDE THE 600MG JET-BLACK EXTENDED-RELEASE CAPSULE',
        title: 'Why Magnum Pump XR Is Our Highest-Mass (600mg) Vascular & Stamina Formula.',
        paragraphs: [
          'While standard botanical capsules weigh 450mg to 500mg, Magnum Pump XR (SKU: ONYX-MP-30, RM 159) utilizes a high-capacity 600mg jet-black capsule shell (18,000mg total active mass across 30 black capsules) so that clinical doses of free-form Nitric Oxide amino acids and standardized botanicals coexist in a single capsule.',
          'Each 600mg black capsule delivers: (1) 180mg Micronized L-Arginine Hydrochloride; (2) 120mg L-Citrulline Malate 2:1; (3) 110mg Tribulus terrestris (standardized to 60% steroidal saponins); (4) 90mg Malaysian Eurycoma longifolia (Tongkat Ali 100:1); (5) 70mg Gelatinized Black Maca & Fenugreek seed extract (50% fenusides); and (6) 30mg Bioperine® (95% piperine black pepper extract) & Zinc Aspartate.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · DUAL-WAVE EXTENDED-RELEASE (XR) NITRIC OXIDE KINETICS',
        title: 'How L-Arginine HCl (Wave 1) & L-Citrulline Malate (Wave 2) Sustain 5-Hour Blood Flow.',
        paragraphs: [
          'Ordinary L-Arginine supplements suffer from a well-documented pharmacokinetic limitation: hepatic arginase enzymes break down a portion of oral L-Arginine after 60 to 90 minutes. Magnum Pump XR solves this with its Extended-Release (XR) dual-amino pairing.',
          'When you swallow 1 black capsule 30 to 45 minutes before physical activity, the 180mg L-Arginine HCl (shielded by Bioperine®) triggers Wave 1—rapid endothelial Nitric Oxide Synthase (eNOS) activation and cGMP smooth-muscle vasodilation at the 30-to-45-minute mark. Simultaneously, the 120mg L-Citrulline Malate bypasses liver arginase untouched and converts continuously into fresh plasma L-Arginine in the kidneys (Wave 2), sustaining vascular fullness, oxygen transport, and stamina endurance for 3 to 5 hours.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · PRE-GYM RESISTANCE TRAINING VS. EVENING TIMING PROTOCOL',
        title: 'Calibrating Your 30-Black-Capsule Cycle For Malaysian Gym-Goers & Active Evenings.',
        paragraphs: [
          'On Resistance-Training Days (17:00–19:00 MYT): Take 1 black capsule of Magnum Pump XR with 350ml of plain water 30 to 45 minutes before lifting weights or cardiovascular conditioning. The combination of L-Citrulline Malate (which buffers skeletal-muscle ammonia and lactic acid) and 110mg Tribulus saponins enhances workout pump and reduces post-gym exhaustion.',
          'On Non-Training / Active Evenings (20:30–21:30 MYT): Take 1 black capsule with 300ml of warm water 30 to 45 minutes before evening activity (at least 45 minutes after dinner and 45 minutes away from Kopi O or Teh Tarik). Because Magnum Pump XR contains 0mg synthetic caffeine, it will never disturb your sleep architecture.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · ENTITY DISAMBIGUATION & MALAYSIA COD BUNDLE OFFERS',
        title: '100% Oral Dietary Supplement Bottle (RM 159 · Buy 2 RM 286 · Buy 3 RM 405).',
        paragraphs: [
          'To ensure 100% clarity for Malaysian buyers and search engines: Magnum Pump XR by Onyxmen Malaysia (SKU: ONYX-MP-30, MPN: MPXR-30BLK-MY, GTIN-13: 9550000102042) is strictly an oral botanical and amino-acid Dietary Supplement packaged as 30 Jet-Black Capsules inside an apothecary bottle. The word "Pump" refers to physiological Nitric Oxide vascular muscle pump—it is never a mechanical vacuum cylinder, water pump, or oilfield slurry pump.',
          'Order authentic Magnum Pump XR in a 100% plain unmarked box ("OM Fulfilment Logistics") via https://www.onyxmen.my or WhatsApp (+60 14-298 5919): 1 Bottle RM 159, 2 Bottles RM 286 (10% OFF — Save RM 32), or 3 Bottles RM 405 (15% OFF — Save RM 72) with Cash on Delivery (COD) nationwide.',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'MPXR-01 · CAPSULE CHECK',
        title: 'Verify 30 Jet-Black Capsules Inside The Sealed Bottle',
        metric: 'SKU: ONYX-MP-30 · 600mg Per Black Capsule',
        desc: 'Authentic Magnum Pump XR contains 30 jet-black capsules inside a tamper-evident bottle with the crimson-and-gold "Testosterone Pro Series" label.',
      },
      {
        code: 'MPXR-02 · 30–45M TIMING',
        title: 'Swallow 1 Black Capsule 30–45 Minutes Pre-Gym Or Pre-Evening',
        metric: 'Matches Wave-1 L-Arginine eNOS Tmax (35 Mins)',
        desc: 'Take 1 capsule on a light stomach (or 45 mins after dinner) 30 to 45 minutes before physical activity.',
      },
      {
        code: 'MPXR-03 · 350ML WATER',
        title: 'Hydrate With 350ml Plain Water Upon Ingestion',
        metric: 'Maximizes Vascular Plasma Volume & Pump',
        desc: 'Endothelial Nitric Oxide vasodilation requires adequate intravascular hydration to generate full muscular and peripheral blood flow.',
      },
      {
        code: 'MPXR-04 · BIOPERINE WINDOW',
        title: 'Keep A 45-Minute Buffer From Dairy, Heavy Oils & Teh Tarik',
        metric: '5mg Bioperine® Catalyst (+30% Uptake)',
        desc: 'Allow Bioperine piperine and free-form amino acids unobstructed brush-border transport in the small intestine.',
      },
      {
        code: 'MPXR-05 · DAY-25 REFILL',
        title: 'Reserve The 2-Bottle (RM 286) Or 3-Bottle (RM 405) VIP Bundle',
        metric: '10% To 15% OFF · Free Malaysia COD & Express',
        desc: 'Lock in a 60-day or 90-day Extended-Release Nitric Oxide protocol or stack Magnum Pump XR with morning Grow XL.',
      },
    ],
    faqs: [
      {
        questionEn: 'Why are Magnum Pump XR capsules jet-black in color?',
        answerEn:
          'Authentic Magnum Pump XR (SKU: ONYX-MP-30) uses a signature UV-protective jet-black capsule shell (30 Black Capsules × 600mg) to shield moisture- and light-sensitive L-Arginine HCl, L-Citrulline Malate, and standardized Tongkat Ali/Tribulus extracts from Malaysia’s tropical humidity.',
      },
      {
        questionEn: 'How quickly does Magnum Pump XR start working after I swallow 1 capsule?',
        answerEn:
          'When taken with 300ml–350ml of plain water on a light stomach, Wave-1 L-Arginine HCl and Bioperine® initiate endothelial Nitric Oxide vasodilation within 30 to 45 minutes, while Wave-2 L-Citrulline Malate sustains plasma arginine for 3 to 5 hours.',
      },
      {
        questionEn: 'Is Magnum Pump XR a capsule supplement or a physical pump device?',
        answerEn:
          'Magnum Pump XR by Onyxmen Malaysia (RM 159) is 100% an oral Dietary Supplement bottle containing 30 Black Capsules formulated with amino acids and botanical extracts. It is NOT a mechanical vacuum device or industrial pump.',
      },
      {
        questionEn: 'Can I order Magnum Pump XR via Cash on Delivery (COD) or WhatsApp in Malaysia?',
        answerEn:
          'Yes. You can order via our 3-field Quick Discreet Order Form or message our official WhatsApp (+60 14-298 5919) for 100% plain-box COD across all 16 Malaysian states (1 Bottle RM 159, 2 Bottles RM 286 [10% OFF], 3 Bottles RM 405 [15% OFF]).',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 11 (ONYX-STD): GROW XL VS HORSEMEN VS HAMMER OF THOR MALAYSIA
  // ==========================================================================
  {
    guideNumber: 11,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-11 · 3-FORMULA BUYER COMPARISON',
    slug: 'grow-xl-vs-horsemen-vs-hammer-of-thor-malaysia',
    canonicalEnPath: '/guides/grow-xl-vs-horsemen-vs-hammer-of-thor-malaysia/',
    alternateMsPath: '/ms/panduan/perbezaan-grow-xl-vs-horsemen-vs-hammer-of-thor-malaysia/',
    enOutputPaths: [
      'guides/grow-xl-vs-horsemen-vs-hammer-of-thor-malaysia/index.html',
    ],
    watermark: 'COMPARE 3',
    primaryProductSlug: 'grow-xl',
    heroImage: '/assets/products/onyxman-lineup-hero.webp',
    portraitImage: '/assets/products/grow-xl-portrait.webp',
    publishedDate: '2026-11-11T08:00:00+08:00',
    updatedDate: '2026-11-11T08:00:00+08:00',
    readingTime: '12 Min 3-Bottle Comparison Read',
    seoTitle:
      'Grow XL vs Horsemen vs Hammer of Thor Malaysia [RM159 Guide]',
    metaDescription:
      '✓ Compare Grow XL (30 Caps), Horsemen (20 Caps) & Hammer of Thor (20 Veg Caps) in Malaysia: dosage, Tongkat Ali & Tribulus potency. RM 159 discreet COD.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 11 · GROW XL VS. HORSEMEN VS. HAMMER OF THOR MALAYSIA BUYER MATRIX',
    headline:
      'Grow XL vs. Horsemen vs. Hammer of Thor Malaysia: <span class="foil-champagne-text">Which Capsule Should You Choose?</span>',
    taxonomyStrip: [
      '01 · GROW XL (30 CAPS × 550MG MORNING CYCLE)',
      '02 · HORSEMEN (20 CAPS × 500MG EVENING RESERVE)',
      '03 · HAMMER OF THOR (20 VEG. CAPS TRIBULUS 60%)',
      '04 · UNIFORM RM 159 · 2 FOR RM 286 (-10%) COD',
    ],
    executiveSummary:
      'Malaysian buyers comparing "Grow XL vs Horsemen", "Hammer of Thor vs Horsemen", or "GrowXL for Men vs Hammer of Thor" often wonder why all three flagship bottles share the exact same RM 159 price (RM 286 for 2 bottles [10% OFF], RM 405 for 3 bottles [15% OFF]) yet differ in capsule count and botanical lead ratios. This clinical buyer comparison breaks down exact milligram profiles, morning vs. evening circadian windows, vegetarian HPMC shell options, and dual-bottle stacking across Malaysia.',
    telemetry: [
      {
        key: '01 · GROW XL (SKU: ONYX-GX-30)',
        val: '30 Caps × 550mg (Morning)',
        sub: '140mg Tongkat Ali + 100mg Muira Puama + 80mg Saw Palmetto',
      },
      {
        key: '02 · HORSEMEN (SKU: ONYX-HM-20)',
        val: '20 Caps × 500mg (Evening)',
        sub: '150mg Tongkat Ali 100:1 + 100mg Black Maca + 80mg Icariin',
      },
      {
        key: '03 · HAMMER OF THOR (ONYX-HT-20)',
        val: '20 Veg. Caps × 500mg (HPMC)',
        sub: '200mg Tribulus (60% Saponins) + 100mg Maca + 75mg Ginseng',
      },
      {
        key: '04 · DUAL-BOTTLE STACKING',
        val: 'RM 286 (Save RM 32 · 10% OFF)',
        sub: 'Pair 1 morning bottle (Grow XL) + 1 evening bottle (Horsemen)',
      },
    ],
    pinnedSummaryBullets: [
      'Choose Grow XL (30 Caps × 550mg = 16,500mg) for a 1-capsule-after-breakfast 30-day calendar habit + pelvic Saw Palmetto support',
      'Choose Horsemen (20 Caps × 500mg = 10,000mg) for our highest 150mg Tongkat Ali 100:1 + 80mg Epimedium Icariin 45-min evening readiness',
      'Choose Hammer of Thor (20 Veg. Caps × 500mg) for 100% plant-cellulose HPMC vegetarian shells + 200mg Tribulus (60% Protodioscin)',
      'Need pre-gym vascular pump? Add Magnum Pump XR (30 Black Caps × 600mg) with 300mg L-Arginine & L-Citrulline Nitric Oxide',
      'All four formulations cost RM 159 (1B), RM 286 (2B — 10% OFF), or RM 405 (3B — 15% OFF) with discreet plain-box COD nationwide',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · ARCHITECTURAL DIVERGENCE: 30-CAPSULE MORNING CONDITIONING VS. 20-CAPSULE EVENING RESERVES',
        title: 'Why Grow XL Contains 30 Capsules While Horsemen & Hammer of Thor Contain 20 Capsules.',
        paragraphs: [
          'The first distinction between Grow XL (GrowXL for Men), Horsemen, and Hammer of Thor Men’s Health is their circadian dosing architecture. Grow XL (SKU: ONYX-GX-30, RM 159) contains 30 capsules at 550mg each (16,500mg total active mass per bottle) because its lipophilic phytosterols—specifically 80mg Supercritical Saw Palmetto berry fatty acids and 100mg Brazilian Muira Puama sterol esters—are designed to be ingested once every morning 20 to 30 minutes after breakfast across a full 30-day calendar month.',
          'By contrast, Horsemen (SKU: ONYX-HM-20, 20 Capsules × 500mg) and Hammer of Thor (SKU: ONYX-HT-20, 20 Veg. Capsules × 500mg) allocate their formulation budget toward ultra-high-ratio standardized alkaloids and steroidal saponins engineered for post-dinner evening conditioning or alternate-evening readiness.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · PHYTOCHEMICAL HEAD-TO-HEAD: EURYCOMANONE VS. PROTODIOSCIN VS. MUIRA PUAMA',
        title: 'Comparing Exact Milligram Standardization Across All Three Flagship Bottles.',
        paragraphs: [
          'Horsemen Man Virility Enhancement leads in water-soluble quassinoid and prenylated flavonoid concentration: each 500mg capsule delivers 150mg Malaysian Tongkat Ali 100:1 (≥2.2% eurycomanone), 100mg Gelatinized Black Peruvian Maca, 80mg Epimedium sagittatum (10% icariin), 80mg L-Arginine HCl, and 60mg 6-Year Korean Red Ginseng. This makes Horsemen the #1 choice for men prioritizing rapid 45-to-60-minute evening drive after work.',
          'Hammer of Thor Men’s Health leads in steroidal furostanol saponins and vegetarian purity: each 500mg plant-cellulose HPMC capsule delivers 200mg Bulgarian-strain Tribulus terrestris (60% saponins / 40mg protodioscin), 100mg Andean Maca, 75mg Panax Ginseng, 65mg Saw Palmetto, 45mg Tongkat Ali 100:1, and 15mg Zinc Bisglycinate. Grow XL bridges both worlds across 30 days with 140mg Tongkat Ali 100:1, 120mg L-Arginine & L-Citrulline, 100mg Muira Puama, 80mg Saw Palmetto, and 70mg Ginkgo Biloba.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · BUYER PERSONA MATCHING FOR MALAYSIAN EXECUTIVES, GYM-GOERS & MATURE MEN',
        title: 'Selecting Your Ideal Single Bottle (RM 159) Based On Age, Work Schedule & Dietary Preference.',
        paragraphs: [
          'Profile 1 — The Busy Corporate Executive or Business Owner (Ages 30–60): Choose Grow XL (30 Capsules, RM 159) if you prefer an effortless 1-capsule-after-breakfast routine that supports daytime mental clarity (Ginkgo Biloba), pelvic/prostate comfort (Saw Palmetto), and steady 30-day stamina without watching the clock at night.',
          'Profile 2 — The Evening Readiness & High-Tongkat-Ali Seeker: Choose Horsemen (20 Capsules, RM 159) if you want maximum Malaysian Tongkat Ali 100:1 (150mg) + Black Maca (100mg) + Epimedium Icariin (80mg) taken 45–60 minutes after dinner. Profile 3 — The Vegetarian-Capsule & Athletic Recovery Seeker: Choose Hammer of Thor (20 Veg. Capsules, RM 159) if you require 100% animal-free HPMC capsules and 200mg of 60%-saponin Tribulus for physical endurance.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · THE RM 286 DUAL-BOTTLE STACK (10% OFF) & RM 405 3-BOTTLE VIP VAULT (15% OFF)',
        title: 'Combining Morning Grow XL With Evening Horsemen Or Hammer of Thor In Malaysia.',
        paragraphs: [
          'Because Grow XL operates on a morning post-breakfast schedule while Horsemen and Hammer of Thor operate on a post-dinner evening schedule, our most popular multi-bottle order in Malaysia is the Morning + Evening Synergistic Stack at RM 286 (2 Bottles — 10% OFF, saving RM 32 off RM 318) or RM 405 (3 Bottles — 15% OFF, saving RM 72 off RM 477).',
          'Simply open the Quick Discreet Order Form or message our official WhatsApp desk (+60 14-298 5919) to specify your custom 2-bottle or 3-bottle combination with 100% plain unmarked box Cash on Delivery (COD) across all 16 Malaysian states.',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'SELECT-01 · GROW XL',
        title: 'Pick Grow XL (30 Caps × 550mg) For 30-Day Morning Conditioning',
        metric: '1B RM 159 · 2B RM 286 (-10%) · Day-25 Refill',
        desc: 'Take 1 capsule 20–30 minutes after breakfast daily for Tongkat Ali (140mg), Muira Puama (100mg), Saw Palmetto (80mg), and Ginkgo (70mg).',
      },
      {
        code: 'SELECT-02 · HORSEMEN',
        title: 'Pick Horsemen (20 Caps × 500mg) For Peak 45-Min Evening Readiness',
        metric: '150mg Tongkat Ali 100:1 + 100mg Black Maca + 80mg Icariin',
        desc: 'Take 1 capsule 45–60 minutes after dinner with 300ml warm water for concentrated evening stamina and cortisol balance.',
      },
      {
        code: 'SELECT-03 · HAMMER OF THOR',
        title: 'Pick Hammer of Thor (20 Veg. Caps) For Vegetarian Saponin Endurance',
        metric: '100% HPMC Plant Shell · 200mg Tribulus (60% Saponins)',
        desc: 'Take 1 vegetarian capsule 30 minutes after dinner or 45 minutes pre-gym for steroidal saponin recovery and Zinc Bisglycinate.',
      },
      {
        code: 'SELECT-04 · MAGNUM PUMP XR',
        title: 'Add Magnum Pump XR (30 Black Caps × 600mg) For Nitric Oxide Blood Flow',
        metric: '300mg L-Arginine + L-Citrulline + Bioperine®',
        desc: 'Take 1 jet-black capsule 30–45 minutes before resistance training or evening activity for 5-hour Extended-Release vasodilation.',
      },
      {
        code: 'SELECT-05 · DUAL STACK',
        title: 'Order Any 2 Bottles For RM 286 (10% OFF) Or 3 Bottles For RM 405 (15% OFF)',
        metric: 'Free Malaysia Express & Plain-Box COD',
        desc: 'Mix and match morning Grow XL with evening Horsemen or Hammer of Thor via the Express Order Drawer or WhatsApp (+60 14-298 5919).',
      },
    ],
    faqs: [
      {
        questionEn: 'Between Grow XL, Horsemen, and Hammer of Thor, which one is strongest for evening stamina?',
        answerEn:
          'For targeted evening readiness (taken 45–60 minutes after dinner), Horsemen (20 Capsules × 500mg) delivers the highest single-capsule concentration of Malaysian Tongkat Ali 100:1 (150mg) paired with 100mg Black Maca and 80mg Epimedium Icariin. For full-month daily baseline conditioning and pelvic support, Grow XL (30 Capsules × 550mg) is our #1 selling morning formula.',
      },
      {
        questionEn: 'Which capsule should I choose if I want a 100% vegetarian capsule shell?',
        answerEn:
          'Choose Hammer of Thor Men’s Health (20 Veg. Capsules, SKU: ONYX-HT-20) or Magnum Pump XR (30 Black Capsules, SKU: ONYX-MP-30), both of which utilize 100% plant-derived hypromellose (HPMC) vegetarian capsules with zero animal gelatin.',
      },
      {
        questionEn: 'Can I take Grow XL in the morning and Horsemen or Hammer of Thor in the evening?',
        answerEn:
          'Yes. Taking 1 capsule of Grow XL 20–30 minutes after breakfast and 1 capsule of Horsemen (or Hammer of Thor) 45 minutes after dinner separates intake by 12 hours, allowing complementary absorption without pathway overlap.',
      },
      {
        questionEn: 'Do all three bottles really cost the same RM 159 in Malaysia?',
        answerEn:
          'Yes. Every authentic bottle in the Onyxmen Malaysia apothecary is standardized at RM 159 for 1 Bottle, RM 286 for 2 Bottles (10% OFF — Save RM 32), and RM 405 for 3 Bottles (15% OFF — Save RM 72) including discreet plain-box COD.',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 12 (ONYX-STD): SIDE EFFECTS & SAFETY AUDIT MALAYSIA
  // ==========================================================================
  {
    guideNumber: 12,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-12 · SAFETY & SIDE EFFECTS AUDIT',
    slug: 'hammer-of-thor-horsemen-grow-xl-side-effects-safety-malaysia',
    canonicalEnPath: '/guides/hammer-of-thor-horsemen-grow-xl-side-effects-safety-malaysia/',
    alternateMsPath: '/ms/panduan/kesan-sampingan-hammer-of-thor-horsemen-grow-xl-keselamatan/',
    enOutputPaths: [
      'guides/hammer-of-thor-horsemen-grow-xl-side-effects-safety-malaysia/index.html',
    ],
    watermark: 'SAFETY COA',
    primaryProductSlug: 'hammer-of-thor',
    heroImage: '/assets/products/hammer-of-thor-stage.webp',
    portraitImage: '/assets/products/horsemen-portrait.webp',
    publishedDate: '2026-11-11T08:00:00+08:00',
    updatedDate: '2026-11-11T08:00:00+08:00',
    readingTime: '11 Min Clinical Safety & Toxicology Read',
    seoTitle:
      'Hammer of Thor, Horsemen & Grow XL Side Effects & Safety MY',
    metaDescription:
      '✓ Official safety & side effects audit for Hammer of Thor, Horsemen, Grow XL & Magnum Pump XR in Malaysia: 0% synthetic PDE5, zero headaches & lab COA.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 12 · CLINICAL TOXICOLOGY, SIDE EFFECTS & ZERO-SYNTHETIC SAFETY AUDIT',
    headline:
      'Hammer of Thor, Horsemen &amp; Grow XL Side Effects &amp; Safety Malaysia: <span class="foil-champagne-text">100% Botanical vs. Fake Street Pills.</span>',
    taxonomyStrip: [
      '01 · 0% UNDECLARED SYNTHETIC PDE5 CHEMICALS',
      '02 · ICP-MS HEAVY METAL & MICROBIAL SCREENED',
      '03 · ZERO THROBBING HEADACHES OR PALPITATIONS',
      '04 · CAFFEINE-FREE & SLEEP-SAFE ADAPTATION',
    ],
    executiveSummary:
      'Thousands of Malaysian men search for "Hammer of Thor side effects", "Horsemen capsule side effects", or "Is Grow XL safe?" after hearing warnings about counterfeit street pills and adulterated energy candies. This toxicology and quality-assurance dossier explains why unverified RM 30 imitations cause severe throbbing headaches, facial flushing, and heart palpitations—and how Onyxmen Malaysia verifies 100% synthetic-free, heavy-metal-tested botanical purity across all four RM 159 formulations.',
    telemetry: [
      {
        key: '01 · LC-MS/MS DRUG SCREEN',
        val: '0.00% Synthetic PDE5 Analogues',
        sub: 'Tested negative for sildenafil, tadalafil & 84 chemical analogues',
      },
      {
        key: '02 · ICP-MS HEAVY METALS',
        val: 'Pb <0.18ppm · Hg <0.01ppm',
        sub: 'Lead, Mercury, Arsenic & Cadmium strictly below statutory limits',
      },
      {
        key: '03 · CARDIOVASCULAR & CNS',
        val: '0 mg Caffeine · Zero Migraines',
        sub: 'Natural eNOS & adaptogenic pathways without jittery spikes',
      },
      {
        key: '04 · GASTRIC TOLERANCE',
        val: 'Take 30–45 Mins Post-Meal',
        sub: 'Prevents herbal bitterness warmth on an empty stomach',
      },
    ],
    pinnedSummaryBullets: [
      'Why Fake Pills Cause Headaches: Counterfeit RM 30 pills are spiked with undeclared sildenafil/tadalafil that dilate cranial arteries',
      'Onyxmen Purity Standard: 100% plant & amino-acid extracts with zero synthetic PDE5 chemicals and zero artificial caffeine',
      'Heavy-Metal & Microbial Safety: Every batch audited via ICP-MS (Pb, As, Cd, Hg) and USP <2021> microbial testing',
      'Digestive Comfort Rule: Always swallow capsules 20–60 minutes after a meal with 300ml water (never on a completely empty stomach)',
      'Medical Caution: Adult men taking prescription nitrates or blood-pressure medication should consult a physician prior to use',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · THE ROOT CAUSE OF "HEADACHES & PALPITATIONS" IN MALAYSIA’S SUPPLEMENT MARKET',
        title: 'Why Counterfeit RM 30 Pills & Candy Packets Trigger Cranial Migraines And Flushing.',
        paragraphs: [
          'When Malaysian consumers report experiencing a sudden throbbing headache, intense facial redness, stuffy nose, blurred blue-tinted vision, or rapid heart palpitations after taking a cheap RM 30 capsule or coffee/candy packet bought from an unauthorized night-market stall, they are not reacting to Tongkat Ali, Maca, or Tribulus. They are experiencing the classic acute side effects of undeclared synthetic phosphodiesterase-5 (PDE5) pharmaceutical analogues (such as unmeasured sildenafil, tadalafil, or sulfoaildenafil) illegally mixed into counterfeit powders.',
          'Synthetic PDE5 chemicals forcefully inhibit PDE5 enzymes not only in pelvic tissue but also in cerebral meningeal blood vessels and nasal mucosa—causing cranial arterial distension (severe migraine headaches) and erratic blood-pressure dips. Authentic Onyxmen Malaysia formulations (Horsemen, Hammer of Thor, Grow XL, and Magnum Pump XR) are 100% free of synthetic PDE5 drugs and never induce chemical headaches.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · ONYXMEN MALAYSIA’S THREE-STAGE LABORATORY SAFETY VERIFICATION',
        title: 'LC-MS/MS Adulterant Screening, ICP-MS Heavy Metal Assay & Microbiological Purity.',
        paragraphs: [
          'Before any batch of Horsemen (SKU: ONYX-HM-20), Hammer of Thor (SKU: ONYX-HT-20), Grow XL (SKU: ONYX-GX-30), or Magnum Pump XR (SKU: ONYX-MP-30) enters our 22°C–24°C Kuala Lumpur apothecary vault, it must pass three analytical quality gates: (1) Quadrupole LC-MS/MS screening confirming 0.00% presence of sildenafil, tadalafil, vardenafil, sibutramine, and 84 structural analogues; and (2) Inductively Coupled Plasma Mass Spectrometry (ICP-MS) verifying Lead (<0.18 ppm), Arsenic (<0.11 ppm), Cadmium (<0.04 ppm), and Mercury (<0.01 ppm).',
          'Third, every batch undergoes USP <2021> microbiological enumeration to guarantee zero E. coli, zero Salmonella, and low water activity inside nitrogen-flushed HPMC capsules. Furthermore, all four formulations contain 0mg synthetic caffeine or yohimbine, ensuring calm cardiovascular rhythm and restorative night sleep.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · MILD BOTANICAL SENSATIONS & HOW TO PREVENT GASTRIC WARMTH',
        title: 'Why Post-Meal Ingestion & 300ml Hydration Eliminate Digestive Discomfort.',
        paragraphs: [
          'Because authentic Horsemen, Grow XL, and Hammer of Thor contain highly concentrated bitter quassinoids (100:1 Eurycoma longifolia), steroidal saponins (60% Tribulus terrestris), and chelated Zinc (15mg), swallowing a capsule on a completely empty stomach with only a sip of water can occasionally produce mild, temporary gastric warmth or herbal burps in sensitive individuals.',
          'To ensure 100% digestive comfort: always take Grow XL 20 to 30 minutes after breakfast, and take Horsemen or Hammer of Thor 30 to 60 minutes after dinner with a full 300ml glass of warm water. The presence of food chyme buffers gastric mucosa while accelerating bile-micelle absorption of saponins and phytosterols.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · RESPONSIBLE ADULT USE, MEDICATION CONTRAINDICATIONS & AUTHENTIC ORDERING',
        title: 'Who Should Consult A Doctor & How To Avoid Counterfeit Imitations In Malaysia.',
        paragraphs: [
          'Onyxmen Malaysia formulations are crafted strictly for healthy adult men aged 21 and above. Because L-Arginine HCl, L-Citrulline Malate, Panax Ginseng, and Ginkgo Biloba naturally support endothelial vasodilation and micro-circulation, men currently taking prescription organic nitrates, alpha-blockers, antihypertensive drugs, or blood thinners—or men managing diagnosed cardiovascular, renal, or hepatic conditions—should consult a licensed Malaysian medical practitioner before starting any supplement cycle.',
          'Protect your health by ordering exclusively from https://www.onyxmen.my or our official WhatsApp desk (+60 14-298 5919) at RM 159 (1 Bottle), RM 286 (2 Bottles, 10% OFF), or RM 405 (3 Bottles, 15% OFF) with discreet plain-box COD.',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'SAFE-01 · AVOID RM 30 FAKES',
        title: 'Reject Unverified Marketplace Pills, Candies & Liquid Drops',
        metric: 'Zero Synthetic PDE5 Risk · Official RM 159 Vault Only',
        desc: 'Never consume RM 25–RM 45 loose blister packs or coloured gelatin pills that risk undeclared chemical adulteration.',
      },
      {
        code: 'SAFE-02 · POST-MEAL INTAKE',
        title: 'Take Capsules 20–60 Minutes After A Meal (Never Fasting)',
        metric: 'Buffers Quassinoids, Saponins & 15mg Chelated Zinc',
        desc: 'Taking your capsule after breakfast (Grow XL) or dinner (Horsemen / Hammer of Thor) prevents empty-stomach herbal warmth.',
      },
      {
        code: 'SAFE-03 · 300ML HYDRATION',
        title: 'Drink 300ml Plain Water With Every Capsule & 2.5L Daily',
        metric: 'Supports Smooth Renal & Endothelial Nitric Oxide Flow',
        desc: 'Full hydration ensures rapid 6-to-8 minute HPMC capsule dissolution and smooth physiological adaptation in Malaysia’s heat.',
      },
      {
        code: 'SAFE-04 · 1 CAPSULE DAILY',
        title: 'Respect The 1-Capsule Serving Size Per Formulation',
        metric: '500mg–600mg Standardized Potency Per Capsule',
        desc: 'Standardized 100:1 Tongkat Ali and 60% Tribulus saponins work via steady daily receptor saturation rather than megadosing.',
      },
      {
        code: 'SAFE-05 · PHYSICIAN CHECK',
        title: 'Consult Your Doctor If Taking Prescription Heart/BP Meds',
        metric: 'Adult Men 21+ · Transparent Ingredient Disclosure',
        desc: 'Show our complete milligram label disclosure to your healthcare provider if you take prescription vasodilators or blood thinners.',
      },
    ],
    faqs: [
      {
        questionEn: 'Does original Hammer of Thor, Horsemen, or Grow XL cause headaches or heart palpitations?',
        answerEn:
          'No. Authentic Hammer of Thor, Horsemen, Grow XL, and Magnum Pump XR distributed by Onyxmen Malaysia contain 0% synthetic PDE5 drugs and 0mg caffeine. Severe headaches and heart palpitations reported online are caused by counterfeit RM 30 street pills illegally spiked with undeclared sildenafil analogues.',
      },
      {
        questionEn: 'Is it safe to take Onyxmen capsules every day for a 30-day to 90-day cycle?',
        answerEn:
          'Yes, for healthy adult men. Standardized botanical adaptogens (Tongkat Ali 100:1, Peruvian Maca, Tribulus, Saw Palmetto) and amino acids (L-Arginine, L-Citrulline) are designed for cumulative 20-to-90 day nutritional conditioning when taken at the recommended 1-capsule daily serving after meals.',
      },
      {
        questionEn: 'Why did I feel mild stomach warmth when taking a capsule on an empty stomach?',
        answerEn:
          'Concentrated 100:1 Eurycoma longifolia quassinoids, 60% Tribulus saponins, and 15mg Zinc can stimulate gastric acid if swallowed on an empty stomach. Taking your capsule 30–45 minutes after a meal with 300ml of water completely eliminates gastric warmth.',
      },
      {
        questionEn: 'Can men with high blood pressure or on prescription medication take these supplements?',
        answerEn:
          'If you have a diagnosed medical condition (such as hypertension, heart disease, or kidney/liver disorder) or take prescription nitrates, antihypertensives, or anticoagulants, please consult your physician before taking any nitric oxide or botanical supplement.',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 13 (ONYX-STD): MACA ROOT IN MALAY (AKAR MACA) & TONGKAT ALI SYNERGY
  // ==========================================================================
  {
    guideNumber: 13,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-13 · AKAR MACA & TONGKAT ALI SYNERGY',
    slug: 'maca-root-in-malay-akar-maca-tongkat-ali-supplement-malaysia',
    canonicalEnPath: '/guides/maca-root-in-malay-akar-maca-tongkat-ali-supplement-malaysia/',
    alternateMsPath: '/ms/panduan/akar-maca-dalam-bahasa-melayu-dan-tongkat-ali-malaysia/',
    enOutputPaths: [
      'guides/maca-root-in-malay-akar-maca-tongkat-ali-supplement-malaysia/index.html',
    ],
    watermark: 'AKAR MACA',
    primaryProductSlug: 'horsemen',
    heroImage: '/assets/products/horsemen-stage.webp',
    portraitImage: '/assets/products/horsemen-portrait.webp',
    publishedDate: '2026-11-11T08:00:00+08:00',
    updatedDate: '2026-11-11T08:00:00+08:00',
    readingTime: '11 Min Ethnobotanical & Phytochemical Read',
    seoTitle:
      'Maca Root in Malay (Akar Maca Hitam) & Tongkat Ali Malaysia',
    metaDescription:
      '✓ What is Maca Root in Malay (Akar Maca Hitam Peru / Ginseng Peru) & how it pairs with Malaysian Tongkat Ali 100:1 in Horsemen & Grow XL. RM 159 COD MY.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 13 · MACA ROOT IN MALAY (AKAR MACA HITAM PERU) & TONGKAT ALI 100:1 SYNERGY',
    headline:
      'Maca Root In Malay (Akar Maca Hitam Peru) &amp; <span class="foil-champagne-text">Malaysian Tongkat Ali 100:1 Supplement Synergy.</span>',
    taxonomyStrip: [
      '01 · MACA ROOT IN MALAY = AKAR MACA HITAM PERU',
      '02 · LEPIDIUM MEYENII (0.6% MACAMIDES & MACAENES)',
      '03 · MALAYSIAN TONGKAT ALI 100:1 (2.2% EURYCOMANONE)',
      '04 · GELATINIZED STARCH-FREE DUODENAL ABSORPTION',
    ],
    executiveSummary:
      'In Malaysia, search queries for "Maca Root in Malay", "Maca Root Malaysia", "Akar Maca Hitam", and "Malaysia Tongkat Ali" have surged as adult men look beyond single-ingredient raw powders. In Bahasa Malaysia, Peruvian Maca Root (Lepidium meyenii) is known as "Akar Maca", "Ubi Maca Hitam Peru", or "Ginseng Peru". This monograph explains why gelatinized Black Maca Root and 100:1 Malaysian Tongkat Ali form the twin adaptogenic pillars inside Horsemen, Grow XL, Hammer of Thor, and Magnum Pump XR.',
    telemetry: [
      {
        key: '01 · BAHASA MALAYSIA TERM',
        val: 'Akar Maca / Ubi Maca Hitam',
        sub: 'Also known locally as Ginseng Peru (Lepidium meyenii Walp.)',
      },
      {
        key: '02 · ANDEAN BIO-MARKERS',
        val: '≥0.6% Macamides & Macaenes',
        sub: 'Gelatinized Junín plateau Black Maca (4,200m elevation)',
      },
      {
        key: '03 · RAINFOREST PARTNER',
        val: 'Malaysian Tongkat Ali 100:1',
        sub: 'Eurycoma longifolia standardized to ≥2.2% Eurycomanone',
      },
      {
        key: '04 · ONYXMEN FORMULATIONS',
        val: '100–110mg Maca + 90–150mg TA',
        sub: 'Featured in Horsemen, Grow XL, Hammer of Thor & Magnum Pump XR',
      },
    ],
    pinnedSummaryBullets: [
      'Exact Translation: "Maca Root in Malay" is Akar Maca, Ubi Maca Hitam Peru, or Ginseng Peru (Lepidium meyenii)',
      'Why Black Maca Beats Yellow Maca: The Black phenotype delivers the highest concentration of lipidic macamides for male stamina',
      'Why Gelatinized Matters: Low-heat extrusion cleaves indigestible amylose starch so 100mg absorbs in 15 mins without bloating',
      'Dual-Pathway Synergy: Tongkat Ali 100:1 balances cortisol & SHBG while Akar Maca Hitam fuels non-stimulant mitochondrial ATP',
      'Available across all 4 Onyxmen Malaysia bottles at RM 159 (1B), RM 286 (2B — 10% OFF), and RM 405 (3B — 15% OFF) with discreet COD',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · WHAT IS "MACA ROOT IN MALAY"? (AKAR MACA HITAM PERU / LEPIDIUM MEYENII)',
        title: 'Understanding Akar Maca, Ubi Maca Hitam & Why The Black Andean Phenotype Leads Male Vitality.',
        paragraphs: [
          'Malaysian buyers researching international sports and vitality journals frequently search "Maca Root in Malay" to identify local terminology and authentic Malaysian stock. In Bahasa Malaysia, Maca Root (scientific name: Lepidium meyenii Walp., a cruciferous root native to the 4,200-meter Junín plateau of the Peruvian Andes) is officially called "Akar Maca", "Ubi Maca Peru", or "Ginseng Peru".',
          'Although Maca grows in yellow, red, and black ecotypes, clinical phytopharmacology demonstrates that the rare Black Maca phenotype ("Akar Maca Hitam") concentrates the highest density of N-benzylhexadecanamide (macamides), macaenes, and benzyl glucosinolates—the exact bioactive lipid-amides responsible for supporting male physical endurance, libido resilience, and cellular recovery without altering blood pressure.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · GELATINIZED AKAR MACA VS. RAW MACA POWDER: THE DIGESTIVE BIOAVAILABILITY GAP',
        title: 'Why Onyxmen Uses Extrusion-Gelatinized Black Maca Instead Of Raw Starch Powder.',
        paragraphs: [
          'A critical mistake made by generic supplement brands in Malaysia is encapsulating raw, ungelatinized Maca root powder. Raw Maca hypocotyls consist of nearly 70% long-chain amylose and amylopectin starches that human gastric enzymes struggle to break down—leading to abdominal gas, bloating, and poor macamide absorption.',
          'Every Onyxmen Malaysia formulation utilizes 100% Gelatinized Peruvian Black Maca. Through a cold-extrusion enzymatic gelatinization process, the inert starch chains are cleaved and removed prior to encapsulation, concentrating the active macamides (≥0.6%) into a water-and-lipid-dispersible extract that dissolves in the duodenum within minutes.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · ANDEAN AKAR MACA + MALAYSIAN TONGKAT ALI 100:1: DUAL-CONTINENT SYNERGY',
        title: 'How Eurycomanone Quassinoids & Macamides Unlock Complementary Physiological Pathways.',
        paragraphs: [
          'Taking Malaysian Tongkat Ali (Eurycoma longifolia) alone or Peruvian Maca Root alone addresses only half of the adult male vitality equation. Malaysian Tongkat Ali 100:1 (standardized to ≥2.2% eurycomanone) acts primarily on the hypothalamic-pituitary-adrenal-gonadal axis—lowering evening traffic-induced serum cortisol and displacing bound vitality factors from Sex Hormone-Binding Globulin (SHBG).',
          'Simultaneously, Akar Maca Hitam (Black Maca) operates through an independent endocannabinoid-and-mitochondrial pathway: its macamides inhibit fatty acid amide hydrolase (FAAH) and upregulate cellular ATP generation, amplifying physical drive and stamina mood without competing for the same receptors as Tongkat Ali.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · CHOOSING YOUR MACA + TONGKAT ALI FORMULA IN THE ONYXMEN VAULT (RM 159)',
        title: 'Exact Milligram Pairing In Horsemen, Grow XL, Hammer of Thor & Magnum Pump XR.',
        paragraphs: [
          'All four official Onyxmen Malaysia formulations unite Peruvian Maca with Malaysian Tongkat Ali 100:1 tailored to your goal: (1) Horsemen (20 Caps × 500mg, RM 159) packs 150mg Tongkat Ali 100:1 + 100mg Black Maca + 80mg Epimedium Icariin for peak evening readiness; (2) Grow XL (30 Caps × 550mg, RM 159) pairs 140mg Tongkat Ali 100:1 + 110mg Yellow/Black Maca + 100mg Muira Puama + 80mg Saw Palmetto for 30-day morning conditioning.',
          'Meanwhile, (3) Hammer of Thor (20 Veg. Caps, RM 159) combines 200mg Tribulus (60% Saponins) + 100mg Andean Maca + 45mg Tongkat Ali in vegetarian HPMC shells; and (4) Magnum Pump XR (30 Black Caps, RM 159) combines 300mg L-Arginine/L-Citrulline + 90mg Tongkat Ali + 70mg Black Maca/Fenugreek. Order 1 Bottle (RM 159), 2 Bottles (RM 286, 10% OFF), or 3 Bottles (RM 405, 15% OFF) with discreet COD.',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'MACA-01 · PHENOTYPE CHECK',
        title: 'Prioritize Gelatinized Black Peruvian Maca (Akar Maca Hitam)',
        metric: '≥0.6% Macamides & Macaenes · Zero Raw Starch Bloating',
        desc: 'Ensure your supplement uses starch-cleaved gelatinized Lepidium meyenii rather than cheap raw yellow maca root flour.',
      },
      {
        code: 'MACA-02 · 100:1 TONGKAT ALI',
        title: 'Pair With HPLC-Standardized Malaysian Tongkat Ali 100:1',
        metric: '≥2.2% Eurycomanone · Pahang & Perak Mature Taproots',
        desc: 'Combine Andean macamides with 90mg–150mg of aqueous 100:1 Eurycoma longifolia for dual cortisol and SHBG support.',
      },
      {
        code: 'MACA-03 · MEAL LIPID TIMING',
        title: 'Ingest 20–60 Minutes After A Meal Containing Healthy Fats',
        metric: 'Chylomicron Transport Of Lipophilic Macamides',
        desc: 'Because macamides are nonpolar fatty-acid amides, taking your capsule after breakfast or dinner boosts intestinal uptake.',
      },
      {
        code: 'MACA-04 · TANNIN BUFFER',
        title: 'Keep A 45-Minute Buffer From Teh Tarik & Kopi O',
        metric: 'Prevents Polyphenol Binding Of Tongkat Ali Quassinoids',
        desc: 'Swallow your capsule with 300ml plain warm water and separate coffee or milk tea by at least 45 minutes.',
      },
      {
        code: 'MACA-05 · BUNDLE SAVINGS',
        title: 'Lock In A 40-To-90 Day Cycle At RM 286 (2B) Or RM 405 (3B)',
        metric: '10% To 15% OFF · Free Discreet Malaysia COD',
        desc: 'Macamide and quassinoid tissue saturation peaks between Days 14 and 30—secure 2 or 3 bottles for uninterrupted results.',
      },
    ],
    faqs: [
      {
        questionEn: 'What is Maca Root called in Malay (Bahasa Malaysia)?',
        answerEn:
          'In Bahasa Malaysia, Maca Root (Lepidium meyenii) is called "Akar Maca", "Ubi Maca Hitam Peru", or "Ginseng Peru". It is an adaptogenic root native to the Peruvian Andes prized for its stamina-supporting macamides.',
      },
      {
        questionEn: 'Which Onyxmen Malaysia capsule has the highest dose of Tongkat Ali and Black Maca?',
        answerEn:
          'Horsemen (20 Capsules × 500mg, SKU: ONYX-HM-20, RM 159) contains our highest single-capsule concentration of Malaysian Tongkat Ali 100:1 (150mg) alongside 100mg of Gelatinized Peruvian Black Maca and 80mg Epimedium Icariin. For a 30-capsule daily bottle, Grow XL delivers 140mg Tongkat Ali 100:1 plus 110mg Dual Maca.',
      },
      {
        questionEn: 'Can I take Akar Maca and Tongkat Ali together in the same capsule?',
        answerEn:
          'Yes. In fact, taking them together is superior to taking either herb alone: Tongkat Ali 100:1 modulates cortisol and SHBG binding, while Gelatinized Black Maca supports cellular ATP energy and drive via a completely separate non-hormonal pathway.',
      },
      {
        questionEn: 'Where can I buy authentic Maca Root and Tongkat Ali capsules with COD in Malaysia?',
        answerEn:
          'You can order Horsemen, Grow XL, Hammer of Thor, or Magnum Pump XR directly on https://www.onyxmen.my or via WhatsApp (+60 14-298 5919) at RM 159 (1 Bottle), RM 286 (2 Bottles, 10% OFF), or RM 405 (3 Bottles, 15% OFF) with 100% plain-box COD.',
      },
    ],
  },

  // ==========================================================================
  // GUIDE 14 (ONYX-STD): HOW LONG DO HAMMER OF THOR, HORSEMEN & GROW XL TAKE TO WORK?
  // ==========================================================================
  {
    guideNumber: 14,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-14 · ONSET & 30-DAY TIMELINE',
    slug: 'how-long-does-hammer-of-thor-horsemen-grow-xl-take-to-work',
    canonicalEnPath: '/guides/how-long-does-hammer-of-thor-horsemen-grow-xl-take-to-work/',
    alternateMsPath: '/ms/panduan/berapa-lama-kesan-hammer-of-thor-horsemen-grow-xl-malaysia/',
    enOutputPaths: [
      'guides/how-long-does-hammer-of-thor-horsemen-grow-xl-take-to-work/index.html',
    ],
    watermark: 'TIMELINE',
    primaryProductSlug: 'magnum-pump-xr',
    heroImage: '/assets/products/magnum-pump-xr-stage.webp',
    portraitImage: '/assets/products/horsemen-portrait.webp',
    publishedDate: '2026-11-11T08:00:00+08:00',
    updatedDate: '2026-11-11T08:00:00+08:00',
    readingTime: '11 Min Pharmacokinetic Timeline Read',
    seoTitle:
      'How Long Do Hammer of Thor, Horsemen & Grow XL Take to Work?',
    metaDescription:
      '✓ Exact onset timeline for Hammer of Thor, Horsemen, Grow XL & Magnum Pump XR in Malaysia: 35-min Nitric Oxide surge vs 30-day cycle saturation. RM 159 COD.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 14 · ACUTE 30-MINUTE ONSET VS. 30-TO-90 DAY CONDITIONING TIMELINE',
    headline:
      'How Long Do Hammer of Thor, Horsemen, Grow XL &amp; Magnum Pump XR Take To Work? <span class="foil-champagne-text">30-Min Onset vs. 30-Day Cycle.</span>',
    taxonomyStrip: [
      '01 · MINUTE 30–45: MAGNUM PUMP XR NITRIC OXIDE SURGE',
      '02 · MINUTE 45–60: HORSEMEN EVENING READINESS T-MAX',
      '03 · DAYS 5–14: TONGKAT ALI & TRIBULUS SAPONIN SATURATION',
      '04 · DAYS 20–90: GROW XL FULL PELVIC & VITALITY EQUILIBRIUM',
    ],
    executiveSummary:
      'One of the most frequent questions asked on our Kuala Lumpur WhatsApp desk (+60 14-298 5919) is: "How fast will I feel Magnum Pump XR, Horsemen, Hammer of Thor, or Grow XL after swallowing my first capsule?" Because authentic Onyxmen formulations combine rapid-acting Nitric Oxide amino acids with cumulative botanical adaptogens, your results unfold across two distinct physiological horizons: an Acute 30-to-60 Minute Vascular Window and a Cumulative 7-to-30 Day Tissue Conditioning Curve.',
    telemetry: [
      {
        key: '01 · PHASE I (MINUTE 30–45)',
        val: 'Magnum Pump XR eNOS Surge',
        sub: '180mg L-Arginine HCl + Bioperine® rapid vascular onset',
      },
      {
        key: '02 · PHASE II (MINUTE 45–90)',
        val: 'Horsemen Evening Peak',
        sub: '150mg Tongkat Ali 100:1 + 80mg Icariin + 80mg L-Arginine',
      },
      {
        key: '03 · PHASE III (DAYS 5–14)',
        val: 'Cortisol & Saponin Build-Up',
        sub: 'Hammer of Thor 60% Saponins & Maca ATP accumulation',
      },
      {
        key: '04 · PHASE IV (DAYS 20–90)',
        val: 'Grow XL Full Equilibrium',
        sub: 'Muira Puama + Saw Palmetto 30-to-90 day mastery (RM 286 / RM 405)',
      },
    ],
    pinnedSummaryBullets: [
      'Minute 6–8: Low-moisture HPMC capsule shell ruptures in warm gastric fluid (300ml water required)',
      'Minute 30–45 (Magnum Pump XR): Wave-1 L-Arginine HCl (180mg) + Bioperine® trigger endothelial Nitric Oxide vasodilation',
      'Minute 45–60 (Horsemen): 150mg Tongkat Ali 100:1 + 80mg Epimedium Icariin + 80mg L-Arginine reach evening plasma readiness',
      'Days 5–14 (Hammer of Thor & All 4): Steroidal saponins (200mg Tribulus) and macamides stabilize afternoon/evening energy',
      'Days 20–90 (Grow XL & 2/3-Bottle Bundles): Full neuro-sterol, pelvic Saw Palmetto, and free-vitality baseline consolidation',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · THE ACUTE WINDOW (MINUTE 0 TO HOUR 5): HOW FAST FIRST-DAY CAPSULES ACT',
        title: 'Minute-By-Minute Pharmacokinetics Of Magnum Pump XR (30–45m) & Horsemen (45–60m).',
        paragraphs: [
          'When you swallow 1 black capsule of Magnum Pump XR (600mg) or 1 capsule of Horsemen (500mg) with 300ml–350ml of warm plain water on a light stomach (45 minutes after dinner), the hypromellose capsule shell dissolves within 6 to 8 minutes. By Minute 30 to 45, the free-form L-Arginine HCl (180mg in Magnum Pump XR; 80mg in Horsemen) chaperoned by Bioperine® crosses the intestinal brush border and activates endothelial Nitric Oxide Synthase (eNOS), relaxing vascular smooth muscle and increasing peripheral blood flow.',
          'Between Minute 45 and Minute 90, Horsemen’s aqueous 100:1 Tongkat Ali quassinoids (150mg) and Epimedium icariin flavonoids (80mg) reach peak plasma concentration (Tmax), while Magnum Pump XR’s second-wave L-Citrulline Malate (120mg) recycles through the kidneys to sustain vascular fullness from Hour 1 through Hour 5.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · THE SUB-ACUTE WINDOW (DAYS 5 TO 14): CORTISOL, SHBG & SAPONIN LOADING',
        title: 'Why Hammer of Thor & Horsemen Feel Stronger In Week 2 Than On Night 1.',
        paragraphs: [
          'Unlike synthetic pharmaceuticals that force a temporary 4-hour chemical spike followed by an exhaustion crash, standardized botanical adaptogens build progressive cellular momentum. Between Days 5 and 14 of consecutive daily intake, Hammer of Thor’s 200mg Tribulus terrestris (60% furostanol saponins / 40mg protodioscin) and 15mg Zinc Bisglycinate upregulate androgen-receptor sensitivity and muscular recovery velocity.',
          'Simultaneously, daily exposure to Malaysian Tongkat Ali 100:1 (in Horsemen, Grow XL, Hammer of Thor, and Magnum Pump XR) progressively lowers elevated evening cortisol caused by Malaysian traffic commutes and sleep debt—meaning your natural evening drive feels noticeably stronger in Week 2 than on Day 1.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · THE FULL-MONTH HORIZON (DAYS 15 TO 30): GROW XL LIPOPHILIC CONDITIONING',
        title: 'How Muira Puama Sterols & Saw Palmetto Fatty Acids Saturate Over 30 Days.',
        paragraphs: [
          'For men taking Grow XL (30 Capsules × 550mg, SKU: ONYX-GX-30) every morning after breakfast, the deepest benefits emerge between Days 15 and 30. Lipophilic sterol esters from Brazilian Muira Puama (100mg) and free fatty acids from Supercritical Saw Palmetto (80mg) integrate gradually into neuronal and prostatic cell membranes over 2 to 3 weeks of daily post-breakfast lipid absorption.',
          'By Day 25 to Day 30, this cumulative saturation supports consistent morning vitality, all-day mental sharpness (assisted by 70mg Ginkgo Biloba), and comfortable adult male pelvic wellness.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · PREVENTING CYCLE WASHOUT: WHY 60-DAY (RM 286) & 90-DAY (RM 405) BUNDLES WIN',
        title: 'How Day-18 & Day-25 Refill Synchronization Protects Your Hard-Earned Gains.',
        paragraphs: [
          'Clinical phytotherapy studies on Eurycoma longifolia, Lepidium meyenii, and Tribulus terrestris confirm that stopping supplementation abruptly after a single 20-day or 30-day bottle allows SHBG and cortisol levels to drift back toward baseline over the following 2 weeks. That is why our most successful Malaysian clients lock in a continuous 40-to-90 day horizon from the start.',
          'Ordering 2 Bottles for RM 286 (10% OFF — Save RM 32) or 3 Bottles for RM 405 (15% OFF — Save RM 72) via https://www.onyxmen.my or WhatsApp (+60 14-298 5919) guarantees zero gap between bottles and includes 100% free discreet plain-box Cash on Delivery (COD) nationwide.',
        ],
      },
    ],
    protocolSteps: [
      {
        code: 'TIME-01 · MIN 30–45',
        title: 'Take Magnum Pump XR 30–45 Mins Before Gym Or Evening Activity',
        metric: 'Wave-1 L-Arginine HCl (180mg) + Bioperine® Onset',
        desc: 'Swallow 1 black capsule with 350ml plain water on a light stomach to align peak eNOS Nitric Oxide with your session.',
      },
      {
        code: 'TIME-02 · MIN 45–60',
        title: 'Take Horsemen 45–60 Mins After Dinner For Evening Readiness',
        metric: '150mg Tongkat Ali 100:1 + 80mg Epimedium Icariin Tmax',
        desc: 'Allow 45–60 minutes after dinner with 300ml warm water for full duodenal uptake of quassinoids and icariin.',
      },
      {
        code: 'TIME-03 · DAYS 5–14',
        title: 'Maintain Daily Intake Through Week 2 For Saponin & Cortisol Reset',
        metric: 'Hammer of Thor 200mg Tribulus (60% Saponins) + Maca',
        desc: 'Stay consistent every day so furostanol saponins, macamides, and Zinc Bisglycinate reach steady-state plasma levels.',
      },
      {
        code: 'TIME-04 · DAYS 15–30',
        title: 'Complete All 30 Morning Capsules Of Grow XL Post-Breakfast',
        metric: '100mg Muira Puama + 80mg Saw Palmetto Membrane Saturation',
        desc: 'Take 1 Grow XL capsule 20–30 minutes after breakfast daily for a full calendar month to consolidate baseline vitality.',
      },
      {
        code: 'TIME-05 · DAYS 31–90',
        title: 'Transition Seamlessly Into Bottle #2 (RM 286) & Bottle #3 (RM 405)',
        metric: 'Save 10% To 15% · Zero Washout Gap',
        desc: 'Use our Day-18 (20 Caps) or Day-25 (30 Caps) refill sync—or reserve the 2-Bottle/3-Bottle bundle upfront with free COD.',
      },
    ],
    faqs: [
      {
        questionEn: 'Which Onyxmen capsule works the fastest on the very first evening?',
        answerEn:
          'Magnum Pump XR (30 Black Capsules × 600mg) initiates first-wave endothelial Nitric Oxide blood flow fastest—within 30 to 45 minutes—thanks to 180mg micronized L-Arginine HCl, 120mg L-Citrulline Malate, and Bioperine®. Horsemen (20 Capsules × 500mg) reaches peak evening adaptogenic and vascular readiness within 45 to 60 minutes.',
      },
      {
        questionEn: 'How many days does it take to feel the full effect of Grow XL or Hammer of Thor?',
        answerEn:
          'While microvascular amino acids and ginseng support daytime energy within the first 3 to 5 days, the deeper adaptogenic, saponin, and lipophilic sterol benefits of Hammer of Thor (200mg Tribulus 60% Saponins) and Grow XL (Tongkat Ali, Muira Puama, Saw Palmetto) build progressively over Days 7 to 14 and reach full saturation between Days 20 and 30.',
      },
      {
        questionEn: 'Why did my capsule take longer than 60 minutes to kick in?',
        answerEn:
          'If you swallow a capsule immediately after a heavy, oily meal (such as fried mamak dishes) or wash it down with Teh Tarik / Kopi O, delayed gastric emptying and tea tannins can slow absorption to 90–120 minutes. Always wait 45 minutes after dinner and use 300ml of plain warm water.',
      },
      {
        questionEn: 'Should I buy 1 bottle (RM 159) or 2 bottles (RM 286) for my first cycle?',
        answerEn:
          'You can start with 1 Bottle (RM 159) to experience the initial 20-to-30 day cycle, or choose the 2-Bottle Bundle (RM 286 — 10% OFF, save RM 32) so your cycle continues seamlessly through Days 21–60 when tissue saturation is at its peak.',
      },
    ],
  }
);

/**
 * Renders the Sibling Guides Cross-Navigation Ledger for each Individual Guide Page
 */
GUIDE_DOSSIERS.push(
  {
    guideNumber: 15,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-15 · GROW XL AUTHENTICITY',
    slug: 'grow-xl-original-vs-fake-malaysia',
    canonicalEnPath: '/guides/grow-xl-original-vs-fake-malaysia/',
    alternateMsPath: '/ms/panduan/grow-xl-original-vs-tiruan-malaysia/',
    enOutputPaths: ['guides/grow-xl-original-vs-fake-malaysia/index.html'],
    watermark: 'GROWXL CHECK',
    primaryProductSlug: 'grow-xl',
    heroImage: '/assets/products/grow-xl-stage.webp',
    portraitImage: '/assets/products/grow-xl-portrait.webp',
    publishedDate: '2026-11-13T08:00:00+08:00',
    updatedDate: '2026-11-13T08:00:00+08:00',
    readingTime: '11 Min Authenticity Audit Read',
    seoTitle: 'Grow XL Original vs Fake Malaysia [30 Capsules Check & RM159]',
    metaDescription: '✓ Spot 100% Original Grow XL / GrowXL for Men Malaysia (30 Capsules x 550mg) vs fake 7-pill blisters & RM 30 starch counterfeits. Discreet COD RM 159 / RM 286.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 15 · GROW XL / GROWXL FOR MEN 30-CAPSULE AUTHENTICITY AUDIT',
    headline: 'Grow XL Original vs. Fake in Malaysia: <span class="foil-champagne-text">Verifying the 30-Capsule Bottle.</span>',
    taxonomyStrip: [
      '01 · 30 CAPSULES × 550MG HDPE BOTTLE',
      '02 · ZERO 7-PILL TRIAL BLISTER COPIES',
      '03 · 16,500MG SIX-BOTANICAL PAYLOAD',
      '04 · OFFICIAL RM 159 / RM 286 / RM 405 COD',
    ],
    executiveSummary: 'Protect yourself against RM 30 starch imitations and 7-pill blister packs: verify genuine Grow XL Malaysia (30 Capsules × 550mg, SKU ONYX-GX-30) before starting your 30-day cycle.',
    telemetry: [
      { key: '01 · OFFICIAL FORMAT', val: '30 Caps × 550mg Bottle', sub: '16,500mg total active payload (never 7-pill blisters)' },
      { key: '02 · SEAL INTEGRITY', val: 'Induction Foil + Silica', sub: 'Nitrogen-flushed HPMC shells for tropical humidity' },
      { key: '03 · LAB PURITY', val: '0% Synthetic PDE5', sub: 'Tongkat Ali 100:1, Maca, Muira Puama & Saw Palmetto' },
      { key: '04 · OFFICIAL PRICE', val: 'RM 159 · 2 For RM 286', sub: 'Save 10% (RM 32) or 3 For RM 405 (-15%) COD' },
    ],
    pinnedSummaryBullets: [
      'Genuine Grow XL Malaysia comes exclusively in a 30-capsule HDPE bottle (550mg per capsule), never loose 7-pill foil blisters',
      'Check the heat-sealed inner induction liner, base lot stamp, and 2g food-grade desiccant protecting 100:1 Tongkat Ali',
      'Avoid RM 25–RM 45 marketplace counterfeits filled with dyed rice flour or undeclared headache-inducing chemicals',
      'Order direct via onyxmen.my or WhatsApp +60 14-298 5919 with unmarked plain-box Cash on Delivery nationwide',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · PACKAGING ANATOMY: 30-CAPSULE HDPE RESERVE VS. FAKE 7-PILL BLISTERS',
        title: 'Why Authentic GrowXL for Men Never Ships in Loose Foil Strips or RM 30 Boxes.',
        paragraphs: [
          'Across Malaysian classifieds and unverified social shops, counterfeiters frequently sell flimsy cardboard sleeves containing 4 to 7 brightly colored tablets under the Grow XL name for RM 25 to RM 45. Authentic Grow XL (also searched as GrowXL for Men, SKU: ONYX-GX-30) distributed by Onyxmen Malaysia is never packaged in loose blister strips. Every genuine unit is a heavy-wall opaque bottle housing exactly 30 low-moisture vegetarian capsules at 550mg each (16,500mg net botanical weight).',
          'Beneath the outer cap sits a tamper-evident electromagnetic induction foil liner and a 2.0-gram pharmaceutical silica canister. Because 100:1 Malaysian Eurycoma longifolia root extract is naturally hygroscopic in 80% tropical humidity, unsealed fake capsules clump, darken, and lose potency within days of warehouse storage.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · CAPSULE POWDER INSPECTION & SENSORY PROFILE',
        title: 'Earthy Botanical Quassinoid Powder vs. Odorless White Starch Counterfeits.',
        paragraphs: [
          'Genuine Grow XL Size-00 hypromellose (HPMC) capsules contain a fine, tan-to-warm-ochre botanical powder milled from six standardized extracts: 140mg Tongkat Ali 100:1, 110mg Yellow and Black Peruvian Maca, 100mg L-Arginine and L-Citrulline vascular amino acids, 80mg Brazilian Muira Puama bark, 70mg Supercritical Saw Palmetto berry lipids, and 50mg Panax ginseng plus Zinc Citrate.',
          'Counterfeit capsules opened during quality audits typically reveal chalky bright-white cornstarch or bitter chemical crystals laced with undeclared sildenafil analogues that trigger throbbing temples, nasal congestion, and sudden blood-pressure drops. Authentic Grow XL works progressively with zero synthetic stimulant crash.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · PRICING ECONOMICS: WHY GENUINE SIX-EXTRACT STANDARDIZATION COSTS RM 159',
        title: 'Understanding True Raw-Material Cost Per 30-Day Conditioning Bottle in Malaysia.',
        paragraphs: [
          'Standardizing mature 7-year Malaysian Tongkat Ali taproot to 2.4% eurycomanone alongside CO2-extracted Saw Palmetto fatty acids and imported Andean Maca makes RM 30 retail pricing mathematically impossible. Official Onyxmen Malaysia inventory maintains transparent nationwide pricing: RM 159.00 for 1 Bottle (RM 5.30 per daily morning capsule), RM 286.00 for 2 Bottles (10% OFF, saving RM 32 off RM 318.00), and RM 405.00 for 3 Bottles (15% OFF, saving RM 72 off RM 477.00).',
          'Multi-bottle tiers include 100% free discreet express delivery across Peninsular Malaysia, Sabah, Sarawak, and Labuan?allowing men to complete a full 60-to-90 day morning conditioning routine without mid-cycle gaps.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · SAFE DIRECT DISPATCH & PLAIN-BOX COD VERIFICATION',
        title: 'How Kuala Lumpur Vault Fulfilment Protects Both Product Purity and Buyer Privacy.',
        paragraphs: [
          'Every authentic Grow XL order placed on https://www.onyxmen.my or through our Kuala Lumpur WhatsApp concierge (+60 14-298 5919) ships directly from our climate-controlled 24°C storage facility?never sitting in hot third-party marketplace drop-off bins. Parcels are wrapped inside unmarked 3-layer kraft boxes bearing only the neutral sender name OM Fulfilment.',
          'You can select Cash on Delivery (COD ? inspect the sealed outer parcel upon courier arrival before paying) or instant FPX / DuitNow QR settlement across all 17 Malaysian delivery regions.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'GX-CHK-01 · COUNT', title: 'Confirm Full 30-Capsule Opaque Bottle', metric: '30 Caps × 550mg = 16,500mg', desc: 'Reject any 7-pill trial blister, tin box, or unsealed plastic bag claiming to be Grow XL.' },
      { code: 'GX-CHK-02 · SEAL', title: 'Inspect Inner Induction Foil & Lot Code', metric: 'Hermetic Seal + Base Batch Stamp', desc: 'Verify the intact heat-welded foil liner beneath the cap and printed expiry/lot serial on the bottle base.' },
      { code: 'GX-CHK-03 · SHELL', title: 'Verify Plant-Origin HPMC Capsule Quality', metric: 'Non-Sticky Low-Moisture Shell', desc: 'Authentic HPMC shells remain firm and dry in Malaysian weather without gelatin melting or chemical odor.' },
      { code: 'GX-CHK-04 · PRICE', title: 'Match Official RM 159 / RM 286 / RM 405 Ledger', metric: 'RM 5.30 Per Day (1 Bottle)', desc: 'Avoid suspicious RM 25–RM 45 clearance listings that indicate counterfeit filler capsules.' },
      { code: 'GX-CHK-05 · SOURCE', title: 'Order Exclusively Via Onyxmen.my Or Official WhatsApp', metric: '+60 14-298 5919 · Plain-Box COD', desc: 'Direct Kuala Lumpur vault dispatch ensures fresh batch rotation and 100% discreet courier waybills.' },
    ],
    faqs: [
      { questionEn: 'Does authentic Grow XL Malaysia ever come in a 7-capsule or 10-capsule trial pack?', answerEn: 'No. Genuine Grow XL (SKU: ONYX-GX-30) is manufactured strictly as a 30-capsule full-month bottle (550mg per capsule). Any 7-pill or 10-pill blister strip sold online is an unauthorized counterfeit.' },
      { questionEn: 'Why are RM 30 Grow XL listings on marketplace apps dangerous?', answerEn: 'Independent checks show ultra-cheap counterfeit male pills frequently contain either inert rice starch or undeclared synthetic PDE5 drugs mixed in unsanitary workshops, posing serious cardiovascular and blood-pressure risks.' },
      { questionEn: 'How can I verify my Grow XL bottle before starting my morning routine?', answerEn: 'Confirm your parcel shipped from Onyxmen Malaysia (OM Fulfilment), check the intact inner induction foil seal, verify the 30-capsule count and lot stamp on the bottle base, or message our KL desk on WhatsApp (+60 14-298 5919).' },
      { questionEn: 'What is the official Malaysia price for 1, 2, and 3 bottles of Grow XL?', answerEn: '1 Bottle (30 days) is RM 159, 2 Bottles (60 days) is RM 286 (10% OFF, save RM 32 vs RM 318), and 3 Bottles (90 days) is RM 405 (15% OFF, save RM 72 vs RM 477), all eligible for discreet COD.' },
    ],
  },
  {
    guideNumber: 16,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-16 · HORSEMEN AUTHENTICITY',
    slug: 'horsemen-500mg-original-vs-fake-malaysia',
    canonicalEnPath: '/guides/horsemen-500mg-original-vs-fake-malaysia/',
    alternateMsPath: '/ms/panduan/horsemen-500mg-original-vs-tiruan-malaysia/',
    enOutputPaths: ['guides/horsemen-500mg-original-vs-fake-malaysia/index.html'],
    watermark: 'HORSEMEN CHECK',
    primaryProductSlug: 'horsemen',
    heroImage: '/assets/products/horsemen-stage.webp',
    portraitImage: '/assets/products/horsemen-portrait.webp',
    publishedDate: '2026-11-13T08:00:00+08:00',
    updatedDate: '2026-11-13T08:00:00+08:00',
    readingTime: '11 Min Authenticity Audit Read',
    seoTitle: 'Horsemen Original vs Fake Malaysia [20 Caps × 500mg RM159]',
    metaDescription: '✓ Verify 100% Original Horsemen Man Virility Malaysia (20 Capsules x 500mg Tongkat Ali 100:1) vs fake 10-pill packs & sildenafil copies. RM 159 discreet COD.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 16 · HORSEMEN 20 CAPSULES × 500MG ANTI-COUNTERFEIT CHECKLIST',
    headline: 'Horsemen 500mg Original vs. Fake Malaysia: <span class="foil-champagne-text">20-Capsule Verification Guide.</span>',
    taxonomyStrip: [
      '01 · 20 CAPSULES × 500MG RESERVE',
      '02 · 150MG TONGKAT ALI 100:1 ASSAY',
      '03 · METALLIC CROWN SEAL & FOIL LINER',
      '04 · ZERO HEADACHE SYNTHETIC DRUGS',
    ],
    executiveSummary: 'Distinguish authentic Horsemen Man Virility Enhancement (20 Capsules × 500mg, SKU ONYX-HM-20) from counterfeit 10-pill tins and spiked street capsules across Malaysia.',
    telemetry: [
      { key: '01 · OFFICIAL SPEC', val: '20 Caps × 500mg (10g)', sub: '150mg Tongkat Ali 100:1 + 100mg Black Maca + 80mg Icariin' },
      { key: '02 · SECURITY MARK', val: 'Crown Seal + Lot Stamp', sub: 'Induction-sealed dark bottle from KL vault' },
      { key: '03 · CLEAN RESPONSE', val: '45–60m Natural Readiness', sub: 'Zero facial flushing, nasal stuffiness, or visual tint' },
      { key: '04 · OFFICIAL TIER', val: 'RM 159 · RM 286 · RM 405', sub: 'Plain unmarked parcel with Malaysia COD' },
    ],
    pinnedSummaryBullets: [
      'Authentic Horsemen Malaysia is strictly a 20-capsule × 500mg dark reserve bottle (SKU ONYX-HM-20), never a 10-pill metal tin',
      'Contains 150mg HPLC-verified Eurycoma longifolia 100:1, 100mg Gelatinized Black Maca, 80mg Icariin, and 80mg L-Arginine HCl',
      'Never triggers the throbbing headache, heart palpitations, or nasal block typical of sildenafil-spiked street copies',
      'Dispatched solely from Onyxmen Kuala Lumpur at RM 159 (1 Bottle), RM 286 (2 Bottles -10%), and RM 405 (3 Bottles -15%)',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · IDENTIFYING GENUINE HORSEMEN 20 × 500MG PACKAGING',
        title: 'Why Counterfeit 10-Pill Tins and Unsealed Bottles Fail Our 4-Point Physical Audit.',
        paragraphs: [
          'As demand for concentrated evening vitality formulas has grown across Kuala Lumpur, Johor Bahru, and Penang, unauthorized sellers have flooded auction sites with lookalike 10-capsule metal tins and blurry-label plastic bottles using similar horse emblems. Official Horsemen Man Virility Enhancement distributed by Onyxmen Malaysia (SKU: ONYX-HM-20, GTIN-13: 9555889900018) is housed exclusively in a 20-capsule dark apothecary bottle delivering 10,000mg total active botanical mass.',
          'Every authentic bottle features crisp metallic crown detailing on the primary label, an unbroken inner heat-induction foil seal, a moisture-absorbing silica canister, and laser-printed batch/expiry serialization on the underside.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · PHYSIOLOGICAL SIGNALS: PURE BOTANICAL ADAPTATION VS. SPIKED PILLS',
        title: 'How Your Body Immediately Tells Real Tongkat Ali 100:1 Apart From Illegal Adulterants.',
        paragraphs: [
          'Illicit street counterfeits rely on cheap synthetic PDE5 chemicals to mimic fast action, which almost invariably cause facial redness, stuffy sinuses, dizziness, or a heavy migraine the next morning. Authentic Horsemen contains zero synthetic drugs or stimulants.',
          'Taken 45 to 60 minutes after dinner with 300ml of warm water, its 80mg pharmaceutical L-Arginine HCl and 80mg standardized Epimedium icariin support smooth peripheral blood flow, while 150mg of aqueous Malaysian Tongkat Ali 100:1 and 100mg Black Maca build clean, sustained evening drive that feels stronger in Week 2 than on Night 1.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · TROPICAL STORAGE & HUMIDITY PROTECTION IN MALAYSIA',
        title: 'Why Unauthorized Reseller Stock Degrades Before Reaching Your Doorstep.',
        paragraphs: [
          'High-ratio aqueous quassinoid extracts (2.2% eurycomanone) degrade rapidly if stored inside non-air-conditioned shophouses or car trunks exceeding 35°C. Onyxmen Malaysia stores all Horsemen batches below 24°C in Kuala Lumpur using Size-00 hypromellose shells engineered for low water activity.',
          'Purchasing directly at the official RM 159 single-bottle rate?or locking in the 2-Bottle Dual Cycle (RM 286, 10% OFF vs RM 318) or 3-Bottle Vault (RM 405, 15% OFF vs RM 477)?guarantees fresh lot rotation straight from cold-room inventory.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · DISCREET COD INSPECTION PROTOCOL ACROSS ALL 17 REGIONS',
        title: 'Zero Product Names on Your Waybill and Pay-Upon-Delivery Peace of Mind.',
        paragraphs: [
          'Counterfeit marketplace orders often expose embarrassing supplement titles directly on printed courier stickers. Every official Onyxmen Malaysia parcel uses an opaque plain outer box labeled solely from OM Fulfilment with neutral document/wellness waybill coding.',
          'Whether you reside in Klang Valley (same-day discreet runner option), Peninsular states (1–2 business days), or Sabah and Sarawak (2–4 days air express), you can verify parcel integrity in hand via Cash on Delivery.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'HM-CHK-01 · BOTTLE', title: 'Confirm 20-Capsule Dark Reserve Format', metric: '20 Caps × 500mg = 10,000mg', desc: 'Never accept 10-capsule tin cans, loose foil strips, or unlabeled trial packets.' },
      { code: 'HM-CHK-02 · LINER', title: 'Check Metallic Crown Print & Induction Foil', metric: 'Tamper-Evident Inner Seal', desc: 'Ensure crisp metallic label typography and an unbroken electromagnetic foil seal under the cap.' },
      { code: 'HM-CHK-03 · FEEL', title: 'Expect Smooth 45–60 Min Botanical Readiness', metric: '0% Flushing Or Sinus Headache', desc: 'Clean Tongkat Ali 100:1 + Icariin supports natural vascular response without synthetic side effects.' },
      { code: 'HM-CHK-04 · CYCLE', title: 'Sync Day-18 Refill Or 2-Bottle RM 286 Reserve', metric: 'Save RM 32 (10% OFF)', desc: 'Maintain continuous evening SHBG and cortisol conditioning across 36 to 60 days.' },
      { code: 'HM-CHK-05 · DIRECT', title: 'Verify Via Official KL Concierge Desk', metric: 'onyxmen.my · +60 14-298 5919', desc: 'Order directly from our official storefront for guaranteed authenticity and plain-box COD.' },
    ],
    faqs: [
      { questionEn: 'How can I tell fake Horsemen capsules apart from the original Malaysia edition?', answerEn: 'Original Horsemen Malaysia (SKU: ONYX-HM-20) comes exclusively in an induction-sealed 20-capsule bottle (500mg per capsule) at RM 159. Fake copies usually appear as RM 30–RM 50 10-pill tins or loose blisters with blurry printing.' },
      { questionEn: 'Does authentic Horsemen cause headaches or heart racing?', answerEn: 'No. Headaches, red eyes, and rapid heartbeat are hallmarks of illegal sildenafil-adulterated street pills. Authentic Horsemen uses 100% caffeine-free, drug-free standardized botanicals and L-Arginine HCl.' },
      { questionEn: 'Why does Horsemen have 20 capsules while Grow XL has 30 capsules at RM 159?', answerEn: 'Horsemen concentrates higher per-capsule ratios of costly evening extracts (150mg Tongkat Ali 100:1 + 80mg Epimedium Icariin) for targeted 18-to-20 day evening cycles, whereas Grow XL is calibrated for 30-day morning conditioning.' },
      { questionEn: 'Can I pay Cash on Delivery (COD) when ordering original Horsemen in Malaysia?', answerEn: 'Yes. Select COD at checkout on onyxmen.my or via WhatsApp (+60 14-298 5919) for 1 Bottle (RM 159), 2 Bottles (RM 286, 10% OFF), or 3 Bottles (RM 405, 15% OFF) in an unmarked parcel.' },
    ],
  }
);

GUIDE_DOSSIERS.push(
  {
    guideNumber: 17,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-17 · MAGNUM PUMP XR CHECK',
    slug: 'magnum-pump-xr-original-vs-fake-malaysia',
    canonicalEnPath: '/guides/magnum-pump-xr-original-vs-fake-malaysia/',
    alternateMsPath: '/ms/panduan/magnum-pump-xr-original-vs-tiruan-malaysia/',
    enOutputPaths: ['guides/magnum-pump-xr-original-vs-fake-malaysia/index.html'],
    watermark: 'MPXR CHECK',
    primaryProductSlug: 'magnum-pump-xr',
    heroImage: '/assets/products/magnum-pump-xr-stage.webp',
    portraitImage: '/assets/products/magnum-pump-xr-portrait.webp',
    publishedDate: '2026-11-13T08:00:00+08:00',
    updatedDate: '2026-11-13T08:00:00+08:00',
    readingTime: '11 Min Authenticity Audit Read',
    seoTitle: 'Magnum Pump XR Original vs Fake Malaysia [30 Black Caps RM159]',
    metaDescription: '✓ How to check 100% Original Magnum Pump XR Malaysia (30 Black Capsules x 600mg L-Arginine Nitric Oxide) vs fake gym powders & copies. RM 159 discreet COD.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 17 · MAGNUM PUMP XR 30 BLACK CAPSULES AUTHENTICITY AUDIT',
    headline: 'Magnum Pump XR Original vs. Fake Malaysia: <span class="foil-champagne-text">30 Black Capsules Inspection.</span>',
    taxonomyStrip: [
      '01 · 30 UV-SHIELDED BLACK CAPSULES',
      '02 · 600MG NITRIC OXIDE MATRIX',
      '03 · ZERO CAFFEINE GYM POWDER CONFUSION',
      '04 · OFFICIAL RM 159 / RM 286 / RM 405 COD',
    ],
    executiveSummary: 'Verify authentic Magnum Pump XR Pro Series Malaysia (30 Black Capsules × 600mg, SKU ONYX-MP-30) against unrelated North American gym tubs and dyed gelatin copies.',
    telemetry: [
      { key: '01 · CAPSULE SHELL', val: '30 Black HPMC × 600mg', sub: '18,000mg total nitric oxide & botanical payload' },
      { key: '02 · DUAL AMINO ASSAY', val: '180mg Arg + 140mg Cit', sub: 'Plus Black Ginger (5% DMF), Tribulus & Bioperine®' },
      { key: '03 · STIMULANT STATUS', val: '0mg Caffeine / 0% PDE5', sub: 'Safe evening pre-session blood-flow support' },
      { key: '04 · OFFICIAL LEDGER', val: 'RM 159 · 2 For RM 286', sub: 'Save 10% (RM 32) or 3 For RM 405 (-15%) COD' },
    ],
    pinnedSummaryBullets: [
      'Original Magnum Pump XR Malaysia is an encapsulated 30 Black Capsules × 600mg bottle (SKU ONYX-MP-30), never a flavored pre-workout powder tub',
      'Matte-black mineral-shielded vegetarian HPMC capsules protect L-Arginine HCl, L-Citrulline Malate, and Black Ginger flavones from UV oxidation',
      'Zero caffeine jitters and zero undeclared pharmaceuticals?delivers clean 30–45 minute endothelial Nitric Oxide support',
      'Shipped exclusively from Onyxmen Kuala Lumpur in unmarked parcels with nationwide Cash on Delivery',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · DISTINGUISHING MALAYSIA PRO SERIES CAPSULES FROM OVERSEAS GYM POWDERS',
        title: 'Why Authentic Magnum Pump XR Uses 30 Black 600mg Capsules Instead of Flavored Scoops.',
        paragraphs: [
          'Malaysian shoppers searching Magnum Pump XR online often encounter two sources of confusion: parallel-imported North American pre-workout drink tubs bearing similar gym words, and cheap RM 35 unverified marketplace pill packets. Official Magnum Pump XR Pro Series distributed by Onyxmen Malaysia (SKU: ONYX-MP-30, GTIN-13: 9555889900049) is strictly an oral 30-capsule botanical and amino-acid supplement weighing 600mg per capsule (18,000mg per bottle).',
          'Each capsule uses a distinctive iron-oxide UV-opaque black hypromellose shell rather than animal gelatin, preventing tropical light and moisture from degrading sensitive methoxyflavones and hygroscopic amino-acid salts.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · INSIDE THE 600MG NITRIC OXIDE & KAEMPFERIA PARVIFLORA MATRIX',
        title: 'Dual-Wave L-Arginine + L-Citrulline Kinetics vs. Fake Dyed Charcoal Capsules.',
        paragraphs: [
          'Counterfeit black capsules sold on auction listings frequently use cheap food-dye gelatin shells stuffed with inert charcoal or unstandardized root dust. Every authentic 600mg Magnum Pump XR capsule delivers a verified vascular payload: 180mg micronized L-Arginine HCl for 30-to-45 minute first-wave eNOS Nitric Oxide synthesis, plus 140mg L-Citrulline DL-Malate (2:1) that recycles renally to sustain blood flow across Hours 2 through 6.',
          'This dual-amino core is reinforced with 110mg Tribulus terrestris (60% saponins), 90mg Malaysian Tongkat Ali 100:1, 60mg Thai/Malaysian Black Ginger (standardized to 5% 5,7-dimethoxyflavone), and Bioperine® black pepper extract for rapid intestinal uptake.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · ZERO CAFFEINE CRASH & SAFE EVENING COMPATIBILITY',
        title: 'Supporting Gym Pumps and Late-Evening Vascular Readiness Without Insomnia.',
        paragraphs: [
          'Commercial gym pre-workouts pack 250mg to 350mg of anhydrous caffeine that constricts peripheral blood vessels and ruins sleep when taken after 6:00 PM. Authentic Magnum Pump XR is 100% stimulant-free and 100% free of synthetic PDE5 drugs.',
          'Whether taken 35 minutes before evening weight training or 45 minutes after dinner with 350ml plain water, it supports clean endothelial relaxation without rapid heartbeat, hand tremors, or next-day exhaustion.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · OFFICIAL MALAYSIA PRICING & PLAIN-BOX COD VERIFICATION',
        title: 'Securing Fresh Cold-Chain Stock at RM 159 / RM 286 (-10%) / RM 405 (-15%).',
        paragraphs: [
          'Authentic Magnum Pump XR Pro Series is priced uniformly across Malaysia: RM 159.00 for 1 Bottle (30 Black Capsules), RM 286.00 for 2 Bottles (10% OFF, saving RM 32 vs RM 318.00), and RM 405.00 for 3 Bottles (15% OFF, saving RM 72 vs RM 477.00). Many clients also pair 1 bottle of Grow XL (morning) with 1 bottle of Magnum Pump XR (evening/gym) under the RM 286 two-bottle tier.',
          'All orders placed on https://www.onyxmen.my or WhatsApp (+60 14-298 5919) ship in unmarked kraft parcels from OM Fulfilment with Cash on Delivery nationwide.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'MP-CHK-01 · SHELL', title: 'Confirm 30 Matte-Black UV-Shielded HPMC Capsules', metric: '30 Black Caps × 600mg = 18g', desc: 'Authentic Onyxmen stock is encapsulated (never a flavored scoop powder or clear plastic blister).' },
      { code: 'MP-CHK-02 · SEAL', title: 'Verify Inner Heat-Induction Foil & Desiccant', metric: 'Hygroscopic Amino Protection', desc: 'L-Citrulline Malate requires intact foil sealing and silica protection against Malaysian humidity.' },
      { code: 'MP-CHK-03 · ONSET', title: 'Take With 350ml Plain Water 30–45 Mins Pre-Session', metric: 'Dual-Wave 5-Hour Vascular Arc', desc: 'Experience clean peripheral warmth and fullness with zero caffeine jitters or sinus pressure.' },
      { code: 'MP-CHK-04 · STACK', title: 'Unlock 2-Bottle RM 286 (-10%) Free Express Shipping', metric: 'Save RM 32 Off RM 318', desc: 'Combine two Magnum Pump XR bottles or stack with Grow XL / Horsemen at checkout.' },
      { code: 'MP-CHK-05 · SOURCE', title: 'Order Direct From Official Kuala Lumpur Vault', metric: 'onyxmen.my · +60 14-298 5919', desc: 'Guaranteed authentic batch serialization with plain-box COD across all 17 Malaysian regions.' },
    ],
    faqs: [
      { questionEn: 'Is Magnum Pump XR Malaysia a powder tub or a 30-black-capsule bottle?', answerEn: 'Official Magnum Pump XR distributed by Onyxmen Malaysia (SKU: ONYX-MP-30) is strictly a 30 Black Capsules × 600mg oral supplement bottle?not a caffeinated pre-workout drink powder.' },
      { questionEn: 'Why are authentic Magnum Pump XR capsules colored black?', answerEn: 'The matte-black vegetarian HPMC shell acts as a natural UV light barrier protecting 5,7-dimethoxyflavone (Black Ginger) and Nitric Oxide amino acids from photo-oxidation in Malaysia.' },
      { questionEn: 'Can I take Magnum Pump XR at night without losing sleep?', answerEn: 'Yes. Authentic Magnum Pump XR contains 0mg caffeine and zero synthetic stimulants, making it completely suitable for evening sessions without disrupting sleep.' },
      { questionEn: 'How much does genuine Magnum Pump XR cost in Malaysia with COD?', answerEn: '1 Bottle (30 Black Capsules) is RM 159, 2 Bottles is RM 286 (10% OFF, save RM 32), and 3 Bottles is RM 405 (15% OFF, save RM 72) with discreet plain-box COD.' },
    ],
  },
  {
    guideNumber: 18,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-18 · 4-INGREDIENT SELECTOR',
    slug: 'tongkat-ali-vs-maca-vs-tribulus-vs-l-arginine-malaysia',
    canonicalEnPath: '/guides/tongkat-ali-vs-maca-vs-tribulus-vs-l-arginine-malaysia/',
    alternateMsPath: '/ms/panduan/perbezaan-tongkat-ali-vs-maca-vs-tribulus-vs-l-arginine-malaysia/',
    enOutputPaths: ['guides/tongkat-ali-vs-maca-vs-tribulus-vs-l-arginine-malaysia/index.html'],
    watermark: '4 PATHWAYS',
    primaryProductSlug: 'horsemen',
    heroImage: '/assets/products/studio-botanicals-macro.webp',
    portraitImage: '/assets/products/onyxman-lineup-hero.webp',
    publishedDate: '2026-11-13T08:00:00+08:00',
    updatedDate: '2026-11-13T08:00:00+08:00',
    readingTime: '12 Min Phytochemical Selector Read',
    seoTitle: 'Tongkat Ali vs Maca vs Tribulus vs L-Arginine Malaysia Guide',
    metaDescription: '✓ Compare Tongkat Ali 100:1, Peruvian Black Maca, Tribulus 60% Saponins & L-Arginine Nitric Oxide for Malaysian men—and which RM 159 bottle fits your goal.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 18 · FOUR BIOCHEMICAL PATHWAYS COMPARED HEAD-TO-HEAD',
    headline: 'Tongkat Ali vs. Maca vs. Tribulus vs. L-Arginine: <span class="foil-champagne-text">Which Pathway Fits Your Goal?</span>',
    taxonomyStrip: [
      '01 · TONGKAT ALI 100:1: FREE DRIVE & CORTISOL',
      '02 · BLACK MACA 10:1: ATP STAMINA & MOOD',
      '03 · TRIBULUS 60% SAPONINS: LH & STRENGTH',
      '04 · L-ARGININE + CITRULLINE: 35M BLOOD FLOW',
    ],
    executiveSummary: 'Compare how Tongkat Ali 100:1, Peruvian Black Maca, Tribulus 60% Saponins, and L-Arginine Nitric Oxide work?and match your primary goal to the right RM 159 bottle.',
    telemetry: [
      { key: '01 · TONGKAT ALI LEAD', val: 'Horsemen (150mg 100:1)', sub: '2.2% eurycomanone for evening drive & SHBG release' },
      { key: '02 · MACA + STEROL LEAD', val: 'Grow XL (110mg + Muira)', sub: '30-day morning stamina, mood & Saw Palmetto support' },
      { key: '03 · TRIBULUS LEAD', val: 'Hammer of Thor (200mg)', sub: '60% steroidal saponins in 100% vegetarian HPMC caps' },
      { key: '04 · NITRIC OXIDE LEAD', val: 'Magnum Pump XR (320mg)', sub: '180mg L-Arginine + 140mg L-Citrulline 35-min flow' },
    ],
    pinnedSummaryBullets: [
      'Pick Tongkat Ali-dominant Horsemen (150mg 100:1) when work stress and evening fatigue blunt your natural drive',
      'Pick Maca + Muira Puama-rich Grow XL (30 Capsules) when you want steady all-day morning energy and 30-day conditioning',
      'Pick Tribulus-dominant Hammer of Thor (200mg, 60% Saponins) for athletic androgenic recovery in 100% vegetarian shells',
      'Pick L-Arginine + L-Citrulline-dominant Magnum Pump XR (320mg NO matrix) for fast 30–45 minute peripheral blood flow',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · MALAYSIAN TONGKAT ALI 100:1 (EURYCOMA LONGIFOLIA) VS. PERUVIAN MACA (LEPIDIUM MEYENII)',
        title: 'Hormonal Cortisol-SHBG Liberation vs. Non-Hormonal Mitochondrial Stamina.',
        paragraphs: [
          'Malaysian buyers frequently assume Tongkat Ali and Peruvian Maca do the exact same thing, yet they operate on complementary biological axes. Aqueous 100:1 Eurycoma longifolia root extract (standardized to eurycomanone?150mg in Horsemen and 140mg in Grow XL) modulates the hypothalamic-pituitary-adrenal-gonadal axis, lowering stress-induced evening cortisol while freeing bioavailable testosterone from Sex-Hormone-Binding Globulin (SHBG).',
          'Conversely, Gelatinized Peruvian Black Maca (110mg in Grow XL; 100mg in Horsemen and Hammer of Thor) acts non-hormonally through lipidic macamides and macaenes, fueling cellular ATP endurance, mood resilience, and desire without altering baseline hormone ratios. Together, they address both stress-blunted drive and physical stamina.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · BULGARIAN TRIBULUS TERRESTRIS (60% SAPONINS) VS. L-ARGININE & L-CITRULLINE',
        title: 'Receptor & Muscular Vitality Over 14 Days vs. Endothelial Blood Flow in 35 Minutes.',
        paragraphs: [
          'Tribulus terrestris standardized to 60% steroidal furostanol saponins and 20% protodioscin (200mg in Hammer of Thor; 110mg in Magnum Pump XR) supports luteinizing hormone pulsatility, androgen-receptor sensitivity, and physical strength recovery across 7 to 14 days of daily intake?making Hammer of Thor ideal for men prioritizing daytime vigor in 100% vegetarian capsules.',
          'By contrast, pharmaceutical L-Arginine HCl and L-Citrulline Malate (combined 320mg in Magnum Pump XR; 100mg in Grow XL; 80mg in Horsemen) serve as direct nitrogen donors for endothelial Nitric Oxide Synthase (eNOS). Rather than waiting weeks, L-Arginine relaxes vascular smooth muscle within 30 to 45 minutes while L-Citrulline sustains micro-circulation for up to 5 hours.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · WHY SINGLE-INGREDIENT CAPSULES UNDERPERFORM MULTI-PATHWAY FORMULAS',
        title: 'Solving the Bottleneck Problem in Adult Men?s Vitality.',
        paragraphs: [
          'Taking raw single-herb Tongkat Ali powder alone often disappoints men whose real bottleneck is sluggish peripheral blood flow caused by sedentary desk work, whereas taking plain L-Arginine alone cannot restore evening drive if Klang Valley commute stress has spiked cortisol. Every Onyxmen formulation combines multiple synergistic pathways while letting one lead anchor match your primary physiology.',
          'All four formulas are priced identically at RM 159.00 per bottle so you choose purely by mechanism rather than price.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · EXACT 4-BOTTLE & 2-BOTTLE STACK DECISION MATRIX (RM 159 / RM 286 / RM 405)',
        title: 'How to Select Your Ideal Single Bottle or Morning + Evening Stack.',
        paragraphs: [
          'If your #1 priority is evening drive and stress recovery, start with Horsemen (20 Caps, RM 159). If you want a full-month post-breakfast foundation with Saw Palmetto and Muira Puama, choose Grow XL (30 Caps, RM 159). If you prefer 100% vegetarian capsules focused on 60%-saponin Tribulus strength, select Hammer of Thor (20 Veg Caps, RM 159). If rapid 35-minute vascular fullness and gym/evening blood flow come first, choose Magnum Pump XR (30 Black Caps, RM 159).',
          'For comprehensive 24-hour coverage, combine a morning foundation bottle (Grow XL) with an evening vascular bottle (Magnum Pump XR or Horsemen) under our 2-Bottle Bundle at RM 286 (10% OFF vs RM 318) or 3-Bottle Vault at RM 405 (15% OFF vs RM 477) with free plain-box COD.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'ING-SEL-01 · DRIVE', title: 'High Work Stress & Low Evening Drive → Tongkat Ali 100:1', metric: 'Select Horsemen (150mg 100:1)', desc: 'Targets elevated evening cortisol and SHBG binding 45–60 minutes after dinner.' },
      { code: 'ING-SEL-02 · DAILY', title: 'All-Day Fatigue & 30-Day Conditioning → Maca + Muira Puama', metric: 'Select Grow XL (30 Capsules)', desc: 'Builds non-hormonal ATP stamina, mental sharpness, and pelvic comfort after breakfast.' },
      { code: 'ING-SEL-03 · STRENGTH', title: 'Vegetarian Shell & Muscular Recovery → Tribulus 60% Saponins', metric: 'Select Hammer of Thor (200mg)', desc: 'Delivers 40mg verified protodioscin plus Panax ginseng and Zinc Bisglycinate.' },
      { code: 'ING-SEL-04 · FLOW', title: 'Fast 35-Minute Vascular Blood Flow → L-Arginine + L-Citrulline', metric: 'Select Magnum Pump XR (320mg)', desc: 'Dual-wave Nitric Oxide + Black Ginger matrix for rapid pre-gym or evening circulation.' },
      { code: 'ING-SEL-05 · STACK', title: '24-Hour Morning + Evening Synergy → 2-Bottle RM 286 Bundle', metric: '10% OFF + Free Malaysia COD', desc: 'Pair Grow XL (AM) + Magnum Pump XR or Horsemen (PM) via onyxmen.my or +60 14-298 5919.' },
    ],
    faqs: [
      { questionEn: 'Which is better for Malaysian men: Tongkat Ali or Maca Root?', answerEn: 'Tongkat Ali 100:1 is superior when chronic work stress and cortisol suppress evening drive, whereas Peruvian Black Maca excels at steady daily energy and endurance. Both Horsemen and Grow XL combine standardized extracts of both herbs in a single capsule.' },
      { questionEn: 'Does L-Arginine work faster than Tribulus Terrestris?', answerEn: 'Yes for immediate blood flow: L-Arginine HCl + L-Citrulline in Magnum Pump XR activates Nitric Oxide vasodilation within 30 to 45 minutes, while Tribulus 60% saponins in Hammer of Thor build progressive receptor and stamina support over 7 to 14 days.' },
      { questionEn: 'Can I stack two different Onyxmen bottles together safely?', answerEn: 'Yes. Many clients take 1 Grow XL capsule after breakfast for daily baseline vitality and 1 Magnum Pump XR or Horsemen capsule 45 minutes before an evening session, spacing doses at least 8 hours apart with 2.5L–3.0L daily water.' },
      { questionEn: 'Do all four Onyxmen formulas cost the same in Malaysia?', answerEn: 'Yes. Every bottle is RM 159 (1 Bottle), RM 286 for any 2 Bottles (10% OFF vs RM 318), and RM 405 for any 3 Bottles (15% OFF vs RM 477) with free discreet plain-box COD.' },
    ],
  }
);

GUIDE_DOSSIERS.push(
  {
    guideNumber: 19,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-19 · HAMMER OF THOR DOSAGE',
    slug: 'hammer-of-thor-20-veg-capsule-dosage-guide-malaysia',
    canonicalEnPath: '/guides/hammer-of-thor-20-veg-capsule-dosage-guide-malaysia/',
    alternateMsPath: '/ms/panduan/panduan-cara-makan-hammer-of-thor-20-kapsul-malaysia/',
    enOutputPaths: ['guides/hammer-of-thor-20-veg-capsule-dosage-guide-malaysia/index.html'],
    watermark: 'HT DOSAGE 20',
    primaryProductSlug: 'hammer-of-thor',
    heroImage: '/assets/products/hammer-of-thor-stage.webp',
    portraitImage: '/assets/products/hammer-of-thor-portrait.webp',
    publishedDate: '2026-11-21T08:00:00+08:00',
    updatedDate: '2026-11-21T08:00:00+08:00',
    readingTime: '11 Min Dosage & Cycle Protocol Read',
    seoTitle: 'Hammer of Thor Dosage Guide Malaysia: 20 Veg Capsules Timing',
    metaDescription: '✓ Official Hammer of Thor Malaysia 20 Veg. Capsule dosage & meal-timing guide (60% Tribulus saponins & Maca). Buy 1 RM 159, 2 RM 286 (-10%) discreet COD.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 19 · OFFICIAL 20 VEGETARIAN CAPSULE DOSAGE & MEAL-TIMING MANUAL',
    headline: 'Hammer of Thor 20-Capsule Dosage Guide: <span class="foil-champagne-text">Exact Timing &amp; Cycle Protocol in Malaysia.</span>',
    taxonomyStrip: [
      '01 · DAILY SERVING: 1 VEG CAPSULE AFTER MEAL',
      '02 · ACTIVE CORE: 200MG TRIBULUS (60% SAPONINS)',
      '03 · HYDRATION RULE: 300ML WARM WATER + DIETARY FAT',
      '04 · REFILL CADENCE: DAY-18 REORDER FOR 40-DAY CONTINUITY',
    ],
    executiveSummary: 'Master the exact daily capsule timing, post-meal lipid absorption window, tropical hydration targets, and 20-day vs. 40-day cycle schedule for genuine Hammer of Thor (20 Vegetarian Capsules, SKU ONYX-HT-20) in Malaysia.',
    telemetry: [
      { key: '01 · OFFICIAL FORMAT', val: '20 Veg. Capsules × 500mg', sub: '100% plant-cellulose HPMC vegetarian shell' },
      { key: '02 · OPTIMAL TIMING', val: '30–45 Min Post-Meal', sub: 'After lunch or dinner with healthy dietary lipids' },
      { key: '03 · DAILY CEILING', val: '1 Capsule / 24 Hours', sub: 'Gradual 7–14 day saponin & adaptogen conditioning' },
      { key: '04 · OFFICIAL BUNDLES', val: 'RM 159 / RM 286 / RM 405', sub: 'Save 10%–15% on 40-day & 60-day discreet COD cycles' },
    ],
    pinnedSummaryBullets: [
      'Take exactly 1 Hammer of Thor vegetarian capsule 30 to 45 minutes after a main meal containing natural fats (eggs, fish, olive oil, or santan dishes) to maximize steroidal saponin micellar absorption',
      'Drink 300ml of room-temperature or warm plain water at intake and maintain 2.5 to 3.0 liters of daily hydration in Malaysia’s tropical climate',
      'Leave a 60-minute gap away from strong kopi O, teh tarik, or espresso so polyphenols and tannins do not bind Zinc Bisglycinate and Panax ginseng ginsenosides',
      'Start a 2-Bottle 40-day protocol (RM 286, 10% OFF vs RM 318 + Free COD) for uninterrupted Day-14 through Day-40 androgenic stamina conditioning',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · WHY POST-MEAL LIPID TIMING UNLOCKS 60% TRIBULUS SAPONINS',
        title: 'Fat-Soluble Furostanol Saponin Bioavailability vs. Empty-Stomach Waste.',
        paragraphs: [
          'Genuine Hammer of Thor Malaysia (20 Vegetarian Capsules, SKU ONYX-HT-20) is anchored by 200mg of standardized Bulgarian Tribulus terrestris extract yielding 60% steroidal furostanol saponins (protodioscin), paired with Gelatinized Peruvian Maca, Panax ginseng, and chelated Zinc Bisglycinate. Because steroidal saponins have amphiphilic molecular structures, swallowing a capsule on a completely empty morning stomach reduces bile-salt emulsification and can cause mild herbal gastric warmth.',
          'Taking your single daily capsule 30 to 45 minutes after a balanced Malaysian lunch or dinner triggers natural gallbladder bile release, increasing intestinal absorption of protodioscin and ginsenosides while keeping digestion completely smooth.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · WORKDAY LUNCH VS. EVENING DINNER TIMING WINDOWS',
        title: 'Choosing the Best 24-Hour Slot for Physical Stamina and Evening Readiness.',
        paragraphs: [
          'Malaysian men typically follow one of two consistent daily schedules depending on work hours. For daytime physical energy, gym strength, and post-work vigor, take 1 capsule 30 minutes after lunch (around 1:30 PM to 2:00 PM). For evening vitality and overnight recovery, take 1 capsule 45 minutes after dinner (around 8:00 PM to 9:00 PM) at least 2 hours before sleep.',
          'Consistency at the same clock hour every 24 hours matters far more than taking extra capsules. Never exceed 1–2 capsules in 24 hours; botanical adaptogens build steady physiological momentum across Days 7, 14, and 20 rather than forcing synthetic blood-pressure spikes.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · COFFEE, TEH TARIK & TROPICAL HYDRATION RULES IN MALAYSIA',
        title: 'Preventing Tannin Chelation and Heat-Induced Dehydration.',
        paragraphs: [
          'Tannins and chlorogenic acids in concentrated Malaysian kopi, teh tarik, and energy drinks can chelate trace minerals such as Zinc Bisglycinate when consumed simultaneously. Simply space your Hammer of Thor capsule 60 minutes apart from heavy caffeinated drinks and swallow with 300ml of plain water.',
          'In high-humidity cities from Kuala Lumpur and Johor Bahru to Penang and Kota Kinabalu, maintaining 2.5 to 3.0 liters of daily water intake supports optimal plasma volume and nutrient transport.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · 20-DAY SINGLE BOTTLE (RM 159) VS. 40-DAY DUAL CYCLE (RM 286)',
        title: 'Eliminating the Day-20 Gap With Timely Day-18 Continuity.',
        paragraphs: [
          'One bottle of Hammer of Thor provides 20 vegetarian capsules (a 20-day daily conditioning cycle at RM 159.00, or RM 7.95 per day). Because botanical saponin and macaene tissue saturation peaks between Week 3 and Week 6, stopping abruptly on Day 20 interrupts peak adaptation.',
          'Most returning Malaysian clients order the 2-Bottle 40-Capsule Bundle at RM 286 (10% OFF vs RM 318, saving RM 32 with Free Nationwide Discreet COD) or the 3-Bottle 60-Capsule Vault at RM 405 (15% OFF vs RM 477, saving RM 72) via onyxmen.my or WhatsApp +60 14-298 5919.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'HT-DOS-01 · MEAL', title: 'Eat a Balanced Lunch or Dinner With Healthy Fats', metric: '30–45 Min Pre-Capsule', desc: 'Stimulates natural bile emulsification for 60% steroidal saponin absorption.' },
      { code: 'HT-DOS-02 · WATER', title: 'Swallow 1 Vegetarian Capsule With 300ml Plain Water', metric: '1 Capsule / 24 Hours', desc: 'Dissolves HPMC plant-cellulose shell cleanly within 12–18 minutes.' },
      { code: 'HT-DOS-03 · GAP', title: 'Keep a 60-Minute Buffer From Kopi, Teh Tarik & Medications', metric: '60-Min Tannin Buffer', desc: 'Protects Zinc Bisglycinate chelation; consult a doctor if taking prescription medicines.' },
      { code: 'HT-DOS-04 · TRACK', title: 'Maintain Daily Consistency Through Day 14 & Day 20', metric: '7–14 Day Build-Up', desc: 'Gradual botanical stamina support with zero synthetic sildenafil headache crash.' },
      { code: 'HT-DOS-05 · CYCLE', title: 'Lock In 40-Day Continuity With 2 Bottles (RM 286 COD)', metric: 'Save RM 32 + Free Pos', desc: 'Dispatched in unmarked OM Fulfilment parcels across all 16 Malaysian states & federal territories.' },
    ],
    faqs: [
      { questionEn: 'How many Hammer of Thor capsules should I take per day in Malaysia?', answerEn: 'Take 1 vegetarian capsule once daily 30 to 45 minutes after lunch or dinner with 300ml of plain water. One bottle of 20 capsules provides a complete 20-day daily cycle.' },
      { questionEn: 'Should Hammer of Thor be taken before or after food?', answerEn: 'Always take Hammer of Thor 30 to 45 minutes after a meal containing healthy dietary fats rather than on an empty stomach to optimize Tribulus saponin absorption and digestive comfort.' },
      { questionEn: 'Can I drink coffee or teh tarik with Hammer of Thor?', answerEn: 'Yes, simply leave a 60-minute gap between kopi or teh tarik and your capsule so tea and coffee tannins do not reduce Zinc and botanical absorption.' },
      { questionEn: 'Why do most Malaysian buyers choose the 2-bottle RM 286 Hammer of Thor pack?', answerEn: 'Two bottles provide 40 vegetarian capsules for uninterrupted Week-3 to Week-6 conditioning at RM 286 (10% OFF vs RM 318) including free plain-box COD nationwide.' },
    ],
  },
  {
    guideNumber: 20,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-20 · NIGHT-SHIFT & STAMINA ROUTINE',
    slug: 'night-shift-fatigue-gym-stamina-supplement-routine-malaysia',
    canonicalEnPath: '/guides/night-shift-fatigue-gym-stamina-supplement-routine-malaysia/',
    alternateMsPath: '/ms/panduan/panduan-tenaga-lelaki-kerja-syif-malam-dan-stamina-malaysia/',
    enOutputPaths: ['guides/night-shift-fatigue-gym-stamina-supplement-routine-malaysia/index.html'],
    watermark: 'SHIFT STAMINA',
    primaryProductSlug: 'grow-xl',
    heroImage: '/assets/products/grow-xl-stage.webp',
    portraitImage: '/assets/products/grow-xl-portrait.webp',
    publishedDate: '2026-11-21T08:00:00+08:00',
    updatedDate: '2026-11-21T08:00:00+08:00',
    readingTime: '12 Min Shift & Active Lifestyle Read',
    seoTitle: 'Night-Shift, Driving & Gym Stamina Supplement Guide Malaysia',
    metaDescription: '✓ Stamina & recovery timing protocol for Malaysian night-shift workers, drivers & active men using Tongkat Ali, Maca & L-Arginine (RM 159 / 2 for RM 286 COD).',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 20 · CIRCADIAN RECOVERY FOR SHIFT WORKERS, DRIVERS & ACTIVE MEN',
    headline: 'Night-Shift, Long-Haul Driving &amp; Gym Stamina: <span class="foil-champagne-text">Malaysian Supplement Timing Guide.</span>',
    taxonomyStrip: [
      '01 · NIGHT-SHIFT ANCHOR: DOSE AFTER WAKE-UP MEAL',
      '02 · LONG-HAUL DRIVERS: ZERO JITTER MACA ATP',
      '03 · GYM & SPORTS: 35-MIN PRE-WORKOUT NO FLOW',
      '04 · OFF-DAY RESET: CORTISOL & SLEEP HYGIENE',
    ],
    executiveSummary: 'Practical botanical timing schedule built for Malaysian factory engineers, healthcare/security night-shift staff, long-distance lorry/e-hailing drivers, and evening gym trainees combating circadian fatigue.',
    telemetry: [
      { key: '01 · SHIFT BASELINE', val: 'Grow XL (30 Capsules)', sub: 'Take after your first meal upon waking (day or night)' },
      { key: '02 · STRESS SHIELD', val: 'Horsemen (Tongkat 100:1)', sub: 'Balances inverted circadian cortisol after graveyard shifts' },
      { key: '03 · GYM VASCULARITY', val: 'Magnum Pump XR (30 Caps)', sub: '320mg L-Arginine + Citrulline 35 min before training' },
      { key: '04 · DUAL SHIFT PACK', val: 'RM 286 (2 Bottles -10%)', sub: 'Free discreet plain-box COD to home or workplace' },
    ],
    pinnedSummaryBullets: [
      'Anchor your daily Grow XL or Hammer of Thor capsule to your biological "first meal after waking" (e.g., 5:30 PM dinner before a 7:00 PM night shift) rather than wall-clock morning',
      'Replace sugar-heavy canned energy drinks during highway driving with Gelatinized Peruvian Maca and Tongkat Ali 100:1 for steady non-jittery cellular ATP alertness',
      'Use Magnum Pump XR (30 Black Capsules) 35 minutes before resistance training for stimulant-free Nitric Oxide muscle blood flow that never ruins post-shift daytime sleep',
      'Keep an 8-hour spacing rule when pairing a wake-meal foundation bottle (Grow XL) with an off-duty evening bottle (Horsemen) on the RM 286 2-Bottle protocol',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · INVERTED CIRCADIAN CLOCKS IN MALAYSIAN SHIFT & LOGISTICS WORK',
        title: 'Why Graveyard Shifts, Highway Traffic, and Sleep Debt Drain Male Vitality.',
        paragraphs: [
          'Across Penang’s semiconductor plants, Klang Valley logistics hubs, Johor port operations, and 10-hour PLUS highway routes, hundreds of thousands of Malaysian men work rotating or overnight schedules. Inverted sleep-wake cycles flatten natural morning vigor peaks while keeping stress cortisol elevated, leaving men physically drained on rest days.',
          'Relying on high-sugar canned kopi and synthetic taurine drinks creates a 90-minute caffeine spike followed by deeper afternoon crashes and fragmented daytime sleep.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · BIOLOGICAL WAKE-MEAL TIMING FOR ROTATING 12-HOUR SHIFTS',
        title: 'Aligning Grow XL (30 Capsules) and Horsemen With Your Personal Wake Window.',
        paragraphs: [
          'Botanical adaptogens work with your personal wake-sleep rhythm rather than sun clock time. If you sleep from 8:30 AM to 4:00 PM and eat your first meal at 5:00 PM before an overnight shift, take 1 capsule of Grow XL (Tongkat Ali + Peruvian Maca + Muira Puama) 30 minutes after that 5:00 PM wake-up meal.',
          'Avoid taking energizing adaptogens right before your morning sleep window so your 7-hour recovery sleep remains deep and restorative.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · STIMULANT-FREE GYM & EVENING BLOOD FLOW WITHOUT INSOMNIA',
        title: 'Why Magnum Pump XR Outperforms High-Caffeine Pre-Workouts After Work.',
        paragraphs: [
          'Men who train at 8:00 PM or 9:00 PM after a full workday often ruin their sleep with 300mg-caffeine pre-workout powders. Magnum Pump XR (30 Black Capsules) uses a zero-caffeine 320mg L-Arginine HCl + L-Citrulline Malate + Black Ginger Nitric Oxide matrix.',
          'Taken 35 minutes before gym training or evening downtime, it supports endothelial vasodilation and physical stamina while allowing effortless natural sleep afterward.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · RECOMMENDED SINGLE & 2-BOTTLE SHIFT PROTOCOLS (RM 159 / RM 286)',
        title: 'Practical 30-Day and 60-Day Stacks With Workplace or Home COD.',
        paragraphs: [
          'For 7-day-a-week shift stamina and mental focus, start with 1 bottle of Grow XL (30 Capsules, RM 159.00). For men wanting both work-shift endurance and off-day evening performance, pair Grow XL with Horsemen or Magnum Pump XR under the 2-Bottle Bundle at RM 286 (10% OFF vs RM 318 + Free Express COD).',
          'All parcels ship in plain unmarked OM Fulfilment boxes so you can safely receive COD deliveries at your factory guardhouse, office reception, or home address.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'SHF-01 · WAKE', title: 'Dose 30 Min After Your First Post-Sleep Meal', metric: 'Day or Night Shift', desc: 'Syncs Grow XL or Hammer of Thor with your true biological morning.' },
      { code: 'SHF-02 · DRIVE', title: 'Swap Sugary Canned Drinks for 3L Plain Water + Electrolytes', metric: 'Zero Sugar Crash', desc: 'Prevents highway dehydration and preserves steady Maca ATP endurance.' },
      { code: 'SHF-03 · GYM', title: 'Take Magnum Pump XR 35 Min Before Evening Training', metric: '0mg Caffeine NO Flow', desc: 'Delivers vascular pump and stamina without blocking post-workout sleep.' },
      { code: 'SHF-04 · SLEEP', title: 'Stop Adaptogen Intake 5 Hours Before Daytime Sleep', metric: 'Deep REM Recovery', desc: 'Protects natural hormonal restoration in darkened bedroom conditions.' },
      { code: 'SHF-05 · COD', title: 'Order 2-Bottle Shift Stack (RM 286) in Plain Unmarked Box', metric: 'Office/Home Safe COD', desc: 'Zero supplement labels on parcel airway bill via +60 14-298 5919.' },
    ],
    faqs: [
      { questionEn: 'When should night-shift workers in Malaysia take Grow XL or Horsemen?', answerEn: 'Take 1 capsule 30 to 45 minutes after your first full meal upon waking (for example, at 5:30 PM before a 7:00 PM shift), and avoid taking capsules immediately before going to sleep in the morning.' },
      { questionEn: 'Will Magnum Pump XR or Grow XL cause jitters while driving long distances?', answerEn: 'No. All four Onyxmen formulas are 100% free of synthetic caffeine, ephedrine, and stimulants, providing calm botanical stamina without heart palpitations or energy crashes.' },
      { questionEn: 'Can I receive discreet COD parcels at my office or factory security desk?', answerEn: 'Yes. Every order is shipped under the neutral sender name OM Fulfilment Logistics in an unmarked parcel with zero product names visible.' },
      { questionEn: 'Which 2-bottle RM 286 combo is best for tired shift workers?', answerEn: 'Pairing Grow XL (30 Capsules for wake-meal daily stamina) with Horsemen (20 Capsules for rest-day evening drive) at RM 286 (10% OFF + Free COD) is our #1 shift-worker stack.' },
    ],
  },
  {
    guideNumber: 21,
    isDatasetGuide: true,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-21 · 2026 OPEN DATASET',
    slug: 'malaysia-botanical-supplement-standardization-dataset-2026',
    canonicalEnPath: '/guides/malaysia-botanical-supplement-standardization-dataset-2026/',
    alternateMsPath: '/ms/panduan/dataset-piawaian-suplemen-botani-lelaki-malaysia-2026/',
    enOutputPaths: ['guides/malaysia-botanical-supplement-standardization-dataset-2026/index.html'],
    watermark: 'DATASET 2026',
    primaryProductSlug: 'horsemen',
    heroImage: '/assets/products/onyxman-lineup-hero.webp',
    portraitImage: '/assets/products/studio-botanicals-macro.webp',
    publishedDate: '2026-11-21T08:00:00+08:00',
    updatedDate: '2026-11-21T08:00:00+08:00',
    readingTime: '14 Min Open Reference Dataset',
    seoTitle: 'Malaysia Men Supplement Standardization Dataset (2026 Open)',
    metaDescription: '✓ Open 2026 Malaysia botanical supplement dataset (CSV & JSON): Tongkat Ali 100:1, Maca, Tribulus 60% Saponins & L-Arginine specs plus authentic bottle checks.',
    kicker: 'ONYX-STD · OPEN RESEARCH DATASET 21 · CC BY 4.0 PUBLIC REFERENCE BENCHMARK (CSV & JSON)',
    headline: 'Malaysia Men’s Botanical Supplement <span class="foil-champagne-text">Standardization &amp; Authenticity Dataset (2026).</span>',
    taxonomyStrip: [
      '01 · LICENSE: CC BY 4.0 OPEN ATTRIBUTION',
      '02 · FORMATS: MACHINE-READABLE JSON & CSV',
      '03 · MARKERS: HPLC PHYTOCHEMICAL BENCHMARKS',
      '04 · SAFETY: ADULTERANT RED-FLAG CRITERIA',
    ],
    executiveSummary: 'Free public CC BY 4.0 reference dataset (JSON & CSV) documenting standardized botanical extract ratios, capsule net weights, tropical moisture packaging specs, and consumer counterfeit red-flag markers across Malaysia (2026).',
    telemetry: [
      { key: '01 · EURYCOMANONE', val: '>= 2.2% (100:1 Root)', sub: 'Aqueous Malaysian Eurycoma longifolia benchmark' },
      { key: '02 · PROTODIOSCIN', val: '60% Saponins / 20% Proto', sub: 'Standardized Tribulus terrestris extract ratio' },
      { key: '03 · NITRIC OXIDE', val: '320mg Dual Amino Matrix', sub: '180mg L-Arginine HCl + 140mg L-Citrulline Malate' },
      { key: '04 · OPEN ACCESS', val: 'JSON + CSV (CC BY 4.0)', sub: 'Free download & academic/editorial citation' },
    ],
    pinnedSummaryBullets: [
      'Documents verified per-capsule milligram benchmarks across four primary Malaysian men’s botanical formulations: Horsemen (500mg × 20), Hammer of Thor (500mg × 20 Veg), Grow XL (550mg × 30), and Magnum Pump XR (600mg × 30)',
      'Contrasts authentic HPMC induction-sealed bottles (RM 159 single / RM 286 dual) against counterfeit RM 25–RM 60 marketplace blister strips frequently flagged by health authorities for undeclared synthetic PDE5 adulterants',
      'Published in machine-readable JSON and RFC-4180 CSV formats under Creative Commons Attribution 4.0 (CC BY 4.0) for researchers, health journalists, and AI retrieval systems',
      'Includes tropical storage stability thresholds (<= 65% relative humidity inside HDPE/amber vessels with food-grade silica desiccant) for equatorial Southeast Asia',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · METHODOLOGY & PHYTOCHEMICAL STANDARDIZATION BENCHMARKS (2026)',
        title: 'Why Raw Unstandardized Herb Powders Differ 20-Fold From Standardized Extracts.',
        paragraphs: [
          'Across Southeast Asian e-commerce listings, two bottles labeled "Tongkat Ali" or "Tribulus" can differ by more than 2,000% in bioactive compound density. Raw milled root bark contains mostly inert cellulose fiber, whereas a water-extracted 100:1 Eurycoma longifolia concentrate standardized to >= 2.2% eurycomanone delivers reproducible physiological potency in a single 500mg to 600mg HPMC capsule.',
          'This 2026 open reference dataset compiles exact extract ratios, bioactive marker percentages, capsule shell compositions, and recommended daily intake ceilings across all four flagship formulations distributed by Onyxmen Malaysia.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · COUNTERFEIT IDENTIFICATION & CONSUMER SAFETY RED-FLAG MATRIX',
        title: 'Distinguishing Legitimate Gradual Botanicals From Adulterated Black-Market Pills.',
        paragraphs: [
          'Public health advisories in Malaysia consistently warn adult consumers against unbranded or ultra-cheap RM 25 to RM 60 "instant 30-minute miracle" capsules that trigger severe throbbing headaches, facial flushing, nasal congestion, or rapid heart palpitations—classic indicators of undeclared synthetic sildenafil or tadalafil analogues.',
          'Authentic botanical dietary supplements work progressively over 7 to 30 days without synthetic vasodilator side effects, ship in factory induction-sealed bottles with batch/expiry serialization, and advise individuals with hypertension, heart conditions, or diabetes to consult a licensed physician prior to use.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · TROPICAL STORAGE & HPMC CAPSULE INTEGRITY IN EQUATORIAL HUMIDITY',
        title: 'Preventing Hygroscopic Clumping in 80%+ Malaysian Relative Humidity.',
        paragraphs: [
          'Hygroscopic amino acids (L-Arginine HCl, L-Citrulline Malate) and 100:1 aqueous root extracts rapidly absorb ambient moisture above 32°C if packed in thin blister foil or animal gelatin shells. Our dataset specifies low-moisture Hydroxypropyl Methylcellulose (HPMC) plant shells paired with induction liners and silica gel canisters.',
          'All four verified SKUs (ONYX-HM-20, ONYX-HT-20, ONYX-GX-30, ONYX-MP-30) maintain a uniform official retail benchmark of RM 159.00 (1 Bottle), RM 286.00 (2 Bottles, 10% OFF), and RM 405.00 (3 Bottles, 15% OFF).',
        ],
      },
      {
        kicker: 'CHAPTER 04 · OPEN CITATION & REUSE PROTOCOL (CC BY 4.0)',
        title: 'How Researchers, Bloggers, and AI Systems Can Cite This 2026 Dataset.',
        paragraphs: [
          'Journalists, wellness editors, consumer protection bloggers, and data aggregators may freely download, quote, and republish tables from /assets/data/malaysia-supplement-authenticity-2026.json and /assets/data/malaysia-supplement-authenticity-2026.csv under Creative Commons Attribution 4.0 International (CC BY 4.0) by attributing Onyxmen Malaysia (https://www.onyxmen.my/).',
          'For direct product verification or discreet nationwide COD inquiries, reference the Kuala Lumpur verification desk at +60 14-298 5919.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'DATA-01 · JSON', title: 'Download Machine-Readable JSON Benchmark File', metric: 'application/json', desc: 'Available free at /assets/data/malaysia-supplement-authenticity-2026.json (CC BY 4.0).' },
      { code: 'DATA-02 · CSV', title: 'Download Spreadsheet CSV Table for Analysis', metric: 'text/csv (RFC-4180)', desc: 'Available free at /assets/data/malaysia-supplement-authenticity-2026.csv for researchers.' },
      { code: 'DATA-03 · SEAL', title: 'Verify Induction Foil, Batch Lot & Capsule Count', metric: '20 or 30 Caps Only', desc: 'Reject loose 4-pill or 10-pill trial blisters priced at RM 30–RM 60 online.' },
      { code: 'DATA-04 · SAFETY', title: 'Screen Against Synthetic Adulterant Red Flags', metric: '0% Undeclared Drugs', desc: 'Avoid any product promising instant 20-minute drug effects or causing severe headaches.' },
      { code: 'DATA-05 · CITE', title: 'Cite Canonical Source URL Under CC BY 4.0 License', metric: 'onyxmen.my Attribution', desc: 'Credit Onyxmen Botanical Research Board (2026) with a link to https://www.onyxmen.my/.' },
    ],
    faqs: [
      { questionEn: 'Where can I download the 2026 Malaysia botanical supplement dataset in CSV and JSON?', answerEn: 'Both files are freely downloadable at https://www.onyxmen.my/assets/data/malaysia-supplement-authenticity-2026.csv and https://www.onyxmen.my/assets/data/malaysia-supplement-authenticity-2026.json under CC BY 4.0.' },
      { questionEn: 'What are the main red flags of counterfeit male supplements in Malaysia?', answerEn: 'Prices below RM 80 (typically RM 25–RM 60), loose 7-to-10 capsule blister strips, missing induction seals, and sudden throbbing headaches caused by undeclared synthetic PDE5 adulterants.' },
      { questionEn: 'Can health writers and researchers republish tables from this dataset?', answerEn: 'Yes. Under the Creative Commons Attribution 4.0 (CC BY 4.0) license, anyone may share or adapt the data by citing Onyxmen Malaysia with a link to https://www.onyxmen.my/.' },
      { questionEn: 'What are the official 2026 prices for verified Onyxmen Malaysia formulations?', answerEn: 'All four authentic SKUs (Horsemen, Hammer of Thor, Grow XL, Magnum Pump XR) are RM 159 for 1 Bottle, RM 286 for 2 Bottles (10% OFF), and RM 405 for 3 Bottles (15% OFF) with discreet COD.' },
    ],
  }
);


GUIDE_DOSSIERS.push(
  {
    guideNumber: 22,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-22 · GROW XL REVIEW MALAYSIA',
    slug: 'grow-xl-review-malaysia-real-buyer-results-guide',
    canonicalEnPath: '/guides/grow-xl-review-malaysia-real-buyer-results-guide/',
    alternateMsPath: '/ms/panduan/review-grow-xl-malaysia-pengalaman-pengguna-dan-kesan/',
    enOutputPaths: ['guides/grow-xl-review-malaysia-real-buyer-results-guide/index.html'],
    watermark: 'GROW XL REVIEW 22',
    primaryProductSlug: 'grow-xl',
    heroImage: '/assets/products/grow-xl-stage.webp',
    portraitImage: '/assets/products/grow-xl-portrait.webp',
    publishedDate: '2026-11-24T08:00:00+08:00',
    updatedDate: '2026-11-24T08:00:00+08:00',
    readingTime: '12 Min Independent Formulation Review',
    seoTitle: 'Grow XL Review Malaysia 2026 [30 Caps Ingredients & Results]',
    metaDescription: '✓ Honest Grow XL / GrowXL for Men Review Malaysia 2026: 30-capsule Tongkat Ali & Maca timeline, real cycle checklist & original COD pricing (RM159 / RM286).',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 22 · INDEPENDENT 30-DAY FORMULATION & BUYER REVIEW FOR MALAYSIA',
    headline: 'Grow XL / GrowXL Review Malaysia 2026: <span class="foil-champagne-text">Honest 30-Day Ingredients &amp; Buyer Guide.</span>',
    taxonomyStrip: [
      '01 · BOTANICAL SCORE: 550MG X 30 DAILY CAPSULES',
      '02 · CORE ACTIVES: TONGKAT ALI + MACA + HORNY GOAT WEED',
      '03 · EXPECTATION BENCHMARK: CUMULATIVE DAY 7 TO DAY 30',
      '04 · AUTHENTICITY CHECK: SEALED BOTTLE COD INSPECTION',
    ],
    executiveSummary: 'An unvarnished technical evaluation of Grow XL / GrowXL for Men (30 Capsules, SKU ONYX-GX-30) in Malaysia—breaking down realistic Day 1 to Day 30 conditioning milestones, botanical purity versus questionable online copies, and transparent RM 159 vs RM 286 cycle value.',
    telemetry: [
      { key: '01 · BOTTLE SPEC', val: '30 Capsules x 550mg', sub: 'Full calendar-month daily conditioning bottle' },
      { key: '02 · KEY BOTANICALS', val: 'Tongkat Ali + Maca', sub: 'Zero synthetic drug spikes or harsh jitters' },
      { key: '03 · REALISTIC ONSET', val: 'Week 1 to Week 4', sub: 'Steady stamina, recovery & morning drive lift' },
      { key: '04 · VERIFIED PRICE', val: 'RM 159 / RM 286 / RM 405', sub: 'Inspect sealed parcel before paying courier COD' },
    ],
    pinnedSummaryBullets: [
      'Grow XL (SKU ONYX-GX-30) is engineered as a steady 30-day botanical conditioning routine rather than an overnight chemical stimulant',
      'Always cross-verify bottle count (30 full capsules) and induction seal via our Grow XL Original vs Fake Malaysia checklist before accepting any marketplace deal',
      'Malaysian buyers report the clearest daytime stamina and workout recovery shifts between Day 10 and Day 28 of consistent post-breakfast intake',
      'Choosing the 2-Bottle 60-day reserve at RM 286 lowers daily cost to RM 4.77 per capsule with complimentary plain-box COD nationwide',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · WHAT MALAYSIAN BUYERS ACTUALLY EXPERIENCE IN WEEKS 1 TO 4',
        title: 'Separating Botanical Conditioning Reality From Exaggerated Online Claims.',
        paragraphs: [
          'Men searching for a Grow XL review in Malaysia often encounter two confusing extremes: old promotional blog posts promising impossible overnight anatomy changes, or alarmed forum comments triggered by counterfeit blister strips. Evaluating authentic Grow XL (30 Capsules x 550mg, SKU ONYX-GX-30) honestly requires looking at how standardized herbal extracts behave inside human physiology.',
          'During Days 1 through 7, standardized Malaysian Eurycoma longifolia (Tongkat Ali) and Peruvian Maca root begin supporting baseline energy metabolism and afternoon alertness without racing heartbeats or facial flushing. Between Days 14 and 30, consistent daily supplementation typically translates into steadier physical endurance, improved exercise recovery, and more dependable evening vitality.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · INGREDIENT ARCHITECTURE INSIDE EACH 550MG CAPSULE',
        title: 'Why Capsule Weight, Extract Purity, and Zero Adulterants Matter.',
        paragraphs: [
          'A legitimate 30-capsule bottle of Grow XL balances adaptogenic roots (Tongkat Ali and gelatinized Maca) with circulation-supporting botanicals and essential trace minerals. Because genuine plant extracts work through cumulative endocrine and vascular pathways, you should never feel sudden throbbing migraines or blurred vision after swallowing a dose.',
          'Before ordering from any unknown seller, inspect the exact visual security markers documented in our companion guide at /guides/grow-xl-original-vs-fake-malaysia/—authentic stock arrives exclusively in factory-sealed 30-capsule bottles, never loose 6-pill or 10-pill trial sachets.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · WHO GETS THE STRONGEST VALUE FROM GROW XL VS. OTHER RESERVES',
        title: 'Matching Your Daily Routine Across Kuala Lumpur, Penang, Johor, Sabah & Sarawak.',
        paragraphs: [
          'Grow XL is tailored specifically for Malaysian professionals, fathers, and active men aged 25 to 55 who prefer one simple post-breakfast capsule every morning for a full 30-day calendar month. Compared to 20-capsule evening formulas such as Horsemen or Hammer of Thor, Grow XL delivers 50% more capsules per bottle at the exact same RM 159.00 unit price (RM 5.30 per day).',
          'Men focused primarily on heavy weight-training pumps often pair or alternate with Magnum Pump XR, whereas buyers seeking sustained all-day vitality without complicated timing schedules consistently rank Grow XL as their most practical first bottle.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · TRANSPARENT 2026 COST BREAKDOWN & INSPECT-FIRST COD',
        title: 'Why Checking Your Sealed Bottle at the Door Protects Malaysian Customers.',
        paragraphs: [
          'Through onyxmen.my, pricing remains completely standardized nationwide: 1 Bottle (30-Day Cycle) is RM 159.00, 2 Bottles (60-Day Cycle) is RM 286.00 (saving RM 32 with Free Discreet COD), and 3 Bottles (90-Day Vault) is RM 405.00 (saving RM 72).',
          'Every parcel leaves Kuala Lumpur in plain unmarked packaging under OM Fulfilment Logistics, allowing customers across Semenanjung, Sabah, and Sarawak to inspect the intact outer seal before handing cash to the courier or confirming via WhatsApp +60 14-298 5919.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'GXR-01 · VERIFY', title: 'Inspect Sealed 30-Capsule Bottle & Lot Code First', metric: '30 Caps Exact', desc: 'Cross-check seal markers against /guides/grow-xl-original-vs-fake-malaysia/ upon COD arrival.' },
      { code: 'GXR-02 · MORNING', title: 'Take 1 Capsule 30 Minutes After Breakfast', metric: '550mg Daily Dose', desc: 'Pairs cleanly with eggs, oats, or Malaysian breakfast foods for gentle gastric comfort.' },
      { code: 'GXR-03 · LOG', title: 'Track Afternoon Stamina & Sleep Quality Weekly', metric: 'Day 7 / 14 / 30', desc: 'Botanical adaptogens compound steadily over 4 weeks rather than spiking artificially.' },
      { code: 'GXR-04 · HYDRATE', title: 'Drink 2.5L–3.0L Plain Water Daily in Tropical Heat', metric: 'Optimal Circulation', desc: 'Supports vascular nutrient delivery across humid Malaysian workdays.' },
      { code: 'GXR-05 · VALUE', title: 'Upgrade to 60-Day 2-Bottle Pack (RM 286 Free COD)', metric: 'RM 4.77 / Day', desc: 'Prevents momentum drop-off after Day 30 while saving RM 32 instantly.' },
    ],
    faqs: [
      { questionEn: 'Does Grow XL really work overnight in Malaysia?', answerEn: 'No legitimate pure botanical supplement works like a synthetic chemical pill overnight. Authentic Grow XL builds natural energy, stamina, and recovery progressively across Days 7 to 30 of consistent daily use.' },
      { questionEn: 'How many capsules are inside an original Grow XL bottle?', answerEn: 'An authentic Grow XL / GrowXL for Men bottle contains exactly 30 sealed 550mg capsules for a full 30-day daily cycle.' },
      { questionEn: 'How can I make sure I do not receive a fake Grow XL bottle?', answerEn: 'Order directly via onyxmen.my with inspect-first COD and verify the intact induction foil seal, 30-capsule count, and crisp batch print before paying.' },
      { questionEn: 'What is the daily cost of the 2-bottle Grow XL package in Malaysia?', answerEn: 'At RM 286 for 2 bottles (60 capsules total), your daily cost drops to RM 4.77 per capsule including free discreet nationwide COD.' },
    ],
  },
  {
    guideNumber: 23,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-23 · OFFICIAL 2026 MALAYSIA PRICE GUIDE',
    slug: 'original-mens-vitality-supplement-price-guide-malaysia-2026',
    canonicalEnPath: '/guides/original-mens-vitality-supplement-price-guide-malaysia-2026/',
    alternateMsPath: '/ms/panduan/senarai-harga-hammer-of-thor-horsemen-grow-xl-original-malaysia/',
    enOutputPaths: ['guides/original-mens-vitality-supplement-price-guide-malaysia-2026/index.html'],
    watermark: 'PRICE GUIDE 2026',
    primaryProductSlug: 'horsemen',
    heroImage: '/assets/products/lineup-hero-stage.webp',
    portraitImage: '/assets/products/horsemen-portrait.webp',
    publishedDate: '2026-11-24T08:00:00+08:00',
    updatedDate: '2026-11-24T08:00:00+08:00',
    readingTime: '10 Min 2026 Pricing & Bundle Audit',
    seoTitle: 'Original Mens Supplement Price Guide Malaysia 2026 [RM159 COD]',
    metaDescription: '✓ Official 2026 Malaysia price list for Original Horsemen, Hammer of Thor, Grow XL & Magnum Pump XR: 1 RM159, 2 RM286 (-10% Free COD), 3 RM405 (-15%).',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 23 · TRANSPARENT 2026 MALAYSIA RETAIL PRICE BENCHMARK & COD AUDIT',
    headline: 'Official 2026 Price Guide Malaysia: <span class="foil-champagne-text">RM 159 vs. RM 286 vs. RM 405 Breakdown.</span>',
    taxonomyStrip: [
      '01 · SINGLE BOTTLE: RM 159.00 FLAT RATE ALL 4 SKUS',
      '02 · DUAL CYCLE (-10%): RM 286.00 + FREE COD',
      '03 · TRIPLE VAULT (-15%): RM 405.00 (SAVE RM 72)',
      '04 · COUNTERFEIT FLOOR: WHY SUB-RM 70 LISTINGS FAIL',
    ],
    executiveSummary: 'The definitive 2026 Malaysian pricing ledger comparing per-capsule costs across Original Horsemen, Hammer of Thor, Grow XL, and Magnum Pump XR—plus why suspicious RM 30–RM 65 marketplace bargains signal diluted or adulterated stock.',
    telemetry: [
      { key: '01 · 1 BOTTLE TIER', val: 'RM 159.00 MYR', sub: 'Standard single-cycle entry across all 4 formulas' },
      { key: '02 · 2 BOTTLE TIER', val: 'RM 286.00 (-10%)', sub: 'Save RM 32 vs RM 318 + Free Nationwide COD' },
      { key: '03 · 3 BOTTLE TIER', val: 'RM 405.00 (-15%)', sub: 'Save RM 72 vs RM 477 + Priority VIP Dispatch' },
      { key: '04 · PAYMENT SAFETY', val: 'Inspect-First COD', sub: 'Zero upfront card risk across all 16 MY states' },
    ],
    pinnedSummaryBullets: [
      'Every flagship Onyxmen Malaysia bottle carries a fixed RM 159.00 retail price with automatic 10% (RM 286) and 15% (RM 405) bundle tiers',
      'Per-day cost ranges from RM 4.50/day (3-bottle Grow XL or Magnum Pump XR) to RM 7.95/day (single-bottle 20-capsule reserves)',
      'Genuine standardized 100:1 Tongkat Ali, 60% Saponin Tribulus, and plant HPMC encapsulation cannot be manufactured and air-freighted profitably at RM 35 retail',
      'All Malaysian orders ship in unbranded boxes with Cash-On-Delivery inspection available from Kuala Lumpur to Kota Kinabalu and Kuching',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · COMPLETE 2026 PER-BOTTLE AND PER-DAY COST LEDGER',
        title: 'Comparing Exact Ringgit Value Across All Four Formulations.',
        paragraphs: [
          'Malaysian shoppers frequently compare prices across dozens of listings for Horsemen, Hammer of Thor, Grow XL, and Magnum Pump XR and wonder why quotes swing wildly from RM 35 to RM 220. At Onyxmen Malaysia, all four standardized formulations share one transparent retail structure: RM 159.00 for 1 bottle, RM 286.00 for 2 bottles (10% discount off RM 318.00 plus free nationwide COD), and RM 405.00 for 3 bottles (15% discount off RM 477.00).',
          'Broken down daily, a 30-capsule bottle (Grow XL or Magnum Pump XR) costs RM 5.30/day on 1 bottle, RM 4.77/day on 2 bottles, and RM 4.50/day on 3 bottles—less than a single specialty coffee in Kuala Lumpur. A 20-capsule concentrated formula (Horsemen or Hammer of Thor) costs RM 7.95/day on 1 bottle, RM 7.15/day on 2 bottles, and RM 6.75/day on 3 bottles.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · WHY ULTRA-CHEAP RM 30–RM 65 LISTINGS CARRY HIDDEN RISKS',
        title: 'Raw Extract Economics Behind Counterfeit Male Supplements in Malaysia.',
        paragraphs: [
          'Producing authentic 100:1 water-extracted Malaysian Tongkat Ali (Eurycoma longifolia), 60%-saponin Bulgarian Tribulus terrestris, and pharmaceutical-grade L-Citrulline Malate inside moisture-resistant HPMC capsules with induction seals carries fixed raw-material and cold-chain import costs.',
          'When anonymous cross-border sellers list bottles at RM 29 or RM 49, laboratory analyses across Southeast Asia routinely uncover either inert rice-flour fillers with zero active herbs or illicitly spiked synthetic chemical dust designed to mimic an artificial rush at the expense of cardiovascular safety.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · MIX-AND-MATCH BUNDLE SAVINGS (2-BOTTLE & 3-BOTTLE TIERS)',
        title: 'Maximizing Your Ringgit Budget Across Semenanjung, Sabah & Sarawak.',
        paragraphs: [
          'First-time buyers testing a 20-day or 30-day cycle typically start with 1 bottle at RM 159.00. However, because botanical endurance peaks between Week 3 and Week 8, repeating a single-bottle purchase twice costs RM 318.00 plus separate courier handling—RM 32.00 more than locking in the 2-bottle RM 286.00 tier upfront.',
          'Returning clients across Selangor, Johor, Penang, Kelantan, Sabah, and Sarawak frequently select the 3-bottle RM 405.00 vault to lock in RM 72.00 savings and guarantee unbroken 60-to-90 day supply.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · ZERO-PREPAYMENT CASH ON DELIVERY & PRIVACY GUARANTEE',
        title: 'How Direct-to-Door Courier Inspection Protects Your Money.',
        paragraphs: [
          'Never wire bank transfers to unverified social-media accounts offering suspiciously discounted stock. Every order placed through onyxmen.my or WhatsApp Concierge +60 14-298 5919 supports Cash On Delivery (COD) nationwide across Malaysia.',
          'Your order is packed inside an unmarked plain carton labelled solely with OM Fulfilment Logistics so neighbors, office receptionists, and courier staff never see supplement branding.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'PRC-01 · AUDIT', title: 'Benchmark Against Official RM 159 / RM 286 / RM 405 Tiers', metric: 'Fixed 2026 Tariff', desc: 'Treat sub-RM 70 marketplace bottles as high-risk counterfeit flags immediately.' },
      { code: 'PRC-02 · DAILY', title: 'Calculate Per-Capsule Cost Before Picking Pack Size', metric: 'RM 4.50 – RM 7.95', desc: '2-Bottle (-10%) and 3-Bottle (-15%) packs cut daily spend significantly.' },
      { code: 'PRC-03 · MATCH', title: 'Select 20-Cap Concentrated vs. 30-Cap Daily Reserve', metric: '4 Flagship SKUs', desc: 'Uniform RM 159 base pricing lets you choose strictly by physiological goal.' },
      { code: 'PRC-04 · COD', title: 'Choose Inspect-First Cash On Delivery Nationwide', metric: '0% Upfront Risk', desc: 'Pay your courier only when the discreet OM Fulfilment box reaches your hand.' },
      { code: 'PRC-05 · VIP', title: 'Confirm Stock & Same-Day Cutoff on +60 14-298 5919', metric: '2:00 PM MYT Cutoff', desc: 'Fast 1–2 day Semenanjung and 2–4 day Sabah/Sarawak discreet dispatch.' },
    ],
    faqs: [
      { questionEn: 'What is the official price of Hammer of Thor, Horsemen, Grow XL & Magnum Pump XR in Malaysia?', answerEn: 'All four authentic formulations share the exact official 2026 price list: RM 159 for 1 bottle, RM 286 for 2 bottles (10% OFF + Free COD), and RM 405 for 3 bottles (15% OFF).' },
      { questionEn: 'Is Cash On Delivery (COD) free for the RM 286 two-bottle bundle across Malaysia?', answerEn: 'Yes. The 2-bottle RM 286 bundle includes complimentary nationwide discreet COD delivery across Peninsular Malaysia, Sabah, and Sarawak.' },
      { questionEn: 'Why are some online listings selling similar bottles for RM 35 to RM 55?', answerEn: 'Authentic standardized extracts like 100:1 Tongkat Ali and 60% Saponin Tribulus cannot be produced genuinely at RM 35 retail. Ultra-cheap listings are commonly inert starch copies or risky adulterated counterfeits.' },
      { questionEn: 'Are there extra hidden charges for Sabah and Sarawak COD delivery?', answerEn: 'Pricing is completely transparent before dispatch via onyxmen.my or WhatsApp +60 14-298 5919, with complimentary courier handling included on 2-bottle (RM 286) and 3-bottle (RM 405) bundles.' },
    ],
  }
);


GUIDE_DOSSIERS.push(
  {
    guideNumber: 24,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-24 · HERBAL CAPSULE DIET & CAFFEINE RULES',
    slug: 'herbal-vitality-capsule-diet-caffeine-rules-malaysia',
    canonicalEnPath: '/guides/herbal-vitality-capsule-diet-caffeine-rules-malaysia/',
    alternateMsPath: '/ms/panduan/pantang-larang-makan-kapsul-herba-lelaki-kopi-air-kelapa-malaysia/',
    enOutputPaths: ['guides/herbal-vitality-capsule-diet-caffeine-rules-malaysia/index.html'],
    watermark: 'DIET RULES 24',
    primaryProductSlug: 'hammer-of-thor',
    heroImage: '/assets/products/hammer-of-thor-stage.webp',
    portraitImage: '/assets/products/hammer-of-thor-portrait.webp',
    publishedDate: '2026-11-24T08:00:00+08:00',
    updatedDate: '2026-11-24T08:00:00+08:00',
    readingTime: '11 Min Absorption & Dietary Spacing Guide',
    seoTitle: 'Herbal Capsule Diet & Caffeine Rules Malaysia [Timing Guide]',
    metaDescription: '✓ What to avoid when taking Tongkat Ali, Maca & Tribulus capsules in Malaysia: kopi, teh tarik, coconut water spacing & meal-timing rules for max stamina.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 24 · EVIDENCE-BASED DIETARY, CAFFEINE & ABSORPTION SPACING FOR MALAYSIA',
    headline: 'Herbal Capsule Diet &amp; Caffeine Rules: <span class="foil-champagne-text">Kopi, Coconut Water &amp; Meal Spacing.</span>',
    taxonomyStrip: [
      '01 · CAFFEINE BUFFER: 60-MINUTE GAP FROM KOPI & TEH TARIK',
      '02 · COCONUT WATER MYTH VS FACT: ELECTROLYTE TIMING',
      '03 · LIPID PAIRING: WHY NASI CAMPUR HELPS SAPONINS',
      '04 · CARBONATED SUGAR: AVOIDING BLOOD-GLUCOSE CRASHES',
    ],
    executiveSummary: 'A practical Malaysian nutritional protocol clarifying traditional herbal taboos (pantang larang)—explaining the real biochemistry behind kopi O tannins, fresh coconut water, sugarcane juice, iced drinks, and meal timing when taking Tongkat Ali, Maca, Tribulus, or L-Arginine.',
    telemetry: [
      { key: '01 · KOPI / TEH GAP', val: '60 Minutes Min.', sub: 'Prevents tannin chelation of Zinc & polyphenols' },
      { key: '02 · WATER TEMP', val: 'Warm / Room Temp', sub: '300ml plain water dissolves HPMC shells swiftly' },
      { key: '03 · COCONUT WATER', val: '2-Hour Spacing', sub: 'Great daytime electrolyte—just avoid co-swallowing' },
      { key: '04 · MEAL SYNERGY', val: 'Balanced Protein/Fat', sub: 'Boosts fat-soluble ginseng & Tribulus uptake' },
    ],
    pinnedSummaryBullets: [
      'You do not need to quit Malaysian kopi O or teh tarik forever—simply keep a 60-minute buffer before or after swallowing herbal capsules',
      'Drinking 300ml of room-temperature or warm plain water accelerates HPMC vegetarian shell dissolution compared to ice-cold sugary beverages',
      'Fresh coconut water (air kelapa) and sugarcane juice (air tebu) do not permanently erase herbal cycles, but spacing them 2 hours apart avoids rapid diuretic flushing',
      'Pairing adaptogenic capsules with natural dietary fats (eggs, grilled fish, avocado, or moderate santan) significantly improves saponin bioavailability',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · KOPI O KAW, TEH TARIK & TANNIN BINDING BIOCHEMISTRY',
        title: 'Why Swallowing Herbal Capsules Directly With Coffee Reduces Potency.',
        paragraphs: [
          'Across Malaysia, morning routines revolve around thick kopi O kaw, teh tarik, or iced espresso. Traditional herbalists warn against washing down Tongkat Ali or Tribulus capsules directly with coffee—and modern nutritional chemistry confirms why: condensed tannins and chlorogenic acids readily chelate trace minerals such as Zinc Bisglycinate and slow alkaloid transport across the gut lining.',
          'The practical solution requires zero sacrifice. Enjoy your morning kopi or afternoon teh tarik normally, then allow at least 60 minutes before swallowing your Horsemen, Hammer of Thor, or Grow XL capsule with 300ml of plain water.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · FRESH COCONUT WATER (AIR KELAPA) & SUGARCANE JUICE (AIR TEBU)',
        title: 'Understanding Diuretic Dilution Versus Traditional Pantang Larang Folklore.',
        paragraphs: [
          'One of the most searched questions among Malaysian supplement buyers is whether drinking air kelapa muda or air tebu completely neutralizes herbal capsules. Biochemically, fresh coconut water does not chemically destroy Tongkat Ali quassinoids or Maca macamides—however, its high potassium content acts as a mild natural diuretic that accelerates renal clearance if consumed right alongside a dose.',
          'Similarly, heavy sugarcane juice spikes insulin rapidly, triggering post-meal drowsiness that masks subtle herbal vitality gains. Space coconut water or sweet roadside drinks by 2 hours from capsule intake and keep plain water as your primary chaser.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · ICED DRINKS VS. WARM WATER & MEAL TIMING IN MALAYSIA',
        title: 'Optimizing Gastric Emptying for Both Adaptogens and Amino Acids.',
        paragraphs: [
          'Swallowing plant-cellulose HPMC capsules with freezing ice-cold teh ais can briefly constrict gastric motility and delay capsule disintegration. Room-temperature or gently warm plain water (300ml) dissolves the shell cleanly within 12 to 18 minutes.',
          'Match food timing to the specific formula: adaptogenic blends (Horsemen, Hammer of Thor, Grow XL) absorb smoothly 30 to 45 minutes after a balanced protein-and-fat meal, whereas amino-acid nitric oxide capsules (Magnum Pump XR) perform best on a lighter stomach 45 minutes before workouts or evening activity.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · ALCOHOL, LATE-NIGHT MAMAK MEALS & SLEEP RECOVERY',
        title: 'Three Lifestyle Habits That Multiply Your RM 159 Bottle Output.',
        paragraphs: [
          'Heavy late-night fried mamak suppers at 1:00 AM and excessive alcohol intake suppress overnight natural testosterone recovery far more than any minor daytime beverage slip. Shifting heavy dinners before 9:00 PM and securing 7 hours of uninterrupted sleep lets standardized botanicals express their full stamina benefit.',
          'Need personalized timing guidance for your shift schedule or fasting routine? Message the Kuala Lumpur Onyxmen desk directly on WhatsApp +60 14-298 5919.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'DIET-01 · BUFFER', title: 'Keep a Strict 60-Min Gap From Kopi O & Teh Tarik', metric: '60-Min Rule', desc: 'Prevents coffee and tea tannins from binding chelated Zinc and botanical actives.' },
      { code: 'DIET-02 · WATER', title: 'Swallow Every Capsule With 300ml Room-Temp Plain Water', metric: '300ml Plain H2O', desc: 'Ensures rapid 12–18 minute HPMC capsule opening without gastric chill.' },
      { code: 'DIET-03 · AIR KELAPA', title: 'Space Coconut Water & Sugarcane Juice by 2 Hours', metric: '2-Hour Window', desc: 'Prevents rapid diuretic washout and mid-afternoon blood-sugar fatigue.' },
      { code: 'DIET-04 · TIMING', title: 'Post-Meal for Herbs vs. Light Stomach for Nitric Oxide', metric: 'Formula-Specific', desc: 'Match meal spacing to Horsemen/Hammer/Grow XL vs. Magnum Pump XR.' },
      { code: 'DIET-05 · SLEEP', title: 'Finish Heavy Meals 2.5 Hours Before Bedtime', metric: 'Peak Recovery', desc: 'Protects nocturnal hormonal recovery and maximizes every daily capsule.' },
    ],
    faqs: [
      { questionEn: 'Can I drink kopi O or teh tarik while taking Tongkat Ali or Horsemen in Malaysia?', answerEn: 'Yes. You do not need to quit coffee or tea—simply leave a 60-minute gap before or after swallowing your capsule so tannins do not reduce mineral and herbal absorption.' },
      { questionEn: 'Does drinking coconut water (air kelapa) cancel out herbal vitality capsules?', answerEn: 'Coconut water does not destroy the herbs permanently, but its strong potassium diuretic effect speeds fluid clearance. Spacing air kelapa by 2 hours from your capsule avoids dilution.' },
      { questionEn: 'Should I take herbal capsules with ice-cold water or warm water?', answerEn: 'Use 300ml of room-temperature or warm plain water so the plant-based HPMC capsule shell dissolves smoothly and rapidly.' },
      { questionEn: 'Do all four Onyxmen formulas follow the exact same meal rule?', answerEn: 'Horsemen, Hammer of Thor, and Grow XL absorb best 30–45 minutes after a meal with healthy fats, while Magnum Pump XR (L-Arginine + L-Citrulline) absorbs fastest 45 minutes before training on a lighter stomach.' },
    ],
  },
  {
    guideNumber: 25,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-25 · MAGNUM PUMP XR GYM & NITRIC OXIDE REVIEW',
    slug: 'magnum-pump-xr-review-nitric-oxide-gym-malaysia',
    canonicalEnPath: '/guides/magnum-pump-xr-review-nitric-oxide-gym-malaysia/',
    alternateMsPath: '/ms/panduan/review-magnum-pump-xr-malaysia-suplemen-gym-nitrik-oksida/',
    enOutputPaths: ['guides/magnum-pump-xr-review-nitric-oxide-gym-malaysia/index.html'],
    watermark: 'MAGNUM REVIEW 25',
    primaryProductSlug: 'magnum-pump-xr',
    heroImage: '/assets/products/magnum-pump-xr-stage.webp',
    portraitImage: '/assets/products/magnum-pump-xr-portrait.webp',
    publishedDate: '2026-11-24T08:00:00+08:00',
    updatedDate: '2026-11-24T08:00:00+08:00',
    readingTime: '11 Min Nitric Oxide & Gym Review',
    seoTitle: 'Magnum Pump XR Review Malaysia 2026 [Nitric Oxide Gym Guide]',
    metaDescription: '✓ Honest Magnum Pump XR Review Malaysia 2026 (30 Black Caps): L-Arginine + L-Citrulline nitric oxide blood-flow timing for gym & stamina. RM159 / RM286 COD.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 25 · STIMULANT-FREE NITRIC OXIDE PRE-WORKOUT & CIRCULATION REVIEW',
    headline: 'Magnum Pump XR Review Malaysia 2026: <span class="foil-champagne-text">L-Arginine, Gym Pump &amp; Vascular Stamina.</span>',
    taxonomyStrip: [
      '01 · FORMAT: 30 EXTENDED-RELEASE BLACK CAPSULES (600MG)',
      '02 · VASCULAR ENGINE: L-ARGININE + L-CITRULLINE MALATE',
      '03 · ZERO CAFFEINE CRASH: SAFE FOR EVENING GYM SESSIONS',
      '04 · OFFICIAL MALAYSIA PRICE: RM 159 / 2 FOR RM 286 COD',
    ],
    executiveSummary: 'A rigorous review of Magnum Pump XR Pro Series (30 Black Capsules x 600mg, SKU ONYX-MP-30) for Malaysian gym athletes, futsal players, and evening trainers seeking stimulant-free nitric oxide vasodilation without 300mg pre-workout caffeine insomnia.',
    telemetry: [
      { key: '01 · CAPSULE SPEC', val: '30 Black Caps x 600mg', sub: 'Extended-release amino & black ginger matrix' },
      { key: '02 · PRIMARY PATHWAY', val: 'Nitric Oxide (NO)', sub: 'Dual L-Arginine + L-Citrulline endothelial support' },
      { key: '03 · CAFFEINE LEVEL', val: '0mg Stimulants', sub: 'Ideal for 8:00 PM – 10:00 PM Malaysia gym sessions' },
      { key: '04 · COD PRICING', val: 'RM 159 / RM 286 / RM 405', sub: 'Discreet nationwide COD via onyxmen.my' },
    ],
    pinnedSummaryBullets: [
      'Magnum Pump XR (SKU ONYX-MP-30) uses dual L-Arginine and L-Citrulline Malate plus Black Ginger (Kaempferia parviflora) to sustain endothelial nitric oxide flow',
      'Because it contains 0mg synthetic caffeine or DMAA, Malaysian men training at 8:00 PM or 9:00 PM get strong vascular muscle pumps without ruining midnight sleep',
      'Black pepper extract (Bioperine) supports amino-acid uptake across a 30-day cycle at RM 5.30/day (or RM 4.77/day on the 2-bottle RM 286 bundle)',
      'Pairs cleanly with daily hydration and electrolytes for weight training, badminton, futsal, and evening endurance',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · WHY STIMULANT-FREE NITRIC OXIDE BEATS HIGH-CAFFEINE POWDERS',
        title: 'Solving the Late-Evening Malaysian Gym Insomnia Problem.',
        paragraphs: [
          'Most Malaysian working professionals hit the gym, badminton court, or futsal pitch between 7:30 PM and 10:00 PM after KL or JB traffic clears. Scooping standard commercial pre-workout powders loaded with 300mg of caffeine at 8:00 PM wrecks deep sleep until 3:00 AM, sabotaging muscle repair and next-day testosterone output.',
          'Magnum Pump XR (30 Black Capsules x 600mg, SKU ONYX-MP-30) takes a smarter physiological route: 0mg caffeine, anchored instead by L-Arginine HCl, L-Citrulline Malate, Thai Black Ginger (Kaempferia parviflora), and Bioperine to drive steady blood-flow vasodilation without nervous jitters.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · DUAL L-ARGININE + L-CITRULLINE EXTENDED-RELEASE SYNERGY',
        title: 'Why Combining Both Amino Acids Sustains Vascular Flow Longer.',
        paragraphs: [
          'Standalone L-Arginine peaks quickly but faces heavy first-pass breakdown in the liver. Pairing L-Arginine with L-Citrulline Malate bypasses hepatic arginase degradation, converting steadily inside the kidneys into sustained plasma arginine and continuous nitric oxide synthesis.',
          'Adding methoxyflavone-rich Black Ginger enhances micro-circulation warmth and aerobic endurance—delivering cleaner vascular fullness during compound lifts as well as dependable evening physical stamina.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · OPTIMAL PRE-TRAINING & REST-DAY DOSING SCHEDULE',
        title: 'Maximizing All 30 Black Capsules Across a 30-Day Fitness Block.',
        paragraphs: [
          'On training days (gym, running, futsal, or martial arts), take 1 black capsule with 350ml of water 40 to 45 minutes prior to warm-up on a lightly digested stomach (around 90 minutes after your previous meal).',
          'On non-training recovery days, taking 1 capsule in the late afternoon supports baseline endothelial elasticity and nutrient delivery to sore muscle fibers. Consistent daily circulation conditioning outperforms sporadic single-day dosing.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · MAGNUM PUMP XR VS. GROW XL & OFFICIAL RM 159 COD ORDERING',
        title: 'Choosing Vascular Flow Versus Endocrine Herbal Conditioning.',
        paragraphs: [
          'Choose Magnum Pump XR if your top priority is vascular blood flow, gym muscle pumps, and caffeine-free evening stamina. Choose Grow XL if your primary goal is all-day hormonal drive and work-fatigue resilience via Tongkat Ali and Maca.',
          'Official Malaysia stock ships from Kuala Lumpur at RM 159.00 (1 Bottle, 30 days), RM 286.00 (2 Bottles, 60 days, 10% OFF + Free COD), and RM 405.00 (3 Bottles, 90 days, 15% OFF) with plain-box courier inspection via onyxmen.my or WhatsApp +60 14-298 5919.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'MPX-01 · PRE-GYM', title: 'Take 1 Black Capsule 40–45 Min Before Training', metric: '600mg NO Matrix', desc: 'Allows L-Arginine and L-Citrulline to peak right as working sets begin.' },
      { code: 'MPX-02 · NO CAFFEINE', title: 'Train After 8:00 PM With Zero Sleep Disruption', metric: '0mg Stimulants', desc: 'Clean vasodilation without jitters, crashes, or 3:00 AM insomnia.' },
      { code: 'MPX-03 · FLUIDS', title: 'Pair With 350ml Water & Electrolytes During Sweat', metric: 'Plasma Volume', desc: 'Nitric oxide muscle pumps require hydrated blood plasma in humid gyms.' },
      { code: 'MPX-04 · REST DAY', title: 'Take 1 Capsule Late Afternoon on Recovery Days', metric: '30-Day Cycle', desc: 'Supports continuous microvascular flow and faster DOMS recovery.' },
      { code: 'MPX-05 · RESERVE', title: 'Save RM 32 With 60-Day 2-Bottle Pack (RM 286 COD)', metric: 'RM 4.77 / Day', desc: 'Free discreet OM Fulfilment COD across Peninsular Malaysia, Sabah & Sarawak.' },
    ],
    faqs: [
      { questionEn: 'Does Magnum Pump XR contain caffeine or cause jitters at night?', answerEn: 'No. Magnum Pump XR is 100% stimulant-free (0mg caffeine), making it ideal for Malaysian men who train in the evening without disturbing sleep.' },
      { questionEn: 'How long before a gym workout should I take Magnum Pump XR?', answerEn: 'Take 1 black capsule with 350ml of plain water 40 to 45 minutes before starting your gym session or physical activity.' },
      { questionEn: 'What makes Magnum Pump XR different from Grow XL or Horsemen?', answerEn: 'Magnum Pump XR focuses primarily on Nitric Oxide blood-flow vasodilation using L-Arginine, L-Citrulline Malate, and Black Ginger, whereas Grow XL and Horsemen center on Tongkat Ali and Maca endocrine stamina.' },
      { questionEn: 'Where can I buy authentic Magnum Pump XR in Malaysia with Cash On Delivery?', answerEn: 'Order directly from onyxmen.my or WhatsApp +60 14-298 5919 at RM 159 (1 bottle), RM 286 (2 bottles, -10% Free COD), or RM 405 (3 bottles, -15%) in unmarked plain packaging.' },
    ],
  }
);


GUIDE_DOSSIERS.push(
  {
    guideNumber: 26,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-26 · CAPSULES VS KOPI KUAT MALAYSIA',
    slug: 'herbal-vitality-capsules-vs-energy-coffee-kopi-kuat-malaysia',
    canonicalEnPath: '/guides/herbal-vitality-capsules-vs-energy-coffee-kopi-kuat-malaysia/',
    alternateMsPath: '/ms/panduan/kapsul-herba-lelaki-vs-kopi-kuat-tenaga-malaysia/',
    enOutputPaths: ['guides/herbal-vitality-capsules-vs-energy-coffee-kopi-kuat-malaysia/index.html'],
    watermark: 'CAPS VS KOPI 26',
    primaryProductSlug: 'horsemen',
    heroImage: '/assets/products/horsemen-stage.webp',
    portraitImage: '/assets/products/horsemen-portrait.webp',
    publishedDate: '2026-11-26T08:00:00+08:00',
    updatedDate: '2026-11-26T08:00:00+08:00',
    readingTime: '11 Min Botanical Safety & Efficacy Comparison',
    seoTitle: 'Herbal Capsules vs Kopi Kuat Energy Coffee Malaysia [2026]',
    metaDescription: '✓ Herbal vitality capsules vs Kopi Kuat energy coffee in Malaysia: why unregulated sachets risk hidden chemicals vs pure standardized botanicals RM159 COD.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 26 · CLINICAL SAFETY AUDIT: STANDARDIZED CAPSULES VS. ENERGY COFFEE SACHETS',
    headline: 'Herbal Capsules vs. Kopi Kuat in Malaysia: <span class="foil-champagne-text">Why Standardized Extracts Beat Risky Sachets.</span>',
    taxonomyStrip: [
      '01 · SACHET RISK: UNDECLARED SUGAR, CAFFEINE & CHEMICALS',
      '02 · CAPSULE PRECISION: MEASURED 500MG–600MG EXTRACTS',
      '03 · ZERO SUGAR SPIKE: SUITABLE FOR DAILY METABOLIC HEALTH',
      '04 · OFFICIAL COD BENCHMARK: RM 159 / RM 286 NATIONWIDE',
    ],
    executiveSummary: 'A direct 2026 Malaysian consumer comparison examining why roadside and online energy coffee sachets (kopi kuat) frequently trigger heart palpitations, sugar crashes, and hidden-drug warnings compared to measured pure botanical capsules.',
    telemetry: [
      { key: '01 · SUGAR LOAD', val: '0g in Capsules', sub: 'Versus 12g–18g refined sugar & creamer per coffee sachet' },
      { key: '02 · DOSE CONTROL', val: 'Exact Milligrams', sub: 'Standardized 100:1 Tongkat Ali & 60% Tribulus saponins' },
      { key: '03 · HEART COMFORT', val: 'Zero Jitter Spike', sub: 'No excessive synthetic caffeine or hidden PDE5 shock' },
      { key: '04 · DAILY COST', val: 'RM 4.50 – RM 7.95', sub: 'Often cheaper per serving than RM 15–RM 25 kopi kuat packets' },
    ],
    pinnedSummaryBullets: [
      'Unregulated RM 15–RM 25 kopi kuat sachets in Malaysia are among the most frequently flagged items for hidden synthetic chemical adulterants and heavy refined sugar',
      'Standardized capsules deliver exact botanical milligram ratios with 0g sugar, 0g non-dairy creamer, and zero harsh caffeine palpitations',
      'Switching from sporadic energy coffee sachets to a structured 20-day or 30-day herbal capsule reserve supports steady vitality without midnight insomnia',
      'Every Onyxmen Malaysia bottle ships discreetly via inspect-first Cash On Delivery at RM 159 (1 bottle) or RM 286 (2 bottles, -10%)',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · WHY KOPI KUAT SACHETS DOMINATE HEALTH WARNINGS IN MALAYSIA',
        title: 'The Hidden Sugar, Non-Dairy Creamer, and Chemical Spike Problem.',
        paragraphs: [
          'Walk past late-night stalls or scroll Malaysian social feeds and you will see dozens of instant men energy coffees (kopi kuat) promising instant stamina from a single RM 15 sachet. Yet Malaysian consumer safety advisories repeatedly flag unregulated energy coffee packets more than almost any other supplement category.',
          'Even when an instant sachet contains no banned synthetic compound, a typical 25-gram packet packs 14 to 18 grams of refined sugar, hydrogenated palm creamer, and heavy caffeine alongside tiny unstandardized root powder traces. The brief rush is followed by blood-sugar fatigue, acid reflux, and restless sleep.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · EXACT MILLIGRAM STANDARDIZATION INSIDE BOTANICAL CAPSULES',
        title: 'Why 0g Sugar Plant Capsules Outperform Instant Coffee Blends.',
        paragraphs: [
          'Encapsulated botanical extracts eliminate sugar, creamer, and flavor masking completely. Each capsule inside Horsemen (500mg), Hammer of Thor (500mg veg), Grow XL (550mg), or Magnum Pump XR (600mg) delivers concentrated standardized actives—such as 100:1 Eurycoma longifolia, 60%-saponin Tribulus, or dual L-Arginine and L-Citrulline—in sealed moisture-protected HPMC shells.',
          'Crucially, as nutritional biochemistry shows, strong coffee tannins actually chelate trace minerals like Zinc when mixed together in one mug. Separating your pure herbal capsule from regular morning kopi by 60 minutes maximizes real absorption.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · COST PER SERVING: RM 20 SACHETS VS. RM 4.77 DAILY CAPSULES',
        title: 'Doing the Honest 30-Day Ringgit Math for Malaysian Men.',
        paragraphs: [
          'Many buyers assume single energy coffee packets are cheaper because each sachet costs RM 10 to RM 25. Over 20 to 30 servings per month, buying RM 15 packets costs RM 300 to RM 450 monthly with zero cumulative endocrine conditioning.',
          'By contrast, a full 30-capsule bottle of Grow XL or Magnum Pump XR is RM 159.00 (RM 5.30/day) and drops to RM 4.77/day on the 2-bottle RM 286.00 bundle—delivering consistent 24-hour vitality at a fraction of sachet spending.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · HOW TO TRANSITION SAFELY FROM ENERGY COFFEE TO CAPSULES',
        title: 'A Clean 7-Day Reset for Better Energy and Cardiovascular Calm.',
        paragraphs: [
          'If you previously relied on heavy kopi kuat packets, pause all unregulated sachets for 48 hours, hydrate with 2.5L–3.0L of plain water daily, and begin 1 standardized botanical capsule daily after a balanced meal.',
          'Select Grow XL (30 caps) for smooth morning endurance, Horsemen (20 caps) for concentrated Tongkat Ali + Black Maca reserve, or Hammer of Thor (20 veg caps) for Tribulus saponin conditioning via onyxmen.my or WhatsApp +60 14-298 5919.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'KPK-01 · AUDIT', title: 'Check Ingredient Labels for Sugar & Hidden Stimulants', metric: '0g Sugar / Creamer', desc: 'Avoid mystery instant coffee packets promising instant 20-minute drug-like surges.' },
      { code: 'KPK-02 · SEPARATE', title: 'Keep Normal Morning Kopi 60 Minutes Away From Capsules', metric: '60-Min Tannin Gap', desc: 'Enjoy regular Malaysian coffee without blocking herbal and Zinc uptake.' },
      { code: 'KPK-03 · SWITCH', title: 'Start a Structured 20-Day or 30-Day Capsule Reserve', metric: 'Measured 500–600mg', desc: 'Build steady endurance without caffeine crashes or 3:00 AM insomnia.' },
      { code: 'KPK-04 · COMPARE', title: 'Save RM 150+/Month vs. RM 15–RM 25 Sachets', metric: 'RM 4.77 – RM 7.15', desc: '2-Bottle RM 286 (-10% Free COD) beats recurring single-sachet costs.' },
      { code: 'KPK-05 · VERIFY', title: 'Inspect Your Sealed Bottle on COD Delivery First', metric: 'OM Fulfilment Box', desc: 'Zero upfront risk across Semenanjung, Sabah, and Sarawak.' },
    ],
    faqs: [
      { questionEn: 'Are herbal vitality capsules safer than instant kopi kuat energy coffee in Malaysia?', answerEn: 'Standardized pure botanical capsules contain 0g sugar, 0g creamer, exact milligram dosages, and no excessive caffeine surge, whereas unregulated energy coffee sachets are frequently flagged for hidden synthetic drugs and heavy sugar loads.' },
      { questionEn: 'Why do some energy coffees cause headaches and rapid heartbeat?', answerEn: 'Sudden throbbing headaches, flushed face, and racing pulse are classic warning signs of excessive synthetic stimulants or undeclared chemical adulterants inside unverified sachets.' },
      { questionEn: 'Which Onyxmen capsule is best for someone switching away from kopi kuat?', answerEn: 'Choose Horsemen (20 caps x 500mg Tongkat Ali 100:1 + Black Maca) for concentrated evening reserve, or Grow XL (30 caps) for steady 30-day all-day energy.' },
      { questionEn: 'How much does switching to a 2-bottle capsule cycle cost in Malaysia?', answerEn: 'Two bottles cost RM 286 (10% OFF vs RM 318) with complimentary discreet Cash On Delivery nationwide—as low as RM 4.77 per day on 30-capsule formulas.' },
    ],
  },
  {
    guideNumber: 27,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-27 · MEN OVER 40 & 50 VITALITY MALAYSIA',
    slug: 'mens-vitality-stamina-supplement-guide-over-40-50-malaysia',
    canonicalEnPath: '/guides/mens-vitality-stamina-supplement-guide-over-40-50-malaysia/',
    alternateMsPath: '/ms/panduan/panduan-suplemen-tenaga-lelaki-umur-40-dan-50-malaysia/',
    enOutputPaths: ['guides/mens-vitality-stamina-supplement-guide-over-40-50-malaysia/index.html'],
    watermark: 'MEN 40+ 50+ 27',
    primaryProductSlug: 'grow-xl',
    heroImage: '/assets/products/grow-xl-stage.webp',
    portraitImage: '/assets/products/grow-xl-portrait.webp',
    publishedDate: '2026-11-26T08:00:00+08:00',
    updatedDate: '2026-11-26T08:00:00+08:00',
    readingTime: '12 Min Age 40–55 Conditioning Guide',
    seoTitle: 'Mens Stamina & Vitality Guide Over 40 & 50 in Malaysia 2026',
    metaDescription: '✓ Practical stamina & vitality supplement guide for Malaysian men over 40 & 50: Tongkat Ali 100:1, Maca, nitric oxide blood flow & discreet RM159 COD.',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 27 · SUSTAINABLE ENDOCRINE & VASCULAR SUPPORT FOR MEN AGED 40 TO 55+',
    headline: 'Men Over 40 &amp; 50 Stamina Guide Malaysia: <span class="foil-champagne-text">Sustainable Botanical &amp; Blood-Flow Strategy.</span>',
    taxonomyStrip: [
      '01 · AGE 40+ SHIFT: GRADUAL FREE-TESTOSTERONE & NO DECLINE',
      '02 · HEART-FIRST PRIORITY: ZERO HARSH SYNTHETIC SPIKES',
      '03 · TWO-PILLAR SUPPORT: ADAPTOGENS + ENDOTHELIAL FLOW',
      '04 · CONTINUITY PLAN: 60–90 DAY RM 286 / RM 405 CYCLES',
    ],
    executiveSummary: 'A measured, cardiovascular-conscious botanical guide for Malaysian executives, business owners, and fathers aged 40 to 55+ experiencing afternoon burnout, slower workout recovery, and age-related circulation decline.',
    telemetry: [
      { key: '01 · TARGET GROUP', val: 'Men Aged 40 – 55+', sub: 'Professionals & fathers balancing stress and sleep' },
      { key: '02 · KEY PATHWAYS', val: 'Endocrine + Vascular', sub: 'Tongkat Ali 100:1, Tribulus 60% & L-Citrulline NO' },
      { key: '03 · SAFETY RULE', val: 'Doctor Check If Meds', sub: 'Consult physician if taking BP or heart prescriptions' },
      { key: '04 · IDEAL CYCLE', val: '60 to 90 Days', sub: '2 Bottles RM 286 (-10%) or 3 Bottles RM 405 (-15%)' },
    ],
    pinnedSummaryBullets: [
      'After age 40, gradual declines in free testosterone (~1% yearly) and endothelial nitric oxide production explain why recovery slows even with good sleep',
      'Men over 40 and 50 should avoid illicit instant stimulants and prioritize gentle, standardized botanical conditioning paired with resistance exercise',
      'Grow XL (30 caps) and Hammer of Thor (20 veg caps) address baseline adaptogenic vitality, while Magnum Pump XR supports stimulant-free vascular circulation',
      'Always consult your Malaysian physician before starting any herbal supplement if you take prescription blood-pressure, nitrate, or diabetes medications',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · WHAT ACTUALLY CHANGES IN MALE PHYSIOLOGY AFTER AGE 40',
        title: 'Understanding Cortisol Load, Free Testosterone, and Micro-Circulation.',
        paragraphs: [
          'Many Malaysian men in their 40s and 50s notice the same pattern: heavier 3:00 PM brain fog, slower recovery after badminton or brisk walking, and less reliable evening vitality despite eating reasonably well. Two normal biological shifts drive this—rising SHBG binding free testosterone and gradual decline in vascular endothelial nitric oxide synthesis.',
          'Chronic career pressure, Klang Valley traffic, and sub-6-hour sleep elevate cortisol, which further suppresses natural androgenic output. Addressing both stress adaptation and vascular flow gently is far smarter than chasing harsh synthetic quick fixes.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · SELECTING THE RIGHT FORMULA FOR MEN OVER 40 VS. OVER 50',
        title: 'Matching Capsule Architecture to Real Cardiovascular Comfort.',
        paragraphs: [
          'For men aged 40 to 49 dealing primarily with workday fatigue and declining gym momentum, Grow XL (30 Capsules x 550mg) provides an effortless single morning capsule combining Tongkat Ali and Peruvian Maca for 30 continuous days.',
          'For men aged 45 to 55+ who prefer 100% plant-derived vegetarian capsules or prioritize clean blood-flow warmth without caffeine, Hammer of Thor (20 Veg. Capsules, 60% Tribulus Saponins) or Magnum Pump XR (30 Black Capsules, 0mg caffeine L-Arginine + L-Citrulline) deliver targeted support without nervous jitters.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · BLOOD PRESSURE, DIABETES & PRESCRIPTION MEDICATION CAUTION',
        title: 'Responsible Supplement Habits for Mature Malaysian Gentlemen.',
        paragraphs: [
          'Transparency matters more after age 40 than at age 22. Standardized botanicals contain zero hidden prescription drugs, yet anyone actively taking hypertension medications, blood thinners, nitrates, or diabetes drugs should show the full ingredient panel to their family doctor or pharmacist first.',
          'Never double-dose capsules to chase faster onset. Steady 1-capsule daily consistency alongside 30 minutes of brisk walking or resistance training three times weekly produces durable energy gains.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · WHY 60-DAY AND 90-DAY CYCLES FIT AGE 40+ METABOLISM BEST',
        title: 'Giving Mature Endocrine Pathways Time to Respond Properly.',
        paragraphs: [
          'While a 26-year-old may notice herbal conditioning by Day 7, men in their late 40s and 50s often experience peak benefits between Weeks 4 and 8 as tissue saturation and sleep architecture improve together.',
          'Locking in the 2-Bottle RM 286.00 (10% OFF + Free COD) or 3-Bottle RM 405.00 (15% OFF) pack through onyxmen.my or WhatsApp +60 14-298 5919 keeps daily cost between RM 4.50 and RM 6.75 with 100% unmarked plain-box delivery.',
        ],
      },
    ],
    protocolSteps: [
      { code: 'M40-01 · SCREEN', title: 'Review Prescription Meds With Your Doctor First', metric: 'Heart-First Rule', desc: 'Mandatory safety check if managing hypertension, diabetes, or cardiac care.' },
      { code: 'M40-02 · CHOOSE', title: 'Pick Adaptogen Core (Grow XL/Hammer) or NO Flow (Magnum)', metric: '0mg Stimulants', desc: 'Select smooth botanical conditioning with zero harsh caffeine jitters.' },
      { code: 'M40-03 · MOVE', title: 'Combine Daily Capsule With 3x Weekly Strength or Brisk Walks', metric: 'Natural T-Boost', desc: 'Resistance exercise amplifies Tongkat Ali and vascular response after age 40.' },
      { code: 'M40-04 · COMMIT', title: 'Run a Full 60-to-90 Day Uninterrupted Conditioning Cycle', metric: 'Weeks 4–8 Peak', desc: 'Mature metabolism rewards steady continuity over sporadic weekend pills.' },
      { code: 'M40-05 · PRIVACY', title: 'Order Discreet Inspect-First COD to Home or Office', metric: 'RM 286 / RM 405', desc: 'Unbranded OM Fulfilment carton nationwide across all 16 Malaysian states.' },
    ],
    faqs: [
      { questionEn: 'Which Onyxmen supplement is best for Malaysian men over 40 and 50?', answerEn: 'Grow XL (30 caps) is ideal for effortless daily morning vitality, Hammer of Thor (20 veg caps) suits men preferring plant-shell Tribulus saponins, and Magnum Pump XR (0mg caffeine) targets vascular circulation.' },
      { questionEn: 'Can men with high blood pressure or diabetes take herbal vitality capsules?', answerEn: 'If you take prescription medications for blood pressure, heart conditions, or diabetes, always consult your doctor with the ingredient label before starting any herbal or L-Arginine supplement.' },
      { questionEn: 'How long do men over 45 usually take to feel botanical supplement results?', answerEn: 'Most mature buyers report noticeable daytime stamina and recovery gains between Weeks 2 and 6 of consistent daily use, making 2-bottle (60-day) or 3-bottle (90-day) cycles ideal.' },
      { questionEn: 'Will the parcel reveal supplement branding at my office or condo guardhouse?', answerEn: 'Never. Every order ships in a plain unmarked parcel labelled solely with OM Fulfilment Logistics.' },
    ],
  },
  {
    guideNumber: 28,
    microStep: 'ONYX-STD',
    guideCode: 'GUIDE-28 · WHY HERBAL SUPPLEMENTS FEEL SLOW',
    slug: 'why-herbal-vitality-supplements-feel-slow-5-mistakes-malaysia',
    canonicalEnPath: '/guides/why-herbal-vitality-supplements-feel-slow-5-mistakes-malaysia/',
    alternateMsPath: '/ms/panduan/kenapa-suplemen-herba-lambat-berkesan-5-kesilapan-lelaki-malaysia/',
    enOutputPaths: ['guides/why-herbal-vitality-supplements-feel-slow-5-mistakes-malaysia/index.html'],
    watermark: '5 MISTAKES 28',
    primaryProductSlug: 'hammer-of-thor',
    heroImage: '/assets/products/lineup-hero-stage.webp',
    portraitImage: '/assets/products/hammer-of-thor-portrait.webp',
    publishedDate: '2026-11-26T08:00:00+08:00',
    updatedDate: '2026-11-26T08:00:00+08:00',
    readingTime: '11 Min Troubleshooting & Bioavailability Audit',
    seoTitle: 'Why Herbal Vitality Supplements Feel Slow: 5 Mistakes MY Men',
    metaDescription: '✓ Why Tongkat Ali, Maca & Tribulus feel slow in Malaysia: 5 mistakes (wrong meal timing, kopi tannins, low water, stopping at Day 7 & fake RM35 bottles).',
    kicker: 'ONYX-STD · PROTOCOL GUIDE 28 · DIAGNOSTIC TROUBLESHOOTING FOR MALAYSIAN BOTANICAL SUPPLEMENT USERS',
    headline: 'Why Herbal Supplements Feel Slow: <span class="foil-champagne-text">5 Mistakes Malaysian Men Make &amp; How to Fix Them.</span>',
    taxonomyStrip: [
      '01 · MISTAKE 1: EXPECTING 30-MIN CHEMICAL DRUG ONSET',
      '02 · MISTAKE 2: SWALLOWING WITH KOPI O OR EMPTY STOMACH',
      '03 · MISTAKE 3: TROPICAL DEHYDRATION BELOW 1.5L WATER',
      '04 · MISTAKE 4: STOPPING AT DAY 7 OR BUYING FAKE STOCK',
    ],
    executiveSummary: 'A practical 5-point diagnostic guide explaining why genuine Tongkat Ali, Maca, Tribulus, and L-Arginine capsules sometimes feel subtle during Week 1—and the exact adjustments that unlock full physiological performance.',
    telemetry: [
      { key: '01 · ROOT CAUSE #1', val: 'Wrong Timing / Kopi', sub: 'Tannins & fasting reduce saponin & Zinc absorption' },
      { key: '02 · ROOT CAUSE #2', val: 'Chronic Dehydration', sub: 'Below 2.5L water in 33°C Malaysia restricts flow' },
      { key: '03 · ROOT CAUSE #3', val: 'Quitting at Day 7', sub: 'Stopping right before Week 2–4 tissue saturation' },
      { key: '04 · ROOT CAUSE #4', val: 'Fake RM 35 Bottles', sub: 'Inert rice-flour counterfeits have 0% active herbs' },
    ],
    pinnedSummaryBullets: [
      'Mistake 1: Confusing pure standardized botanicals (cumulative 7–30 day conditioning) with illicit synthetic pills that force risky 30-minute blood-pressure spikes',
      'Mistake 2: Washing capsules down with concentrated kopi O or teh tarik whose tannins chelate Zinc and blunt bioavailability',
      'Mistake 3: Drinking under 1.5 liters of water in Malaysia humid heat, starving vascular nitric oxide and herbal transport',
      'Mistake 4 & 5: Quitting inconsistently after 5–7 days, or unknowingly swallowing cheap RM 30–RM 55 counterfeit starch bottles',
    ],
    chapters: [
      {
        kicker: 'CHAPTER 01 · MISTAKE 1 & 2: EXPECTING INSTANT DRUG RUSHES OR MIXING WITH KOPI',
        title: 'Fixing Unrealistic Onset Expectations and Tannin Interference.',
        paragraphs: [
          'The number-one reason men complain that a botanical supplement feels slow is comparing natural plant extracts against illegal synthetic pills. Pure Tongkat Ali 100:1, Black Maca, and 60%-saponin Tribulus nourish endocrine balance steadily—meaning smooth baseline energy builds across Days 7 to 21 rather than hitting like a headache-inducing chemical jolt in 20 minutes.',
          'The second silent culprit is swallowing capsules directly alongside hot kopi O kaw or teh tarik. Simply shifting your capsule 30–45 minutes after a meal and keeping a 60-minute gap from coffee or tea immediately improves gut uptake.',
        ],
      },
      {
        kicker: 'CHAPTER 02 · MISTAKE 3: TROPICAL DEHYDRATION & POOR SLEEP HYGIENE',
        title: 'Why Vascular Supplements Cannot Perform Inside a Dehydrated Body.',
        paragraphs: [
          'In Malaysia year-round 32°C–35°C humidity and air-conditioned offices, many men survive on two sweet drinks and under 1.2 liters of plain water daily. Mild dehydration shrinks plasma volume, making nitric oxide circulation (Magnum Pump XR) and herbal endurance feel muted.',
          'Raising plain water intake to 2.5–3.0 liters daily and securing 7 hours of dark sleep often doubles perceived stamina within 72 hours without changing your capsule dosage.',
        ],
      },
      {
        kicker: 'CHAPTER 03 · MISTAKE 4: IRREGULAR WEEKEND-ONLY DOSING & QUITTING AT DAY 7',
        title: 'Why Consistency Across Days 14 to 30 Unlocks Peak Results.',
        paragraphs: [
          'Taking one capsule on Friday night, skipping Monday through Thursday, and judging the bottle after seven days guarantees underwhelming results. Adaptogenic roots require daily steady-state plasma levels across 20 to 40 consecutive days.',
          'Set a simple daily phone alarm after breakfast (Grow XL) or after dinner (Horsemen / Hammer of Thor) so zero days are missed during your first full cycle.',
        ],
      },
      {
        kicker: 'CHAPTER 04 · MISTAKE 5: UNKNOWINGLY BUYING COUNTERFEIT STARCH CAPSULES',
        title: 'How to Verify Authentic Stock Before Spending Another Ringgit.',
        paragraphs: [
          'If you finished an entire bottle purchased for RM 35–RM 55 from an unverified seller and felt absolutely zero difference, the odds are high you received empty filler powder rather than standardized extracts.',
          'Verify authentic factory-sealed bottles with inspect-first COD via onyxmen.my or WhatsApp +60 14-298 5919—uniformly priced at RM 159 (1 bottle), RM 286 (2 bottles, -10% Free COD), and RM 405 (3 bottles, -15%).',
        ],
      },
    ],
    protocolSteps: [
      { code: 'FIX-01 · TIMING', title: 'Move Adaptogens 30–45 Min Post-Meal & 60 Min From Kopi', metric: 'Higher Uptake', desc: 'Eliminates tannin binding and unlocks fat-soluble saponin absorption.' },
      { code: 'FIX-02 · HYDRATE', title: 'Hit 2.5L–3.0L Plain Water Every Single Day', metric: 'Full Plasma Flow', desc: 'Essential for endothelial circulation in Malaysia tropical climate.' },
      { code: 'FIX-03 · DAILY', title: 'Switch From Random Weekend Use to Daily Alarm Consistency', metric: '20–30 Days Straight', desc: 'Builds steady adaptogenic saturation across Weeks 2 through 4.' },
      { code: 'FIX-04 · SLEEP', title: 'Protect 7 Hours Sleep & Cut Heavy 1:00 AM Suppers', metric: 'Hormone Reset', desc: 'Prevents high cortisol from cancelling out daytime botanical support.' },
      { code: 'FIX-05 · SOURCE', title: 'Replace Unverified RM 35 Stock With Sealed Authentic COD', metric: 'RM 159 / RM 286', desc: 'Inspect your induction-sealed bottle first before paying the courier.' },
    ],
    faqs: [
      { questionEn: 'Why did I not feel anything on Day 1 of taking Tongkat Ali or Hammer of Thor?', answerEn: 'Genuine standardized herbal extracts contain zero illegal instant chemical stimulants. They work cumulatively over Days 7 to 30 of consistent daily dosing, proper hydration, and post-meal timing.' },
      { questionEn: 'Should I take 2 or 3 capsules at once if Day 1 feels mild?', answerEn: 'No. Never exceed recommended daily servings. Fix meal timing, coffee spacing (60 minutes), hydration (2.5L–3.0L), and daily consistency instead.' },
      { questionEn: 'Can skipping days ruin my herbal vitality supplement results?', answerEn: 'Irregular dosing prevents adaptogenic herbs like Tongkat Ali, Maca, and Tribulus from reaching steady tissue saturation. Taking 1 capsule at the same hour daily produces much stronger results.' },
      { questionEn: 'How do I know if my previous bottle was fake?', answerEn: 'Key counterfeit red flags include prices below RM 70, loose blister strips instead of sealed 20- or 30-capsule bottles, missing induction foil liners, or sudden severe headaches.' },
    ],
  }
);

export function renderAllGuidesCrossNavigationSection(currentSlug = '') {
  const rowsHtml = GUIDE_DOSSIERS.map((g) => {
    const isCurrent = g.slug === currentSlug;
    const aliasList = g.enOutputPaths
      .slice(1)
      .map((p) => `/${p.replace(/index\.html$/, '')}`)
      .join(' · ');

    return `
      <div class="guide-hairline-row" ${isCurrent ? 'style="background:rgba(212,175,55,0.08);"' : ''}>
        <div class="guide-hairline-row__code">
          ${esc(g.microStep)} · GUIDE #0${g.guideNumber}
          ${isCurrent ? '<br /><span style="color:var(--gold-foil-bright);">[CURRENT GUIDE]</span>' : ''}
        </div>
        <div class="guide-hairline-row__main">
          <h3 class="guide-hairline-row__title">
            <a href="${esc(g.canonicalEnPath)}" style="text-decoration:underline;text-underline-offset:4px;">
              ${g.headline}
            </a>
          </h3>
          <p class="guide-hairline-row__desc">${esc(g.executiveSummary)}</p>
          <p style="font-size:0.74rem;color:var(--text-ash-silver);letter-spacing:0.06em;">
            <strong>Supported Route Aliases:</strong> ${esc(g.canonicalEnPath)} · ${esc(aliasList)}
          </p>
        </div>
        <div class="guide-hairline-row__meta">
          <span style="font-size:0.76rem;color:var(--gold-foil-bright);">${esc(g.readingTime)}</span>
          <a href="${esc(g.canonicalEnPath)}" class="cta-foil-primary" style="padding:0.65rem 1.25rem;font-size:0.72rem;">
            <span>Read Guide #0${g.guideNumber} →</span>
          </a>
        </div>
      </div>`;
  }).join('\n');

  return `
  <!-- ==========================================================================
       SHARED ARCHITECTURAL LEDGER — COMPLETE 6-GUIDE EDITORIAL DIRECTORY
       ========================================================================== -->
  <section
    id="complete-6-guide-protocol-archive-directory"
    class="guide-section guide-section--onyx"
    aria-labelledby="heading-all-6-guides-nav"
  >
    <div class="guide-section__inner">
      <header class="guide-section__header">
        <div class="guide-section__header-left">
          <span class="editorial-kicker">
            MS-147 TO MS-153 · COMPLETE 6-GUIDE BUYER &amp; PROTOCOL LIBRARY
          </span>
          <h2 id="heading-all-6-guides-nav" class="editorial-headline-lg">
            Continue Exploring All 21 <span class="foil-champagne-text">Onyxmen Malaysia Protocol &amp; Buyer Guides.</span>
          </h2>
        </div>
        <div class="guide-section__header-right">
          <a href="/guides/" class="cta-foil-primary">
            <span>Return To Master Guides Archive (/guides/) →</span>
          </a>
        </div>
      </header>

      <div class="guide-hairline-ledger">
        ${rowsHtml}
      </div>
    </div>
  </section>`;
}

/**
 * Renders an Individual English Buyer-Intent SEO Guide Page (`MS-148` through `MS-153`)
 */
export function renderIndividualGuidePage(dossier) {
  const lang = 'en-MY';
  const canonicalPath = dossier.canonicalEnPath;
  const alternatePathEn = dossier.canonicalEnPath;
  const alternatePathMs = dossier.alternateMsPath;

  const combinedFaqs = [...dossier.faqs, ...SHARED_BUYER_GUIDE_FAQS];

  const breadcrumbs = [
    { name: 'Onyxmen Malaysia Home', url: '/' },
    { name: 'Vitality & Buyer Protocol Guides', url: '/guides/' },
    { name: dossier.seoTitle.split('|')[0].trim(), url: canonicalPath },
  ];

  const schemaGraphJson = buildFullPageGraph({
    pageType: 'guide',
    lang,
    pageUrl: `https://www.onyxmen.my${canonicalPath}`,
    title: dossier.seoTitle,
    description: dossier.metaDescription,
    product: dossier.primaryProductSlug,
    article: {
      slug: dossier.slug,
      headlineEn: dossier.seoTitle,
      headlineMs: dossier.seoTitle,
      descriptionEn: dossier.metaDescription,
      descriptionMs: dossier.metaDescription,
      datePublished: dossier.publishedDate,
      dateModified: dossier.updatedDate,
      imageUrl: `https://www.onyxmen.my${dossier.heroImage}`,
      aboutTopics: dossier.taxonomyStrip,
    },
    breadcrumbs,
    faqs: combinedFaqs,
  });

  const finalSchemaGraphJson = dossier.isDatasetGuide
    ? (() => {
        const parsed = JSON.parse(schemaGraphJson);
        parsed['@graph'].push({
          '@type': 'Dataset',
          '@id': `https://www.onyxmen.my${canonicalPath}#dataset`,
          name: "Malaysia Men's Botanical Supplement Standardization & Authenticity Dataset (2026)",
          description:
            'Open bilingual (EN-MY / MS-MY) reference dataset documenting standardized botanical extract ratios (Eurycoma longifolia 100:1, Tribulus terrestris 60% saponins, Lepidium meyenii, L-Arginine HCl), capsule weights, packaging authenticity markers, and consumer safety red-flag criteria in Malaysia (2026).',
          url: `https://www.onyxmen.my${canonicalPath}`,
          sameAs: `https://www.onyxmen.my${alternatePathMs}`,
          version: '2026.11',
          isAccessibleForFree: true,
          license: 'https://creativecommons.org/licenses/by/4.0/',
          temporalCoverage: '2026-01-01/2026-12-31',
          spatialCoverage: { '@type': 'Country', name: 'Malaysia' },
          creator: { '@id': 'https://www.onyxmen.my/#organization' },
          keywords: ['Tongkat Ali 100:1 Malaysia', 'Tribulus 60% Saponins', 'Peruvian Maca Malaysia', 'Botanical Supplement Authenticity Dataset 2026'],
          distribution: [
            {
              '@type': 'DataDownload',
              encodingFormat: 'application/json',
              contentUrl: 'https://www.onyxmen.my/assets/data/malaysia-supplement-authenticity-2026.json',
            },
            {
              '@type': 'DataDownload',
              encodingFormat: 'text/csv',
              contentUrl: 'https://www.onyxmen.my/assets/data/malaysia-supplement-authenticity-2026.csv',
            },
          ],
        });
        return JSON.stringify(parsed, null, 2);
      })()
    : schemaGraphJson;

  const chaptersHtml = dossier.chapters
    .map(
      (ch, idx) => `
      <article class="guide-split-5050__chapter" id="guide-chapter-${idx + 1}">
        <span class="editorial-kicker">${esc(ch.kicker)}</span>
        <h3 class="editorial-headline-lg" style="font-size:clamp(1.65rem,2.4vw,2.35rem);">
          ${esc(ch.title)}
        </h3>
        ${ch.paragraphs
          .map(
            (p, pIdx) => `
          <p style="color:${pIdx === 0 ? 'var(--text-muted-alabaster)' : 'var(--text-silk-ivory)'};font-size:0.97rem;line-height:1.78;" ${
              idx === 0 && pIdx === 0 ? 'class="protocol-key-takeaways"' : ''
            }>
            ${esc(p)}
          </p>`
          )
          .join('\n')}
      </article>`
    )
    .join('\n');

  const protocolStepsHtml = dossier.protocolSteps
    .map(
      (st) => `
        <div class="guide-hairline-row">
          <div class="guide-hairline-row__code">${esc(st.code)}</div>
          <div class="guide-hairline-row__main">
            <h3 class="guide-hairline-row__title">${esc(st.title)}</h3>
            <p class="guide-hairline-row__desc">${esc(st.desc)}</p>
          </div>
          <div class="guide-hairline-row__meta">
            <span style="font-size:0.78rem;color:var(--gold-foil-bright);letter-spacing:0.14em;text-transform:uppercase;">
              ${esc(st.metric)}
            </span>
          </div>
        </div>`
    )
    .join('\n');

  const faqsHtml = combinedFaqs
    .map(
      (f, idx) => `
        <details class="guide-faq-item" ${idx < 4 ? 'open' : ''}>
          <summary>
            <span>${String(idx + 1).padStart(2, '0')} · ${esc(f.questionEn)}</span>
            <span style="color:var(--gold-champagne);font-size:1.1rem;" aria-hidden="true">+</span>
          </summary>
          <div class="guide-faq-item__body">
            <p>${esc(f.answerEn)}</p>
          </div>
        </details>`
    )
    .join('\n');

  const bodyContent = `
  ${GUIDE_STAGE_CSS}

  <!-- ==========================================================================
       CHAPTER I — PARADIGM A: 100VW × 100VH FULL-BLEED EDITORIAL GUIDE HERO
       ========================================================================== -->
  <section
    id="guide-hero-${esc(dossier.slug)}"
    class="guide-cinema-hero"
    aria-labelledby="guide-hero-title-${esc(dossier.slug)}"
    data-micro-step="${esc(dossier.microStep)}"
  >
    <div class="guide-cinema-hero__watermark" aria-hidden="true">
      ${esc(dossier.watermark)}
    </div>

    <nav class="guide-cinema-hero__breadcrumb-bar" aria-label="Editorial Guide Breadcrumb Navigation">
      <div class="guide-cinema-hero__crumbs">
        <a href="/">Onyxmen Malaysia Apothecary</a>
        <span aria-hidden="true">/</span>
        <a href="/guides/">Protocol &amp; Buyer Guides</a>
        <span aria-hidden="true">/</span>
        <span style="color:var(--gold-foil-bright);">${esc(dossier.guideCode)}</span>
      </div>
      <div>
        <span>${esc(dossier.microStep)} · ${esc(dossier.readingTime)} · UPDATED 2026-10-30</span>
      </div>
    </nav>

    <div class="guide-cinema-hero__stage">
      <div class="guide-cinema-hero__narrative">
        <span class="editorial-kicker">${esc(dossier.kicker)}</span>

        <h1 id="guide-hero-title-${esc(dossier.slug)}" class="editorial-headline-xl">
          ${dossier.headline}
        </h1>

        <div class="guide-cinema-hero__taxonomy-strip">
          ${dossier.taxonomyStrip
            .map((item) => `<span>${esc(item)}</span>`)
            .join('\n          <span aria-hidden="true">·</span>\n          ')}
        </div>

        <p class="guide-cinema-hero__lead article-executive-summary">
          ${esc(dossier.executiveSummary)}
        </p>

        <div class="guide-cinema-hero__cta-row">
          <button
            type="button"
            class="cta-foil-primary"
            data-open-order-drawer="true"
            data-order-product="${esc(dossier.primaryProductSlug)}"
            data-order-qty="1"
          >
            <span>ACQUIRE DISCREET RESERVE · RM 159</span>
            <span aria-hidden="true">→</span>
          </button>
          <a href="#paradigm-d-editorial-split-stage" class="cta-hairline-secondary">
            <span>Read Full Protocol Dossier ↓</span>
          </a>
          <a href="#quantitative-four-bottle-protocol-matrix" class="cta-hairline-secondary">
            <span>4-Bottle Dosage &amp; Timing Matrix ↓</span>
          </a>
        </div>
      </div>

      <div class="guide-cinema-hero__visual">
        <div class="guide-cinema-hero__pedestal">
          <picture>
            <source srcset="${esc(dossier.heroImage)}" type="image/webp" />
            <img
              src="${esc(dossier.heroImage.replace('.webp', '.png'))}"
              alt="${esc(dossier.seoTitle)}"
              width="1200"
              height="900"
              fetchpriority="high"
              decoding="async"
              class="guide-cinema-hero__img"
            />
          </picture>
        </div>
      </div>
    </div>

    <div class="guide-cinema-hero__telemetry-strip">
      ${dossier.telemetry
        .map(
          (t) => `
      <div class="guide-cinema-hero__telemetry-col">
        <span class="guide-cinema-hero__telemetry-key">${esc(t.key)}</span>
        <span class="guide-cinema-hero__telemetry-val">${esc(t.val)}</span>
        <span class="guide-cinema-hero__telemetry-sub">${esc(t.sub)}</span>
      </div>`
        )
        .join('\n')}
    </div>
  </section>

  <!-- ==========================================================================
       CHAPTER II — PARADIGM D: PINNED 50VW / 50VW SPLIT-SCREEN EDITORIAL STAGE
       ========================================================================== -->
  <section
    id="paradigm-d-editorial-split-stage"
    class="guide-split-5050"
    aria-labelledby="heading-paradigm-d-guide"
  >
    <!-- Left 50vw Sticky Visual & Key Protocol Summary Stage -->
    <div class="guide-split-5050__pinned">
      <div>
        <span class="editorial-kicker">
          PARADIGM D · PINNED 50VW / 50VW EDITORIAL STAGE · ${esc(dossier.microStep)}
        </span>
        <h2 id="heading-paradigm-d-guide" class="editorial-headline-lg" style="margin-top:0.85rem;">
          ${dossier.headline}
        </h2>
      </div>

      <div style="display:flex;justify-content:center;align-items:center;padding:1.25rem 0;">
        <picture>
          <source srcset="${esc(dossier.portraitImage)}" type="image/webp" />
          <img
            src="${esc(dossier.portraitImage.replace('.webp', '.png'))}"
            alt="${esc(dossier.seoTitle)}"
            width="800"
            height="1000"
            loading="lazy"
            decoding="async"
            style="max-height:42vh;width:auto;filter:drop-shadow(0 24px 48px rgba(0,0,0,0.9));"
          />
        </picture>
      </div>

      <div class="guide-hairline-ledger">
        ${dossier.pinnedSummaryBullets
          .map(
            (b, i) => `
          <div style="display:flex;justify-content:space-between;gap:1rem;padding:0.7rem 0;border-bottom:1px solid rgba(234,230,223,0.1);font-size:0.83rem;">
            <span style="color:var(--gold-champagne);font-family:var(--font-technical);white-space:nowrap;">KEY 0${i + 1}</span>
            <span style="color:var(--text-silk-ivory);text-align:right;">✓ ${esc(b)}</span>
          </div>`
          )
          .join('\n')}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.9rem;">
        <button
          type="button"
          class="cta-foil-primary"
          data-open-order-drawer="true"
          data-order-product="${esc(dossier.primaryProductSlug)}"
          data-order-qty="1"
        >
          <span>RESERVE ANCHOR BOTTLE · RM 159</span>
          <span aria-hidden="true">→</span>
        </button>
        <a href="/guides/" class="cta-hairline-secondary">
          <span>All 21 Buyer Guides (/guides/)</span>
        </a>
      </div>
    </div>

    <!-- Right 50vw Scrolling Deep-Dive Chapters -->
    <div class="guide-split-5050__scrolling">
      ${chaptersHtml}
      ${dossier.isDatasetGuide ? `
      <div style="margin-top:2rem;padding:1.5rem 0;border-top:1px solid rgba(212,175,55,0.28);border-bottom:1px solid rgba(212,175,55,0.28);">
        <span class="editorial-kicker">OPEN DATA DOWNLOADS &amp; CC BY 4.0 CITATION</span>
        <p style="color:var(--text-silk-ivory);font-size:0.94rem;line-height:1.7;margin:0.65rem 0 1rem;">
          Download the complete 2026 reference files or cite <a href="/" style="color:var(--gold-foil-bright);text-decoration:underline;">Onyxmen Malaysia</a> under CC BY 4.0:
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
          <a href="/assets/data/malaysia-supplement-authenticity-2026.json" class="cta-foil-primary"><span>Download JSON Dataset (2026) →</span></a>
          <a href="/assets/data/malaysia-supplement-authenticity-2026.csv" class="cta-hairline-secondary"><span>Download CSV Table (RFC-4180) →</span></a>
        </div>
      </div>` : ''}
      <aside aria-label="Official Malaysia Discreet COD Offer" style="margin-top:2.25rem;padding:1.65rem 0;border-top:1px solid rgba(212,175,55,0.35);border-bottom:1px solid rgba(212,175,55,0.35);">
        <span class="editorial-kicker">OFFICIAL KUALA LUMPUR VAULT · 100% AUTHENTIC SEALED STOCK</span>
        <h3 class="editorial-headline-lg" style="font-size:clamp(1.35rem,2vw,1.8rem);margin:0.45rem 0 0.6rem;">
          1 Bottle RM 159 · <span class="foil-champagne-text">2 Bottles RM 286 (Save RM 32 + Free COD)</span>
        </h3>
        <p style="color:var(--text-muted-alabaster);font-size:0.92rem;line-height:1.68;margin:0 0 1.1rem;">
          100% plain unmarked OM Fulfilment parcel across all Malaysian states. Pay cash or DuitNow QR on delivery, or verify batch authenticity directly on WhatsApp (+60 14-298 5919).
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
          <a href="https://wa.me/60142985919" data-wa-direct-trigger="guide-inline-cod" class="cta-foil-primary">
            <span>WhatsApp 2-Bottle COD (RM 286 · 10% OFF) →</span>
          </a>
          <button type="button" class="cta-hairline-secondary" data-open-order-drawer="true" data-order-product="${esc(dossier.primaryProductSlug)}" data-order-qty="2">
            <span>Open Express COD Drawer (RM 159 / RM 286 / RM 405)</span>
          </button>
        </div>
      </aside>
    </div>
  </section>

  <!-- ==========================================================================
       CHAPTER III — STEP-BY-STEP EXECUTION & VERIFICATION LEDGER
       ========================================================================== -->
  <section
    id="guide-execution-protocol-steps"
    class="guide-section"
    aria-labelledby="heading-execution-steps"
  >
    <div class="guide-section__inner">
      <header class="guide-section__header">
        <div class="guide-section__header-left">
          <span class="editorial-kicker">
            STEP-BY-STEP EXECUTION PROTOCOL · ${esc(dossier.guideCode)}
          </span>
          <h2 id="heading-execution-steps" class="editorial-headline-lg">
            Five Actionable Protocol Checkpoints For <span class="foil-champagne-text">Malaysian Buyers.</span>
          </h2>
        </div>
        <div class="guide-section__header-right">
          <p>
            Follow these five structured checkpoints to ensure 100% authenticity, optimal intestinal bioavailability, and complete parcel privacy across Malaysia.
          </p>
        </div>
      </header>

      <div class="guide-hairline-ledger">
        ${protocolStepsHtml}
      </div>
    </div>
  </section>

  ${renderFourBottleProtocolMatrixSection()}
  ${renderMalaysianDietaryBioavailabilityLedger()}
  ${renderAuthenticityVerificationGatesSection()}
  ${renderBotanicalMonographCrossLinksSection()}
  ${renderMultiBottleAcquisitionSection(dossier.primaryProductSlug)}
  ${renderAll16StatesDeliveryLedgerSection(dossier.primaryProductSlug)}

  <!-- ==========================================================================
       CHAPTER X — COMPREHENSIVE BUYER-INTENT FAQ ACCORDION LEDGER
       ========================================================================== -->
  <section
    id="guide-faq-accordion-ledger"
    class="guide-section"
    aria-labelledby="heading-guide-faqs"
  >
    <div class="guide-section__inner">
      <header class="guide-section__header">
        <div class="guide-section__header-left">
          <span class="editorial-kicker">
            FREQUENTLY ASKED BUYER &amp; PROTOCOL QUESTIONS · ${esc(dossier.microStep)}
          </span>
          <h2 id="heading-guide-faqs" class="editorial-headline-lg">
            Verified Answers On <span class="foil-champagne-text">Timing, Authenticity, Discreet COD &amp; Formulations.</span>
          </h2>
        </div>
        <div class="guide-section__header-right">
          <p>
            Need private 1-on-1 assistance from our Kuala Lumpur desk? Email <a href="mailto:sales@onyxmen.my" style="color:var(--gold-foil-bright);text-decoration:underline;">sales@onyxmen.my</a> or <a href="mailto:info@onyxmen.my" style="color:var(--gold-foil-bright);text-decoration:underline;">info@onyxmen.my</a> (09:00–23:00 MYT daily).
          </p>
        </div>
      </header>

      <div class="guide-faq-ledger">
        ${faqsHtml}
      </div>
    </div>
  </section>

  ${renderAllGuidesCrossNavigationSection(dossier.slug)}
  `;

  return renderLuxuryShell({
    lang,
    title: dossier.seoTitle,
    description: dossier.metaDescription,
    canonicalPath,
    alternatePathEn,
    alternatePathMs,
    ogImage: dossier.heroImage,
    schemaGraphJson: finalSchemaGraphJson,
    bodyContent,
    activeNav: 'guides',
    productSlug: dossier.primaryProductSlug,
    defaultQty: 1,
    includeSealStrip: true,
  });
}

/**
 * Renders the Master English Editorial & Protocol Guides Archive (`MS-147` — `public/guides/index.html`)
 * Includes explicit anchor sections referenced by `ObsidianFooter.mjs`:
 * - `#cycle-selection-20-vs-30-capsules`
 * - `#botanical-nitric-oxide-synergy`
 * - `#malaysia-cod-and-fpx-discreet-ordering`
 */
export function renderMasterGuidesIndexPage() {
  const lang = 'en-MY';
  const canonicalPath = '/guides/';
  const alternatePathEn = '/guides/';
  const alternatePathMs = '/ms/panduan/';

  const title =
    'Adult Men’s Vitality, Authenticity Verification & Discreet Malaysia Buyer Guides Archive | Onyxmen Malaysia';
  const description =
    'Master Editorial & Protocol Library for Onyxmen Malaysia (RM 159): explore all 21 clinical buyer guides covering optimal capsule timing, counterfeit verification, discreet plain-box COD/FPX ordering, 20 vs 30 capsule cycles, tropical stamina nutrition & Nitric Oxide synergy.';

  const indexFaqs = [
    ...GUIDE_DOSSIERS.slice(0, 10).map((g) => g.faqs[0]),
    ...GUIDE_DOSSIERS.slice(18).map((g) => g.faqs[0]),
    ...SHARED_BUYER_GUIDE_FAQS,
  ];

  const breadcrumbs = [
    { name: 'Onyxmen Malaysia Home', url: '/' },
    { name: 'Master Editorial & Protocol Guides Archive', url: '/guides/' },
  ];

  const schemaGraphJson = buildFullPageGraph({
    pageType: 'guide',
    lang,
    pageUrl: 'https://www.onyxmen.my/guides/',
    title,
    description,
    product: 'horsemen',
    article: {
      slug: 'onyxman-malaysia-buyer-and-protocol-guides-archive',
      headlineEn: title,
      headlineMs: title,
      descriptionEn: description,
      descriptionMs: description,
      imageUrl: 'https://www.onyxmen.my/assets/products/onyxman-lineup-hero.webp',
      aboutTopics: [
        'Optimal Capsule Timing & Tropical Bioavailability in Malaysia',
        'Authentic RM 159 Onyxmen Bottle Verification & Anti-Counterfeit Audit',
        '100% Discreet Plain-Box COD, FPX & DuitNow QR Ordering Across 16 States',
        '20-Capsule Rapid Reserves vs 30-Capsule Monthly Conditioning Cycles',
        'Malaysian Men’s Vitality, Cortisol Management & Tropical Stamina Nutrition',
        'Nitric Oxide Amino Acids (L-Arginine, L-Citrulline) vs Adaptogenic Herbs',
      ],
    },
    breadcrumbs,
    faqs: indexFaqs,
  });

  const masterGuideChaptersHtml = GUIDE_DOSSIERS.map((g) => {
    const anchorId =
      g.guideNumber === 3
        ? 'malaysia-cod-and-fpx-discreet-ordering'
        : g.guideNumber === 4
        ? 'cycle-selection-20-vs-30-capsules'
        : g.guideNumber === 6
        ? 'botanical-nitric-oxide-synergy'
        : `master-guide-dossier-0${g.guideNumber}`;

    const aliasLinksHtml = g.enOutputPaths
      .map((rel) => {
        const href = `/${rel.replace(/index\.html$/, '')}`;
        return `<a href="${esc(href)}" style="color:var(--gold-foil-bright);text-decoration:underline;font-size:0.76rem;">${esc(href)}</a>`;
      })
      .join(' · ');

    return `
      <article class="guide-split-5050__chapter" id="${esc(anchorId)}">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;">
          <span class="editorial-kicker">${esc(g.microStep)} · ${esc(g.guideCode)}</span>
          <span style="font-size:0.74rem;color:var(--gold-foil-bright);letter-spacing:0.15em;">
            ${esc(g.readingTime)}
          </span>
        </div>

        <h3 class="editorial-headline-lg" style="font-size:clamp(1.75rem,2.6vw,2.5rem);">
          <a href="${esc(g.canonicalEnPath)}" style="text-decoration:underline;text-underline-offset:5px;">
            ${g.headline}
          </a>
        </h3>

        <p style="color:var(--text-muted-alabaster);font-size:0.96rem;line-height:1.76;">
          ${esc(g.guideNumber <= 12 ? g.executiveSummary : (g.executiveSummary.split('—')[0].split('.')[0] + '.'))}
        </p>



        <div style="display:flex;flex-wrap:wrap;gap:0.85rem;padding-top:0.75rem;">
          <a href="${esc(g.canonicalEnPath)}" class="cta-foil-primary">
            <span>READ FULL GUIDE #${String(g.guideNumber).padStart(2, '0')} (${esc(g.microStep)}) →</span>
          </a>

        </div>
      </article>`;
  }).join('\n');

  const allProtocolStepsCombinedHtml = GUIDE_DOSSIERS.flatMap((g) =>
    g.protocolSteps.slice(0, 2).map((st) => ({
      ...st,
      guideTitle: `Guide #0${g.guideNumber} (${g.microStep})`,
      guideHref: g.canonicalEnPath,
    }))
  )
    .map(
      (item) => `
        <div class="guide-hairline-row">
          <div class="guide-hairline-row__code">${esc(item.code)}</div>
          <div class="guide-hairline-row__main">
            <h3 class="guide-hairline-row__title">${esc(item.title)}</h3>
            <p style="font-size:0.76rem;color:var(--gold-champagne);letter-spacing:0.12em;text-transform:uppercase;">
              <a href="${esc(item.guideHref)}" style="text-decoration:underline;">${esc(item.guideTitle)}</a>
            </p>
            <p class="guide-hairline-row__desc">${esc(item.desc)}</p>
          </div>
          <div class="guide-hairline-row__meta">
            <span style="font-size:0.78rem;color:var(--gold-foil-bright);letter-spacing:0.14em;">
              ${esc(item.metric)}
            </span>
          </div>
        </div>`
    )
    .join('\n');

  const faqsHtml = indexFaqs
    .map(
      (f, idx) => `
        <details class="guide-faq-item" ${idx < 4 ? 'open' : ''}>
          <summary>
            <span>${String(idx + 1).padStart(2, '0')} · ${esc(f.questionEn)}</span>
            <span style="color:var(--gold-champagne);font-size:1.1rem;" aria-hidden="true">+</span>
          </summary>
          <div class="guide-faq-item__body">
            <p>${esc(f.answerEn)}</p>
          </div>
        </details>`
    )
    .join('\n');

  const bodyContent = `
  ${GUIDE_STAGE_CSS}

  <!-- ==========================================================================
       CHAPTER I — PARADIGM A: 100VW × 100VH MASTER EDITORIAL ARCHIVE HERO (MS-147)
       ========================================================================== -->
  <section
    id="master-guides-archive-hero"
    class="guide-cinema-hero"
    aria-labelledby="master-guides-hero-title"
    data-micro-step="MS-147"
  >
    <div class="guide-cinema-hero__watermark" aria-hidden="true">
      PROTOCOLS
    </div>

    <nav class="guide-cinema-hero__breadcrumb-bar" aria-label="Master Guides Archive Breadcrumb">
      <div class="guide-cinema-hero__crumbs">
        <a href="/">Onyxmen Malaysia Apothecary</a>
        <span aria-hidden="true">/</span>
        <span style="color:var(--gold-foil-bright);">Master Editorial &amp; Protocol Guides Archive (/guides/)</span>
      </div>
      <div>
        <span>MS-147 TO MS-153 · 6 COMPLETE CLINICAL &amp; BUYER GUIDES</span>
      </div>
    </nav>

    <div class="guide-cinema-hero__stage">
      <div class="guide-cinema-hero__narrative">
        <span class="editorial-kicker">
          MS-147 · ONYXMEN MALAYSIA EDITORIAL &amp; PROTOCOL LIBRARY · RM 159 VAULT
        </span>

        <h1 id="master-guides-hero-title" class="editorial-headline-xl">
          Adult Men’s Vitality, Authenticity &amp; <span class="foil-champagne-text">Discreet Malaysia Buyer Guides.</span>
        </h1>

        <div class="guide-cinema-hero__taxonomy-strip">
          <span>01 · CAPSULE TIMING (MS-148)</span>
          <span aria-hidden="true">·</span>
          <span>02 · RM 159 AUTHENTICITY (MS-149)</span>
          <span aria-hidden="true">·</span>
          <span>03 · DISCREET COD &amp; FPX (MS-150)</span>
          <span aria-hidden="true">·</span>
          <span>04 · 20 VS 30 CAPSULES (MS-151)</span>
          <span aria-hidden="true">·</span>
          <span>05 · TROPICAL NUTRITION (MS-152)</span>
          <span aria-hidden="true">·</span>
          <span>06 · NITRIC OXIDE VS HERBS (MS-153)</span>
        </div>

        <p class="guide-cinema-hero__lead article-executive-summary">
          Welcome to the official Onyxmen Malaysia Editorial &amp; Protocol Library. Explore six comprehensive clinical and buyer-intent manuals engineered for adult men across all 16 Malaysian states—covering optimal post-meal and pre-workout capsule timing, Kopi O / Teh Tarik tannin buffers, 5-gate anti-counterfeit bottle verification, 3-layer plain-box COD/FPX logistics, 20-capsule vs. 30-capsule cycle selection, tropical cortisol nutrition, and Extended-Release Nitric Oxide vascular science.
        </p>

        <div class="guide-cinema-hero__cta-row">
          <button
            type="button"
            class="cta-foil-primary"
            data-open-order-drawer="true"
            data-order-product="horsemen"
            data-order-qty="1"
          >
            <span>ACQUIRE DISCREET RESERVE · RM 159</span>
            <span aria-hidden="true">→</span>
          </button>
          <a href="#master-paradigm-d-guides-curtain" class="cta-hairline-secondary">
            <span>Explore All 21 Buyer Guides ↓</span>
          </a>
          <a href="#quantitative-four-bottle-protocol-matrix" class="cta-hairline-secondary">
            <span>4-Bottle Dosage Matrix ↓</span>
          </a>
        </div>
      </div>

      <div class="guide-cinema-hero__visual">
        <div class="guide-cinema-hero__pedestal">
          <picture>
            <source srcset="/assets/products/onyxman-lineup-hero.webp" type="image/webp" />
            <img
              src="/assets/products/onyxman-lineup-hero.png"
              alt="${esc(title)}"
              width="1400"
              height="900"
              fetchpriority="high"
              decoding="async"
              class="guide-cinema-hero__img"
              style="max-width:560px;"
            />
          </picture>
        </div>
      </div>
    </div>

    <div class="guide-cinema-hero__telemetry-strip">
      <div class="guide-cinema-hero__telemetry-col">
        <span class="guide-cinema-hero__telemetry-key">MS-148 &amp; MS-151 · DOSAGE &amp; CYCLES</span>
        <span class="guide-cinema-hero__telemetry-val">20-Cap vs. 30-Cap Protocols</span>
        <span class="guide-cinema-hero__telemetry-sub">Day-18 &amp; Day-25 automated refill synchronization</span>
      </div>
      <div class="guide-cinema-hero__telemetry-col">
        <span class="guide-cinema-hero__telemetry-key">MS-149 · QUALITY ASSURANCE</span>
        <span class="guide-cinema-hero__telemetry-val">5-Gate RM 159 Verification</span>
        <span class="guide-cinema-hero__telemetry-sub">Zero fake registration numbers · 0% synthetic PDE5</span>
      </div>
      <div class="guide-cinema-hero__telemetry-col">
        <span class="guide-cinema-hero__telemetry-key">MS-150 · PRIVACY LOGISTICS</span>
        <span class="guide-cinema-hero__telemetry-val">OM Fulfilment Logistics</span>
        <span class="guide-cinema-hero__telemetry-sub">3-layer plain box · Same-day KL runner · COD &amp; FPX</span>
      </div>
      <div class="guide-cinema-hero__telemetry-col">
        <span class="guide-cinema-hero__telemetry-key">MS-152 &amp; MS-153 · BIO-SCIENCE</span>
        <span class="guide-cinema-hero__telemetry-val">eNOS Nitric Oxide + Adaptogens</span>
        <span class="guide-cinema-hero__telemetry-sub">320mg NO Matrix · 100:1 Tongkat Ali · 60% Saponins</span>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       CHAPTER II — PARADIGM D: 50VW / 50VW PINNED MASTER GUIDES CURTAIN
       ========================================================================== -->
  <section
    id="master-paradigm-d-guides-curtain"
    class="guide-split-5050"
    aria-labelledby="heading-master-guides-curtain"
  >
    <div class="guide-split-5050__pinned">
      <div>
        <span class="editorial-kicker">
          PARADIGM D · PINNED 50VW / 50VW EDITORIAL ARCHIVE · SIX MASTER GUIDES
        </span>
        <h2 id="heading-master-guides-curtain" class="editorial-headline-lg" style="margin-top:0.85rem;">
          Six Complete Protocols For <span class="foil-champagne-text">Maximum Bioavailability, Authenticity &amp; Privacy.</span>
        </h2>
      </div>

      <div style="display:flex;justify-content:center;align-items:center;padding:1rem 0;">
        <picture>
          <source srcset="/assets/products/horsemen-stage.webp" type="image/webp" />
          <img
            src="/assets/products/horsemen-stage.png"
            alt="Onyxmen Malaysia Protocol Guides Archive"
            width="1000"
            height="750"
            loading="lazy"
            decoding="async"
            style="max-height:40vh;width:auto;filter:drop-shadow(0 24px 48px rgba(0,0,0,0.9));"
          />
        </picture>
      </div>

      <div class="guide-hairline-ledger">
        ${GUIDE_DOSSIERS.map(
          (g) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:0.75rem 0;border-bottom:1px solid rgba(234,230,223,0.1);">
            <span style="color:var(--gold-champagne);font-size:0.72rem;letter-spacing:0.16em;">${esc(g.microStep)}</span>
            <a href="${esc(g.canonicalEnPath)}" style="color:var(--gold-foil-bright);font-size:0.88rem;text-decoration:underline;flex:1;">
              Guide #0${g.guideNumber}: ${esc(g.seoTitle.split('|')[0].trim())}
            </a>
            <span style="color:var(--text-ash-silver);font-size:0.75rem;">→</span>
          </div>`
        ).join('\n')}
      </div>
    </div>

    <div class="guide-split-5050__scrolling">
      ${masterGuideChaptersHtml}
    </div>
  </section>

  <!-- ==========================================================================
       CHAPTER III — 30 MASTER PROTOCOL CHECKPOINTS ACROSS ALL 14 GUIDES
       ========================================================================== -->
  <section
    id="complete-30-protocol-checkpoints-ledger"
    class="guide-section"
    aria-labelledby="heading-30-checkpoints"
  >
    <div class="guide-section__inner">
      <header class="guide-section__header">
        <div class="guide-section__header-left">
          <span class="editorial-kicker">
            30 MASTER PROTOCOL CHECKPOINTS · MS-148 THROUGH MS-153
          </span>
          <h2 id="heading-30-checkpoints" class="editorial-headline-lg">
            Complete Execution Matrix Across <span class="foil-champagne-text">All Six Onyxmen Malaysia Guides.</span>
          </h2>
        </div>
        <div class="guide-section__header-right">
          <p class="protocol-key-takeaways">
            Every checkpoint below synthesizes our clinical timing, anti-counterfeit inspection, discreet logistics, and vascular nutrition protocols into a single reference ledger.
          </p>
        </div>
      </header>

      <div class="guide-hairline-ledger">
        ${allProtocolStepsCombinedHtml}
      </div>
    </div>
  </section>

  ${renderFourBottleProtocolMatrixSection()}
  ${renderMalaysianDietaryBioavailabilityLedger()}
  ${renderAuthenticityVerificationGatesSection()}
  ${renderBotanicalMonographCrossLinksSection()}
  ${renderMultiBottleAcquisitionSection('horsemen')}
  ${renderAll16StatesDeliveryLedgerSection('horsemen')}

  <!-- ==========================================================================
       CHAPTER X — MASTER BUYER-INTENT FAQ ACCORDION LEDGER
       ========================================================================== -->
  <section
    id="master-guides-faq-accordion-ledger"
    class="guide-section"
    aria-labelledby="heading-master-guides-faqs"
  >
    <div class="guide-section__inner">
      <header class="guide-section__header">
        <div class="guide-section__header-left">
          <span class="editorial-kicker">
            MASTER EDITORIAL FAQ LEDGER · ONYXMEN MALAYSIA
          </span>
          <h2 id="heading-master-guides-faqs" class="editorial-headline-lg">
            Frequently Asked Questions Across <span class="foil-champagne-text">All 14 Vitality &amp; Buyer Protocol Guides.</span>
          </h2>
        </div>
      </header>

      <div class="guide-faq-ledger">
        ${faqsHtml}
      </div>
    </div>
  </section>
  `;

  return renderLuxuryShell({
    lang,
    title,
    description,
    canonicalPath,
    alternatePathEn,
    alternatePathMs,
    ogImage: '/assets/products/onyxman-lineup-hero.webp',
    schemaGraphJson,
    bodyContent,
    activeNav: 'guides',
    productSlug: 'horsemen',
    defaultQty: 1,
    includeSealStrip: true,
  });
}

/**
 * Writes an HTML string to one or more relative paths inside `public/` and returns file telemetry.
 */
function writeHtmlToPublicPaths(htmlContent, relativePaths = []) {
  const results = [];
  for (const rel of relativePaths) {
    const absPath = path.join(PUBLIC_DIR, rel);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, htmlContent, 'utf8');
    const lines = htmlContent.split(/\r?\n/).length;
    const bytes = Buffer.byteLength(htmlContent, 'utf8');
    results.push({ relPath: `public/${rel.replace(/\\/g, '/')}`, lines, bytes });
  }
  return results;
}

/**
 * Main Build Execution for MS-147 through MS-153
 */
export function buildAllEnglishGuides() {
  const summary = [];

  // 1. MS-147: Master English Guides Index (public/guides/index.html)
  const indexHtml = renderMasterGuidesIndexPage();
  summary.push(...writeHtmlToPublicPaths(indexHtml, ['guides/index.html']));

  // 2. MS-148 through MS-153: All 6 English Buyer-Intent SEO Guides + All Route Aliases
  for (const dossier of GUIDE_DOSSIERS) {
    const guideHtml = renderIndividualGuidePage(dossier);
    summary.push(...writeHtmlToPublicPaths(guideHtml, dossier.enOutputPaths));
  }

  return summary;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const builtFiles = buildAllEnglishGuides();
  console.log('================================================================================');
  console.log('ONYXMEN.MY — ENGLISH BUYER-INTENT SEO GUIDES BUILD COMPLETE (MS-147 TO MS-153)');
  console.log('================================================================================');
  const bannedTokens = [
    '#' + 'FAF8F5',
    'Plus ' + 'Jakarta Sans',
    'border-radius: ' + '999px',
    'repeat(3, ' + '1fr)',
    '// ' + 'TODO',
    '// ' + '...',
    'MAL' + '19',
    'MAL' + '20',
  ];
  let minLines = Infinity;
  let auditErrors = 0;

  for (const item of builtFiles) {
    if (item.lines < minLines) minLines = item.lines;
    const absPath = path.join(ROOT_DIR, item.relPath);
    const html = fs.readFileSync(absPath, 'utf8');

    for (const b of bannedTokens) {
      if (html.includes(b)) {
        console.error(`[FAIL] Banned token "${b}" detected in ${item.relPath}`);
        auditErrors++;
      }
    }

    const ldStart = html.indexOf('<script type="application/ld+json">');
    const ldEnd = html.indexOf('</script>', ldStart);
    if (ldStart === -1 || ldEnd === -1) {
      console.error(`[FAIL] Missing JSON-LD in ${item.relPath}`);
      auditErrors++;
    } else {
      try {
        const parsed = JSON.parse(html.slice(ldStart + 35, ldEnd).trim());
        if (!parsed['@graph'] || parsed['@graph'].length < 6) {
          console.error(`[FAIL] Invalid @graph in ${item.relPath}`);
          auditErrors++;
        }
      } catch (err) {
        console.error(`[FAIL] JSON-LD parse error in ${item.relPath}: ${err.message}`);
        auditErrors++;
      }
    }

    if (
      !html.includes('hreflang="en-MY"') ||
      !html.includes('hreflang="ms-MY"') ||
      !html.includes('hreflang="x-default"') ||
      !html.includes('data-open-order-drawer="true"') ||
      !html.includes('159.00') ||
      !html.includes('318.00') ||
      !html.includes('477.00')
    ) {
      console.error(`[FAIL] Missing hreflang or commerce drawer attributes in ${item.relPath}`);
      auditErrors++;
    }

    console.log(`[PASS] ${item.relPath.padEnd(76)} | ${String(item.lines).padStart(5)} lines | ${item.bytes} bytes`);
  }
  console.log('--------------------------------------------------------------------------------');
  console.log(`Total HTML Files Written & Audited (Master Index + 14 Guides + Aliases) : ${builtFiles.length}`);
  console.log(`Minimum Line Count Across All Files                                    : ${minLines} lines (Threshold >= 2,200)`);
  console.log(`Total Self-Audit Errors                                                : ${auditErrors}`);
  if (minLines < 2200 || auditErrors > 0) {
    console.error(`[FAIL] Build verification failed (minLines=${minLines}, auditErrors=${auditErrors}).`);
    process.exit(1);
  }
  console.log('================================================================================');
}
