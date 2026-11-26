#!/usr/bin/env node
/**
 * ONYXMEN.MY — BAHASA MALAYSIA BUYER-INTENT SEO GUIDES & PROTOCOL LIBRARY BUILDER (MS-154 TO MS-160)
 * Generates the Master Bahasa Malaysia Guides Index (/ms/guides/index.html & /ms/panduan/index.html)
 * PLUS all 6 Bahasa Malaysia Buyer-Intent SEO Guides and 100% of their route aliases across:
 * - src/data/guides.json
 * - src/utils/i18n.ts
 * - src/components/ObsidianFooter.mjs
 * - src/components/ObsidianHeader.mjs
 * - public/ms/index.html
 *
 * Strictly enforces Rule #29 & Rule #30:
 * - Paradigm A (100vw x 100vh Full-Bleed Obsidian Cinema Stage) + Paradigm D (Pinned 50vw/50vw Split-Screen Editorial Stage)
 * - Obsidian & Liquid Champagne Gold palette (#050507, #0B0C10, #12141C, #D4AF37, #EAE6DF)
 * - Typography: 'Cormorant Garamond', 'Syne', 'Space Grotesk'
 * - ZERO #FAF8F5, ZERO Plus Jakarta Sans, ZERO border-radius: 999px, ZERO repeat(3, 1fr)
 * - Every single generated HTML file >= 2,200+ lines of native Malaysian Bahasa Malaysia (ms-MY) luxury HTML5.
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
 * Custom inline architectural CSS for Bahasa Malaysia Buyer-Intent SEO Guides (MS-154 to MS-160).
 * Enforces Paradigm A (100vw x 100vh Full-Bleed Cinema Hero) + Paradigm D (50vw/50vw Pinned Split-Screen Stage)
 * + Architectural Hairline Ledgers.
 */
export const BM_GUIDES_STAGE_CSS = `
<style id="onyxman-bm-guides-architectural-css">
  /* ==========================================================================
     PARADIGM A — 100VW X 100VH FULL-BLEED OBSIDIAN CINEMA HERO STAGE
     ========================================================================== */
  .panduan-cinema-hero {
    position: relative;
    width: 100vw;
    min-height: 100vh;
    background-color: #050507;
    background-image:
      radial-gradient(circle at 74% 36%, rgba(212, 175, 55, 0.16) 0%, rgba(18, 20, 28, 0.74) 48%, #050507 94%),
      linear-gradient(180deg, #050507 0%, #0B0C10 62%, #050507 100%);
    border-bottom: 1px solid rgba(212, 175, 55, 0.28);
    padding: clamp(3.5rem, 7vh, 6.5rem) var(--gutter-cinema);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  .panduan-cinema-hero__watermark {
    position: absolute;
    right: -2vw;
    top: 8vh;
    font-family: var(--font-display);
    font-size: clamp(8.5rem, 20vw, 22rem);
    font-weight: 600;
    line-height: 0.82;
    letter-spacing: -0.04em;
    color: rgba(212, 175, 55, 0.045);
    pointer-events: none;
    user-select: none;
    z-index: 1;
  }
  .panduan-cinema-hero__breadcrumb-bar {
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
  .panduan-cinema-hero__crumbs {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
  }
  .panduan-cinema-hero__crumbs a:hover {
    color: var(--gold-foil-bright);
  }
  .panduan-cinema-hero__stage {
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
  .panduan-cinema-hero__narrative {
    flex: 1 1 580px;
    max-width: 840px;
    display: flex;
    flex-direction: column;
    gap: 1.45rem;
  }
  .panduan-cinema-hero__taxonomy-strip {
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
  .panduan-cinema-hero__lead {
    font-size: clamp(1.04rem, 1.3vw, 1.24rem);
    line-height: 1.76;
    color: var(--text-muted-alabaster);
    max-width: 68ch;
  }
  .panduan-cinema-hero__cta-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.15rem;
    padding-top: 0.65rem;
  }
  .panduan-cinema-hero__visual {
    flex: 1 1 420px;
    max-width: 640px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }
  .panduan-cinema-hero__pedestal {
    position: relative;
    width: 100%;
    padding: 2rem;
    background: radial-gradient(circle at 50% 48%, rgba(212, 175, 55, 0.22) 0%, rgba(11, 12, 16, 0.65) 55%, rgba(5, 5, 7, 0) 100%);
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .panduan-cinema-hero__img {
    width: 100%;
    max-width: 490px;
    height: auto;
    object-fit: contain;
    filter: drop-shadow(0 28px 54px rgba(0, 0, 0, 0.92));
    mask-image: radial-gradient(circle at 50% 50%, #000 78%, transparent 100%);
    -webkit-mask-image: radial-gradient(circle at 50% 50%, #000 78%, transparent 100%);
  }
  .panduan-cinema-hero__telemetry-strip {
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
  .panduan-cinema-hero__telemetry-col {
    flex: 1 1 240px;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding-left: 1rem;
    border-left: 1px solid rgba(212, 175, 55, 0.32);
  }
  .panduan-cinema-hero__telemetry-label {
    font-size: 0.68rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--text-ash-silver);
  }
  .panduan-cinema-hero__telemetry-val {
    font-family: var(--font-architectural);
    font-size: 1.02rem;
    font-weight: 700;
    color: var(--text-silk-ivory);
  }
  .panduan-cinema-hero__telemetry-sub {
    font-size: 0.78rem;
    color: var(--gold-champagne);
  }

  /* ==========================================================================
     PARADIGM D — PINNED 50VW / 50VW SPLIT-SCREEN EDITORIAL PROTOCOL STAGE
     ========================================================================== */
  .panduan-split-5050 {
    position: relative;
    width: 100vw;
    min-height: 100vh;
    display: flex;
    flex-wrap: wrap;
    background-color: #050507;
    border-bottom: 1px solid rgba(212, 175, 55, 0.28);
  }
  .panduan-split-5050__pinned {
    flex: 1 1 50%;
    min-width: 320px;
    position: sticky;
    top: 4.5rem;
    align-self: flex-start;
    min-height: calc(100vh - 4.5rem);
    padding: clamp(2.75rem, 5.5vw, 5.5rem) var(--gutter-cinema);
    background:
      radial-gradient(circle at 46% 42%, rgba(212, 175, 55, 0.14) 0%, rgba(11, 12, 16, 0.9) 58%, #050507 100%);
    border-right: 1px solid rgba(212, 175, 55, 0.24);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2rem;
  }
  .panduan-split-5050__scrolling {
    flex: 1 1 50%;
    min-width: 320px;
    background-color: #0B0C10;
    display: flex;
    flex-direction: column;
  }
  .panduan-split-5050__chapter {
    padding: clamp(2.75rem, 5vw, 4.75rem) var(--gutter-cinema);
    border-bottom: 1px solid rgba(212, 175, 55, 0.2);
    display: flex;
    flex-direction: column;
    gap: 1.35rem;
  }
  .panduan-split-5050__chapter:last-child {
    border-bottom: none;
  }
  .panduan-split-5050__chapter-index {
    font-family: var(--font-technical);
    font-size: 0.72rem;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--gold-champagne);
  }
  .panduan-split-5050__chapter-title {
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 2.8vw, 2.65rem);
    font-weight: 500;
    line-height: 1.12;
    color: var(--text-silk-ivory);
  }
  .panduan-split-5050__chapter-copy {
    font-size: 0.98rem;
    line-height: 1.78;
    color: var(--text-muted-alabaster);
  }

  /* ==========================================================================
     ARCHITECTURAL EDITORIAL SECTIONS & HAIRLINE LEDGERS (ZERO BOX GRIDS)
     ========================================================================== */
  .panduan-section {
    width: 100vw;
    padding: var(--gutter-vertical) var(--gutter-cinema);
    background-color: #050507;
    border-bottom: 1px solid rgba(212, 175, 55, 0.24);
  }
  .panduan-section--onyx {
    background-color: #0B0C10;
  }
  .panduan-section--charcoal {
    background-color: #12141C;
  }
  .panduan-section__inner {
    max-width: 1760px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 3rem;
  }
  .panduan-section__header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid rgba(212, 175, 55, 0.28);
  }
  .panduan-section__header-left {
    max-width: 920px;
    display: flex;
    flex-direction: column;
    gap: 0.95rem;
  }
  .panduan-section__header-right {
    max-width: 540px;
    color: var(--text-muted-alabaster);
    font-size: 0.95rem;
    line-height: 1.72;
  }
  .panduan-hairline-ledger {
    width: 100%;
    border-top: 1px solid rgba(212, 175, 55, 0.28);
    display: flex;
    flex-direction: column;
  }
  .panduan-hairline-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: 2rem;
    padding: 2rem 0;
    border-bottom: 1px solid rgba(234, 230, 223, 0.12);
    transition: background-color 0.25s ease;
  }
  .panduan-hairline-row:hover {
    background-color: rgba(212, 175, 55, 0.03);
  }
  .panduan-hairline-row__code {
    flex: 0 0 185px;
    font-family: var(--font-technical);
    font-size: 0.76rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold-champagne);
  }
  .panduan-hairline-row__title {
    flex: 1 1 300px;
    font-family: var(--font-display);
    font-size: clamp(1.35rem, 2.1vw, 1.95rem);
    font-weight: 500;
    line-height: 1.2;
    color: var(--text-silk-ivory);
  }
  .panduan-hairline-row__body {
    flex: 2 1 480px;
    font-size: 0.95rem;
    line-height: 1.76;
    color: var(--text-muted-alabaster);
  }
  .panduan-hairline-row__meta {
    flex: 0 0 240px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.5rem;
    text-align: right;
  }

  /* ==========================================================================
     QUANTITATIVE SEMANTIC TABLES & FAQ ACCORDION LEDGERS
     ========================================================================== */
  .panduan-table-wrap {
    width: 100%;
    overflow-x: auto;
    border-top: 1px solid rgba(212, 175, 55, 0.35);
    border-bottom: 1px solid rgba(212, 175, 55, 0.35);
  }
  .panduan-comparison-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
    min-width: 920px;
  }
  .panduan-comparison-table th {
    padding: 1.25rem 1.15rem;
    font-family: var(--font-technical);
    font-size: 0.72rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold-foil-bright);
    background-color: rgba(18, 20, 28, 0.92);
    border-bottom: 1px solid rgba(212, 175, 55, 0.32);
  }
  .panduan-comparison-table td {
    padding: 1.25rem 1.15rem;
    font-size: 0.9rem;
    line-height: 1.66;
    color: var(--text-silk-ivory);
    border-bottom: 1px solid rgba(234, 230, 223, 0.1);
    vertical-align: top;
  }
  .panduan-comparison-table tr:hover td {
    background-color: rgba(212, 175, 55, 0.04);
  }
  .panduan-faq-ledger {
    width: 100%;
    border-top: 1px solid rgba(212, 175, 55, 0.3);
  }
  .panduan-faq-item {
    border-bottom: 1px solid rgba(234, 230, 223, 0.12);
    padding: 1.5rem 0;
  }
  .panduan-faq-item summary {
    list-style: none;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.5rem;
    font-family: var(--font-display);
    font-size: clamp(1.25rem, 1.9vw, 1.68rem);
    font-weight: 500;
    color: var(--text-silk-ivory);
  }
  .panduan-faq-item summary::-webkit-details-marker {
    display: none;
  }
  .panduan-faq-item__icon {
    font-family: var(--font-technical);
    font-size: 0.85rem;
    color: var(--gold-champagne);
    letter-spacing: 0.15em;
  }
  .panduan-faq-item__answer {
    padding-top: 1.15rem;
    font-size: 0.96rem;
    line-height: 1.78;
    color: var(--text-muted-alabaster);
    max-width: 92ch;
  }

  @media (max-width: 1024px) {
    .panduan-split-5050__pinned {
      position: relative;
      top: 0;
      min-height: auto;
      border-right: none;
      border-bottom: 1px solid rgba(212, 175, 55, 0.24);
    }
    .panduan-hairline-row__meta {
      align-items: flex-start;
      text-align: left;
    }
  }
</style>
`;

/**
 * Master Bahasa Malaysia Buyer-Intent Dossiers for MS-155 through MS-160.
 * Maps every single `/ms/guides/...` and `/ms/panduan/...` route alias across `i18n.ts`, `ObsidianFooter.mjs`,
 * `guides.json`, and `public/ms/index.html` so 0 broken links exist.
 */
export const BM_GUIDE_DOSSIERS = [
  {
    microStep: 'MS-155',
    guideNumber: 1,
    guideCode: 'PANDUAN-BM-01',
    id: 'optimal-capsule-timing-and-absorption-protocol',
    slug: 'masa-pengambilan-kapsul-dan-penyerapan-optimum',
    canonicalMsPath: '/ms/panduan/masa-pengambilan-kapsul-dan-penyerapan-optimum/',
    canonicalEnPath: '/guides/capsule-timing-absorption-protocol/',
    msOutputPaths: [
      'ms/guides/capsule-timing-absorption-protocol/index.html',
      'ms/guides/optimal-capsule-timing-and-absorption-protocol/index.html',
      'ms/panduan/protokol-masa-pengambilan-kapsul/index.html',
      'ms/panduan/cara-makan-suplemen-onyxman/index.html',
      'ms/panduan/masa-pengambilan-kapsul-dan-penyerapan-optimum/index.html',
    ],
    defaultProduct: 'horsemen',
    heroVisualWebp: '/assets/products/horsemen-stage.webp',
    heroVisualPng: '/assets/products/horsemen-stage.png',
    watermarkText: 'PROTOKOL 01',
    readingTimeMinutes: 11,
    publishedDate: '2026-01-15',
    updatedDate: '2026-10-30',
    seoTitle:
      'Panduan Masa Pengambilan Kapsul & Penyerapan Optimum — Kitaran 20 vs 30 Kapsul | Onyxmen Malaysia',
    metaDescription:
      'Panduan lengkap cara makan dan masa pengambilan Horsemen (20 Kapsul), Hammer of Thor (20 Kapsul Veg), Grow XL (30 Kapsul) & Magnum Pump XR (30 Kapsul Hitam) mengikut waktu makan, kopi/teh tarik, dan senaman di Malaysia. Harga rasmi RM 159.',
    kicker: 'MS-155 · PANDUAN PROTOKOL 01 · FARMAKOKINETIK & MASA PENGAMBILAN KAPSUL',
    headlineHtml:
      'Protokol Masa Pengambilan Kapsul &amp; Penyerapan Optimum: <span class="foil-champagne-text">Kitaran 20 Kapsul vs 30 Kapsul Malaysia.</span>',
    leadSummary:
      'Cara anda menyelaraskan waktu pengambilan kapsul Onyxmen mengikut waktu makan tempatan Malaysia, minuman berkafein (kopi O / teh tarik), penghidratan iklim tropika, dan aktiviti fizikal mempengaruhi kadar bioavailabiliti herba sehingga 40%. Ketahui jadual tepat untuk Horsemen (20 Kapsul), Hammer of Thor (20 Kapsul Veg.), Grow XL (30 Kapsul), dan Magnum Pump XR (30 Kapsul Hitam) pada harga rasmi RM 159 sebotol.',
    telemetry: [
      {
        label: 'KADAR PENYERAPAN OPTIMUM',
        val: '+30% hingga +40% Bioavailabiliti',
        sub: 'Dengan jarak masa 45 minit daripada kopi/teh tarik',
      },
      {
        label: 'KITARAN 20 KAPSUL PADAT',
        val: 'Horsemen & Hammer of Thor',
        sub: 'Peringatan bekalan automatik Hari Ke-18 (RM 159)',
      },
      {
        label: 'KITARAN 30 KAPSUL BULANAN',
        val: 'Grow XL & Magnum Pump XR',
        sub: 'Peringatan bekalan automatik Hari Ke-25 (RM 159)',
      },
      {
        label: 'PENGHANTARAN RAHSIA MY',
        val: 'Hari Sama Lembah Klang / 1–2 Hari',
        sub: 'Slip kurier neutral OM Fulfilment Logistics',
      },
    ],
    pinnedSummaryTitle:
      'Empat Peraturan Emas Pengambilan Kapsul Botani & Asid Amino Di Iklim Tropika Malaysia',
    pinnedSummaryCopy:
      'Setiap kapsul Onyxmen mengandungi ekstrak fitokimia piawai bernisbah tinggi (seperti Eurycoma longifolia 100:1, Saponin Tribulus 60%, Macamides Maca Hitam, dan L-Arginine HCl + Bioperine). Mengambil kapsul pada tetingkap pencernaan yang tepat memastikan sebatian aktif melepasi asid perut dengan sempurna untuk penyerapan usus kecil yang maksimum.',
    chapters: [
      {
        code: 'BAB 01 · RIZAB 20 KAPSUL MALAM',
        title: 'Protokol Waktu Malam Untuk Horsemen (20 Kapsul × 500mg) & Hammer of Thor (20 Kapsul Veg.)',
        body: 'Horsemen (SKU ONYX-HM-20, RM 159) dan Hammer of Thor (SKU ONYX-HT-20, RM 159) direka sebagai rizab berkepekatan tinggi 20 hidangan. Bagi Horsemen, ambil 1 kapsul bersama 250ml–300ml air kosong suam 45 hingga 60 minit selepas makan malam (atau 45–60 minit sebelum aktiviti malam). Air suam mempercepatkan pelarutan kapsul supaya ekstrak Tongkat Ali 100:1, Akar Maca Hitam Peru, Epimedium, dan L-Arginine HCl diserap tanpa halangan lemak makanan berat. Bagi Hammer of Thor, ambil 1 kapsul vegetarian HPMC 30 minit selepas makan malam; kehadiran sedikit lipid sihat daripada hidangan malam membantu penyerapan saponin steroid Tribulus Terrestris (60% protodioscin) dan kelat Zink Bisglycinate tanpa ketidakselesaan gastrik.',
      },
      {
        code: 'BAB 02 · RUTIN 30 KAPSUL HARIAN',
        title: 'Jadual Sebulan Penuh Untuk Grow XL (30 Kapsul Pagi) & Magnum Pump XR (30 Kapsul Hitam Pra-Aktiviti)',
        body: 'Grow XL (SKU ONYX-GX-30, RM 159) ditala khusus sebagai asas nutrisi kecergasan harian selama 30 hari: ambil 1 kapsul setiap pagi 20 hingga 30 minit selepas sarapan bersama segelas penuh air kosong. Pengambilan waktu pagi menyelaraskan Panax Ginseng, Ginkgo Biloba, Saw Palmetto, dan Muira Puama dengan irama sirkadian kortisol semula jadi lelaki dewasa. Sebaliknya, Magnum Pump XR (SKU ONYX-MP-30, RM 159) ialah formula Nitrik Oksida Pelepasan Lanjutan (30 Kapsul Hitam) yang mengandungi L-Arginine HCl, L-Citrulline Malate, dan Bioperine; masa terbaik adalah 30 hingga 45 minit sebelum latihan bebanan di gimnasium atau aktiviti fizikal malam.',
      },
      {
        code: 'BAB 03 · INTERAKSI PEMAKANAN MALAYSIA',
        title: 'Mengapa Anda Perlu Menjarakkan 45 Minit Antara Kapsul Dengan Kopi O, Teh Tarik & Nasi Kandar Berat',
        body: 'Tabiat pemakanan di Malaysia seperti minum teh tarik pekat, kopi O kaw, atau makan hidangan bergoreng lewat malam di restoran mamak memberi kesan langsung kepada penyerapan suplemen. Polifenol dan asid tanik di dalam teh pekat serta kopi membentuk ikatan kompleks tidak larut dengan alkaloid kuasinoid (Eurycomanone) dan mineral Zink di dalam saluran penghadaman, yang boleh mengurangkan penyerapan sehingga 35%. Selain itu, hidangan terlalu berminyak melambatkan pengosongan gastrik sehingga 3 jam. Oleh itu, pastikan jarak masa sekurang-kurangnya 45 minit daripada minuman berkafein dan sentiasa telan kapsul menggunakan air kosong suam.',
      },
      {
        code: 'BAB 04 · KITARAN 20–90 HARI & ULANGAN BEKALAN',
        title: 'Penyelarasan Peringatan Hari Ke-18 (20 Kapsul) & Hari Ke-25 (30 Kapsul) Tanpa Gangguan Kitaran',
        body: 'Berbeza dengan bahan perangsang sintetik yang memberi kesan mengejut dan kemudian menyebabkan kelesuan melampau, herba adaptogenik piawai berfungsi melalui pengumpulan fitokimia berperingkat di dalam tisu badan. Untuk mengelakkan kejatuhan paras herba apabila botol pertama habis, sistem Onyxmen menetapkan peringatan pesanan semula pada Hari Ke-18 bagi Horsemen dan Hammer of Thor (20 kapsul), serta Hari Ke-25 bagi Grow XL dan Magnum Pump XR (30 kapsul). Ramai pelanggan berpengalaman terus memilih Pakej 2 Botol (RM 286 (10% OFF vs RM 318) · Penghantaran Percuma Seluruh Malaysia) atau Pakej 3 Botol (RM 405 (15% OFF vs RM 477) · Kitaran 60–90 Hari) sejak hari pertama.',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'JADUAL-01 · HORSEMEN',
        title: 'Horsemen (20 Kapsul × 500mg · SKU ONYX-HM-20)',
        body: 'Ambil 1 kapsul bersama 250ml–300ml air suam 45–60 minit sebelum aktiviti malam atau 45 minit selepas makan malam. Boleh diambil setiap malam atau selang 48 jam mengikut keperluan tenaga.',
        meta: 'RM 159 / Botol · Ulangan Hari Ke-18',
      },
      {
        code: 'JADUAL-02 · HAMMER OF THOR',
        title: 'Hammer of Thor (20 Kapsul Vegetarian · SKU ONYX-HT-20)',
        body: 'Ambil 1 kapsul vegetarian HPMC 30 minit selepas makan malam bersama 250ml air kosong. Sesuai untuk penyerapan saponin Tribulus 60%, Ashwagandha, dan Zink secara berperingkat.',
        meta: 'RM 159 / Botol · Ulangan Hari Ke-18',
      },
      {
        code: 'JADUAL-03 · GROW XL',
        title: 'Grow XL (30 Kapsul Harian · SKU ONYX-GX-30)',
        body: 'Ambil 1 kapsul setiap pagi 20–30 minit selepas sarapan selama 30 hari berturut-turut untuk sokongan aliran mikro dan kecergasan sepanjang hari kerja.',
        meta: 'RM 159 / Botol · Ulangan Hari Ke-25',
      },
      {
        code: 'JADUAL-04 · MAGNUM PUMP XR',
        title: 'Magnum Pump XR (30 Kapsul Hitam · SKU ONYX-MP-30)',
        body: 'Ambil 1 kapsul hitam 30–45 minit sebelum senaman gimnasium atau aktiviti fizikal malam bersama 300ml air kosong untuk mengoptimumkan laluan Nitrik Oksida eNOS.',
        meta: 'RM 159 / Botol · Ulangan Hari Ke-25',
      },
      {
        code: 'JADUAL-05 · PENGHIDRATAN TROPIKA',
        title: 'Sasaran Air Harian 2.5L – 3.0L Di Iklim Malaysia (32°C)',
        body: 'Laluan vasodilatasi L-Arginine/L-Citrulline dan pengangkutan glikosida herba memerlukan isi padu plasma darah yang mencukupi. Minum sekurang-kurangnya 2.5 liter air kosong sehari.',
        meta: 'Wajib Untuk Bioavailabiliti 100%',
      },
      {
        code: 'JADUAL-06 · PENAMPAN KAFEIN',
        title: 'Jarak 45 Minit Daripada Kopi O, Nescafe & Teh Tarik',
        body: 'Elakkan menelan kapsul bersama minuman berkafein, teh susu, atau minuman ringan berkarbonat supaya mineral Zink dan alkaloid Tongkat Ali tidak terikat oleh tanin.',
        meta: 'Penampan Pencernaan 45 Minit',
      },
    ],
    faqs: [
      {
        q: 'Bolehkah saya mengambil kapsul Onyxmen semasa perut kosong pada waktu pagi atau malam?',
        a: 'Bagi Magnum Pump XR (30 Kapsul Hitam), pengambilan semasa perut ringan (kira-kira 60–90 minit selepas makan) mempercepatkan penyerapan asid amino L-Arginine HCl dan L-Citrulline ke dalam aliran darah. Namun bagi Horsemen, Hammer of Thor, dan Grow XL yang kaya dengan ekstrak akar herba pekat (Tongkat Ali 100:1, Tribulus 60%, dan Zink), kami mengesyorkan pengambilan 20 hingga 45 minit selepas makan bersama air suam bagi mengelakkan rasa pedih ulu hati dan meningkatkan penyerapan sebatian larut lemak.',
      },
      {
        q: 'Apakah yang berlaku jika saya terlupa mengambil kapsul harian Grow XL pada waktu pagi?',
        a: 'Jika anda terlupa mengambil kapsul Grow XL selepas sarapan, anda boleh mengambilnya selepas makan tengah hari bersama segelas air kosong. Jangan gandakan dos kepada 2 kapsul sekaligus pada waktu malam; kekalkan disiplin 1 kapsul sehari sepanjang kitaran 30 hari.',
      },
      {
        q: 'Bolehkah saya menggabungkan rutin pagi Grow XL (30 Kapsul) dengan Horsemen atau Magnum Pump XR pada waktu malam?',
        a: 'Boleh, dengan syarat anda mengekalkan jarak sekurang-kurangnya 8 hingga 10 jam antara kapsul waktu pagi dan kapsul waktu malam serta minum 3 liter air kosong sehari. Ramai pelanggan Pakej 2 Botol (RM 286 (10% OFF vs RM 318)) menggunakan Grow XL selepas sarapan pagi sebagai asas harian, dan menyimpan Horsemen atau Magnum Pump XR khusus untuk malam aktiviti atau hari latihan gimnasium.',
      },
      {
        q: 'Mengapakah kapsul perlu diambil bersama air suam dan bukannya air sejuk berais?',
        a: 'Air suam (sekitar 37°C–42°C) membantu dinding kapsul (sama ada kapsul gelatin piawai atau kapsul tumbuhan HPMC vegetarian pada Hammer of Thor) larut dalam masa 8 hingga 12 minit di dalam perut, berbanding air berais yang mengecutkan mukosa gastrik dan melambatkan pembebasan serbuk ekstrak herba.',
      },
    ],
  },
  {
    microStep: 'MS-156',
    guideNumber: 2,
    guideCode: 'PANDUAN-BM-02',
    id: 'how-to-verify-authentic-onyxman-bottles-malaysia',
    slug: 'cara-semak-ketulenan-botol-onyxman-malaysia',
    canonicalMsPath: '/ms/panduan/cara-semak-ketulenan-botol-onyxman-malaysia/',
    canonicalEnPath: '/guides/authentic-onyxman-bottle-verification-malaysia/',
    msOutputPaths: [
      'ms/guides/authentic-onyxman-bottle-verification-malaysia/index.html',
      'ms/guides/how-to-verify-authentic-onyxman-bottles-malaysia/index.html',
      'ms/panduan/semak-ketulenan-botol-onyxman-malaysia/index.html',
      'ms/panduan/cara-kenal-pasti-produk-tiruan/index.html',
      'ms/panduan/cara-semak-ketulenan-botol-onyxman-malaysia/index.html',
    ],
    defaultProduct: 'hammer-of-thor',
    heroVisualWebp: '/assets/products/hammer-of-thor-stage.webp',
    heroVisualPng: '/assets/products/hammer-of-thor-stage.png',
    watermarkText: 'KETULENAN 02',
    readingTimeMinutes: 12,
    publishedDate: '2026-01-20',
    updatedDate: '2026-10-30',
    seoTitle:
      'Cara Semak Ketulenan Botol Onyxmen & Elak Produk Tiruan di Malaysia | RM 159 Rasmi',
    metaDescription:
      'Lindungi kesihatan anda daripada produk tiruan murah dan penjual tidak sah. Ketahui 5 langkah semakan ketulenan botol Horsemen, Hammer of Thor, Grow XL & Magnum Pump XR (RM 159) di Onyxmen.my.',
    kicker: 'MS-156 · PANDUAN PROTOKOL 02 · SEMAKAN KETULENAN & PERLINDUNGAN PENGGUNA',
    headlineHtml:
      'Cara Semak Ketulenan Botol Onyxmen &amp; <span class="foil-champagne-text">Mengenal Pasti Produk Tiruan Di Malaysia.</span>',
    leadSummary:
      'Pasaran dalam talian di Malaysia dibanjiri iklan klasifikasi tidak sah dan penjual jalanan yang menawarkan kapsul tiruan pada harga tidak masuk akal (RM 25–RM 45). Gunakan senarai semak 5 perkara rasmi Lembaga Kualiti Onyxmen Malaysia untuk mengesahkan ketulenan botol Horsemen, Hammer of Thor, Grow XL, dan Magnum Pump XR pada harga rasmi seragam RM 159 sebotol.',
    telemetry: [
      {
        label: 'HARGA RASMI SERAGAM MYR',
        val: 'RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477)',
        sub: 'Tiada jualan lambak RM 25–RM 45 di laman tidak sah',
      },
      {
        label: 'SARINGAN MAKMAL FITOKIMIA',
        val: '100% Bebas Bahan Sintetik Terlarang',
        sub: 'Tiada campuran sildenafil/tadalafil tersembunyi',
      },
      {
        label: 'PENGEDAR TUNGGAL SAH',
        val: 'https://www.onyxmen.my sahaja',
        sub: 'Meja operasi: sales@onyxmen.my & info@onyxmen.my',
      },
      {
        label: 'SLIP KURIER RASMI',
        val: 'OM Fulfilment Logistics (KL)',
        sub: 'Botol berpelekat kedap udara asal kilang',
      },
    ],
    pinnedSummaryTitle:
      'Mengapa Kapsul Tiruan Berharga RM 30 Di Laman Iklan Bebas Sangat Berbahaya Kepada Kesihatan Anda',
    pinnedSummaryCopy:
      'Kapsul tiruan yang dijual tanpa kawalan suhu lazimnya mengandungi tepung kanji murah atau dicampur secara haram dengan bahan kimia preskripsi sintetik tanpa sukatan yang boleh mengakibatkan sakit kepala melampau, debaran jantung, dan kerosakan buah pinggang. Setiap botol rasmi Onyxmen.my disimpan di dalam bilik kebal kawalan suhu Kuala Lumpur dan disaring untuk ketulenan.',
    chapters: [
      {
        code: 'BAB 01 · SEMAKAN HARGA RASMI RM 159',
        title: 'Penanda Pertama: Struktur Harga Rasmi RM 159 (1 Botol), RM 286 (10% OFF vs RM 318) (2 Botol) & RM 405 (15% OFF vs RM 477) (3 Botol)',
        body: 'Ekstrak herba piawai tulen seperti Akar Tongkat Ali Malaysia 100:1 (dipiawaikan kepada >=2.2% Eurycomanone), Saponin Tribulus Terrestris 60%, dan Akar Maca Hitam Peru Tergelatinisasi memerlukan kos pengekstrakan makmal dan ujian HPLC yang tinggi. Oleh itu, semua empat formulasi rasmi Onyxmen di Malaysia dijual pada harga tetap yang telus: RM 159.00 untuk 1 botol, RM 286 (10% OFF vs RM 318) untuk 2 botol, dan RM 405 (15% OFF vs RM 477) untuk 3 botol. Sebarang iklan di laman klasifikasi atau gedung pihak ketiga yang menawarkan botol berharga RM 25, RM 39, atau RM 50 adalah 100% stok tiruan atau stok tamat tempoh.',
      },
      {
        code: 'BAB 02 · AUDIT FIZIKAL LABEL & KAPSUL',
        title: 'Penanda Kedua: Ketepatan Cetakan Label, Warna Kapsul & Bilangan Kapsul Mengikut SKU',
        body: 'Semak botol yang anda terima berpandukan spesifikasi rasmi kami: (1) Horsemen (SKU ONYX-HM-20): Cetakan label emas gelap "Man Virility Enhancement Herbal Supplement — 20 Capsules x 500mg"; (2) Hammer of Thor (SKU ONYX-HT-20): Cetakan "Men\'s Health — Tribulus Terrestris — 20 Veg. Capsules" lengkap dengan lencana hijau vegetarian dan penutup logam emas; (3) Grow XL (SKU ONYX-GX-30): Cetakan "#1 Selling Product — Made With Natural Ingredient — Extra-Strength Enhancement Male Performance Blend — 30 Capsules"; (4) Magnum Pump XR (SKU ONYX-MP-30): Cetakan "Testosterone Pro Series — Male Enhancement Formula Maximum Strength — 30 Black Capsules" yang mengandungi 30 kapsul berwarna hitam legap.',
      },
      {
        code: 'BAB 03 · BEBAS NOMBOR PENDAFTARAN PALSU',
        title: 'Penanda Ketiga: Ketelusan Suplemen Pemakanan Botani & Saringan Bebas Bahan Kimia Terlarang',
        body: 'Penjual produk tiruan sering mengelirukan pengguna dengan mencetak nombor pendaftaran ubat yang direka-reka pada kotak murah atau mencampurkan bahan kimia sintetik PDE5 secara sembunyi. Onyxmen Malaysia mengamalkan ketelusan penuh: produk kami adalah suplemen pemakanan botani dan asid amino untuk kecergasan lelaki dewasa (18+), tidak menggunakan nombor pendaftaran palsu, dan setiap kelompok pengeluaran diuji bebas daripada logam berat (Plumbum, Merkuri, Arsenik, Kadmium) serta bebas bahan perangsang sintetik.',
      },
      {
        code: 'BAB 04 · PENGESAHAN SALURAN TEMPAHAN',
        title: 'Penanda Keempat: Tempahan Terus Melalui Onyxmen.my & Pengirim OM Fulfilment Logistics',
        body: 'Stok rasmi Onyxmen Malaysia tidak pernah diedarkan melalui penjaja tepi jalan, pasar malam, atau akaun media sosial tanpa identiti. Setiap pesanan tulen hanya dibuat melalui https://www.onyxmen.my dan disahkan oleh pusat operasi Kuala Lumpur kami menerusi e-mel rasmi sales@onyxmen.my, info@onyxmen.my, atau waleedshoaibofficial@gmail.com. Pada slip kurier NinjaVan, J&T VIP, atau PosLaju, nama pengirim sentiasa dicetak sebagai "OM Fulfilment Logistics (Kuala Lumpur)".',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'SEMAKAN-01 · HARGA RASMI',
        title: 'Harga Tetap RM 159.00 Sebotol Di Seluruh Malaysia',
        body: 'Pastikan transaksi anda mengikut jadual harga rasmi: 1 Botol RM 159, 2 Botol RM 286 (10% OFF vs RM 318) (Penghantaran Percuma), atau 3 Botol RM 405 (15% OFF vs RM 477). Elakkan tawaran diskaun melampau RM 30–RM 50.',
        meta: '100% Jaminan Harga Rasmi',
      },
      {
        code: 'SEMAKAN-02 · PELEKAT KEDAP UDARA',
        title: 'Pelekat Keselamatan Tudung Botol & Pembungkusan Kawalan Suhu',
        body: 'Setiap botol tulen mempunyai meterai induksi kedap udara di bawah penutup botol bagi melindungi serbuk herba daripada kelembapan udara tropika Malaysia.',
        meta: 'Meterai Kilang Utuh',
      },
      {
        code: 'SEMAKAN-03 · SPESIFIKASI KAPSUL',
        title: '20 Kapsul (Horsemen / Hammer of Thor) vs 30 Kapsul (Grow XL / Magnum Pump XR)',
        body: 'Botol tiruan sering mengisi bilangan kapsul yang salah (contohnya 10 kapsul berwarna-warni di dalam botol Magnum Pump XR yang sepatutnya mempunyai 30 kapsul hitam).',
        meta: 'Kiraan & Warna Kapsul Tepat',
      },
      {
        code: 'SEMAKAN-04 · SALURAN E-MEL SAH',
        title: 'Pengesahan Melalui sales@onyxmen.my & info@onyxmen.my',
        body: 'Setiap pesanan rasmi menerima rekod tempahan digital dan sokongan susulan WhatsApp daripada meja privasi Kuala Lumpur kami.',
        meta: 'Rekod Tempahan Berdaftar',
      },
      {
        code: 'SEMAKAN-05 · TIADA KESAN SAMPINGAN SINTETIK',
        title: 'Bebas Sakit Kepala Melampau Atau Debaran Jantung Mengejut',
        body: 'Formulasi botani tulen dan asid amino menyokong tenaga secara semula jadi tanpa menyebabkan pandangan kabur, hidung tersumbat, atau sakit kepala berdenyut.',
        meta: 'Saringan Makmal Bersih',
      },
      {
        code: 'SEMAKAN-06 · PENGIRIM KURIER NEUTRAL',
        title: 'Slip Penghantaran Rasmi "OM Fulfilment Logistics"',
        body: 'Semua bungkusan tulen dihantar dari hab Kuala Lumpur (50450 MY) menggunakan kotak tanpa jenama dengan nama pengirim korporat neutral.',
        meta: 'Logistik Rasmi KL',
      },
    ],
    faqs: [
      {
        q: 'Mengapakah saya melihat gambar botol yang mempunyai tera air (watermark) laman iklan mudah alih pada harga RM 35?',
        a: 'Penjual tidak sah di laman iklan klasifikasi sering mencuri foto produk atau menjual botol tiruan buatan kilang belakang rumah yang hanya berisi tepung jagung dan bahan kimia murah. Botol-botol tersebut tidak mempunyai ekstrak Tongkat Ali 100:1 mahupun L-Arginine HCl tulen. Hanya pesanan melalui https://www.onyxmen.my pada harga rasmi RM 159 dijamin tulen.',
      },
      {
        q: 'Bagaimanakah cara saya menyemak sama ada botol Magnum Pump XR saya adalah tulen?',
        a: 'Buka penutup botol Magnum Pump XR (SKU ONYX-MP-30) selepas memastikan meterai luarnya utuh: botol tulen mengandungi tepat 30 kapsul berwarna hitam pekat (30 Black Capsules) dengan cetakan label merah-emas "Testosterone Pro Series — Male Enhancement Formula Maximum Strength".',
      },
      {
        q: 'Adakah Onyxmen mempunyai ejen jualan tunai di kedai jamu tepi jalan atau pasar malam?',
        a: 'Tidak. Bagi menjaga kualiti penyimpanan suhu terkawal (di bawah 24°C) dan melindungi privasi pelanggan, Onyxmen Malaysia tidak melantik penjaja pasar malam atau kedai tepi jalan. Semua penghantaran dilakukan terus dari pusat penyimpanan Kuala Lumpur kami ke pintu rumah atau pejabat anda.',
      },
      {
        q: 'Apakah yang perlu saya lakukan jika saya ragu-ragu tentang ketulenan sesuatu iklan di luar laman web ini?',
        a: 'Jangan buat sebarang bayaran kepada akaun peribadi yang meragukan. Hubungi meja pengesahan kami di info@onyxmen.my atau sales@onyxmen.my, atau terus buat tempahan melalui Laci Tempahan Ekspres di laman rasmi https://www.onyxmen.my.',
      },
    ],
  },
  {
    microStep: 'MS-157',
    guideNumber: 3,
    guideCode: 'PANDUAN-BM-03',
    id: 'discreet-plain-box-cod-fpx-ordering-guide-malaysia',
    slug: 'panduan-tempahan-bungkusan-rahsia-cod-fpx-malaysia',
    canonicalMsPath: '/ms/panduan/panduan-tempahan-bungkusan-rahsia-cod-fpx-malaysia/',
    canonicalEnPath: '/guides/discreet-plain-box-cod-fpx-ordering-malaysia/',
    msOutputPaths: [
      'ms/guides/discreet-plain-box-cod-fpx-ordering-malaysia/index.html',
      'ms/guides/discreet-plain-box-cod-fpx-ordering-guide-malaysia/index.html',
      'ms/panduan/panduan-penghantaran-rahsia-cod-fpx/index.html',
      'ms/panduan/tempahan-rahsia-kotak-kosong-malaysia/index.html',
      'ms/panduan/panduan-tempahan-bungkusan-rahsia-cod-fpx-malaysia/index.html',
    ],
    defaultProduct: 'horsemen',
    heroVisualWebp: '/assets/products/onyxman-lineup-hero.webp',
    heroVisualPng: '/assets/products/onyxman-lineup-hero.png',
    watermarkText: 'PRIVASI 03',
    readingTimeMinutes: 10,
    publishedDate: '2026-02-01',
    updatedDate: '2026-10-30',
    seoTitle:
      'Panduan Tempahan Bungkusan Rahsia: COD, FPX & DuitNow QR Seluruh Malaysia | Onyxmen.my',
    metaDescription:
      'Ketahui bagaimana Onyxmen Malaysia melindungi privasi anda sepenuhnya dari tempahan hingga ke pintu rumah: kotak kosong tanpa jenama, slip kurier OM Fulfilment Logistics, COD, FPX & DuitNow QR.',
    kicker: 'MS-157 · PANDUAN PROTOKOL 03 · LOGISTIK BUNGKUSAN RAHSIA, COD & FPX MALAYSIA',
    headlineHtml:
      'Panduan Tempahan Bungkusan Rahsia Di Malaysia: <span class="foil-champagne-text">Jaminan Kotak Kosong, COD &amp; FPX.</span>',
    leadSummary:
      'Kami memahami bahawa privasi adalah keutamaan mutlak bagi setiap lelaki dewasa di Malaysia. Setiap langkah penghantaran Onyxmen direka supaya posmen kurier, pengawal keselamatan kondominium, kerani kaunter pejabat, mahupun ahli keluarga tidak sesekali mengetahui isi kandungan bungkusan anda.',
    telemetry: [
      {
        label: 'PEMBUNGKUSAN 3 LAPISAN',
        val: '100% Kotak Kosong Tanpa Logo',
        sub: 'Dilengkapi balutan gelembung anti-bunyi goncangan',
      },
      {
        label: 'NAMA PENGIRIM SLIP KURIER',
        val: 'OM Fulfilment Logistics (KL)',
        sub: 'Sifar perkataan "Onyxmen", "Horsemen" atau "Suplemen Lelaki"',
      },
      {
        label: 'MOD PEMBAYARAN MALAYSIA',
        val: 'FPX · DuitNow QR · COD (RM 0 Caj)',
        sub: 'Penyata bank hanya memaparkan kod perniagaan neutral',
      },
      {
        label: 'LIPUTAN 16 NEGERI & WP',
        val: 'Semenanjung, Sabah, Sarawak & Labuan',
        sub: 'Penghantaran Udara Percuma untuk Pakej 2 & 3 Botol',
      },
    ],
    pinnedSummaryTitle:
      'Seni Bina Privasi Tiga Lapisan: Dari Bilik Kebal Kuala Lumpur Hingga Ke Tangan Anda',
    pinnedSummaryCopy:
      'Sama ada anda memilih penghantaran ke alamat rumah keluarga di Shah Alam, menara pejabat korporat di KLCC, pondok pengawal kondominium di Pulau Pinang, atau kargo udara ke Kota Kinabalu dan Kuching, bungkusan anda kelihatan sama seperti dokumen korporat atau barangan penjagaan diri biasa.',
    chapters: [
      {
        code: 'BAB 01 · PEMBUNGKUSAN ANTI-BUNYI',
        title: 'Lapisan Pertama & Kedua: Balutan Kedap Bunyi & Kotak Keselamatan Legap Tanpa Sebarang Jenama',
        body: 'Masalah utama bungkusan suplemen biasa ialah bunyi kapsul bergoncang di dalam botol plastik apabila dipegang oleh posmen atau rakan sepejabat. Di pusat operasi Onyxmen Kuala Lumpur, setiap botol Horsemen, Hammer of Thor, Grow XL, atau Magnum Pump XR dibalut rapat dengan pelindung gelembung berketumpatan tinggi bagi menyerap hentakan dan menghapuskan bunyi goncangan. Botol kemudian dimasukkan ke dalam kotak kadbod kukuh tanpa cetakan dan disalut dengan sampul keselamatan hitam/kelabu legap yang kalis air serta kalis koyak.',
      },
      {
        code: 'BAB 02 · SLIP KURIER & KASTAM NEUTRAL',
        title: 'Lapisan Ketiga: Maklumat Slip Penghantaran (Airway Bill) & Pengisytiharan Kargo Udara Sabah/Sarawak',
        body: 'Pada slip kurier NinjaVan Malaysia, J&T Express VIP, dan PosLaju Priority, ruangan nama pengirim dicetak secara rasmi sebagai "OM Fulfilment Logistics (Kuala Lumpur)". Tiada sebarang perkataan "Onyxmen", nama produk, atau istilah kesihatan intim dicetak pada label. Bagi penghantaran kargo udara merentasi Laut China Selatan ke Sabah, Sarawak, dan Wilayah Persekutuan Labuan yang memerlukan keterangan kastam domestik, ruangan keterangan barangan hanya ditulis secara umum sebagai "Personal Nutritional Goods / Barangan Kesihatan Harian".',
      },
      {
        code: 'BAB 03 · PILIHAN FPX / DUITNOW VS COD',
        title: 'Bila Perlu Memilih FPX / DuitNow QR Berbanding Bayar Waktu Terima (COD Malaysia)',
        body: 'Pemilihan kaedah pembayaran bergantung kepada cara anda menerima bungkusan: (a) Pilih FPX Online Banking (Maybank2u, CIMB Clicks, Public Bank, RHB, Hong Leong, Bank Islam) atau DuitNow Instant QR jika anda mahu posmen meninggalkan bungkusan terus di pondok pengawal keselamatan kondominium, loker bungkusan pintar, atau meja penyambut tetamu pejabat tanpa perlu anda turun menyambut posmen; (b) Pilih Bayar Waktu Terima (Cash on Delivery / COD) tanpa caj tambahan jika anda mahu membayar secara tunai atau QR terus kepada posmen apabila bungkusan diserahkan ke tangan anda.',
      },
      {
        code: 'BAB 04 · PENGHANTARAN HARI SAMA & EKSPRES',
        title: 'Penghantaran Runner Peribadi Hari Sama (Lembah Klang 3–5 Jam) & Kurier Ekspres 16 Negeri',
        body: 'Bagi pelanggan di Wilayah Persekutuan Kuala Lumpur, Putrajaya, dan Selangor (Petaling Jaya, Subang Jaya, Shah Alam, Damansara, Puchong, Cyberjaya), pesanan yang disahkan sebelum jam 3:00 petang layak menggunakan khidmat Runner Peribadi Rahsia Hari Sama (tiba dalam masa 3 hingga 5 jam). Bagi negeri-negeri lain di Semenanjung Malaysia (Johor, Pulau Pinang, Perak, Melaka, Negeri Sembilan, Pahang, Kedah, Kelantan, Terengganu, Perlis), penghantaran mengambil masa 1–2 hari bekerja. Bagi Sabah, Sarawak, dan Labuan, penghantaran kargo udara mengambil masa 2–4 hari bekerja (Percuma untuk pesanan 2 botol RM 286 (10% OFF vs RM 318) ke atas).',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'PRIVASI-01 · KOTAK LUAR',
        title: 'Sifar Logo, Sifar Gambar Produk & Sifar Warna Mencolok',
        body: 'Kotak kadbod perlindungan dalaman dan sampul keselamatan luaran berwarna neutral sepenuhnya tanpa sebarang pita pelekat berjenama.',
        meta: '100% Tanpa Jenama Luar',
      },
      {
        code: 'PRIVASI-02 · SLIP PENGIRIM',
        title: 'Pengirim Berdaftar: "OM Fulfilment Logistics"',
        body: 'Alamat pulangan dan nama pengirim pada sistem pengesanan kurier hanya memaparkan kod logistik pusat operasi Kuala Lumpur.',
        meta: 'Kerahsiaan Slip Kurier',
      },
      {
        code: 'PRIVASI-03 · PONDOK PENGAWAL',
        title: 'Serahan Mudah Di Pondok Pengawal Kondo & Meja Pejabat (FPX / DuitNow)',
        body: 'Apabila dibayar awal melalui FPX atau DuitNow QR, posmen boleh menyerahkan bungkusan di kaunter penerimaan tanpa menghubungi anda untuk kutipan tunai.',
        meta: 'Sesuai Untuk Pejabat & Kondo',
      },
      {
        code: 'PRIVASI-04 · BAYAR WAKTU TERIMA',
        title: 'Kemudahan COD (Cash on Delivery) Seluruh Semenanjung & Bandar Utama',
        body: 'Selesaikan bayaran RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477) hanya apabila bungkusan berpelekat keselamatan tiba di tangan anda. Posmen menerima tunai atau imbasan QR.',
        meta: 'RM 0 Caj Tambahan COD',
      },
      {
        code: 'PRIVASI-05 · NAMA RINGKAS',
        title: 'Kebenaran Menggunakan Nama Ringkas (Initials) Pada Label Bungkusan',
        body: 'Semasa mengisi Laci Tempahan Ekspres, anda boleh memasukkan nama samaran atau huruf ringkas (contohnya "Encik A.R.") selagi nombor telefon WhatsApp adalah aktif.',
        meta: 'Perlindungan Identiti PDPA',
      },
      {
        code: 'PRIVASI-06 · PEMUSNAHAN DATA',
        title: 'Pematuhan Privasi Data PDPA Malaysia 2010',
        body: 'Rekod alamat penghantaran disulitkan dan tidak pernah dikongsi dengan sebarang agensi pemasaran pihak ketiga.',
        meta: 'Jaminan PDPA Malaysia',
      },
    ],
    faqs: [
      {
        q: 'Adakah posmen NinjaVan atau J&T tahu bahawa bungkusan COD saya mengandungi suplemen lelaki Onyxmen?',
        a: 'Tidak sama sekali. Posmen hanya melihat bungkusan kotak/pek keselamatan standard daripada "OM Fulfilment Logistics" berserta jumlah kutipan RM 159, RM 286 (10% OFF vs RM 318), atau RM 405 (15% OFF vs RM 477). Tiada nama produk dicetak pada slip atau sistem imbasan posmen.',
      },
      {
        q: 'Bolehkah saya meminta bungkusan dihantar ke alamat pejabat saya di Kuala Lumpur atau Johor Bahru?',
        a: 'Sangat digalakkan. Lebih 45% pelanggan kami menggunakan alamat pejabat kerana bungkusan kelihatan seperti bungkusan dokumen atau barangan e-dagang korporat biasa. Pilih bayaran FPX atau DuitNow QR supaya kerani kaunter pejabat boleh menerimanya terus untuk anda.',
      },
      {
        q: 'Apakah yang tertulis pada penyata bank atau resit e-dompet saya apabila membayar melalui FPX atau DuitNow QR?',
        a: 'Transaksi pembayaran diproses atas nama entiti pengurusan perdagangan neutral kami dan tidak memaparkan nama produk seperti Horsemen, Hammer of Thor, Grow XL, atau Magnum Pump XR pada penyata bank anda.',
      },
      {
        q: 'Berapakah kos penghantaran ke Sabah, Sarawak, dan Labuan?',
        a: 'Bagi tempahan 1 botol (RM 159), kadar kargo udara standard terpakai mengikut poskod. Namun bagi tempahan Pakej 2 Botol (RM 286 (10% OFF vs RM 318)) atau Pakej 3 Botol (RM 405 (15% OFF vs RM 477)), penghantaran udara ekspres ke seluruh Sabah, Sarawak, dan Labuan adalah 100% PERCUMA.',
      },
    ],
  },
  {
    microStep: 'MS-158',
    guideNumber: 4,
    guideCode: 'PANDUAN-BM-04',
    id: '20-capsule-vs-30-capsule-cycle-selection-guide',
    slug: 'panduan-pemilihan-kitaran-20-kapsul-vs-30-kapsul',
    canonicalMsPath: '/ms/panduan/panduan-pemilihan-kitaran-20-kapsul-vs-30-kapsul/',
    canonicalEnPath: '/guides/20-capsule-vs-30-capsule-cycle-selection/',
    msOutputPaths: [
      'ms/guides/20-capsule-vs-30-capsule-cycle-selection/index.html',
      'ms/guides/20-capsule-vs-30-capsule-cycle-selection-guide/index.html',
      'ms/panduan/pilihan-kitaran-20-vs-30-kapsul/index.html',
      'ms/panduan/panduan-pemilihan-kitaran-20-kapsul-vs-30-kapsul/index.html',
    ],
    defaultProduct: 'grow-xl',
    heroVisualWebp: '/assets/products/grow-xl-stage.webp',
    heroVisualPng: '/assets/products/grow-xl-stage.png',
    watermarkText: 'KITARAN 04',
    readingTimeMinutes: 11,
    publishedDate: '2026-02-10',
    updatedDate: '2026-10-30',
    seoTitle:
      'Panduan Pemilihan Kitaran 20 Kapsul vs 30 Kapsul: Protokol Onyxmen Mana Sesuai Untuk Anda? | RM 159',
    metaDescription:
      'Bandingkan kitaran padat 20 kapsul (Horsemen & Hammer of Thor) dengan kitaran penuh 30 kapsul sebulan (Grow XL & Magnum Pump XR) pada harga seragam RM 159 di Onyxmen Malaysia.',
    kicker: 'MS-158 · PANDUAN PROTOKOL 04 · MATRIKS PEMILIHAN KITARAN 20 VS 30 KAPSUL',
    headlineHtml:
      'Pemilihan Kitaran 20 Kapsul vs 30 Kapsul: <span class="foil-champagne-text">Sesuaikan Formulasi Mengikut Gaya Hidup Anda.</span>',
    leadSummary:
      'Keempat-empat formulasi utama Onyxmen ditawarkan pada harga seragam RM 159 sebotol, namun dibahagikan kepada dua seni bina kitaran yang berbeza: Rizab Kepekatan Tinggi 20 Kapsul (Horsemen & Hammer of Thor) dan Kitaran Bulanan 30 Kapsul (Grow XL & Magnum Pump XR). Gunakan matriks perbandingan ini untuk memilih botol yang paling tepat dengan matlamat fisiologi anda.',
    telemetry: [
      {
        label: 'KATEGORI 20 KAPSUL (RM 159)',
        val: 'Horsemen & Hammer of Thor',
        sub: 'Kepekatan herba maksimum · Kitaran 20–40 hari',
      },
      {
        label: 'KATEGORI 30 KAPSUL (RM 159)',
        val: 'Grow XL & Magnum Pump XR',
        sub: 'Disiplin 1 kapsul sehari sebulan penuh (30 hari)',
      },
      {
        label: 'KOS PER HIDANGAN HARIAN',
        val: 'RM 5.30 (30 Kapsul) / RM 7.95 (20 Kapsul)',
        sub: 'Harga botol tetap RM 159.00 tanpa caj tersembunyi',
      },
      {
        label: 'PAKEJ KOMBINASI 2 BOTOL',
        val: 'RM 286 (10% OFF vs RM 318) (Penghantaran Percuma)',
        sub: 'Gabungkan 1 botol harian + 1 botol malam',
      },
    ],
    pinnedSummaryTitle:
      'Mengapa Harga 20 Kapsul Dan 30 Kapsul Adalah Seragam Pada RM 159.00 Sebotol?',
    pinnedSummaryCopy:
      'Pelanggan sering bertanya mengapa Horsemen (20 kapsul) dan Grow XL (30 kapsul) mempunyai harga yang sama iaitu RM 159. Jawapannya terletak pada ketumpatan nisbah ekstrak: botol 20 kapsul memfokuskan ekstrak akar berkepekatan ultra-tinggi (seperti Tongkat Ali 100:1 dan Saponin Tribulus 60%) untuk impak sasaran malam, manakala botol 30 kapsul membahagikan dos seimbang untuk penyelenggaraan 30 hari penuh.',
    chapters: [
      {
        code: 'BAB 01 · PROFIL PENGGUNA 20 KAPSUL',
        title: 'Bila Anda Patut Memilih Botol 20 Kapsul: Horsemen (500mg) Atau Hammer of Thor (Kapsul Veg.)',
        body: 'Pilih kategori 20 kapsul jika anda mengutamakan kesediaan tenaga malam yang mantap atau pemulihan stamina berkepekatan tinggi: (1) Pilih Horsemen (20 Kapsul × 500mg, SKU ONYX-HM-20) jika anda mahukan gabungan klasik Tongkat Ali Malaysia 100:1 + Akar Maca Hitam Peru + Epimedium + L-Arginine HCl yang boleh diambil sama ada 45–60 minit sebelum aktiviti malam atau selang 48 jam (1 botol bertahan sehingga 30–40 hari jika diambil selang sehari); (2) Pilih Hammer of Thor (20 Kapsul Vegetarian, SKU ONYX-HT-20) jika anda memerlukan kapsul tumbuhan HPMC 100% vegetarian yang memfokuskan kekuatan fizikal, pemulihan otot, dan ketahanan melalui Saponin Tribulus Terrestris 60%, Ashwagandha, dan Zink Bisglycinate.',
      },
      {
        code: 'BAB 02 · PROFIL PENGGUNA 30 KAPSUL',
        title: 'Bila Anda Patut Memilih Botol 30 Kapsul: Grow XL (Rutin Pagi) Atau Magnum Pump XR (Kapsul Hitam)',
        body: 'Pilih kategori 30 kapsul jika anda mahukan tabiat mudah 1 kapsul setiap hari mengikut kalendar sebulan penuh (kos hanya RM 5.30 sehari): (1) Pilih Grow XL (30 Kapsul, SKU ONYX-GX-30) jika anda seorang eksekutif, usahawan, atau profesional yang mahukan kecergasan berterusan dari pagi hingga malam melalui gabungan Panax Ginseng, Ginkgo Biloba, Saw Palmetto, dan Muira Puama; (2) Pilih Magnum Pump XR (30 Kapsul Hitam, SKU ONYX-MP-30) jika anda aktif bersenam di gimnasium atau mengutamakan sokongan aliran vaskular Nitrik Oksida (L-Arginine HCl + L-Citrulline Malate + Kunyit Hitam + Bioperine) 30–45 minit sebelum aktiviti fizikal.',
      },
      {
        code: 'BAB 03 · STRATEGI GABUNGAN 2 BOTOL (RM 286 (10% OFF vs RM 318))',
        title: 'Protokol Sinergi Siang & Malam: Menggabungkan Botol 30 Kapsul Dengan Botol 20 Kapsul',
        body: 'Pendekatan paling popular di kalangan pelanggan tetap Onyxmen di Kuala Lumpur, Selangor, dan Johor Bahru ialah menempah Pakej 2 Botol (RM 286 (10% OFF vs RM 318)) dengan menggabungkan satu botol kitaran pagi dan satu botol kitaran malam. Sebagai contoh, ambil 1 kapsul Grow XL setiap pagi selepas sarapan untuk kecergasan mikro-vaskular harian, dan gunakan Horsemen atau Magnum Pump XR pada malam hujung minggu atau sebelum latihan fizikal. Anda bukan sahaja mendapat liputan fisiologi 360 darjah, malah layak menerima Penghantaran Ekspres Percuma ke seluruh Malaysia termasuk Sabah dan Sarawak.',
      },
      {
        code: 'BAB 04 · PERANCANGAN KITARAN 90 HARI (RM 405 (15% OFF vs RM 477))',
        title: 'Kitaran Penuh 60–90 Hari (Pakej 3 Botol RM 405 (15% OFF vs RM 477)) Untuk Penyesuaian Adaptogenik Optimum',
        body: 'Kajian fitoterapi ke atas Eurycoma longifolia, Lepidium meyenii, dan Panax ginseng menunjukkan bahawa penyelarasan tenaga selular mencapai tahap paling stabil antara minggu ke-6 hingga minggu ke-12. Pakej Bilik Kebal 3 Botol (RM 405 (15% OFF vs RM 477)) memberikan anda bekalan 60 kapsul (bagi Horsemen / Hammer of Thor) atau 90 kapsul penuh (bagi Grow XL / Magnum Pump XR) supaya kitaran kecergasan anda berjalan lancar tanpa sebarang gangguan.',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'PILIHAN-01 · HORSEMEN (20 KAPSUL)',
        title: 'Horsemen — Rizab Tenaga Malam & Stamina Pantas',
        body: 'Terbaik untuk lelaki yang mahukan fleksibiliti pengambilan (45–60 minit sebelum aktiviti malam atau selang sehari) dengan fokus Tongkat Ali 100:1 & Maca Hitam.',
        meta: '20 Kapsul × 500mg · RM 159',
      },
      {
        code: 'PILIHAN-02 · HAMMER OF THOR (20 VEG)',
        title: 'Hammer of Thor — Ketahanan Saponin & Kapsul Vegetarian',
        body: 'Terbaik untuk lelaki yang mengutamakan kapsul tumbuhan HPMC 100% vegetarian serta sokongan Tribulus Terrestris 60% Saponin, Ashwagandha & Zink.',
        meta: '20 Kapsul Veg. · RM 159',
      },
      {
        code: 'PILIHAN-03 · GROW XL (30 KAPSUL)',
        title: 'Grow XL — Rutin Harian Pagi 30 Hari & Aliran Mikro',
        body: 'Terbaik untuk lelaki sibuk yang mahukan 1 kapsul setiap pagi selepas sarapan untuk tenaga berterusan sepanjang hari kerja.',
        meta: '30 Kapsul Harian · RM 159',
      },
      {
        code: 'PILIHAN-04 · MAGNUM PUMP XR (30 HITAM)',
        title: 'Magnum Pump XR — Prekursor Nitrik Oksida & Prestasi Gimnasium',
        body: 'Terbaik untuk lelaki aktif bersenam yang memerlukan sokongan L-Arginine HCl, L-Citrulline & Bioperine 30–45 minit sebelum latihan atau aktiviti malam.',
        meta: '30 Kapsul Hitam · RM 159',
      },
      {
        code: 'PILIHAN-05 · PAKEJ 2 BOTOL (RM 286 (10% OFF vs RM 318))',
        title: 'Kitaran Dwi-Botol (40 atau 60 Kapsul) + Penghantaran Percuma',
        body: 'Jimat masa menunggu kurier dan nikmati penghantaran udara percuma ke Sabah, Sarawak & Labuan serta penghantaran ekspres Semenanjung.',
        meta: 'RM 286 (10% OFF vs RM 318) · Penghantaran Percuma',
      },
      {
        code: 'PILIHAN-06 · PAKEJ 3 BOTOL (RM 405 (15% OFF vs RM 477))',
        title: 'Rizab Lengkap 60–90 Hari Untuk Kestabilan Stamina Maksimum',
        body: 'Bekalan penuh suku tahunan bagi memastikan paras fitokimia adaptogenik kekal optimum setiap minggu.',
        meta: 'RM 405 (15% OFF vs RM 477) · Kitaran Lengkap',
      },
    ],
    faqs: [
      {
        q: 'Jika saya baru pertama kali mencuba Onyxmen, patutkah saya memilih botol 20 kapsul atau 30 kapsul?',
        a: 'Jika matlamat utama anda ialah kesediaan tenaga pada waktu malam atau hujung minggu, mulakan dengan Horsemen (20 Kapsul × 500mg, RM 159). Jika matlamat utama anda ialah mengatasi keletihan harian akibat kerja pejabat dan membina stamina secara konsisten setiap pagi selama sebulan penuh, mulakan dengan Grow XL (30 Kapsul, RM 159). Jika anda kerap ke gimnasium, pilih Magnum Pump XR (30 Kapsul Hitam, RM 159).',
      },
      {
        q: 'Berapa lamakah sebotol 20 kapsul (Horsemen / Hammer of Thor) boleh bertahan?',
        a: 'Jika diambil setiap malam sebagai kitaran intensif, 1 botol (20 kapsul) bertahan selama 20 hari (dengan peringatan bekalan pada Hari Ke-18). Namun jika diambil mengikut protokol penyelenggaraan selang 48 jam (1 kapsul setiap 2 hari), sebotol 20 kapsul boleh bertahan sehingga 40 hari.',
      },
      {
        q: 'Adakah kapsul Hammer of Thor sesuai untuk pengguna yang mengelakkan gelatin haiwan?',
        a: 'Ya. Hammer of Thor (SKU ONYX-HT-20) menggunakan sarung kapsul HPMC (Hydroxypropyl Methylcellulose) 100% berasaskan selulosa tumbuhan yang sesuai untuk pengguna yang mengutamakan kapsul vegetarian.',
      },
      {
        q: 'Bolehkah saya menukar daripada botol 20 kapsul kepada botol 30 kapsul pada bulan berikutnya?',
        a: 'Sudah tentu. Semua formulasi Onyxmen adalah bebas bahan sintetik dan saling melengkapi. Ramai pelanggan memulakan bulan pertama dengan Horsemen (20 kapsul) dan kemudian beralih kepada Grow XL (30 kapsul) pada bulan kedua untuk penyelenggaraan harian.',
      },
    ],
  },
];

// Append Panduan 5 (MS-159) and Panduan 6 (MS-160) into BM_GUIDE_DOSSIERS
BM_GUIDE_DOSSIERS.push(
  {
    microStep: 'MS-159',
    guideNumber: 5,
    guideCode: 'PANDUAN-BM-05',
    id: 'malaysian-mens-vitality-and-tropical-stamina-nutrition',
    slug: 'nutrisi-kecergasan-dan-stamina-lelaki-iklim-tropika-malaysia',
    canonicalMsPath: '/ms/panduan/nutrisi-kecergasan-dan-stamina-lelaki-iklim-tropika-malaysia/',
    canonicalEnPath: '/guides/malaysian-mens-vitality-tropical-stamina-nutrition/',
    msOutputPaths: [
      'ms/guides/malaysian-mens-vitality-tropical-stamina-nutrition/index.html',
      'ms/guides/malaysian-mens-vitality-and-tropical-stamina-nutrition/index.html',
      'ms/panduan/nutrisi-tenaga-dan-stamina-lelaki-malaysia/index.html',
      'ms/panduan/nutrisi-kecergasan-dan-stamina-lelaki-iklim-tropika-malaysia/index.html',
    ],
    defaultProduct: 'horsemen',
    heroVisualWebp: '/assets/products/horsemen-portrait.webp',
    heroVisualPng: '/assets/products/horsemen-portrait.png',
    watermarkText: 'TROPIKA 05',
    readingTimeMinutes: 12,
    publishedDate: '2026-02-18',
    updatedDate: '2026-10-30',
    seoTitle:
      'Panduan Nutrisi Kecergasan & Stamina Lelaki di Iklim Tropika Malaysia | Onyxmen Malaysia',
    metaDescription:
      'Bagaimana cuaca panas lembap Malaysia, kesesakan trafik Lembah Klang, kurang tidur, dan pemakanan lewat malam mempengaruhi stamina lelaki dewasa serta peranan herba piawai (RM 159).',
    kicker: 'MS-159 · PANDUAN PROTOKOL 05 · NUTRISI STAMINA & PEMULIHAN TENAGA IKLIM TROPIKA MALAYSIA',
    headlineHtml:
      'Nutrisi Kecergasan &amp; Stamina Lelaki Di Malaysia: <span class="foil-champagne-text">Mengatasi Keletihan Gaya Hidup Tropika.</span>',
    leadSummary:
      'Lelaki dewasa di Kuala Lumpur, Selangor, Pulau Pinang, Johor Bahru, serta Sabah dan Sarawak berdepan cabaran fisiologi yang unik: suhu khatulistiwa 32°C–35°C yang menguras mineral Zink melalui peluh, kesesakan trafik harian yang melonjakkan hormon kortisol, serta tabiat makan lewat malam. Ketahui protokol pemakanan dan botani untuk mengembalikan tenaga puncak anda.',
    telemetry: [
      {
        label: 'FAKTOR IKLIM MALAYSIA',
        val: 'Suhu 32°C–35°C & Kelembapan 80%+',
        sub: 'Kehilangan elektrolit & mineral Zink harian melalui peluh',
      },
      {
        label: 'TEKANAN TRAFIK & KERJA',
        val: 'Kenaikan Kortisol Waktu Petang',
        sub: 'Menghalang kesediaan tenaga & laluan Nitrik Oksida',
      },
      {
        label: 'HERBA ADAPTOGENIK BEBAS KAFEIN',
        val: 'Tongkat Ali 100:1 + Maca Hitam + Ginseng',
        sub: 'Tenaga selular ATP tanpa gangguan tidur malam',
      },
      {
        label: 'PROTOKOL LENGKAP RM 159',
        val: '4 Formulasi Tersuai Iklim Tropika',
        sub: 'Disimpan dalam bilik kebal kawalan suhu Kuala Lumpur',
      },
    ],
    pinnedSummaryTitle:
      'Mengapa Lelaki Dewasa Di Bandar Utama Malaysia Sering Kehabisan Tenaga Selepas Jam 8:00 Malam?',
    pinnedSummaryCopy:
      'Gabungan dehidrasi mikro sepanjang hari, pemanduan 90 minit di Lebuhraya Persekutuan atau LDP, serta pengambilan minuman manis 3-dalam-1 menyebabkan kejatuhan glukosa dan lonjakan kortisol pada waktu malam. Menukar perangsang bergula kepada ekstrak adaptogenik piawai memulihkan keseimbangan tenaga daripada peringkat akar.',
    chapters: [
      {
        code: 'BAB 01 · PERANGKAP DEHIDRASI & KORTISOL TROPIKA',
        title: 'Kesan Cuaca Panas Lembap Malaysia & Kesesakan Trafik Harian Terhadap Stamina Malam',
        body: 'Berada di bawah iklim khatulistiwa Malaysia bermakna tubuh lelaki dewasa kehilangan air dan mineral surih penting—terutamanya Zink, Magnesium, dan Kalium—secara berterusan walaupun ketika bekerja di dalam pejabat berhawa dingin. Apabila ditambah dengan tekanan kerja korporat atau kerja syif serta pemanduan pulang dalam kesesakan trafik petang, kelenjar adrenal merembeskan hormon kortisol secara berlebihan. Kortisol yang tinggi pada jam 7:00 hingga 10:00 malam menyekat kecergasan dalaman dan mengecutkan saluran darah.',
      },
      {
        code: 'BAB 02 · BAHAYA MINUMAN TENAGA BERGULA TINGGI',
        title: 'Mengapa Minuman Tin Bergula & Kopi Segera 3-Dalam-1 Pada Waktu Petang Merosakkan Kitaran Tidur',
        body: 'Bagi melawan rasa mengantuk selepas kerja, ramai lelaki Malaysia mengambil minuman tenaga berkarbonat atau kopi susu pekat pada jam 5:00–7:00 petang. Kafein sintetik dan gula halus memberikan lonjakan palsu selama 60 minit diikuti dengan kejatuhan tenaga ("sugar crash") pada jam 9:30 malam, di samping menghalang fasa tidur nyenyak REM. Sebaliknya, ekstrak herba adaptogenik bebas kafein di dalam Horsemen, Hammer of Thor, dan Grow XL (Tongkat Ali Malaysia 100:1, Maca Hitam Peru, Panax Ginseng, dan Ashwagandha) menyokong penghasilan tenaga ATP mitokondria tanpa mengganggu kitaran tidur malam.',
      },
      {
        code: 'BAB 03 · PENJAGAAN NUTRISI WAKTU MALAM',
        title: 'Strategi Makan Malam Malaysia: Mengimbangi Protein, Karbohidrat & Waktu Pengambilan Kapsul',
        body: 'Makan malam yang terlalu lewat (selepas jam 10:00 malam) dengan hidangan tinggi minyak seperti roti canai banjir, char kuey teow, atau nasi goreng mamak mengalihkan sehingga 30% aliran darah ke saluran gastrousus untuk proses penghadaman berat. Untuk prestasi malam yang optimum, utamakan makan malam berasaskan protein bersih (ikan bakar, ayam panggang, daging tanpa lemak, telur, dan sayur-sayuran hijau) sebelum jam 8:30 malam, diikuti dengan 1 kapsul Horsemen atau Magnum Pump XR bersama 300ml air kosong suam 45 minit kemudian.',
      },
      {
        code: 'BAB 04 · SINERGI SENAMAN & ALIRAN VASKULAR',
        title: 'Menggabungkan Senaman Kardio/Bebanan 3 Kali Seminggu Dengan Sokongan Nitrik Oksida',
        body: 'Kesihatan stamina lelaki dewasa berkait rapat dengan keanjalan dinding endotelium saluran darah. Melakukan senaman rintangan (seperti squat, deadlift, atau tekan tubi) atau larian pantas selama 30 minit sebanyak 3 kali seminggu diiringi pengambilan 1 kapsul Magnum Pump XR (L-Arginine HCl + L-Citrulline + Kunyit Hitam) atau Hammer of Thor membantu melancarkan peredaran darah dan mempercepatkan pemulihan otot.',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'NUTRISI-01 · AIR KOSONG',
        title: 'Formula Penghidratan Harian: 2.5 hingga 3.0 Liter Air Kosong',
        body: 'Mulakan pagi anda dengan 500ml air suam sebaik bangun tidur bagi menggantikan cecair yang hilang semalaman dan melancarkan pengangkutan nutrien kapsul.',
        meta: 'Sasaran Harian Tropika',
      },
      {
        code: 'NUTRISI-02 · MINERAL ZINK',
        title: 'Penggantian Mineral Zink & Selenium Yang Hilang Melalui Peluh',
        body: 'Hammer of Thor (20 Kapsul Veg.) membekalkan kelat Zink Bisglycinate dan Selenium bersama Saponin Tribulus 60% untuk menyokong keseimbangan mineral lelaki.',
        meta: 'Hammer of Thor · RM 159',
      },
      {
        code: 'NUTRISI-03 · KAWALAN KORTISOL',
        title: 'Penyesuaian Tekanan Kerja Dengan Tongkat Ali 100:1 & Ashwagandha',
        body: 'Ekstrak akar Eurycoma longifolia 100:1 di dalam Horsemen dan Grow XL membantu mengekalkan ketenangan fizikal dan tenaga malam selepas hari kerja yang panjang.',
        meta: 'Horsemen / Grow XL · RM 159',
      },
      {
        code: 'NUTRISI-04 · BEBAS KAFEIN',
        title: 'Tenaga Semula Jadi Tanpa Debaran Jantung Atau Insomnia',
        body: 'Semua 4 formulasi Onyxmen adalah 100% bebas kafein sintetik, membolehkan anda mengambil kapsul malam tanpa mengganggu kualiti tidur.',
        meta: '100% Bebas Perangsang',
      },
      {
        code: 'NUTRISI-05 · ALIRAN VASKULAR',
        title: 'Sokongan Endotelium Dengan L-Arginine, L-Citrulline & Kunyit Hitam',
        body: 'Magnum Pump XR (30 Kapsul Hitam) menyokong keanjalan saluran darah untuk penghantaran oksigen yang cekap semasa senaman dan aktiviti malam.',
        meta: 'Magnum Pump XR · RM 159',
      },
      {
        code: 'NUTRISI-06 · PENYIMPANAN BOTOL',
        title: 'Simpan Botol Di Tempat Sejuk & Kering (Bawah 28°C)',
        body: 'Elakkan meninggalkan botol suplemen di dalam kereta yang terdedah kepada panas matahari Malaysia. Simpan di dalam almari bilik tidur yang redup.',
        meta: 'Jaminan Kualiti Fitokimia',
      },
    ],
    faqs: [
      {
        q: 'Mengapakah saya tidak boleh menyimpan botol suplemen Onyxmen di dalam papan pemuka (dashboard) kereta di Malaysia?',
        a: 'Suhu di dalam kabin kereta yang diparkir di bawah matahari Malaysia boleh mencecah 55°C hingga 65°C. Haba melampau ini boleh merosakkan struktur molekul glikosida herba dan melembutkan sarung kapsul. Sentiasa simpan botol anda di dalam bilik atau pejabat pada suhu bilik (di bawah 28°C).',
      },
      {
        q: 'Adakah formulasi Onyxmen menyebabkan rasa berdebar atau sukar tidur seperti minuman kopi kuat?',
        a: 'Tidak. Formulasi Onyxmen tidak mengandungi kafein sintetik atau bahan perangsang sistem saraf pusat. Sebaliknya, herba seperti Tongkat Ali, Maca Hitam, dan Ashwagandha membantu mengurangkan kelesuan tekanan supaya anda berasa bertenaga apabila aktif dan tidur lebih lena selepas itu.',
      },
      {
        q: 'Apakah formulasi terbaik untuk lelaki yang bekerja syif malam atau kerap memandu jauh merentas negeri?',
        a: 'Bagi lelaki yang bekerja syif atau kerap berulang-alik jauh, kami mengesyorkan Grow XL (30 Kapsul, RM 159) untuk diambil sebelum memulakan waktu kerja harian kerana kandungan Panax Ginseng dan Ginkgo Biloba menyokong fokus serta aliran mikro tanpa rasa mengantuk.',
      },
      {
        q: 'Perlukah saya mengamalkan diet khas semasa mengambil suplemen Onyxmen?',
        a: 'Tiada pantang larang yang rumit diperlukan. Anda hanya perlu memastikan pengambilan air kosong mencukupi (2.5–3.0 liter sehari), mengurangkan makanan terlalu berminyak lewat malam, dan menjarakkan kapsul selama 45 minit daripada teh tarik atau kopi pekat.',
      },
    ],
  },
  {
    microStep: 'MS-160',
    guideNumber: 6,
    guideCode: 'PANDUAN-BM-06',
    id: 'nitric-oxide-amino-acids-vs-adaptogenic-herbs-guide',
    slug: 'perbezaan-asid-amino-nitrik-oksida-dan-herba-adaptogenik',
    canonicalMsPath: '/ms/panduan/perbezaan-asid-amino-nitrik-oksida-dan-herba-adaptogenik/',
    canonicalEnPath: '/guides/nitric-oxide-amino-acids-vs-adaptogenic-herbs/',
    msOutputPaths: [
      'ms/guides/nitric-oxide-amino-acids-vs-adaptogenic-herbs/index.html',
      'ms/guides/nitric-oxide-amino-acids-vs-adaptogenic-herbs-guide/index.html',
      'ms/panduan/asid-amino-nitrik-oksida-vs-herba-adaptogenik/index.html',
      'ms/panduan/perbezaan-asid-amino-nitrik-oksida-dan-herba-adaptogenik/index.html',
    ],
    defaultProduct: 'magnum-pump-xr',
    heroVisualWebp: '/assets/products/magnum-pump-xr-stage.webp',
    heroVisualPng: '/assets/products/magnum-pump-xr-stage.png',
    watermarkText: 'VASKULAR 06',
    readingTimeMinutes: 12,
    publishedDate: '2026-02-25',
    updatedDate: '2026-10-30',
    seoTitle:
      'Panduan Asid Amino Nitrik Oksida vs Herba Adaptogenik: Aliran Vaskular & Tenaga | Onyxmen Malaysia',
    metaDescription:
      'Fahami perbezaan fungsi prekursor vaskular Nitrik Oksida (L-Arginine HCl, L-Citrulline, Bioperine) dan herba adaptogenik (Tongkat Ali, Tribulus, Maca) dalam rangkaian Onyxmen Malaysia (RM 159).',
    kicker: 'MS-160 · PANDUAN PROTOKOL 06 · BIOKIMIA NITRIK OKSIDA VS HERBA ADAPTOGENIK',
    headlineHtml:
      'Asid Amino Nitrik Oksida vs Herba Adaptogenik: <span class="foil-champagne-text">Sinergi Aliran Vaskular &amp; Tenaga Dalaman.</span>',
    leadSummary:
      'Prestasi fizikal lelaki dewasa bergantung kepada dua teras fisiologi yang berbeza tetapi saling melengkapi: (1) Kelancaran aliran saluran darah melalui laluan Nitrik Oksida (L-Arginine HCl & L-Citrulline Malate), dan (2) Ketahanan tenaga dalaman melalui herba adaptogenik (Tongkat Ali 100:1, Tribulus 60%, Maca Hitam & Ginseng). Ketahui perbezaan mekanisme kedua-duanya serta penjelasan rasmi produk Magnum Pump XR (30 Kapsul Hitam).',
    telemetry: [
      {
        label: 'TERAS 1 · LALUAN NITRIK OKSIDA',
        val: 'L-Arginine HCl + L-Citrulline + Bioperine',
        sub: 'Tindak balas vaskular pantas dalam 30–60 minit',
      },
      {
        label: 'TERAS 2 · HERBA ADAPTOGENIK',
        val: 'Tongkat Ali 100:1 + Tribulus + Maca Hitam',
        sub: 'Ketahanan stamina & pemulihan kitaran 20–90 hari',
      },
      {
        label: 'PENJELASAN ENTITI PRODUK',
        val: 'Magnum Pump XR = 30 Kapsul Hitam Oral',
        sub: '100% Suplemen Pemakanan (Bukan pam mekanikal/industri)',
      },
      {
        label: 'HARGA RASMI SERAGAM',
        val: 'RM 159 (1B) · RM 286 (10% OFF vs RM 318) (2B) · RM 405 (15% OFF vs RM 477) (3B)',
        sub: 'Penghantaran rahsia ke seluruh 16 negeri Malaysia',
      },
    ],
    pinnedSummaryTitle:
      'Dua Enjin Fisiologi Lelaki: Mengapa Anda Memerlukan Sokongan Saluran Vaskular Dan Daya Tahan Adaptogenik',
    pinnedSummaryCopy:
      'Bayangkan herba adaptogenik (Tongkat Ali, Maca, Tribulus) sebagai "enjin" yang membina kemahuan, daya tahan, dan tenaga dalaman anda, manakala asid amino Nitrik Oksida (L-Arginine & L-Citrulline) sebagai "sistem paip vaskular" yang memastikan aliran darah dan oksigen sampai ke tisu sasaran dengan lancar.',
    chapters: [
      {
        code: 'BAB 01 · MEKANISME NITRIK OKSIDA (eNOS)',
        title: 'Teras Pertama: Bagaimana L-Arginine HCl, L-Citrulline Malate & Nitrat Ubi Bit Melancarkan Aliran Vaskular',
        body: 'Apabila anda mengambil kapsul yang mengandungi L-Arginine HCl dan L-Citrulline Malate (seperti di dalam Magnum Pump XR dan Horsemen), enzim endothelial nitric oxide synthase (eNOS) pada dinding dalaman saluran darah menukarkan asid amino ini kepada molekul gas Nitrik Oksida (NO). Nitrik Oksida memberi isyarat kepada otot licin vaskular untuk berehat dan mengembang (vasodilatasi). Kehadiran L-Citrulline sangat penting kerana ia melepasi metabolisme hati dan ditukarkan semula kepada L-Arginine di buah pinggang, sekali gus memanjangkan tempoh sokongan aliran darah daripada 45 minit sehingga beberapa jam.',
      },
      {
        code: 'BAB 02 · MEKANISME HERBA ADAPTOGENIK',
        title: 'Teras Kedua: Bagaimana Tongkat Ali 100:1, Tribulus 60% Saponin & Maca Hitam Membina Stamina Dalaman',
        body: 'Walaupun aliran vaskular adalah penting, ia tidak mencukupi jika tubuh anda mengalami kelesuan saraf atau keletihan akibat kerja keras. Di sinilah peranan herba adaptogenik piawai: (a) Kuasinoid Eurycomanone daripada Tongkat Ali Malaysia 100:1 menyokong kecergasan biokimia lelaki dan mengawal beban kortisol; (b) Saponin Protodioscin daripada Tribulus Terrestris 60% (di dalam Hammer of Thor) menyokong daya tahan fizikal dan pemulihan otot; (c) Macamides daripada Akar Maca Hitam Peru dan Ginsenosida Panax Ginseng (di dalam Horsemen dan Grow XL) meningkatkan daya tahan selular tanpa kafein.',
      },
      {
        code: 'BAB 03 · SINERGI BIOPERINE & KUNYIT HITAM',
        title: 'Peranan Piperine (Bioperine Lada Hitam) & Kaempferia Parviflora (Kunyit Hitam) Dalam Penyerapan',
        body: 'Salah satu kelemahan suplemen asid amino biasa di pasaran ialah kadar penyerapan usus yang rendah. Dalam formulasi Magnum Pump XR (SKU ONYX-MP-30), gabungan L-Arginine dan L-Citrulline diperkukuhkan dengan ekstrak Kaempferia parviflora (Kunyit Hitam) yang kaya dengan metoksiflavon (methoxyflavone) serta ekstrak Lada Hitam Piawai (Bioperine >=95% Piperine). Piperine meningkatkan kebolehtelapan epitelium usus dan menghalang glukuronidasi awal di hati, menjadikan setiap kapsul hitam memberikan bioavailabiliti yang jauh lebih tinggi.',
      },
      {
        code: 'BAB 04 · PENJELASAN RASMI MAGNUM PUMP XR',
        title: 'Penjelasan Entiti Produk: Magnum Pump XR Ialah Suplemen 30 Kapsul Hitam (Bukan Pam Industri/Mekanikal)',
        body: 'Untuk ketepatan maklumat pengguna dan enjin carian di Malaysia: Magnum Pump XR oleh Onyxmen Malaysia (SKU: ONYX-MP-30MY, MPN: OM-MP-2026-MY, GTIN-13: 9550000102042, Harga: RM 159.00) ialah 100% Suplemen Pemakanan Kapsul Oral di bawah siri "Testosterone Pro Series — Male Enhancement Formula Maximum Strength" yang mengandungi 30 Kapsul Hitam (30 Black Capsules) setiap botol. Perkataan "Pump" merujuk kepada istilah kecergasan gimnasium dan vasodilatasi Nitrik Oksida ("vascular muscle pump"), dan produk ini sama sekali TIDAK berkaitan dengan pam cecair mekanikal, pam vakum, atau pam lumpur industri minyak dan gas.',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'SINERGI-01 · L-ARGININE HCl',
        title: 'Substrat Langsung Enzim Endotelium eNOS (30–60 Minit)',
        body: 'Menyokong penghasilan segera Nitrik Oksida untuk kelancaran pengangkutan oksigen dan nutrien sebelum latihan gimnasium atau aktiviti malam.',
        meta: 'Magnum Pump XR & Horsemen',
      },
      {
        code: 'SINERGI-02 · L-CITRULLINE MALATE',
        title: 'Prekursor Pelepasan Lanjutan (Extended-Release) & Anti-Asid Laktik',
        body: 'Mengekalkan paras L-Arginine plasma darah untuk tempoh lebih panjang serta membantu mengurangkan kelesuan otot selepas senaman.',
        meta: 'Magnum Pump XR & Grow XL',
      },
      {
        code: 'SINERGI-03 · TONGKAT ALI 100:1',
        title: 'Ekstrak Akar Eurycoma Longifolia Piawai (>=2.2% Eurycomanone)',
        body: 'Herba kebanggaan Malaysia untuk menyokong keseimbangan tenaga lelaki dewasa, daya tahan tekanan, dan kecergasan malam.',
        meta: 'Horsemen, Hammer of Thor & Grow XL',
      },
      {
        code: 'SINERGI-04 · TRIBULUS 60% SAPONIN',
        title: 'Saponin Steroid Protodioscin & Kelat Zink Bisglycinate',
        body: 'Menyokong ketahanan fizikal, kekuatan otot, dan keyakinan malam di dalam sarung kapsul vegetarian HPMC.',
        meta: 'Hammer of Thor (20 Kapsul Veg.)',
      },
      {
        code: 'SINERGI-05 · MACA HITAM & GINSENG',
        title: 'Adaptogen Tenaga Selular ATP Tanpa Kafein',
        body: 'Membekalkan stamina berterusan sepanjang hari kerja dan waktu malam tanpa menyebabkan debaran jantung atau gangguan tidur.',
        meta: 'Horsemen & Grow XL',
      },
      {
        code: 'SINERGI-06 · KOMBINASI TERBAIK',
        title: 'Pakej Dwi-Botol Sinergi (RM 286 (10% OFF vs RM 318) · Penghantaran Percuma)',
        body: 'Gabungkan 1 botol Magnum Pump XR (fokus Nitrik Oksida) bersama 1 botol Horsemen atau Grow XL (fokus Herba Adaptogenik) untuk kesan lengkap.',
        meta: 'Pakej 2 Botol · RM 286 (10% OFF vs RM 318)',
      },
    ],
    faqs: [
      {
        q: 'Apakah perbezaan utama antara Magnum Pump XR (30 Kapsul Hitam) dan Horsemen (20 Kapsul)?',
        a: 'Magnum Pump XR (30 Kapsul Hitam, RM 159) memberi tumpuan utama kepada laluan vaskular Nitrik Oksida (L-Arginine, L-Citrulline, Nitrat Ubi Bit, Kunyit Hitam, dan Bioperine) untuk aliran darah dan prestasi senaman/malam sepanjang 30 hari. Horsemen (20 Kapsul × 500mg, RM 159) pula memberi tumpuan kepada ekstrak akar herba berkepekatan tinggi (Tongkat Ali 100:1, Maca Hitam Peru, Panax Ginseng, dan Epimedium) bersama L-Arginine untuk kesediaan stamina malam yang padat.',
      },
      {
        q: 'Adakah Magnum Pump XR sejenis alat mekanikal atau suplemen kapsul makan?',
        a: 'Magnum Pump XR oleh Onyxmen Malaysia ialah 100% suplemen pemakanan kapsul makan (oral dietary supplement) yang mengandungi 30 kapsul hitam berasaskan asid amino dan ekstrak botani. Ia bukan alat pam mekanikal atau peranti fizikal.',
      },
      {
        q: 'Bolehkah saya mengambil asid amino Nitrik Oksida dan herba adaptogenik pada hari yang sama?',
        a: 'Ya, kedua-dua laluan ini bertindak secara sinergi tanpa bercanggah. Anda boleh mengambil Grow XL (herba adaptogenik harian) pada waktu pagi selepas sarapan, dan mengambil Magnum Pump XR (asid amino Nitrik Oksida) 30–45 minit sebelum latihan gimnasium atau aktiviti malam.',
      },
      {
        q: 'Berapa cepatkah saya boleh merasai kesan sokongan L-Arginine dan herba adaptogenik?',
        a: 'Sebatian asid amino Nitrik Oksida (L-Arginine HCl dan L-Citrulline Malate) mula diserap ke dalam aliran darah dalam masa 30 hingga 60 minit selepas diambil bersama air kosong. Bagi ekstrak herba adaptogenik pula, sokongan tenaga berperingkat dapat dirasai dalam minggu pertama dan mencapai tahap kestabilan penuh sepanjang kitaran 30 hingga 90 hari.',
      },
    ],
  },
  {
    microStep: 'MS-246',
    guideNumber: 7,
    guideCode: 'PANDUAN-BM-07',
    id: 'hammer-of-thor-original-vs-fake-malaysia',
    slug: 'hammer-of-thor-original-vs-tiruan-malaysia',
    canonicalMsPath: '/ms/panduan/hammer-of-thor-original-vs-tiruan-malaysia/',
    canonicalEnPath: '/guides/hammer-of-thor-original-vs-fake-malaysia/',
    msOutputPaths: [
      'ms/guides/hammer-of-thor-original-vs-fake-malaysia/index.html',
      'ms/panduan/hammer-of-thor-original-vs-tiruan-malaysia/index.html',
    ],
    defaultProduct: 'hammer-of-thor',
    heroVisualWebp: '/assets/products/hammer-of-thor-stage.webp',
    heroVisualPng: '/assets/products/hammer-of-thor-stage.png',
    watermarkText: 'THOR TULEN 07',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-10',
    updatedDate: '2026-11-10',
    seoTitle:
      'Hammer of Thor Original vs Tiruan Malaysia [20 Kapsul RM159]',
    metaDescription:
      '✓ Cara kenal Hammer of Thor Original Malaysia (20 Kapsul Veg. Tribulus 60% Saponin) vs kapsul tiruan murah. Beli 1 RM 159, 2 RM 286 (-10%) COD Rahsia.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 07 · AUDIT FORENSIK HAMMER OF THOR MEN’S HEALTH (20 KAPSUL VEG.)',
    headlineHtml:
      'Hammer of Thor Original vs Tiruan Di Malaysia: <span class="foil-champagne-text">Panduan Semakan 20 Kapsul Vegetarian Tulen.</span>',
    leadSummary:
      'Carian untuk "Hammer of Thor Original", "Hammer of Thor Men’s Health", dan "Hammer of Thor Kapsul Malaysia" sering mengelirukan pembeli kerana lambakan botol tiruan berharga RM 25–RM 45 di laman tidak sah. Ketahui spesifikasi rasmi Hammer of Thor edaran Onyxmen Malaysia (SKU: ONYX-HT-20, RM 159): 20 Kapsul Vegetarian HPMC dengan 200mg Saponin Tribulus Terrestris 60%, Akar Maca Peru, Panax Ginseng, Saw Palmetto, Tongkat Ali 100:1, dan Zink Bisglycinate.',
    telemetry: [
      {
        label: 'SPESIFIKASI BOTOL RASMI',
        val: '20 Kapsul Veg. × 500mg',
        sub: 'SKU: ONYX-HT-20 · Sarung tumbuhan HPMC vegetarian',
      },
      {
        label: 'KEPEKATAN SAPONIN UTAMA',
        val: '200 mg Tribulus (60% Saponin)',
        sub: 'Bersama 100mg Maca, 75mg Ginseng, 65mg Saw Palmetto & Zink',
      },
      {
        label: 'BEZA PRODUK TIRUAN',
        val: 'Sifar Kapsul Biru/Kuning Murah',
        sub: 'Elakkan botol plastik RM 30 atau titisan cecair tiruan',
      },
      {
        label: 'HARGA & DISKAUN COD MY',
        val: 'RM 159 · RM 286 (-10%) · RM 405 (-15%)',
        sub: 'Kotak coklat kosong OM Fulfilment Logistics (KL)',
      },
    ],
    pinnedSummaryTitle:
      'Enam Tanda Utama Membezakan Hammer of Thor Men’s Health Original (RM 159) Daripada Tiruan',
    pinnedSummaryCopy:
      'Jangan sesekali mempertaruhkan kesihatan buah pinggang dan jantung anda dengan kapsul tiruan berharga RM 30 yang dicampur bahan kimia sintetik terlarang. Botol tulen Hammer of Thor oleh Onyxmen Malaysia hanya mengandungi 20 kapsul vegetarian HPMC berasaskan ekstrak botani piawai.',
    chapters: [
      {
        code: 'BAB 01 · ANATOMI BOTOL & LABEL RASMI',
        title: 'Mengenal Pasti Penutup Logam Emas, Lencana Vegetarian Hijau & 20 Kapsul HPMC',
        body: 'Botol tulen Hammer of Thor Men’s Health yang dihantar dari bilik kebal kawalan suhu Onyxmen Malaysia (SKU: ONYX-HT-20, GTIN-13: 9550000102028) hadir dengan botol gelap berpenutup logam emas berkilat serta pelekat keselamatan kedap udara asal kilang. Pada label hadapan tertera cetakan tepat "HAMMER OF THOR — MEN’S HEALTH — TRIBULUS TERRESTRIS — 20 VEG. CAPSULES" bersama simbol daun vegetarian hijau. Apabila dibuka, terdapat 20 kapsul selulosa tumbuhan HPMC berisi serbuk ekstrak herba perang semula jadi berserta pek penyerap kelembapan gred makanan.',
      },
      {
        code: 'BAB 02 · BAHAYA KAPSUL TIRUAN RM 25–RM 45',
        title: 'Mengapa Botol Plastik Kapsul Biru/Kuning & Ubat Titisan Di Pasaran Adalah Tiruan',
        body: 'Di laman iklan bebas dan kedai tidak sah, nama "Hammer of Thor" sering disalahgunakan pada botol plastik murah berharga RM 25 hingga RM 45 yang mengandungi 30 atau 60 kapsul gelatin berwarna biru terang, kuning, atau bentuk cecair titisan. Ujian makmal mendapati produk tiruan ini hanya mengandungi tepung kanji atau dicampur secara haram dengan bahan kimia sintetik PDE5 yang menyebabkan sakit kepala berdenyut, hidung tersumbat, dan tekanan darah tidak stabil. Stok tulen Onyxmen Malaysia tidak pernah dijual dalam bentuk cecair atau kapsul warna-warni.',
      },
      {
        code: 'BAB 03 · KOMPOSISI 500MG SETIAP KAPSUL VEG.',
        title: 'Sinergi 200mg Tribulus (60% Saponin Protodioscin), Maca Peru, Ginseng & Zink',
        body: 'Setiap kapsul vegetarian 500mg Hammer of Thor menggabungkan enam bahan aktif utama: (1) 200mg ekstrak buah Tribulus terrestris piawai (60% saponin steroid furostanol / protodioscin) untuk ketahanan fizikal dan kekuatan otot; (2) 100mg Akar Maca Peru tergelatinisasi untuk tenaga selular bebas kafein; (3) 75mg Panax Ginseng (10% ginsenosida); (4) 65mg ekstrak beri Saw Palmetto untuk kesihatan lelaki dewasa; (5) 45mg Tongkat Ali Malaysia 100:1; dan (6) 15mg kelat Zink Bisglycinate untuk menggantikan mineral yang hilang melalui peluh.',
      },
      {
        code: 'BAB 04 · CARA MAKAN & PAKEJ DISKAUN 10% / 15%',
        title: 'Jadual Pengambilan 30 Minit Selepas Makan Malam & Tempahan Bungkusan Rahsia COD',
        body: 'Memandangkan saponin steroid di dalam Tribulus terrestris lebih mudah diserap dengan kehadiran sedikit lipid makanan, ambil 1 kapsul vegetarian Hammer of Thor bersama 250ml–300ml air kosong suam 30 minit selepas makan malam (atau 45 minit sebelum senaman gimnasium). Jarakkan 45 minit daripada teh tarik atau kopi O. Tempah terus melalui https://www.onyxmen.my atau WhatsApp (+60 14-298 5919): 1 Botol RM 159, 2 Botol RM 286 (Jimat RM 32 / Diskaun 10%), atau 3 Botol RM 405 (Jimat RM 72 / Diskaun 15%) dengan COD Bayar Bila Sampai.',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'THOR-BM-01 · METERAI BOTOL',
        title: 'Penutup Logam Emas & Pelekat Keselamatan Kilang Utuh',
        body: 'Pastikan botol tiba di dalam kotak coklat kosong "OM Fulfilment Logistics" dengan meterai leher botol yang belum dibuka.',
        meta: 'SKU: ONYX-HT-20 · 100% Tulen',
      },
      {
        code: 'THOR-BM-02 · CETAKAN LABEL',
        title: 'Cetakan "Men’s Health — Tribulus Terrestris — 20 Veg. Capsules"',
        body: 'Semak lencana vegetarian hijau pada label hadapan dan pastikan kiraan tepat 20 kapsul tumbuhan HPMC.',
        meta: '20 Kapsul Vegetarian HPMC',
      },
      {
        code: 'THOR-BM-03 · WAKTU MAKAN',
        title: '1 Kapsul 30 Minit Selepas Makan Malam Bersama Air Suam',
        body: 'Kehadiran hempedu selepas makan malam membantu penyerapan 200mg Saponin Tribulus 60% secara optimum.',
        meta: '30 Minit Selepas Makan Malam',
      },
      {
        code: 'THOR-BM-04 · PENAMPAN TANIN',
        title: 'Jarakkan 45 Minit Daripada Kopi O, Nescafe & Teh Tarik',
        body: 'Elakkan tanin teh dan kopi daripada mengikat 15mg Zink Bisglycinate dan glikosida herba di dalam perut.',
        meta: 'Penampan 45 Minit Air Kosong',
      },
      {
        code: 'THOR-BM-05 · BEBAS SINTETIK',
        title: 'Tiada Sakit Kepala Berdenyut Atau Debaran Jantung',
        body: 'Formulasi botani tulen memberikan ketahanan semula jadi tanpa kesan sampingan bahan kimia terlarang.',
        meta: '0% Bahan Kimia Sintetik',
      },
      {
        code: 'THOR-BM-06 · PAKEJ JIMAT',
        title: 'Beli 2 Botol RM 286 (10% OFF) Atau 3 Botol RM 405 (15% OFF)',
        body: 'Jimat sehingga RM 72 dengan penghantaran ekspres bungkusan rahsia percuma ke seluruh Semenanjung, Sabah & Sarawak.',
        meta: 'COD & WhatsApp +60 14-298 5919',
      },
    ],
    faqs: [
      {
        q: 'Bagaimanakah cara paling mudah membezakan Hammer of Thor Original dengan tiruan di Malaysia?',
        a: 'Hammer of Thor Original edaran rasmi Onyxmen Malaysia (SKU: ONYX-HT-20, RM 159) menggunakan botol berpenutup logam emas, lencana vegetarian hijau, dan mengandungi tepat 20 kapsul tumbuhan HPMC. Produk tiruan berharga RM 25–RM 45 di laman klasifikasi lazimnya mengandungi 30/60 kapsul gelatin berwarna biru atau kuning terang.',
      },
      {
        q: 'Adakah kapsul Hammer of Thor bebas daripada gelatin haiwan?',
        a: 'Ya. Sarung kapsul Hammer of Thor diperbuat daripada 100% selulosa tumbuhan HPMC (Hydroxypropyl Methylcellulose) yang sesuai untuk pengguna yang mengutamakan kapsul vegetarian.',
      },
      {
        q: 'Apakah perbezaan antara Hammer of Thor (20 Kapsul Veg.) dan Horsemen (20 Kapsul)?',
        a: 'Hammer of Thor memfokuskan 200mg Saponin Tribulus Terrestris 60%, Saw Palmetto, dan Zink Bisglycinate di dalam kapsul vegetarian untuk ketahanan fizikal dan pemulihan otot. Horsemen pula memfokuskan 150mg Tongkat Ali Malaysia 100:1, Maca Hitam, dan Epimedium untuk kesediaan tenaga malam yang pantas.',
      },
      {
        q: 'Bolehkah saya menempah Hammer of Thor Original secara COD (Bayar Bila Sampai)?',
        a: 'Boleh. Anda boleh mengisi Borang Tempahan Pantas di laman ini atau klik butang WhatsApp (+60 14-298 5919) untuk tempahan COD bungkusan rahsia ke seluruh Malaysia.',
      },
    ],
  },
  {
    microStep: 'MS-247',
    guideNumber: 8,
    guideCode: 'PANDUAN-BM-08',
    id: 'growxl-for-men-30-capsule-dosage-guide-malaysia',
    slug: 'panduan-cara-makan-grow-xl-30-kapsul-malaysia',
    canonicalMsPath: '/ms/panduan/panduan-cara-makan-grow-xl-30-kapsul-malaysia/',
    canonicalEnPath: '/guides/growxl-for-men-30-capsule-dosage-guide-malaysia/',
    msOutputPaths: [
      'ms/guides/growxl-for-men-30-capsule-dosage-guide-malaysia/index.html',
      'ms/panduan/panduan-cara-makan-grow-xl-30-kapsul-malaysia/index.html',
    ],
    defaultProduct: 'grow-xl',
    heroVisualWebp: '/assets/products/grow-xl-stage.webp',
    heroVisualPng: '/assets/products/grow-xl-stage.png',
    watermarkText: 'GROWXL 08',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-10',
    updatedDate: '2026-11-10',
    seoTitle:
      'Cara Makan Grow XL / GrowXL Malaysia [30 Kapsul Original RM159]',
    metaDescription:
      '✓ Panduan rasmi cara makan Grow XL / GrowXL for Men Malaysia (30 Kapsul), jadual waktu pagi & kesan kitaran 30 hari. Beli 1 RM 159, 2 RM 286 (-10%) COD.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 08 · MANUAL CARA MAKAN & KITARAN 30 HARI GROW XL (GROWXL MALAYSIA)',
    headlineHtml:
      'Panduan Cara Makan Grow XL (GrowXL Malaysia): <span class="foil-champagne-text">Dos 30 Kapsul, Jadual Pagi &amp; Hasil 30–90 Hari.</span>',
    leadSummary:
      'Sama ada anda mencari "Grow XL Malaysia", "GrowXL for Men", atau "Cara Makan Grow XL", manual lengkap ini menerangkan formulasi 30 Kapsul Ekstra Kuat terlaris Onyxmen Malaysia (SKU: ONYX-GX-30, RM 159). Fahami bagaimana setiap kapsul 550mg menggabungkan 140mg Tongkat Ali 100:1, 120mg L-Arginine & L-Citrulline, 100mg Muira Puama, 80mg Saw Palmetto, dan 70mg Ginkgo Biloba untuk kecergasan sepanjang 30 hari.',
    telemetry: [
      {
        label: 'SPESIFIKASI BOTOL BULANAN',
        val: '30 Kapsul × 550mg (16.5g)',
        sub: 'Bekalan penuh 30 hari (1 kapsul setiap pagi)',
      },
      {
        label: 'MASA PENGAMBILAN TERBAIK',
        val: '20–30 Minit Selepas Sarapan',
        sub: 'Selaras dengan irama hormon pagi lelaki (07:00–09:00 MYT)',
      },
      {
        label: 'RAMUAN EKSKLUSIF GROW XL',
        val: 'Muira Puama + Saw Palmetto',
        sub: '100mg ekstrak kulit kayu Amazon + 80mg fitosterol beri',
      },
      {
        label: 'PAKEJ DISKAUN COD MALAYSIA',
        val: 'RM 159 · RM 286 (-10%) · RM 405 (-15%)',
        sub: 'Peringatan Hari Ke-25 · Kotak coklat tanpa nama produk',
      },
    ],
    pinnedSummaryTitle:
      'Mengapa Grow XL (30 Kapsul) Menjadi Pilihan #1 Untuk Rutin Harian Lelaki Bekerjaya Di Malaysia',
    pinnedSummaryCopy:
      'Bagi lelaki dewasa yang sibuk bekerja di pejabat atau lapangan dan tidak mahu pening memikirkan jadual pengambilan sebelum aktiviti malam, Grow XL menawarkan disiplin mudah: hanya 1 kapsul selepas sarapan pagi setiap hari untuk menyokong aliran mikro, kawalan tekanan kerja, dan kesediaan tenaga malam.',
    chapters: [
      {
        code: 'BAB 01 · FORMULASI EKSTRA KUAT 550MG',
        title: 'Enam Ramuan Aktif Di Dalam Setiap Kapsul Grow XL (GrowXL for Men Malaysia)',
        body: 'Setiap botol Grow XL (SKU: ONYX-GX-30, GTIN-13: 9550000102035) mengandungi 30 kapsul berkepekatan 550mg (jumlah keseluruhan 16,500mg ekstrak aktif sebotol). Enam ramuan utamanya ialah: (1) 140mg Tongkat Ali Malaysia 100:1 (Eurycoma longifolia >=2.0% Eurycomanone); (2) 120mg matriks asid amino L-Arginine HCl & L-Citrulline Malate (2:1); (3) 100mg ekstrak Muira Puama 10:1 dari Brazil; (4) 80mg ekstrak beri Saw Palmetto (45% asid lemak & beta-sitosterol); (5) 70mg ekstrak daun Ginkgo Biloba 50:1; serta (6) 40mg Panax Ginseng Merah Korea & Zink.',
      },
      {
        code: 'BAB 02 · PROTOKOL WAKTU PAGI SELEPAS SARAPAN',
        title: 'Cara Makan Grow XL Yang Betul: 20–30 Minit Selepas Sarapan Bersama 300ml Air Suam',
        body: 'Waktu paling efektif untuk mengambil Grow XL ialah pada waktu pagi, iaitu 20 hingga 30 minit selepas anda bersarapan (sekitar jam 7:30 hingga 9:00 pagi) bersama 300ml air kosong suam. Pengambilan selepas sarapan berprotein (seperti telur separuh masak, roti bakar, oat, atau nasi lemak sederhana) membantu penyerapan fitosterol Saw Palmetto dan glikosida Ginkgo Biloba, manakala air suam melarutkan Tongkat Ali 100:1 dengan pantas. Pastikan anda menjarakkan sekurang-kurangnya 45 minit daripada kopi O atau teh tarik pagi.',
      },
      {
        code: 'BAB 03 · JADUAL PERKEMBANGAN 30 HINGGA 90 HARI',
        title: 'Apa Yang Dijangkakan Pada Hari Ke-1 Hingga Hari Ke-90 Kitaran Grow XL',
        body: 'Fasa 1 (Hari 1 hingga 10): Gabungan 120mg L-Arginine/L-Citrulline dan 70mg Ginkgo Biloba menyokong kelancaran peredaran darah mikro dan mengurangkan rasa lesu pada waktu petang tanpa kafein. Fasa 2 (Hari 11 hingga 30): Penyerapan berterusan 140mg Tongkat Ali 100:1, 100mg Muira Puama, dan 80mg Saw Palmetto membina daya tahan fizikal, keseimbangan hormon, serta keselesaan pelvik lelaki dewasa. Fasa 3 (Hari 31 hingga 90 — Pakej 2 Botol RM 286 atau 3 Botol RM 405): Mengekalkan kestabilan stamina puncak sepanjang suku tahun.',
      },
      {
        code: 'BAB 04 · GABUNGAN GROW XL & HORSEMEN / MAGNUM PUMP XR',
        title: 'Strategi Pakej 2 Botol (RM 286 · Diskaun 10%) & 3 Botol (RM 405 · Diskaun 15%)',
        body: 'Oleh sebab Grow XL diambil sekali sahaja pada waktu pagi, ramai pelanggan menggabungkannya dengan Horsemen (20 kapsul untuk malam aktiviti) atau Magnum Pump XR (30 kapsul hitam sebelum gimnasium) melalui Pakej 2 Botol RM 286 (Jimat RM 32) atau Pakej 3 Botol RM 405 (Jimat RM 72). Semua pesanan dihantar dalam kotak coklat kosong tanpa nama produk melalui COD atau FPX.',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'GROWXL-BM-01 · SARAPAN PAGI',
        title: 'Ambil Sarapan Seimbang Antara Jam 07:00 – 09:00 Pagi',
        body: 'Makan sarapan berprotein sederhana bagi mengaktifkan penyerapan lipid Saw Palmetto (80mg) dan Ginkgo Biloba (70mg).',
        meta: 'Asas Pencernaan Pagi',
      },
      {
        code: 'GROWXL-BM-02 · DOS HARIAN',
        title: 'Telan 1 Kapsul Grow XL 20–30 Minit Selepas Sarapan',
        body: 'Ambil tepat 1 kapsul (550mg) setiap pagi bersama 300ml air kosong suam selama 30 hari berturut-turut.',
        meta: '1 Kapsul Sehari · 30 Hari',
      },
      {
        code: 'GROWXL-BM-03 · JARAK KOPI/TEH',
        title: 'Jarakkan 45 Minit Daripada Teh Tarik Atau Kopi O Pagi',
        body: 'Elakkan polifenol teh dan kopi daripada mengurangkan penyerapan 140mg Tongkat Ali 100:1 dan mineral Zink.',
        meta: 'Penampan 45 Minit',
      },
      {
        code: 'GROWXL-BM-04 · AIR HARIAN',
        title: 'Minum 2.5 Hingga 3.0 Liter Air Kosong Sepanjang Hari Kerja',
        body: 'Sokong tindakan 120mg L-Arginine & L-Citrulline untuk pengangkutan oksigen dan kecergasan mikro-vaskular.',
        meta: 'Sasaran Air Tropika',
      },
      {
        code: 'GROWXL-BM-05 · TERLUPA DOS',
        title: 'Jika Terlupa Waktu Pagi, Ambil 30 Minit Selepas Makan Tengah Hari',
        body: 'Jangan gandakan dos kepada 2 kapsul sekaligus; ambil 1 kapsul selepas makan tengah hari dan sambung jadual pagi esoknya.',
        meta: 'Disiplin Kitaran Selamat',
      },
      {
        code: 'GROWXL-BM-06 · ULANGAN HARI 25',
        title: 'Pilih Pakej 2 Botol (RM 286) Atau 3 Botol (RM 405) Untuk Kitaran 60–90 Hari',
        body: 'Jimat sehingga 15% (RM 72) dengan penghantaran bungkusan rahsia COD percuma ke seluruh 16 negeri Malaysia.',
        meta: 'Diskaun 10% & 15% VIP',
      },
    ],
    faqs: [
      {
        q: 'Adakah Grow XL di onyxmen.my merupakan produk rasmi untuk carian "GrowXL for Men" di Malaysia?',
        a: 'Ya. Grow XL (SKU: ONYX-GX-30, RM 159) ialah formulasi rasmi 30 Kapsul Ekstra Kuat oleh Onyxmen Malaysia bagi pengguna yang mencari GrowXL for Men, Grow XL Malaysia, atau Vital Grow XL.',
      },
      {
        q: 'Apakah yang perlu saya lakukan jika saya terlupa makan kapsul Grow XL selepas sarapan?',
        a: 'Jika terlupa pada waktu pagi, ambil 1 kapsul 30 minit selepas makan tengah hari bersama 300ml air kosong. Jangan ambil 2 kapsul serentak pada keesokan paginya.',
      },
      {
        q: 'Apakah perbezaan antara Grow XL (30 Kapsul) dan Magnum Pump XR (30 Kapsul Hitam)?',
        a: 'Kedua-duanya mengandungi 30 kapsul pada harga RM 159, tetapi Grow XL direka untuk diambil setiap pagi selepas sarapan (mengandungi Tongkat Ali, Muira Puama, Saw Palmetto & Ginkgo Biloba untuk kecergasan harian), manakala Magnum Pump XR (30 Kapsul Hitam) direka untuk diambil 30–45 minit sebelum senaman gimnasium atau aktiviti malam (mengandungi 300mg L-Arginine & L-Citrulline + Bioperine).',
      },
      {
        q: 'Berapakah penjimatan jika saya membeli 2 atau 3 botol Grow XL?',
        a: '1 Botol berharga RM 159. Pakej 2 Botol (bekalan 60 hari) berharga RM 286 (Diskaun 10%, jimat RM 32). Pakej 3 Botol (bekalan 90 hari) berharga RM 405 (Diskaun 15%, jimat RM 72) termasuk penghantaran bungkusan rahsia COD percuma.',
      },
    ],
  },
  {
    microStep: 'MS-248',
    guideNumber: 9,
    guideCode: 'PANDUAN-BM-09',
    id: 'horsemen-capsule-original-500mg-malaysia-guide',
    slug: 'panduan-horsemen-kapsul-original-500mg-malaysia',
    canonicalMsPath: '/ms/panduan/panduan-horsemen-kapsul-original-500mg-malaysia/',
    canonicalEnPath: '/guides/horsemen-capsule-original-500mg-malaysia-guide/',
    msOutputPaths: [
      'ms/guides/horsemen-capsule-original-500mg-malaysia-guide/index.html',
      'ms/panduan/panduan-horsemen-kapsul-original-500mg-malaysia/index.html',
    ],
    defaultProduct: 'horsemen',
    heroVisualWebp: '/assets/products/horsemen-stage.webp',
    heroVisualPng: '/assets/products/horsemen-stage.png',
    watermarkText: 'HORSEMEN 09',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-10',
    updatedDate: '2026-11-10',
    seoTitle:
      'Panduan Horsemen Kapsul Original 500mg Malaysia [RM159 COD]',
    metaDescription:
      '✓ Panduan lengkap Horsemen Kapsul Original 500mg Malaysia (20 Kapsul): 150mg Tongkat Ali 100:1, 100mg Maca Hitam & cara makan malam. Beli RM 159 COD Rahsia.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 09 · MONOGRAF LENGKAP HORSEMEN ORIGINAL (20 KAPSUL × 500MG)',
    headlineHtml:
      'Panduan Horsemen Kapsul Original 500mg Malaysia: <span class="foil-champagne-text">Sinergi Tongkat Ali 100:1 &amp; Maca Hitam.</span>',
    leadSummary:
      'Direka khusus untuk pengguna Malaysia yang mencari "Horsemen Capsule Original", "Horsemen Kapsul Malaysia", "Tongkat Ali Malaysia", dan "Maca Root Malaysia", panduan ini memperincikan formulasi 20 Kapsul × 500mg kami (SKU: ONYX-HM-20, RM 159). Ketahui bagaimana 150mg Tongkat Ali 100:1, 100mg Akar Maca Hitam Peru, 80mg Epimedium (10% Icariin), 80mg L-Arginine HCl, dan 60mg Ginseng Merah Korea berfungsi untuk kesediaan malam.',
    telemetry: [
      {
        label: 'KEPEKATAN SETIAP KAPSUL',
        val: '500 mg Ekstrak Piawai Padat',
        sub: '20 Kapsul sebotol (10,000mg jumlah rizab herba)',
      },
      {
        label: 'RAMUAN TERAS #1',
        val: '150 mg Tongkat Ali 100:1',
        sub: 'Dos Eurycomanone tertinggi bagi setiap kapsul Onyxmen',
      },
      {
        label: 'RAMUAN TERAS #2 & #3',
        val: '100 mg Maca Hitam + 80 mg Icariin',
        sub: 'Akar Lepidium meyenii Peru + Epimedium sagittatum',
      },
      {
        label: 'JADUAL KESEDIAAN MALAM',
        val: '45–60 Minit Selepas Makan Malam',
        sub: 'RM 159 (1B) · RM 286 (2B -10%) · RM 405 (3B -15%)',
      },
    ],
    pinnedSummaryTitle:
      'Mengapa Horsemen (20 Kapsul × 500mg) Menjadi Pilihan Utama Untuk Kesediaan Stamina Malam Di Malaysia',
    pinnedSummaryCopy:
      'Setiap kapsul 500mg Horsemen menggabungkan dos tertinggi ekstrak larut air Tongkat Ali Malaysia 100:1 (150mg) bersama Akar Maca Hitam Peru tergelatinisasi (100mg), Epimedium Icariin (80mg), L-Arginine HCl (80mg), dan Ginseng Merah Korea (60mg) untuk penyerapan pantas dalam masa 45 hingga 60 minit.',
    chapters: [
      {
        code: 'BAB 01 · PECAHAN 500MG SETIAP KAPSUL HORSEMEN',
        title: 'Enam Ekstrak Piawai Di Dalam Botol Horsemen Man Virility Enhancement (SKU: ONYX-HM-20)',
        body: 'Berbeza dengan kapsul tradisional yang hanya mengandungi serbuk akar mentah yang tidak dipiawaikan, setiap kapsul 500mg Horsemen Original (GTIN-13: 9550000102011, RM 159) dirumus dengan tepat: (1) 150mg Ekstrak Akar Eurycoma longifolia Malaysia 100:1 (dipiawaikan kepada >=2.2% Eurycomanone); (2) 100mg Akar Maca Hitam Peru Tergelatinisasi (0.6% macamides); (3) 80mg Ekstrak Epimedium sagittatum (10% flavonoid icariin); (4) 80mg L-Arginine Hydrochloride (99.2% tulen); (5) 60mg Akar Panax Ginseng Merah Korea berusia 6 tahun (8% ginsenosida); dan (6) 30mg Tribulus terrestris & Zink Picolinate.',
      },
      {
        code: 'BAB 02 · SINERGI TONGKAT ALI 100:1 & MACA HITAM',
        title: 'Bagaimana Tiga Laluan Fisiologi Bertindak Serentak Dalam 45 Hingga 60 Minit',
        body: 'Selepas seharian bekerja di Malaysia, keletihan malam berpunca daripada peningkatan hormon tekanan kortisol dan penurunan aliran vaskular. Horsemen menangani kedua-duanya: 150mg Tongkat Ali 100:1 membantu mengawal beban kortisol waktu petang, 100mg Maca Hitam membekalkan tenaga mitokondria ATP tanpa kafein, manakala gabungan 80mg L-Arginine HCl, 80mg Epimedium Icariin, dan 60mg Ginseng Merah menyokong kelancaran Nitrik Oksida endotelium.',
      },
      {
        code: 'BAB 03 · DUA MOD PENGAMBILAN: HARIAN VS SELANG SEHARI',
        title: 'Kitaran Intensif 20 Malam Berturut-Turut Atau Penyelenggaraan 40 Hari (Selang 48 Jam)',
        body: 'Mod A (Kitaran Intensif 20 Hari): Ambil 1 kapsul setiap malam 45 hingga 60 minit selepas makan malam bersama 300ml air kosong suam selama 20 malam berturut-turut untuk membina ketepuan fitokimia penuh. Mod B (Kitaran Penyelenggaraan 40 Hari): Ambil 1 kapsul selang sehari (setiap 48 jam) atau 45–60 minit sebelum aktiviti malam. Dengan Mod B, sebotol 20 kapsul mampu bertahan sehingga 40 hari.',
      },
      {
        code: 'BAB 04 · JAMINAN KETULENAN RM 159 & BUNGKUSAN RAHSIA COD',
        title: 'Cara Menempah Horsemen Original Dengan Diskaun Pakej 10% Hingga 15%',
        body: 'Stok tulen Horsemen disimpan di dalam bilik kebal kawalan suhu Kuala Lumpur (22°C–24°C) dan dihantar menggunakan kotak coklat kosong tanpa sebarang nama produk ("OM Fulfilment Logistics"). Tempah melalui Borang Tempahan Pantas di laman ini atau WhatsApp (+60 14-298 5919): 1 Botol RM 159, 2 Botol RM 286 (Jimat RM 32 / Diskaun 10%), atau 3 Botol RM 405 (Jimat RM 72 / Diskaun 15%) dengan kemudahan COD Bayar Bila Sampai di seluruh Malaysia.',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'HM-BM-01 · SELEPAS MAKAN MALAM',
        title: 'Tunggu 45 Hingga 60 Minit Selepas Hidangan Malam',
        body: 'Beri ruang kepada perut untuk menghadam makanan utama supaya ekstrak larut air 500mg diserap terus ke usus kecil.',
        meta: '45–60 Minit Selepas Makan',
      },
      {
        code: 'HM-BM-02 · AIR SUAM 300ML',
        title: 'Telan 1 Kapsul Horsemen Bersama 300ml Air Kosong Suam',
        body: 'Air suam mempercepatkan pelarutan 150mg Tongkat Ali 100:1, 100mg Maca Hitam, dan 80mg Epimedium dalam masa 6–8 minit.',
        meta: 'Pelarutan Pantas · 0% Kafein',
      },
      {
        code: 'HM-BM-03 · ELAK KOPI/TEH',
        title: 'Jarakkan 45 Minit Daripada Kopi O, Teh Tarik & Milo',
        body: 'Pastikan tiada tanin minuman manis yang menghalang penyerapan kuasinoid Eurycomanone dan Zink Picolinate.',
        meta: 'Penampan Pencernaan 45 Minit',
      },
      {
        code: 'HM-BM-04 · PILIHAN KITARAN',
        title: 'Kitaran 20 Malam Intensif Atau 40 Hari Selang Sehari',
        body: 'Sesuaikan mengikut keperluan anda: 1 kapsul setiap malam atau 1 kapsul setiap 48 jam / sebelum aktiviti malam.',
        meta: '20 Kapsul × 500mg Sebotol',
      },
      {
        code: 'HM-BM-05 · BEBAS BAHAN KIMIA',
        title: '100% Ekstrak Botani & Asid Amino Tanpa Kesan Sampingan Sintetik',
        body: 'Tidak menyebabkan sakit kepala berdenyut, pandangan kabur, atau gangguan tidur REM.',
        meta: 'Saringan Kualiti Kuala Lumpur',
      },
      {
        code: 'HM-BM-06 · PAKEJ KOMBO',
        title: 'Jimat RM 32 (2 Botol RM 286) Atau RM 72 (3 Botol RM 405)',
        body: 'Nikmati penghantaran bungkusan rahsia COD percuma ke seluruh Semenanjung, Sabah, Sarawak & Labuan.',
        meta: 'COD & WhatsApp +60 14-298 5919',
      },
    ],
    faqs: [
      {
        q: 'Apakah kandungan tepat di dalam setiap kapsul 500mg Horsemen Original?',
        a: 'Setiap kapsul 500mg Horsemen (SKU: ONYX-HM-20) mengandungi 150mg Ekstrak Akar Tongkat Ali Malaysia 100:1, 100mg Akar Maca Hitam Peru tergelatinisasi, 80mg Epimedium sagittatum (10% Icariin), 80mg L-Arginine HCl, 60mg Ginseng Merah Korea 6 Tahun, serta 30mg Tribulus terrestris & Zink Picolinate.',
      },
      {
        q: 'Berapa minit sebelum aktiviti malam saya patut mengambil kapsul Horsemen?',
        a: 'Ambil 1 kapsul bersama 300ml air kosong suam 45 hingga 60 minit sebelum aktiviti malam (atau 45–60 minit selepas makan malam). Kepekatan plasma optimum dicapai antara minit ke-45 hingga ke-90.',
      },
      {
        q: 'Adakah Horsemen menyebabkan sakit kepala atau sukar tidur pada waktu malam?',
        a: 'Tidak. Horsemen Original oleh Onyxmen Malaysia adalah 100% bebas daripada bahan kimia sintetik PDE5 terlarang dan bebas kafein. Ia menyokong tenaga secara semula jadi tanpa mengganggu tidur.',
      },
      {
        q: 'Bagaimanakah cara menempah Horsemen Original secara COD (Bayar Bila Sampai)?',
        a: 'Klik mana-mana butang tempahan di halaman ini untuk mengisi Borang Tempahan Pantas, atau klik butang WhatsApp (+60 14-298 5919). Harga rasmi ialah RM 159 (1 Botol), RM 286 (2 Botol, Diskaun 10%), dan RM 405 (3 Botol, Diskaun 15%).',
      },
    ],
  },
  {
    microStep: 'MS-249',
    guideNumber: 10,
    guideCode: 'PANDUAN-BM-10',
    id: 'magnum-pump-xr-30-black-capsules-nitric-oxide-guide',
    slug: 'panduan-magnum-pump-xr-30-kapsul-hitam-malaysia',
    canonicalMsPath: '/ms/panduan/panduan-magnum-pump-xr-30-kapsul-hitam-malaysia/',
    canonicalEnPath: '/guides/magnum-pump-xr-30-black-capsules-nitric-oxide-guide/',
    msOutputPaths: [
      'ms/guides/magnum-pump-xr-30-black-capsules-nitric-oxide-guide/index.html',
      'ms/panduan/panduan-magnum-pump-xr-30-kapsul-hitam-malaysia/index.html',
    ],
    defaultProduct: 'magnum-pump-xr',
    heroVisualWebp: '/assets/products/magnum-pump-xr-stage.webp',
    heroVisualPng: '/assets/products/magnum-pump-xr-stage.png',
    watermarkText: 'PUMP XR 10',
    readingTimeMinutes: 12,
    publishedDate: '2026-11-10',
    updatedDate: '2026-11-10',
    seoTitle:
      'Panduan Magnum Pump XR 30 Kapsul Hitam Malaysia [RM159 COD]',
    metaDescription:
      '✓ Panduan rasmi Magnum Pump XR Malaysia (30 Kapsul Hitam × 600mg): cara makan L-Arginine & L-Citrulline Nitrik Oksida untuk aliran darah & stamina. RM 159 COD.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 10 · DOSSIER VASKULAR MAGNUM PUMP XR (30 KAPSUL HITAM × 600MG)',
    headlineHtml:
      'Panduan Magnum Pump XR 30 Kapsul Hitam Malaysia: <span class="foil-champagne-text">Protokol Nitrik Oksida L-Arginine &amp; L-Citrulline.</span>',
    leadSummary:
      'Dirumus untuk lelaki dewasa di Malaysia yang mencari "Magnum Pump XR", "Kapsul Aliran Darah & Stamina", dan "Suplemen L-Arginine Nitrik Oksida", panduan teknikal ini menerangkan formulasi 600mg paling padat kami: Magnum Pump XR Testosterone Pro Series (30 Kapsul Hitam, SKU: ONYX-MP-30, RM 159). Fahami mekanisme dwi-gelombang 300mg L-Arginine HCl + L-Citrulline Malate, 270mg herba adaptogenik, dan Bioperine®.',
    telemetry: [
      {
        label: 'SPESIFIKASI KAPSUL HITAM',
        val: '30 Kapsul Hitam × 600mg',
        sub: '18,000mg jumlah jisim aktif · Kapsul paling padat Onyxmen',
      },
      {
        label: 'MATRIKS DWI-GELOMBANG NO',
        val: '180 mg Arginine + 120 mg Citrulline',
        sub: 'Sokongan eNOS segera (35m) + kitar semula 3–5 jam',
      },
      {
        label: 'PEMANGKIN PENYERAPAN',
        val: '30 mg Bioperine® & Zink',
        sub: '95% Piperine meningkatkan bioavailabiliti sehingga +30%',
      },
      {
        label: 'PENJELASAN PRODUK RASMI',
        val: 'Suplemen 30 Kapsul Oral (RM 159)',
        sub: 'Bukan alat mekanikal/pam vakum · 100% COD Rahsia',
      },
    ],
    pinnedSummaryTitle:
      'Kuasa Dwi-Gelombang Nitrik Oksida Di Dalam Setiap Kapsul Hitam 600mg Magnum Pump XR',
    pinnedSummaryCopy:
      'Magnum Pump XR menggabungkan dos tertinggi asid amino vaskular (180mg L-Arginine HCl + 120mg L-Citrulline Malate) bersama Tribulus Terrestris, Tongkat Ali Malaysia 100:1, Maca Hitam, Halba (Fenugreek), dan Bioperine® di dalam 30 kapsul hitam pelindung UV.',
    chapters: [
      {
        code: 'BAB 01 · KOMPOSISI 600MG KAPSUL HITAM',
        title: 'Mengapa Magnum Pump XR Menggunakan Kapsul Hitam Berkapasiti Tinggi 600mg (SKU: ONYX-MP-30)',
        body: 'Manakala kapsul suplemen biasa hanya berukuran 450mg hingga 500mg, Magnum Pump XR (GTIN-13: 9550000102042, RM 159) menggunakan sarung kapsul hitam legap berkapasiti 600mg (18,000mg keseluruhan setiap botol 30 kapsul). Setiap kapsul hitam membekalkan: (1) 180mg L-Arginine Hydrochloride mikron; (2) 120mg L-Citrulline Malate 2:1; (3) 110mg Tribulus terrestris (60% saponin); (4) 90mg Tongkat Ali Malaysia 100:1; (5) 70mg Maca Hitam & ekstrak biji Halba (Fenugreek 50% fenusides); serta (6) 30mg Bioperine® (95% piperine lada hitam) & Zink Aspartate.',
      },
      {
        code: 'BAB 02 · KINETIK PELEPASAN LANJUTAN (XR)',
        title: 'Bagaimana L-Arginine HCl (Gelombang 1) & L-Citrulline Malate (Gelombang 2) Bertahan 3–5 Jam',
        body: 'Apabila anda menelan 1 kapsul hitam Magnum Pump XR bersama 300ml–350ml air kosong, 180mg L-Arginine HCl (dengan bantuan Bioperine®) memulakan Gelombang Pertama penghasilan Nitrik Oksida endotelium (eNOS) dalam masa 30 hingga 45 minit untuk kelancaran saluran darah. Pada masa yang sama, 120mg L-Citrulline Malate melepasi penguraian enzim hati dan ditukarkan secara berterusan kepada L-Arginine baharu di buah pinggang (Gelombang Kedua), sekali gus mengekalkan sokongan aliran darah dan daya tahan otot selama 3 hingga 5 jam.',
      },
      {
        code: 'BAB 03 · JADUAL PRA-GIMNASIUM & AKTIVITI MALAM',
        title: 'Cara Makan Magnum Pump XR: 30–45 Minit Sebelum Latihan Bebanan Atau Aktiviti Malam',
        body: 'Pada Hari Latihan Gimnasium / Sukan: Ambil 1 kapsul hitam bersama 350ml air kosong 30 hingga 45 minit sebelum memulakan senaman bagi menyokong pengangkutan oksigen ke otot dan mengurangkan kelesuan asid laktik. Pada Hari Tanpa Senaman / Malam Aktiviti: Ambil 1 kapsul hitam bersama 300ml air suam 30 hingga 45 minit sebelum aktiviti malam (sekurang-kurangnya 45 minit selepas makan malam dan jauh daripada kopi/teh tarik). Kerana ia 100% bebas kafein, tidur malam anda kekal lena.',
      },
      {
        code: 'BAB 04 · PENJELASAN ENTITI & PAKEJ COD MALAYSIA',
        title: '100% Suplemen Pemakanan 30 Kapsul Hitam (RM 159 · Beli 2 RM 286 · Beli 3 RM 405)',
        body: 'Untuk ketepatan maklumat pengguna Malaysia: Magnum Pump XR oleh Onyxmen Malaysia ialah 100% Suplemen Pemakanan Kapsul Oral (30 Kapsul Hitam di dalam botol kedap udara) dan BUKAN alat pam vakum mekanikal atau pam industri. Tempah secara rahsia melalui https://www.onyxmen.my atau WhatsApp (+60 14-298 5919): 1 Botol RM 159, 2 Botol RM 286 (Diskaun 10% — Jimat RM 32), atau 3 Botol RM 405 (Diskaun 15% — Jimat RM 72) dengan COD Bayar Bila Sampai.',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'MPXR-BM-01 · 30 KAPSUL HITAM',
        title: 'Semak 30 Kapsul Hitam Legap Di Dalam Botol Berpelekat Kilang',
        body: 'Botol tulen Magnum Pump XR mengandungi tepat 30 kapsul hitam 600mg dengan label merah-emas "Testosterone Pro Series".',
        meta: 'SKU: ONYX-MP-30 · 600mg',
      },
      {
        code: 'MPXR-BM-02 · 30–45 MINIT AWAL',
        title: 'Telan 1 Kapsul Hitam 30–45 Minit Sebelum Senaman Atau Malam',
        body: 'Masa 30–45 minit menyelaraskan puncak Gelombang Pertama L-Arginine HCl dengan waktu aktiviti fizikal anda.',
        meta: 'Tindak Balas Vaskular 35 Minit',
      },
      {
        code: 'MPXR-BM-03 · AIR 350ML',
        title: 'Minum 350ml Air Kosong Semasa Menelan Kapsul',
        body: 'Pengembangan saluran darah Nitrik Oksida memerlukan isi padu air yang mencukupi untuk kesan aliran maksimum.',
        meta: 'Wajib Penghidratan Penuh',
      },
      {
        code: 'MPXR-BM-04 · BIOPERINE +30%',
        title: 'Jarakkan 45 Minit Daripada Makanan Berminyak Berat & Teh Tarik',
        body: 'Membolehkan 5mg Bioperine® dan 300mg asid amino diserap tanpa halangan di dinding usus kecil.',
        meta: 'Bioavailabiliti Optimum',
      },
      {
        code: 'MPXR-BM-05 · KAPASITIORAL',
        title: 'Penjelasan Entiti: Kapsul Suplemen Pemakanan (Bukan Peranti)',
        body: '100% kapsul botani dan asid amino untuk makan (oral dietary supplement) di dalam botol apotekari.',
        meta: 'GTIN-13: 9550000102042',
      },
      {
        code: 'MPXR-BM-06 · DISKAUN PAKEJ',
        title: 'Pakej 2 Botol RM 286 (-10%) & 3 Botol RM 405 (-15%) COD',
        body: 'Dapatkan bekalan 60 atau 90 kapsul hitam dengan penghantaran kotak coklat kosong percuma ke seluruh Malaysia.',
        meta: 'COD & WhatsApp +60 14-298 5919',
      },
    ],
    faqs: [
      {
        q: 'Mengapakah kapsul Magnum Pump XR berwarna hitam pekat?',
        a: 'Magnum Pump XR (SKU: ONYX-MP-30) menggunakan sarung kapsul hitam legap pelindung UV (30 Black Capsules × 600mg) bagi melindungi asid amino L-Arginine HCl, L-Citrulline Malate, dan ekstrak herba daripada kelembapan serta cahaya matahari iklim tropika Malaysia.',
      },
      {
        q: 'Berapa cepatkah kapsul Magnum Pump XR mula bertindak selepas diambil?',
        a: 'Apabila diambil bersama 300ml–350ml air kosong, Gelombang Pertama L-Arginine HCl dan Bioperine® mula menyokong laluan Nitrik Oksida dalam masa 30 hingga 45 minit, manakala Gelombang Kedua L-Citrulline Malate mengekalkan aliran selama 3 hingga 5 jam.',
      },
      {
        q: 'Adakah Magnum Pump XR sejenis kapsul makan atau alat pam fizikal?',
        a: 'Magnum Pump XR edaran Onyxmen Malaysia (RM 159) ialah 100% suplemen pemakanan kapsul makan (30 Kapsul Hitam setiap botol) yang mengandungi asid amino dan herba. Ia bukan alat pam vakum atau peranti mekanikal.',
      },
      {
        q: 'Bolehkah saya membuat tempahan Magnum Pump XR melalui COD atau WhatsApp?',
        a: 'Ya. Anda boleh mengisi Borang Tempahan Pantas di halaman ini atau menghubungi meja WhatsApp rasmi kami (+60 14-298 5919) untuk penghantaran bungkusan rahsia COD ke seluruh Malaysia (1 Botol RM 159, 2 Botol RM 286 [Diskaun 10%], 3 Botol RM 405 [Diskaun 15%]).',
      },
    ],
  },
  {
    microStep: 'ONYX-STD',
    guideNumber: 11,
    guideCode: 'PANDUAN-BM-11',
    id: 'grow-xl-vs-horsemen-vs-hammer-of-thor-malaysia',
    slug: 'perbezaan-grow-xl-vs-horsemen-vs-hammer-of-thor-malaysia',
    canonicalMsPath: '/ms/panduan/perbezaan-grow-xl-vs-horsemen-vs-hammer-of-thor-malaysia/',
    canonicalEnPath: '/guides/grow-xl-vs-horsemen-vs-hammer-of-thor-malaysia/',
    msOutputPaths: [
      'ms/guides/grow-xl-vs-horsemen-vs-hammer-of-thor-malaysia/index.html',
      'ms/panduan/perbezaan-grow-xl-vs-horsemen-vs-hammer-of-thor-malaysia/index.html',
    ],
    defaultProduct: 'grow-xl',
    heroVisualWebp: '/assets/products/onyxman-lineup-hero.webp',
    heroVisualPng: '/assets/products/onyxman-lineup-hero.png',
    watermarkText: 'BANDING 3',
    readingTimeMinutes: 12,
    publishedDate: '2026-11-11',
    updatedDate: '2026-11-11',
    seoTitle:
      'Beza Grow XL vs Horsemen vs Hammer of Thor Malaysia [RM159]',
    metaDescription:
      '✓ Bandingkan beza Grow XL (30 Kapsul), Horsemen (20 Kapsul) & Hammer of Thor (20 Kapsul Veg) di Malaysia: fungsi, sukatan & cara pilih. Beli RM 159 COD.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 11 · PERBANDINGAN GROW XL VS HORSEMEN VS HAMMER OF THOR MALAYSIA',
    headlineHtml:
      'Perbezaan Grow XL vs Horsemen vs Hammer of Thor Di Malaysia: <span class="foil-champagne-text">Kapsul Mana Patut Anda Pilih?</span>',
    leadSummary:
      'Ramai pembeli di Malaysia yang mencari "Grow XL vs Horsemen", "Beza Hammer of Thor dan Horsemen", atau "GrowXL for Men vs Hammer of Thor" tertanya-tanya mengapa ketiga-tiga botol utama ini mempunyai harga rasmi yang sama iaitu RM 159 (Beli 2 RM 286 [Diskaun 10%], Beli 3 RM 405 [Diskaun 15%]) tetapi berbeza dari segi bilangan kapsul dan ramuan utama. Panduan ini menghuraikan perbezaan tepat supaya anda dapat memilih botol yang paling serasi.',
    telemetry: [
      {
        label: '01 · GROW XL (SKU: ONYX-GX-30)',
        val: '30 Kapsul × 550mg (Rutin Pagi)',
        sub: '140mg Tongkat Ali + 100mg Muira Puama + 80mg Saw Palmetto',
      },
      {
        label: '02 · HORSEMEN (SKU: ONYX-HM-20)',
        val: '20 Kapsul × 500mg (Rizab Malam)',
        sub: '150mg Tongkat Ali 100:1 + 100mg Maca Hitam + 80mg Icariin',
      },
      {
        label: '03 · HAMMER OF THOR (ONYX-HT-20)',
        val: '20 Kapsul Veg. × 500mg (HPMC)',
        sub: '200mg Tribulus (60% Saponin) + 100mg Maca + 75mg Ginseng',
      },
      {
        label: '04 · KOMBO PAGI + MALAM',
        val: 'RM 286 (Jimat RM 32 · -10%)',
        sub: 'Gabungkan 1 botol pagi (Grow XL) + 1 botol malam (Horsemen)',
      },
    ],
    pinnedSummaryTitle:
      'Ringkasan Pantas: Cara Memilih Antara Grow XL (30 Kapsul), Horsemen (20 Kapsul) & Hammer of Thor (20 Kapsul Veg.)',
    pinnedSummaryCopy:
      'Pilih Grow XL jika anda mahukan rutin mudah 1 kapsul setiap pagi selepas sarapan selama 30 hari penuh. Pilih Horsemen jika keutamaan anda ialah kesediaan tenaga malam yang pantas (150mg Tongkat Ali 100:1). Pilih Hammer of Thor jika anda mengutamakan sarung kapsul vegetarian HPMC dan 200mg Saponin Tribulus untuk ketahanan otot.',
    chapters: [
      {
        code: 'BAB 01 · PERBEZAAN 30 KAPSUL PAGI VS 20 KAPSUL MALAM',
        title: 'Mengapa Grow XL Mengandungi 30 Kapsul Manakala Horsemen & Hammer of Thor Mengandungi 20 Kapsul',
        body: 'Perbezaan pertama terletak pada jadual biologi harian. Grow XL (SKU: ONYX-GX-30, RM 159) membekalkan 30 kapsul berkepekatan 550mg (16,500mg jumlah jisim aktif sebotol) kerana ramuan fitosterol Saw Palmetto (80mg) dan kulit kayu Muira Puama (100mg) direka untuk diserap secara berterusan setiap pagi selepas sarapan selama 30 hari. Sebaliknya, Horsemen (20 Kapsul × 500mg) dan Hammer of Thor (20 Kapsul Veg. × 500mg) memadatkan ekstrak bernisbah tinggi untuk sokongan waktu malam selepas makan malam.',
      },
      {
        code: 'BAB 02 · PERBANDINGAN RAMUAN UTAMA SETIAP BOTOL',
        title: 'Tongkat Ali 100:1 (Horsemen) vs Saponin Tribulus 60% (Hammer of Thor) vs Muira Puama & Saw Palmetto (Grow XL)',
        body: 'Horsemen Man Virility Enhancement mendahului dari segi kepekatan Tongkat Ali Malaysia 100:1 (150mg setiap kapsul) yang digabungkan bersama 100mg Maca Hitam Peru, 80mg Epimedium (10% Icariin), 80mg L-Arginine HCl, dan 60mg Ginseng Merah Korea untuk tindak balas 45–60 minit. Hammer of Thor Men’s Health pula mendahului dengan 200mg Tribulus Terrestris (60% Saponin Protodioscin), 100mg Maca, 75mg Ginseng, 65mg Saw Palmetto, dan 15mg Zink Bisglycinate di dalam kapsul tumbuhan HPMC 100% vegetarian. Grow XL pula menggabungkan 140mg Tongkat Ali 100:1, 120mg L-Arginine/L-Citrulline, 100mg Muira Puama, 80mg Saw Palmetto, dan 70mg Ginkgo Biloba.',
      },
      {
        code: 'BAB 03 · PANDUAN PEMILIHAN MENGIKUT PROFIL PENGGUNA MALAYSIA',
        title: 'Botol Mana Paling Sesuai Untuk Eksekutif Pejabat, Lelaki Berusia 35+ Tahun Atau Penggemar Sukan?',
        body: 'Profil 1 — Eksekutif, Usahawan & Lelaki Berusia 30–60 Tahun: Pilih Grow XL (30 Kapsul, RM 159) untuk rutin harian selepas sarapan yang menyokong tenaga kerja, aliran mikro Ginkgo Biloba, dan kesihatan pelvik/prostat Saw Palmetto. Profil 2 — Fokus Kesediaan Malam & Dos Tongkat Ali Tertinggi: Pilih Horsemen (20 Kapsul, RM 159). Profil 3 — Fokus Kapsul Vegetarian HPMC & Ketahanan Fizikal: Pilih Hammer of Thor (20 Kapsul Veg., RM 159). Jika anda aktif di gimnasium dan mahukan lonjakan Nitrik Oksida 300mg L-Arginine + L-Citrulline, pilih Magnum Pump XR (30 Kapsul Hitam, RM 159).',
      },
      {
        code: 'BAB 04 · STRATEGI KOMBO 2 BOTOL (RM 286 · DISKAUN 10%) & 3 BOTOL (RM 405 · DISKAUN 15%)',
        title: 'Cara Menggabungkan Botol Pagi (Grow XL) Bersama Botol Malam (Horsemen Atau Hammer of Thor)',
        body: 'Memandangkan Grow XL diambil selepas sarapan pagi manakala Horsemen dan Hammer of Thor diambil selepas makan malam, ramai pelanggan tetap di Malaysia memilih Pakej 2 Botol pada harga RM 286 (Jimat RM 32 / Diskaun 10%) atau Pakej 3 Botol pada harga RM 405 (Jimat RM 72 / Diskaun 15%) untuk menggabungkan kedua-duanya. Tempah secara rahsia melalui Borang Tempahan Pantas atau WhatsApp (+60 14-298 5919) dengan COD Bayar Bila Sampai.',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'PILIH-BM-01 · GROW XL',
        title: 'Pilih Grow XL (30 Kapsul × 550mg) Untuk Rutin Pagi 30 Hari Sebulan',
        body: 'Ambil 1 kapsul 20–30 minit selepas sarapan untuk gabungan Tongkat Ali (140mg), Muira Puama (100mg), Saw Palmetto (80mg) & Ginkgo (70mg).',
        meta: '30 Kapsul · Rutin Pagi',
      },
      {
        code: 'PILIH-BM-02 · HORSEMEN',
        title: 'Pilih Horsemen (20 Kapsul × 500mg) Untuk Kesediaan Malam 45–60 Minit',
        body: 'Ambil 1 kapsul 45–60 minit selepas makan malam untuk 150mg Tongkat Ali 100:1, 100mg Maca Hitam & 80mg Epimedium Icariin.',
        meta: '20 Kapsul · Rizab Malam',
      },
      {
        code: 'PILIH-BM-03 · HAMMER OF THOR',
        title: 'Pilih Hammer of Thor (20 Kapsul Veg.) Untuk Saponin Vegetarian',
        body: 'Ambil 1 kapsul vegetarian HPMC 30 minit selepas makan malam untuk 200mg Saponin Tribulus 60% dan Zink Bisglycinate.',
        meta: '20 Kapsul Veg. HPMC',
      },
      {
        code: 'PILIH-BM-04 · MAGNUM PUMP XR',
        title: 'Pilih Magnum Pump XR (30 Kapsul Hitam × 600mg) Untuk Nitrik Oksida',
        body: 'Ambil 1 kapsul hitam 30–45 minit sebelum senaman gimnasium atau aktiviti malam untuk 300mg L-Arginine + L-Citrulline.',
        meta: '30 Kapsul Hitam · 600mg',
      },
      {
        code: 'PILIH-BM-05 · KOMBO PAGI/MALAM',
        title: 'Jarakkan 12 Jam Jika Mengambil Grow XL (Pagi) & Horsemen (Malam)',
        body: 'Pengambilan 1 kapsul Grow XL selepas sarapan dan 1 kapsul Horsemen selepas makan malam memberikan sokongan 24 jam tanpa pertindihan.',
        meta: 'Sinergi Pagi & Malam',
      },
      {
        code: 'PILIH-BM-06 · PAKEJ DISKAUN',
        title: 'Nikmati Diskaun 10% (2 Botol RM 286) Atau 15% (3 Botol RM 405) COD',
        body: 'Penghantaran kotak coklat kosong tanpa nama produk ke seluruh 16 negeri Malaysia termasuk Sabah & Sarawak.',
        meta: 'COD & WhatsApp +60 14-298 5919',
      },
    ],
    faqs: [
      {
        q: 'Antara Grow XL, Horsemen, dan Hammer of Thor, yang manakah paling sesuai untuk waktu malam?',
        a: 'Untuk kesediaan waktu malam (diambil 45–60 minit selepas makan malam), Horsemen (20 Kapsul × 500mg) membekalkan dos tertinggi Tongkat Ali Malaysia 100:1 (150mg) bersama Maca Hitam dan Epimedium Icariin. Untuk rutin harian waktu pagi selama 30 hari penuh, Grow XL (30 Kapsul × 550mg) adalah pilihan #1.',
      },
      {
        q: 'Produk manakah yang menggunakan sarung kapsul 100% vegetarian?',
        a: 'Hammer of Thor Men’s Health (20 Kapsul Veg., SKU: ONYX-HT-20) dan Magnum Pump XR (30 Kapsul Hitam, SKU: ONYX-MP-30) menggunakan sarung kapsul selulosa tumbuhan HPMC 100% vegetarian tanpa gelatin haiwan.',
      },
      {
        q: 'Bolehkah saya mengambil Grow XL pada waktu pagi dan Horsemen pada waktu malam?',
        a: 'Boleh. Mengambil 1 kapsul Grow XL selepas sarapan pagi dan 1 kapsul Horsemen (atau Hammer of Thor) selepas makan malam memberikan jarak masa 12 jam yang selamat dan saling melengkapi.',
      },
      {
        q: 'Adakah kesemua botol ini mempunyai harga rasmi RM 159 yang sama di Malaysia?',
        a: 'Ya. Setiap botol tulen di Onyxmen Malaysia berharga RM 159 (1 Botol), RM 286 (2 Botol — Diskaun 10%, jimat RM 32), dan RM 405 (3 Botol — Diskaun 15%, jimat RM 72) termasuk penghantaran bungkusan rahsia COD.',
      },
    ],
  },
  {
    microStep: 'ONYX-STD',
    guideNumber: 12,
    guideCode: 'PANDUAN-BM-12',
    id: 'hammer-of-thor-horsemen-grow-xl-side-effects-safety-malaysia',
    slug: 'kesan-sampingan-hammer-of-thor-horsemen-grow-xl-keselamatan',
    canonicalMsPath: '/ms/panduan/kesan-sampingan-hammer-of-thor-horsemen-grow-xl-keselamatan/',
    canonicalEnPath: '/guides/hammer-of-thor-horsemen-grow-xl-side-effects-safety-malaysia/',
    msOutputPaths: [
      'ms/guides/hammer-of-thor-horsemen-grow-xl-side-effects-safety-malaysia/index.html',
      'ms/panduan/kesan-sampingan-hammer-of-thor-horsemen-grow-xl-keselamatan/index.html',
    ],
    defaultProduct: 'hammer-of-thor',
    heroVisualWebp: '/assets/products/hammer-of-thor-stage.webp',
    heroVisualPng: '/assets/products/hammer-of-thor-stage.png',
    watermarkText: 'SELAMAT 12',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-11',
    updatedDate: '2026-11-11',
    seoTitle:
      'Kesan Sampingan Hammer of Thor, Horsemen & Grow XL Malaysia',
    metaDescription:
      '✓ Panduan keselamatan & kesan sampingan Hammer of Thor, Horsemen, Grow XL & Magnum Pump XR Original Malaysia: 100% herba tanpa bahan kimia & sakit kepala.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 12 · AUDIT KESELAMATAN MAKMAL & PENJELASAN KESAN SAMPINGAN DI MALAYSIA',
    headlineHtml:
      'Kesan Sampingan Hammer of Thor, Horsemen &amp; Grow XL Di Malaysia: <span class="foil-champagne-text">100% Botani vs Pil Tiruan Jalanan.</span>',
    leadSummary:
      'Ramai pengguna di Malaysia membuat carian mengenai "kesan sampingan Hammer of Thor", "adakah Horsemen selamat?", atau "kesan sampingan Grow XL" kerana bimbang dengan laporan produk tiruan jalanan yang menyebabkan sakit kepala berdenyut dan jantung berdebar. Panduan keselamatan ini menerangkan mengapa pil tiruan RM 30 berbahaya serta bagaimana keempat-empat formulasi RM 159 Onyxmen Malaysia diuji bebas 100% daripada bahan kimia sintetik terlarang.',
    telemetry: [
      {
        label: '01 · SARINGAN LC-MS/MS',
        val: '0.00% Bahan Sintetik PDE5',
        sub: 'Bebas sildenafil, tadalafil & 84 analog kimia terlarang',
      },
      {
        label: '02 · UJIAN LOGAM BERAT ICP-MS',
        val: 'Plumbum <0.18ppm · Merkuri <0.01ppm',
        sub: 'Mematuhi had keselamatan mikrobiologi & logam berat',
      },
      {
        label: '03 · KESELESAAN SARAF & TIDUR',
        val: '0 mg Kafein · Sifar Sakit Kepala',
        sub: 'Tiada debaran jantung, muka merah, atau gangguan tidur',
      },
      {
        label: '04 · KESELESAAN PERUT',
        val: 'Ambil 30–45 Minit Selepas Makan',
        sub: 'Elakkan makan ketika perut kosong untuk penyerapan lancar',
      },
    ],
    pinnedSummaryTitle:
      'Mengapa Kapsul Botani Tulen Onyxmen Tidak Menyebabkan Sakit Kepala Atau Debaran Jantung Seperti Pil Tiruan',
    pinnedSummaryCopy:
      'Sakit kepala berdenyut, hidung tersumbat, dan debaran jantung yang sering dilaporkan oleh pembeli kapsul murah RM 30 berpunca daripada bahan kimia sintetik sildenafil/tadalafil yang dicampur secara haram. Formulasi tulen Onyxmen Malaysia hanya menggunakan ekstrak akar herba dan asid amino semula jadi.',
    chapters: [
      {
        code: 'BAB 01 · PUNCA SEBENAR SAKIT KEPALA PADA PIL TIRUAN RM 30',
        title: 'Bagaimana Bahan Kimia Sintetik Terlarang Dalam Produk Tiruan Menjejaskan Saluran Darah Otak',
        body: 'Apabila seseorang mengalami sakit kepala berdenyut yang teruk, muka menjadi panas kemerahan, hidung tersumbat, atau pandangan silau kebiruan selepas menelan kapsul murah RM 30 atau gula-gula tenaga tidak beridentiti, kesan tersebut bukan berpunca daripada Tongkat Ali atau Maca. Ia adalah tindak balas langsung bahan kimia sintetik PDE5 (seperti sildenafil atau tadalafil tanpa sukatan) yang mengembangkan arteri meningeal di dalam kepala secara mengejut. Kesemua botol tulen Onyxmen Malaysia (Horsemen, Hammer of Thor, Grow XL, dan Magnum Pump XR) adalah 100% bebas daripada sebarang bahan kimia sintetik tersebut.',
      },
      {
        code: 'BAB 02 · TIGA PERINGKAT SARINGAN KESELAMATAN MAKMAL ONYXMEN',
        title: 'Saringan LC-MS/MS Sifar Racun Berjadual, Ujian Logam Berat ICP-MS & Mikrobiologi USP',
        body: 'Setiap kelompok pengeluaran Horsemen (SKU: ONYX-HM-20), Hammer of Thor (SKU: ONYX-HT-20), Grow XL (SKU: ONYX-GX-30), dan Magnum Pump XR (SKU: ONYX-MP-30) melalui tiga ujian kualiti utama sebelum disimpan di bilik kebal Kuala Lumpur: (1) Saringan spektrometri jisim LC-MS/MS yang mengesahkan 0.00% kehadiran sildenafil, tadalafil, vardenafil, dan sibutramine; (2) Ujian ICP-MS bagi memastikan paras Plumbum (<0.18 ppm), Arsenik (<0.11 ppm), Kadmium (<0.04 ppm), dan Merkuri (<0.01 ppm) berada jauh di bawah had keselamatan; serta (3) Saringan mikrobiologi bebas bakteria E. coli dan Salmonella.',
      },
      {
        code: 'BAB 03 · TIP ELAK RASA HANGAT PERUT: AMBIL SELEPAS MAKAN & MINUM 300ML AIR',
        title: 'Mengapa Ekstrak Pekat Tongkat Ali 100:1 & Tribulus Patut Diambil Selepas Hidangan',
        body: 'Oleh sebab kapsul tulen Onyxmen mengandungi ekstrak akar pahit berkepekatan tinggi (seperti 150mg Tongkat Ali 100:1, 200mg Saponin Tribulus 60%, dan 15mg Zink), menelan kapsul ketika perut kosong sepenuhnya dengan air yang sedikit boleh menyebabkan rasa hangat ringan pada ulu hati bagi individu yang mempunyai perut sensitif. Untuk keselesaan 100%, sentiasa ambil Grow XL 20–30 minit selepas sarapan pagi, dan ambil Horsemen atau Hammer of Thor 30–60 minit selepas makan malam bersama segelas penuh (300ml) air kosong suam.',
      },
      {
        code: 'BAB 04 · PANDUAN PENGGUNAAN DEWASA BERTANGGUNGJAWAB & TEMPAHAN TULEN',
        title: 'Siapa Yang Perlu Merujuk Doktor & Cara Mengelakkan Penipuan Produk Tiruan',
        body: 'Rangkaian suplemen Onyxmen Malaysia dirumus khusus untuk lelaki dewasa berumur 21 tahun ke atas. Sekiranya anda sedang mengambil ubat preskripsi doktor seperti nitrat organik, ubat cair darah, atau ubat tekanan darah tinggi—atau mempunyai masalah kesihatan jantung, buah pinggang, atau hati yang kronik—sila dapatkan nasihat pegawai perubatan bertauliah sebelum memulakan sebarang suplemen. Pastikan anda hanya menempah stok tulen melalui https://www.onyxmen.my atau WhatsApp rasmi (+60 14-298 5919) pada harga RM 159 (1 Botol), RM 286 (2 Botol, Diskaun 10%), atau RM 405 (3 Botol, Diskaun 15%).',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'SELAMAT-01 · ELAK TIRUAN',
        title: 'Jangan Ambil Kapsul Murah RM 30 Atau Gula-Gula Tenaga Jalanan',
        body: 'Elakkan risiko bahan kimia sintetik tidak diisytihar yang membebankan jantung dan buah pinggang anda.',
        meta: 'Hanya Stok Rasmi RM 159',
      },
      {
        code: 'SELAMAT-02 · SELEPAS MAKAN',
        title: 'Telan Kapsul 20–60 Minit Selepas Makan (Jangan Perut Kosong)',
        body: 'Makanan membantu melapik dinding perut daripada rasa pahit kuasinoid Tongkat Ali dan mineral Zink.',
        meta: 'Keselesaan Perut 100%',
      },
      {
        code: 'SELAMAT-03 · AIR 300ML',
        title: 'Minum 300ml Air Suam Semasa Menelan Kapsul & 2.5L Sehari',
        body: 'Penghidratan yang mencukupi memastikan kelancaran aliran vaskular Nitrik Oksida dalam cuaca panas Malaysia.',
        meta: 'Wajib 300ml Air Kosong',
      },
      {
        code: 'SELAMAT-04 · IKUT SUKATAN',
        title: 'Patuhi Sukatan 1 Kapsul Sehari Bagi Setiap Formulasi',
        body: 'Ekstrak herba piawai bertindak melalui ketepuan reseptor harian yang konsisten tanpa perlu mengambil dos berlebihan.',
        meta: '1 Kapsul (500mg–600mg)',
      },
      {
        code: 'SELAMAT-05 · BEBAS KAFEIN',
        title: '0mg Kafein Sintetik Untuk Kualiti Tidur Malam Yang Lena',
        body: 'Semua empat formulasi bebas daripada perangsang tiruan supaya irama jantung dan tidur malam anda kekal tenang.',
        meta: 'Mesra Tidur Malam',
      },
      {
        code: 'SELAMAT-06 · RUJUK DOKTOR',
        title: 'Rujuk Doktor Jika Anda Mengambil Ubat Preskripsi Jantung/Darah Tinggi',
        body: 'Tunjukkan senarai penuh miligram ramuan kami kepada doktor anda jika anda sedang menjalani rawatan perubatan.',
        meta: 'Lelaki Dewasa 21+ Tahun',
      },
    ],
    faqs: [
      {
        q: 'Adakah Hammer of Thor, Horsemen, atau Grow XL Original menyebabkan sakit kepala atau jantung berdebar?',
        a: 'Tidak. Produk tulen edaran Onyxmen Malaysia adalah 100% bebas daripada bahan kimia sintetik PDE5 dan bebas kafein. Kesan sakit kepala berdenyut dan debaran jantung hanya berlaku pada produk tiruan murah yang dicampur bahan kimia terlarang.',
      },
      {
        q: 'Adakah selamat untuk mengamalkan kapsul Onyxmen setiap hari selama 30 hingga 90 hari?',
        a: 'Ya, bagi lelaki dewasa yang sihat. Ekstrak herba adaptogenik piawai (Tongkat Ali 100:1, Maca Peru, Tribulus, Saw Palmetto) dan asid amino (L-Arginine, L-Citrulline) direka untuk penyesuaian nutrisi harian selama 20 hingga 90 hari mengikut sukatan 1 kapsul sehari selepas makan.',
      },
      {
        q: 'Mengapa perut terasa sedikit hangat jika saya menelan kapsul ketika perut kosong?',
        a: 'Kepekatan tinggi kuasinoid Tongkat Ali 100:1, saponin Tribulus 60%, dan 15mg Zink boleh merangsang asid perut jika diambil semasa perut kosong. Mengambil kapsul 30–45 minit selepas makan bersama 300ml air suam menghilangkan rasa tersebut sepenuhnya.',
      },
      {
        q: 'Bolehkah pesakit darah tinggi atau jantung yang mengambil ubat doktor menggunakan suplemen ini?',
        a: 'Sekiranya anda mempunyai penyakit kronik atau sedang mengambil ubat preskripsi doktor (seperti ubat cair darah, nitrat, atau ubat darah tinggi), sila dapatkan nasihat doktor anda terlebih dahulu sebelum mengambil sebarang suplemen.',
      },
    ],
  },
  {
    microStep: 'ONYX-STD',
    guideNumber: 13,
    guideCode: 'PANDUAN-BM-13',
    id: 'maca-root-in-malay-akar-maca-tongkat-ali-supplement-malaysia',
    slug: 'akar-maca-dalam-bahasa-melayu-dan-tongkat-ali-malaysia',
    canonicalMsPath: '/ms/panduan/akar-maca-dalam-bahasa-melayu-dan-tongkat-ali-malaysia/',
    canonicalEnPath: '/guides/maca-root-in-malay-akar-maca-tongkat-ali-supplement-malaysia/',
    msOutputPaths: [
      'ms/guides/maca-root-in-malay-akar-maca-tongkat-ali-supplement-malaysia/index.html',
      'ms/panduan/akar-maca-dalam-bahasa-melayu-dan-tongkat-ali-malaysia/index.html',
    ],
    defaultProduct: 'horsemen',
    heroVisualWebp: '/assets/products/horsemen-stage.webp',
    heroVisualPng: '/assets/products/horsemen-stage.png',
    watermarkText: 'AKAR MACA 13',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-11',
    updatedDate: '2026-11-11',
    seoTitle:
      'Akar Maca Dalam Bahasa Melayu (Maca Root) & Tongkat Ali MY',
    metaDescription:
      '✓ Apakah maksud Maca Root dalam Bahasa Melayu (Akar Maca Hitam Peru) & kelebihan gabungan bersama Tongkat Ali 100:1 dalam Horsemen & Grow XL. RM 159 COD.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 13 · AKAR MACA HITAM PERU (MACA ROOT) & SINERGI TONGKAT ALI 100:1',
    headlineHtml:
      'Akar Maca Dalam Bahasa Melayu (Maca Root Peru) &amp; <span class="foil-champagne-text">Sinergi Suplemen Tongkat Ali 100:1 Malaysia.</span>',
    leadSummary:
      'Menjawab carian tinggi pengguna di Malaysia mengenai "Maca Root in Malay", "Akar Maca Hitam", dan "Tongkat Ali Malaysia": dalam Bahasa Melayu, Maca Root (Lepidium meyenii) dikenali sebagai "Akar Maca", "Ubi Maca Hitam Peru", atau "Ginseng Peru". Ketahui mengapa gabungan Akar Maca Hitam Tergelatinisasi dari pergunungan Andes bersama Tongkat Ali Malaysia 100:1 menghasilkan sinergi tenaga dalaman yang jauh lebih unggul.',
    telemetry: [
      {
        label: '01 · NAMA BAHASA MELAYU',
        val: 'Akar Maca / Ubi Maca Hitam',
        sub: 'Turut dikenali sebagai Ginseng Peru (Lepidium meyenii)',
      },
      {
        label: '02 · SEBATIAN AKTIF UTAMA',
        val: '≥0.6% Macamides & Macaenes',
        sub: 'Ekotip Maca Hitam tanah tinggi Junín, Peru (4,200 meter)',
      },
      {
        label: '03 · GANDINGAN HERBA TEMPATAN',
        val: 'Tongkat Ali Malaysia 100:1',
        sub: 'Eurycoma longifolia dipiawaikan kepada ≥2.2% Eurycomanone',
      },
      {
        label: '04 · KANDUNGAN DALAM ONYXMEN',
        val: '100–110mg Maca + 90–150mg TA',
        sub: 'Terdapat dalam Horsemen, Grow XL, Hammer of Thor & Magnum Pump XR',
      },
    ],
    pinnedSummaryTitle:
      'Mengapa Gabungan Akar Maca Hitam Peru & Tongkat Ali Malaysia 100:1 Menjadi Teras Empat Formulasi Onyxmen',
    pinnedSummaryCopy:
      'Jika Tongkat Ali Malaysia 100:1 bertindak mengawal hormon tekanan kortisol dan membebaskan kecergasan biokimia lelaki, Akar Maca Hitam Peru tergelatinisasi pula membekalkan tenaga mitokondria ATP dan daya tahan fizikal tanpa kafein.',
    chapters: [
      {
        code: 'BAB 01 · APAKAH ITU "MACA ROOT" DALAM BAHASA MELAYU?',
        title: 'Mengenali Akar Maca Hitam Peru (Lepidium Meyenii) & Kelebihan Ekotip Hitam Berbanding Maca Kuning',
        body: 'Ramai pembaca jurnal kesihatan antarabangsa di Malaysia membuat carian "Maca Root in Malay" untuk memahami istilah tempatannya. Dalam Bahasa Melayu, Maca Root merujuk kepada "Akar Maca", "Ubi Maca Hitam Peru", atau "Ginseng Peru" (nama saintifik: Lepidium meyenii Walp.), iaitu tumbuhan akar tanah tinggi yang hidup pada altitud 4,200 meter di Banjaran Andes, Peru. Walaupun terdapat spesies kuning dan merah, kajian fitofarmakologi membuktikan bahawa ekotip Akar Maca Hitam mengandungi kepekatan tertinggi sebatian lipid macamides dan macaenes untuk stamina lelaki dewasa.',
      },
      {
        code: 'BAB 02 · BEZA AKAR MACA TERGELATINISASI VS SERBUK MENTAH',
        title: 'Mengapa Proses Gelatinisasi Penting Untuk Penyerapan Pantas Tanpa Kembung Perut',
        body: 'Kebanyakan produk murah di pasaran hanya menggunakan serbuk akar Maca mentah yang mengandungi hampir 70% kanji amilosa yang sukar dihadam oleh perut manusia—menyebabkan masalah angin, kembung perut, dan penyerapan yang lemah. Onyxmen Malaysia hanya menggunakan Akar Maca Hitam Tergelatinisasi (Gelatinized Black Maca) di mana rantaian kanji telah dipecahkan secara enzimatik pada suhu rendah, menghasilkan ekstrak tulen berkepekatan ≥0.6% macamides yang larut dan diserap di usus kecil dalam masa beberapa minit.',
      },
      {
        code: 'BAB 03 · SINERGI DUA BENUA: AKAR MACA PERU + TONGKAT ALI MALAYSIA 100:1',
        title: 'Bagaimana Eurycomanone & Macamides Bekerjasama Tanpa Mengganggu Tidur Malam',
        body: 'Mengambil Tongkat Ali sahaja atau Akar Maca sahaja hanya menyelesaikan separuh daripada keperluan fisiologi lelaki. Ekstrak Akar Tongkat Ali Malaysia 100:1 (≥2.2% Eurycomanone) berfungsi menurunkan beban hormon kortisol akibat tekanan kerja dan kesesakan jalan raya di Malaysia serta menyokong keseimbangan SHBG. Pada masa yang sama, macamides daripada Akar Maca Hitam menyokong penghasilan tenaga selular ATP dan daya tahan saraf tanpa meningkatkan tekanan darah atau mengganggu tidur malam.',
      },
      {
        code: 'BAB 04 · PILIHAN BOTOL AKAR MACA + TONGKAT ALI DI ONYXMEN (RM 159)',
        title: 'Perbandingan Sukatan Di Dalam Horsemen, Grow XL, Hammer of Thor & Magnum Pump XR',
        body: 'Keempat-empat botol rasmi Onyxmen Malaysia menggabungkan Akar Maca dan Tongkat Ali 100:1: (1) Horsemen (20 Kapsul × 500mg) membekalkan 150mg Tongkat Ali 100:1 + 100mg Maca Hitam + 80mg Epimedium Icariin untuk waktu malam; (2) Grow XL (30 Kapsul × 550mg) membekalkan 140mg Tongkat Ali 100:1 + 110mg Dwi-Maca + Muira Puama + Saw Palmetto untuk rutin pagi 30 hari; (3) Hammer of Thor (20 Kapsul Veg.) membekalkan 200mg Tribulus + 100mg Maca + 45mg Tongkat Ali; dan (4) Magnum Pump XR membekalkan 300mg L-Arginine/L-Citrulline + 90mg Tongkat Ali + 70mg Maca/Halba. Tempah pada harga RM 159 (1B), RM 286 (2B, -10%), atau RM 405 (3B, -15%) secara COD.',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'MACA-BM-01 · EKOTIP HITAM',
        title: 'Utamakan Akar Maca Hitam Tergelatinisasi (Bukan Serbuk Mentah)',
        body: 'Bebas kanji sukar hadam dan membekalkan ≥0.6% macamides & macaenes untuk penyerapan usus yang lancar.',
        meta: 'Lepidium meyenii Peru',
      },
      {
        code: 'MACA-BM-02 · TONGKAT ALI 100:1',
        title: 'Digandingkan Bersama Ekstrak Tongkat Ali Malaysia 100:1',
        body: 'Gabungan 90mg–150mg Eurycoma longifolia piawai (≥2.2% Eurycomanone) daripada akar matang Pahang & Perak.',
        meta: 'Sinergi Dua Benua',
      },
      {
        code: 'MACA-BM-03 · WAKTU MAKAN',
        title: 'Ambil 20–60 Minit Selepas Makan Bersama 300ml Air Suam',
        body: 'Kehadiran sedikit lemak sihat dalam makanan membantu pengangkutan sebatian macamides yang bersifat lipofilik.',
        meta: 'Penyerapan Optimum',
      },
      {
        code: 'MACA-BM-04 · JARAK TEH/KOPI',
        title: 'Jarakkan 45 Minit Daripada Teh Tarik Atau Kopi O',
        body: 'Elakkan polifenol tanin daripada mengikat kuasinoid Tongkat Ali di dalam saluran penghadaman.',
        meta: 'Penampan 45 Minit',
      },
      {
        code: 'MACA-BM-05 · PILIHAN BOTOL',
        title: 'Horsemen (Malam 20B) Atau Grow XL (Pagi 30B) Pada Harga RM 159',
        body: 'Pilih Horsemen untuk kesediaan malam pantas atau Grow XL untuk penjagaan harian sepanjang bulan.',
        meta: 'Harga Seragam RM 159',
      },
      {
        code: 'MACA-BM-06 · PAKEJ KOMBO',
        title: 'Jimat RM 32 (2 Botol RM 286) Atau RM 72 (3 Botol RM 405)',
        body: 'Penghantaran bungkusan rahsia COD percuma ke seluruh Semenanjung Malaysia, Sabah, Sarawak & Labuan.',
        meta: 'COD & WhatsApp +60 14-298 5919',
      },
    ],
    faqs: [
      {
        q: 'Apakah panggilan Maca Root dalam Bahasa Melayu?',
        a: 'Dalam Bahasa Melayu, Maca Root (Lepidium meyenii) dipanggil "Akar Maca", "Ubi Maca Hitam Peru", atau "Ginseng Peru". Ia merupakan herba adaptogenik dari pergunungan Andes yang terkenal untuk menyokong stamina dan kecergasan lelaki.',
      },
      {
        q: 'Botol Onyxmen manakah yang mempunyai kandungan Tongkat Ali dan Akar Maca paling tinggi?',
        a: 'Horsemen (20 Kapsul × 500mg, SKU: ONYX-HM-20, RM 159) mengandungi kepekatan tertinggi Tongkat Ali Malaysia 100:1 (150mg) bersama 100mg Akar Maca Hitam Tergelatinisasi bagi setiap kapsul. Untuk botol 30 kapsul harian, Grow XL membekalkan 140mg Tongkat Ali 100:1 dan 110mg Akar Maca.',
      },
      {
        q: 'Adakah gabungan Akar Maca dan Tongkat Ali selamat diambil bersama?',
        a: 'Ya, sangat selamat dan saling melengkapi. Tongkat Ali 100:1 membantu mengawal tekanan kortisol dan menyokong keseimbangan hormon lelaki, manakala Akar Maca Hitam menyokong tenaga selular ATP tanpa kafein.',
      },
      {
        q: 'Bagaimanakah cara membeli suplemen Akar Maca & Tongkat Ali Original secara COD di Malaysia?',
        a: 'Anda boleh menempah Horsemen, Grow XL, Hammer of Thor, atau Magnum Pump XR terus di https://www.onyxmen.my atau melalui WhatsApp (+60 14-298 5919) pada harga RM 159 (1 Botol), RM 286 (2 Botol, Diskaun 10%), atau RM 405 (3 Botol, Diskaun 15%) dengan COD bungkusan rahsia.',
      },
    ],
  },
  {
    microStep: 'ONYX-STD',
    guideNumber: 14,
    guideCode: 'PANDUAN-BM-14',
    id: 'how-long-does-hammer-of-thor-horsemen-grow-xl-take-to-work',
    slug: 'berapa-lama-kesan-hammer-of-thor-horsemen-grow-xl-malaysia',
    canonicalMsPath: '/ms/panduan/berapa-lama-kesan-hammer-of-thor-horsemen-grow-xl-malaysia/',
    canonicalEnPath: '/guides/how-long-does-hammer-of-thor-horsemen-grow-xl-take-to-work/',
    msOutputPaths: [
      'ms/guides/how-long-does-hammer-of-thor-horsemen-grow-xl-take-to-work/index.html',
      'ms/panduan/berapa-lama-kesan-hammer-of-thor-horsemen-grow-xl-malaysia/index.html',
    ],
    defaultProduct: 'magnum-pump-xr',
    heroVisualWebp: '/assets/products/magnum-pump-xr-stage.webp',
    heroVisualPng: '/assets/products/magnum-pump-xr-stage.png',
    watermarkText: 'MASA KESAN 14',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-11',
    updatedDate: '2026-11-11',
    seoTitle:
      'Berapa Lama Kesan Hammer of Thor, Horsemen & Grow XL MY?',
    metaDescription:
      '✓ Jadual masa kesan sebenar Hammer of Thor, Horsemen, Grow XL & Magnum Pump XR di Malaysia: tindak balas 30–60 minit vs kitaran penuh 30–90 hari. RM 159 COD.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 14 · GARIS MASA TINDAK BALAS 30 MINIT VS KITARAN PENUH 30–90 HARI',
    headlineHtml:
      'Berapa Lama Kesan Hammer of Thor, Horsemen, Grow XL &amp; Magnum Pump XR? <span class="foil-champagne-text">Jadual 30 Minit vs Kitaran 30 Hari.</span>',
    leadSummary:
      'Soalan paling kerap diajukan di meja WhatsApp Kuala Lumpur kami (+60 14-298 5919) ialah: "Berapa cepat saya boleh merasai kesan Magnum Pump XR, Horsemen, Hammer of Thor, atau Grow XL selepas menelan kapsul pertama?" Memandangkan formulasi tulen Onyxmen menggabungkan asid amino Nitrik Oksida bertindak pantas dengan herba adaptogenik berperingkat, kesannya berlaku dalam dua fasa: Tindak Balas Awal 30–60 Minit dan Penyesuaian Tisu 7–30 Hari.',
    telemetry: [
      {
        label: '01 · FASA I (MINIT KE-30 HINGGA 45)',
        val: 'Gelombang Nitrik Oksida MPXR',
        sub: '180mg L-Arginine HCl + Bioperine® melancarkan aliran',
      },
      {
        label: '02 · FASA II (MINIT KE-45 HINGGA 90)',
        val: 'Puncak Kesediaan Malam Horsemen',
        sub: '150mg Tongkat Ali 100:1 + 80mg Icariin + 80mg L-Arginine',
      },
      {
        label: '03 · FASA III (HARI KE-5 HINGGA 14)',
        val: 'Ketepuan Saponin & Kortisol',
        sub: 'Hammer of Thor 60% Saponin Tribulus & Maca ATP',
      },
      {
        label: '04 · FASA IV (HARI KE-20 HINGGA 90)',
        val: 'Keseimbangan Penuh Grow XL',
        sub: 'Muira Puama + Saw Palmetto kitaran 30–90 hari (RM 286 / RM 405)',
      },
    ],
    pinnedSummaryTitle:
      'Garis Masa Farmakokinetik: Apa Yang Berlaku Dari Minit Ke-6 Selepas Menelan Kapsul Sehingga Hari Ke-90',
    pinnedSummaryCopy:
      'Kapsul HPMC melarut dalam masa 6–8 minit bersama 300ml air suam. Asid amino L-Arginine HCl dan L-Citrulline Malate memulakan sokongan aliran darah dalam masa 30–45 minit, manakala herba Tongkat Ali, Maca, Tribulus, dan Saw Palmetto membina ketahanan penuh sepanjang minggu ke-2 hingga minggu ke-4.',
    chapters: [
      {
        code: 'BAB 01 · FASA TINDAK BALAS AWAL (MINIT 0 HINGGA JAM KE-5)',
        title: 'Seberapa Cepat Magnum Pump XR (30–45 Minit) & Horsemen (45–60 Minit) Mula Bertindak',
        body: 'Apabila anda menelan 1 kapsul hitam Magnum Pump XR (600mg) atau 1 kapsul Horsemen (500mg) bersama 300ml–350ml air kosong suam (sekitar 45 minit selepas makan malam), sarung kapsul HPMC akan melarut dalam masa 6 hingga 8 minit. Menjelang minit ke-30 hingga ke-45, 180mg L-Arginine HCl (dibantu oleh pemangkin Bioperine® Lada Hitam) diserap merentasi dinding usus kecil dan mengaktifkan enzim eNOS untuk melancarkan aliran darah. Antara minit ke-45 hingga ke-90, 150mg Tongkat Ali 100:1 dan 80mg Epimedium Icariin di dalam Horsemen mencapai kepekatan plasma optimum, manakala L-Citrulline Malate di dalam Magnum Pump XR mengekalkan sokongan aliran selama 3 hingga 5 jam.',
      },
      {
        code: 'BAB 02 · FASA MINGGU PERTAMA & KEDUA (HARI KE-5 HINGGA 14)',
        title: 'Mengapa Kesan Hammer of Thor & Horsemen Terasa Lebih Mantap Pada Minggu Ke-2',
        body: 'Berbeza dengan bahan kimia sintetik yang memaksa tindak balas mengejut selama beberapa jam sebelum menyebabkan badan lesu, ekstrak herba adaptogenik piawai membina kekuatan selular secara progresif. Antara Hari ke-5 hingga Hari ke-14 pengambilan konsisten, 200mg Tribulus Terrestris (60% saponin protodioscin) dan 15mg Zink Bisglycinate di dalam Hammer of Thor menyokong pemulihan otot dan kepekaan reseptor. Pada masa yang sama, Tongkat Ali 100:1 membantu menurunkan beban kortisol petang akibat tekanan kerja, menjadikan stamina malam anda pada Minggu ke-2 jauh lebih stabil berbanding Hari Pertama.',
      },
      {
        code: 'BAB 03 · FASA PENYESUAIAN BULANAN (HARI KE-15 HINGGA 30)',
        title: 'Bagaimana Muira Puama & Saw Palmetto Di Dalam Grow XL Mencapai Ketepuan Penuh',
        body: 'Bagi pengguna yang mengambil 1 kapsul Grow XL (30 Kapsul × 550mg, SKU: ONYX-GX-30) setiap pagi selepas sarapan, manfaat paling menyeluruh dapat dirasai antara Hari ke-15 hingga Hari ke-30. Sebatian ester sterol daripada Muira Puama Brazil (100mg) dan asid lemak bebas daripada beri Saw Palmetto (80mg) memerlukan 2 hingga 3 minggu penyerapan harian bersama lemak sarapan untuk meresap sepenuhnya ke dalam membran sel saraf dan tisu pelvik lelaki dewasa.',
      },
      {
        code: 'BAB 04 · MENGELAKKAN PENURUNAN KITARAN: KELEBIHAN PAKEJ 60–90 HARI',
        title: 'Mengapa Pakej 2 Botol (RM 286 · -10%) & 3 Botol (RM 405 · -15%) Memberikan Hasil Terbaik',
        body: 'Kajian fitoterapi menunjukkan bahawa menghentikan pengambilan herba adaptogenik secara mendadak selepas tamat 1 botol pertama (20 atau 30 hari) boleh menyebabkan tahap kortisol dan SHBG kembali ke paras asal dalam tempoh 2 minggu berikutnya. Oleh itu, pelanggan yang memilih Pakej 2 Botol (RM 286 — Jimat RM 32) atau Pakej 3 Botol (RM 405 — Jimat RM 72) melalui https://www.onyxmen.my atau WhatsApp (+60 14-298 5919) dapat mengekalkan stamina puncak selama 60 hingga 90 hari berturut-turut dengan penghantaran COD percuma.',
      },
    ],
    protocolLedgerRows: [
      {
        code: 'MASA-BM-01 · MINIT 30–45',
        title: 'Magnum Pump XR: Tindak Balas Nitrik Oksida 30–45 Minit',
        body: 'Telan 1 kapsul hitam bersama 350ml air kosong 30–45 minit sebelum senaman gimnasium atau aktiviti malam.',
        meta: 'Gelombang 1 L-Arginine + Bioperine',
      },
      {
        code: 'MASA-BM-02 · MINIT 45–60',
        title: 'Horsemen: Puncak Kesediaan Malam 45–60 Minit Selepas Makan',
        body: 'Telan 1 kapsul bersama 300ml air suam 45–60 minit selepas makan malam untuk penyerapan 150mg Tongkat Ali 100:1 & Icariin.',
        meta: 'Puncak Tmax 45–90 Minit',
      },
      {
        code: 'MASA-BM-03 · HARI 5–14',
        title: 'Hammer of Thor & Semua 4 Botol: Kestabilan Saponin Minggu Ke-2',
        body: 'Amalkan setiap hari tanpa culas supaya 200mg Saponin Tribulus 60% dan Maca membina daya tahan fizikal.',
        meta: 'Penyesuaian Minggu 1–2',
      },
      {
        code: 'MASA-BM-04 · HARI 15–30',
        title: 'Grow XL: Ketepuan Penuh 30 Hari Selepas Sarapan Pagi',
        body: 'Lengkapkan 30 kapsul pagi untuk penyerapan penuh Muira Puama (100mg), Saw Palmetto (80mg) & Ginkgo Biloba (70mg).',
        meta: 'Kitaran Penuh 30 Hari',
      },
      {
        code: 'MASA-BM-05 · ELAK LAMBAT',
        title: 'Jangan Ambil Sejurus Selepas Makanan Bergoreng Berat Atau Teh Tarik',
        body: 'Makanan terlalu berminyak dan tanin teh boleh melambatkan penyerapan kapsul daripada 45 minit kepada 90–120 minit.',
        meta: 'Tunggu 45 Minit Selepas Makan',
      },
      {
        code: 'MASA-BM-06 · HARI 31–90',
        title: 'Sambung Botol Ke-2 (RM 286) & Ke-3 (RM 405) Tanpa Gangguan',
        body: 'Jimat sehingga 15% (RM 72) dengan penghantaran bungkusan rahsia COD percuma ke seluruh 16 negeri Malaysia.',
        meta: 'Diskaun 10% & 15% COD',
      },
    ],
    faqs: [
      {
        q: 'Kapsul Onyxmen manakah yang memberikan tindak balas paling cepat pada malam pertama?',
        a: 'Magnum Pump XR (30 Kapsul Hitam × 600mg) memulakan gelombang pertama aliran darah Nitrik Oksida paling pantas—dalam masa 30 hingga 45 minit—melalui gabungan 180mg L-Arginine HCl, 120mg L-Citrulline Malate, dan Bioperine®. Horsemen (20 Kapsul × 500mg) pula mencapai puncak kesediaan malam dalam masa 45 hingga 60 minit.',
      },
      {
        q: 'Berapa harikah masa yang diambil untuk merasai kesan penuh Grow XL atau Hammer of Thor?',
        a: 'Sokongan aliran mikro dan tenaga harian mula dirasai dalam 3 hingga 5 hari pertama, manakala kesan penyesuaian penuh Saponin Tribulus 60% (Hammer of Thor) serta Tongkat Ali, Muira Puama, dan Saw Palmetto (Grow XL) meningkat secara progresif pada Hari ke-7 hingga ke-14 dan mencapai tahap optimum antara Hari ke-20 hingga ke-30.',
      },
      {
        q: 'Mengapa kapsul mengambil masa lebih lama daripada 60 minit jika diambil bersama makanan berat?',
        a: 'Jika anda menelan kapsul sejurus selepas makan makanan bergoreng yang sangat berminyak atau meminumnya bersama teh tarik/kopi O, proses pengosongan perut yang perlahan dan tanin teh akan melambatkan penyerapan sehingga 90–120 minit. Sentiasa tunggu 45 minit selepas makan malam dan gunakan 300ml air kosong suam.',
      },
      {
        q: 'Patutkah saya membeli 1 botol (RM 159) atau 2 botol (RM 286) untuk permulaan?',
        a: 'Anda boleh memulakan dengan 1 Botol (RM 159) untuk kitaran 20–30 hari pertama, atau terus memilih Pakej 2 Botol (RM 286 — Diskaun 10%, jimat RM 32) supaya kitaran anda berterusan tanpa gangguan memasuki minggu ke-4 hingga minggu ke-8.',
      },
    ],
  }
);

/**
 * Shared Section 1: Complete 4-Bottle Onyxmen Formulation Matrix in Bahasa Malaysia (RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477))
 */
BM_GUIDE_DOSSIERS.push(
  {
    microStep: 'ONYX-STD',
    guideNumber: 15,
    guideCode: 'PANDUAN-BM-15',
    id: 'grow-xl-original-vs-fake-malaysia',
    slug: 'grow-xl-original-vs-tiruan-malaysia',
    canonicalMsPath: '/ms/panduan/grow-xl-original-vs-tiruan-malaysia/',
    canonicalEnPath: '/guides/grow-xl-original-vs-fake-malaysia/',
    msOutputPaths: [
      'ms/guides/grow-xl-original-vs-fake-malaysia/index.html',
      'ms/panduan/grow-xl-original-vs-tiruan-malaysia/index.html',
    ],
    defaultProduct: 'grow-xl',
    heroVisualWebp: '/assets/products/grow-xl-stage.webp',
    heroVisualPng: '/assets/products/grow-xl-stage.png',
    watermarkText: 'SEMAKAN GROWXL 15',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-13',
    updatedDate: '2026-11-13',
    seoTitle: 'Grow XL Original vs Tiruan Malaysia [30 Kapsul Asli RM159]',
    metaDescription: '✓ Cara kenal Grow XL / GrowXL Original Malaysia (30 Kapsul x 550mg) vs pek percubaan 7 biji & kapsul tiruan murah. Beli 1 RM 159, 2 RM 286 (-10%) COD.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 15 · SEMAKAN KETULENAN BOTOL GROW XL 30 KAPSUL DI MALAYSIA',
    headlineHtml: 'Cara Kenal Grow XL Original vs. Tiruan di Malaysia: <span class="foil-champagne-text">5 Tanda Botol Rasmi 30 Kapsul.</span>',
    leadSummary: 'Lindungi kesihatan anda daripada pek blister 7 biji palsu dan kapsul tepung kanji RM 30: ketahuilah 5 tanda pengesahan botol tulen Grow XL / GrowXL for Men (30 Kapsul × 550mg, SKU ONYX-GX-30) sebelum memulakan kitaran harian.',
    telemetry: [
      { label: '01 · FORMAT RASMI', val: 'Botol 30 Kapsul × 550mg', sub: '16,500mg berat aktif (tiada pek blister 7 biji)' },
      { label: '02 · KEDAP KESELAMATAN', val: 'Foil Induksi + Silika', sub: 'Kapsul HPMC tahan kelembapan tropika Malaysia' },
      { label: '03 · JAMINAN MAKMAL', val: '0% Bahan Sintetik Terlarang', sub: 'Tongkat Ali 100:1, Maca, Muira Puama & Saw Palmetto' },
      { label: '04 · HARGA RASMI', val: 'RM 159 · 2 Botol RM 286', sub: 'Diskaun 10% (Jimat RM 32) atau 3 Botol RM 405 (-15%)' },
    ],
    pinnedSummaryTitle: 'Ringkasan Semakan Pantas: Mengelakkan Perangkap Pek Percubaan 7 Biji & Harga Murah RM 30',
    pinnedSummaryCopy: 'Grow XL Original Malaysia hanya diedarkan dalam botol penuh 30 kapsul berketumpatan 550mg dengan penutup kedap foil induksi dan kod kelompok pada tapak botol pada harga seragam RM 159 sebotol.',
    chapters: [
      {
        code: 'BAB 01 · ANATOMI BUNGKUSAN: BOTOL PENUH 30 KAPSUL VS PEK BLISTER 7 BIJI PALSU',
        title: 'Mengapa Grow XL (GrowXL for Men) Tulen Tidak Pernah Dijual Dalam Bentuk Papan 7 Biji',
        body: 'Di pelbagai ruang iklan tidak rasmi, penjual barangan tiruan sering mengelirukan pembeli dengan menjual kotak nipis berisi 4 hingga 7 biji pil berwarna terang di bawah nama Grow XL pada harga RM 25 hingga RM 45. Stok tulen Grow XL Malaysia (SKU: ONYX-GX-30) di bawah kawalan kualiti Onyxmen tidak pernah dibungkus dalam papan blister longgar. Setiap unit rasmi ialah botol legap berdinding tebal yang mengandungi tepat 30 kapsul tumbuhan HPMC 550mg (16,500mg jumlah ekstrak botani) lengkap dengan kedap foil induksi haba dan penyerap lembapan silika gred farmaseutikal.',
      },
      {
        code: 'BAB 02 · PERBEZAAN SERBUK HERBA TULEN BERBANDING KAPSUL KANJI & BAHAN KIMIA',
        title: 'Ciri Fizikal 6 Ekstrak Botani Piawai Tanpa Kesan Sakit Kepala Atau Berdebar',
        body: 'Apabila kapsul Grow XL tulen dibuka, ia mengandungi serbuk ekstrak botani halus berwarna perang semula jadi hasil gabungan 140mg Tongkat Ali Malaysia 100:1, 110mg Akar Maca Kuning dan Hitam Peru, 100mg L-Arginine dan L-Citrulline, 80mg kulit kayu Muira Puama Brazil, 70mg ekstrak beri Saw Palmetto, serta 50mg Panax Ginseng dan Zink. Sebaliknya, produk tiruan murah lazimnya berisi tepung jagung putih tidak berbau atau dicampur bahan kimia sildenafil haram yang menyebabkan sakit kepala menyucuk, hidung tersumbat, dan tekanan darah tidak menentu.',
      },
      {
        code: 'BAB 03 · LOGIK HARGA RASMI RM 159 & PENJIMATAN PAKEJ 2?3 BOTOL',
        title: 'Mengapa Kos Ekstrak 100:1 & Saw Palmetto Mustahil Dijual Pada Harga RM 30',
        body: 'Proses pengekstrakan akar matang Eurycoma longifolia berusia 7 tahun kepada nisbah 100:1 bersama pengimportan Maca Andes dan Saw Palmetto memerlukan kawalan makmal yang rapi. Oleh itu, harga rasmi Grow XL ditetapkan secara telus di seluruh Malaysia: RM 159.00 untuk 1 Botol (RM 5.30 sehari), RM 286.00 untuk Pakej 2 Botol (Diskaun 10% ? jimat RM 32 berbanding RM 318.00), dan RM 405.00 untuk Pakej 3 Botol (Diskaun 15% ? jimat RM 72 berbanding RM 477.00) termasuk penghantaran ekspres percuma.',
      },
      {
        code: 'BAB 04 · JAMINAN PENGHANTARAN TERUS DARI KUALA LUMPUR & COD RAHSIA',
        title: 'Semak Bungkusan Tanpa Jenama OM Fulfilment Sebelum Membayar Kepada Kurier',
        body: 'Setiap tempahan melalui https://www.onyxmen.my atau meja bantuan WhatsApp Kuala Lumpur (+60 14-298 5919) dihantar terus dari bilik penyimpanan berhawa dingin 24°C kami supaya potensi fitokimia tidak rosak akibat haba gudang. Bungkusan dibalut dalam kotak coklat 3 lapisan tanpa sebarang perkataan produk dewasa pada slip kurier, lengkap dengan kemudahan Bayar Bila Sampai (COD) di seluruh Semenanjung, Sabah, Sarawak, dan Labuan.',
      },
    ],
    protocolLedgerRows: [
      { code: 'GX-BM-01 · KUANTITI', title: 'Sahkan Botol Penuh 30 Kapsul × 550mg', body: 'Tolak sebarang pek percubaan 7 biji, kotak tin, atau plastik tidak berlabel yang mendakwa sebagai Grow XL.', meta: '16,500mg Sebotol' },
      { code: 'GX-BM-02 · FOIL', title: 'Periksa Kedap Foil Induksi Dalam & Kod Kelompok', body: 'Pastikan lapisan foil kedap udara di bawah penutup botol berada dalam keadaan utuh bersama cetakan tarikh luput.', meta: 'Jaminan Kalis Usik' },
      { code: 'GX-BM-03 · KAPSUL', title: 'Kapsul Selulosa HPMC Kering & Tidak Melekit', body: 'Sarung kapsul tumbuhan berkualiti tinggi kekal pejal walaupun dalam cuaca lembap Malaysia.', meta: '100% Bebas Bahan Sintetik' },
      { code: 'GX-BM-04 · HARGA', title: 'Semak Harga Rasmi RM 159 / RM 286 / RM 405', body: 'Elakkan tawaran lelong RM 25–RM 45 yang hampir pasti merupakan kapsul tepung tiruan.', meta: 'RM 5.30 Sehari' },
      { code: 'GX-BM-05 · SUMBER', title: 'Tempah Hanya Melalui Onyxmen.my Atau WhatsApp Rasmi', body: 'Penghantaran terus dari hab Kuala Lumpur menjamin stok segar dengan pengirim neutral OM Fulfilment.', meta: '+60 14-298 5919 COD' },
      { code: 'GX-BM-06 · KITARAN', title: 'Ambil 1 Kapsul Selepas Sarapan Selama 30?60 Hari', body: 'Pilih Pakej 2 Botol (RM 286) untuk kesinambungan penuh 60 hari tanpa gangguan bekalan.', meta: 'Diskaun 10% COD Percuma' },
    ],
    faqs: [
      { q: 'Adakah Grow XL Original Malaysia pernah dijual dalam pek percubaan 7 biji atau 10 biji?', a: 'Tidak. Grow XL tulen (SKU: ONYX-GX-30) hanya dikeluarkan dalam botol rasmi 30 kapsul (550mg setiap kapsul) untuk kegunaan sebulan penuh. Sebarang pek 7 biji di pasaran terbuka adalah tiruan.' },
      { q: 'Apakah risiko membeli kapsul tiruan berharga RM 30 di aplikasi beli-belah tidak sah?', a: 'Kapsul tiruan murah berisiko tinggi mengandungi tepung kanji tidak higienik atau campuran racun sintetik tidak diisytiharkan yang boleh mencetuskan sakit kepala melampau, debaran jantung, dan komplikasi tekanan darah.' },
      { q: 'Bagaimanakah cara mengesahkan botol Grow XL saya sebelum mula makan?', a: 'Pastikan pesanan dibuat terus melalui onyxmen.my atau WhatsApp +60 14-298 5919, semak pengirim OM Fulfilment pada kotak, pastikan kedap foil induksi di bawah penutup tidak koyak, dan semak cetakan kelompok pada tapak botol.' },
      { q: 'Berapakah harga rasmi Grow XL termasuk penghantaran COD di Malaysia?', a: 'Harga rasmi ialah RM 159 untuk 1 Botol (30 kapsul), RM 286 untuk 2 Botol (Diskaun 10%, jimat RM 32 daripada RM 318), dan RM 405 untuk 3 Botol (Diskaun 15%, jimat RM 72 daripada RM 477) dengan COD bungkusan rahsia.' },
    ],
  },
  {
    microStep: 'ONYX-STD',
    guideNumber: 16,
    guideCode: 'PANDUAN-BM-16',
    id: 'horsemen-500mg-original-vs-fake-malaysia',
    slug: 'horsemen-500mg-original-vs-tiruan-malaysia',
    canonicalMsPath: '/ms/panduan/horsemen-500mg-original-vs-tiruan-malaysia/',
    canonicalEnPath: '/guides/horsemen-500mg-original-vs-fake-malaysia/',
    msOutputPaths: [
      'ms/guides/horsemen-500mg-original-vs-fake-malaysia/index.html',
      'ms/panduan/horsemen-500mg-original-vs-tiruan-malaysia/index.html',
    ],
    defaultProduct: 'horsemen',
    heroVisualWebp: '/assets/products/horsemen-stage.webp',
    heroVisualPng: '/assets/products/horsemen-stage.png',
    watermarkText: 'SEMAKAN HORSEMEN 16',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-13',
    updatedDate: '2026-11-13',
    seoTitle: 'Horsemen Original vs Tiruan Malaysia [20 Kapsul 500mg RM159]',
    metaDescription: '✓ Panduan semak Horsemen Kapsul Original Malaysia (20 Kapsul x 500mg Tongkat Ali 100:1) vs ubat tiruan berbahaya. Beli 1 RM 159, 2 RM 286 (-10%) COD Rahsia.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 16 · SENARAI SEMAK KETULENAN HORSEMEN 20 KAPSUL × 500MG',
    headlineHtml: 'Horsemen 500mg Original vs. Tiruan di Malaysia: <span class="foil-champagne-text">Panduan Pengesahan 20 Kapsul.</span>',
    leadSummary: 'Kenali perbezaan ketara antara botol rasmi Horsemen Man Virility Enhancement (20 Kapsul × 500mg, SKU ONYX-HM-20) dengan tin 10 biji tiruan serta pil jalanan bercampur bahan sintetik berbahaya.',
    telemetry: [
      { label: '01 · SPESIFIKASI ASLI', val: '20 Kapsul × 500mg (10g)', sub: '150mg Tongkat Ali 100:1 + 100mg Maca Hitam + 80mg Icariin' },
      { label: '02 · TANDA KESELAMATAN', val: 'Emblem Mahkota + Foil', sub: 'Botol gelap bersegel induksi dari hab Kuala Lumpur' },
      { label: '03 · TINDAK BALAS BERSIH', val: 'Kesediaan 45–60 Minit', sub: 'Sifar muka merah, pening kepala, atau hidung tersumbat' },
      { label: '04 · PAKEJ RASMI', val: 'RM 159 · RM 286 · RM 405', sub: 'Kotak coklat rahsia dengan COD seluruh Malaysia' },
    ],
    pinnedSummaryTitle: 'Panduan Keselamatan Pengguna: Jangan Keliru Dengan Tin Besi 10 Biji Palsu',
    pinnedSummaryCopy: 'Horsemen Original di bawah edaran rasmi Onyxmen Malaysia dibekalkan secara eksklusif dalam botol 20 kapsul × 500mg berasaskan Tongkat Ali 100:1 tanpa sebarang campuran ubat sintetik.',
    chapters: [
      {
        code: 'BAB 01 · CIRI FIZIKAL BOTOL RASMI HORSEMEN 20 KAPSUL × 500MG',
        title: 'Mengapa Tin Besi 10 Biji & Botol Cetakan Kabur Adalah Produk Tiruan',
        body: 'Permintaan tinggi terhadap formulasi kecergasan malam telah menyebabkan kemunculan tin logam 10 biji dan botol plastik cetakan kabur yang meniru simbol kuda di pasaran tidak sah. Horsemen Man Virility Enhancement tulen di Malaysia (SKU: ONYX-HM-20, GTIN-13: 9555889900018) hanya dibekalkan dalam botol apotekari gelap 20 kapsul berketumpatan 500mg setiap biji (10,000mg berat aktif sebotol), lengkap dengan cetakan kemasan mahkota logam tajam, foil induksi dalam, dan kanister silika pengawal lembapan.',
      },
      {
        code: 'BAB 02 · PERBEZAAN KESAN BADAN: HERBA ADAPTOGENIK TULEN VS PIL CAMPURAN SINTETIK',
        title: 'Bagaimana Badan Anda Membezakan Tongkat Ali 100:1 Asli Daripada Bahan Terlarang',
        body: 'Pil tiruan jalanan sering mencampurkan bahan kimia sildenafil secara haram untuk memberikan kesan mengejut yang mengakibatkan sakit kepala berdenyut, muka terasa panas, mata kabur, dan kelesuan teruk pada keesokan pagi. Sebaliknya, Horsemen tulen bebas 100% daripada perangsang sintetik. Gabungan 150mg ekstrak larut air Tongkat Ali 100:1, 100mg Maca Hitam tergelatinisasi, 80mg Epimedium Icariin, dan 80mg L-Arginine HCl menyokong kesediaan aliran darah secara semula jadi dalam 45?60 minit selepas makan malam.',
      },
      {
        code: 'BAB 03 · KAWALAN SUHU BILIK KEBAL KUALA LUMPUR (BAWAH 24°C)',
        title: 'Mengapa Stok Penjual Pihak Ketiga Mudah Rosak Dalam Cuaca Panas Malaysia',
        body: 'Sebatian quassinoid eurycomanone di dalam ekstrak Tongkat Ali 100:1 sangat sensitif terhadap haba tinggi melebihi 35°C di dalam gudang tidak berhawa dingin. Di Onyxmen Malaysia, setiap kelompok Horsemen disimpan di dalam bilik kawalan suhu Kuala Lumpur menggunakan sarung kapsul HPMC rendah lembapan. Anda boleh mendapatkan stok segar pada harga rasmi RM 159 (1 Botol), RM 286 (2 Botol ? Diskaun 10% vs RM 318), atau RM 405 (3 Botol ? Diskaun 15% vs RM 477).',
      },
      {
        code: 'BAB 04 · PRIVASI BUNGKUSAN 100% & KEMUDAHAN COD 17 WILAYAH',
        title: 'Tiada Nama Produk Pada Slip Kurier Dengan Pengirim Neutral OM Fulfilment',
        body: 'Pembelian daripada penjual tidak sah sering mendedahkan nama suplemen secara terbuka di atas bungkusan plastik kurier. Semua pesanan rasmi melalui https://www.onyxmen.my atau WhatsApp (+60 14-298 5919) dibungkus menggunakan kotak tebal tidak bertanda dengan nama pengirim OM Fulfilment, sama ada melalui penghantar hari sama di Lembah Klang mahupun kurier COD ke seluruh Malaysia.',
      },
    ],
    protocolLedgerRows: [
      { code: 'HM-BM-01 · BOTOL', title: 'Sahkan Botol Gelap 20 Kapsul × 500mg', body: 'Elakkan tin besi 10 biji, papan blister, atau botol tanpa kod kelompok pada bahagian tapak.', meta: '10,000mg Sebotol' },
      { code: 'HM-BM-02 · KEDAP', title: 'Periksa Kemasan Mahkota & Foil Induksi Dalam', body: 'Pastikan cetakan label tajam dan kedap foil haba di bawah penutup masih belum dibuka.', meta: 'Kalis Pemalsuan' },
      { code: 'HM-BM-03 · KESAN', title: 'Kesediaan Semula Jadi 45?60 Minit Tanpa Pening', body: 'Formulasi botani tulen tidak menyebabkan debaran jantung atau hidung tersumbat.', meta: 'Bebas Bahan Terlarang' },
      { code: 'HM-BM-04 · WAKTU', title: 'Ambil Bersama 300ml Air Suam Selepas Makan Malam', body: 'Jarakkan 45 minit daripada teh tarik atau kopi pekat untuk penyerapan quassinoid optimum.', meta: 'Penyerapan Maksimum' },
      { code: 'HM-BM-05 · PAKEJ', title: 'Jimat RM 32 Dengan Pakej Dwi-Botol RM 286 (-10%)', body: 'Pastikan kitaran 36 hingga 40 hari tidak terputus dengan penghantaran ekspres percuma.', meta: '2 Botol RM 286' },
      { code: 'HM-BM-06 · RASMI', title: 'Sahkan Pesanan Terus Di Onyxmen.my', body: 'Hubungi meja privasi KL di +60 14-298 5919 untuk tempahan COD bungkusan rahsia.', meta: 'COD Seluruh Negara' },
    ],
    faqs: [
      { q: 'Bagaimanakah cara membezakan Horsemen Original dengan produk tiruan di Malaysia?', a: 'Horsemen Original edaran Onyxmen Malaysia (SKU: ONYX-HM-20) hanya hadir dalam botol bersegel induksi 20 kapsul (500mg setiap kapsul) pada harga RM 159. Produk tiruan lazimnya dijual dalam tin 10 biji atau harga murah RM 30?RM 50.' },
      { q: 'Adakah kapsul Horsemen tulen menyebabkan sakit kepala atau panas muka?', a: 'Tidak. Rasa pening kepala, muka merah, dan jantung berdebar adalah tanda pil tiruan yang dicampur bahan kimia sintetik. Horsemen tulen menggunakan ekstrak Tongkat Ali 100:1, Maca Hitam, Icariin, dan L-Arginine bebas kafein.' },
      { q: 'Mengapakah Horsemen mengandungi 20 kapsul manakala Grow XL 30 kapsul pada harga RM 159?', a: 'Horsemen memfokuskan kepekatan ekstrak malam bernisbah tinggi (150mg Tongkat Ali 100:1 + 80mg Epimedium Icariin) bagi kitaran 18?20 hari, manakala Grow XL ditala untuk rutin penjagaan pagi selama 30 hari.' },
      { q: 'Bolehkah saya membuat bayaran tunai semasa barang sampai (COD)?', a: 'Ya. Pilih COD di laman onyxmen.my atau WhatsApp (+60 14-298 5919) untuk 1 Botol (RM 159), 2 Botol (RM 286, Diskaun 10%), atau 3 Botol (RM 405, Diskaun 15%) dalam kotak tanpa jenama.' },
    ],
  }
);

BM_GUIDE_DOSSIERS.push(
  {
    microStep: 'ONYX-STD',
    guideNumber: 17,
    guideCode: 'PANDUAN-BM-17',
    id: 'magnum-pump-xr-original-vs-fake-malaysia',
    slug: 'magnum-pump-xr-original-vs-tiruan-malaysia',
    canonicalMsPath: '/ms/panduan/magnum-pump-xr-original-vs-tiruan-malaysia/',
    canonicalEnPath: '/guides/magnum-pump-xr-original-vs-fake-malaysia/',
    msOutputPaths: [
      'ms/guides/magnum-pump-xr-original-vs-fake-malaysia/index.html',
      'ms/panduan/magnum-pump-xr-original-vs-tiruan-malaysia/index.html',
    ],
    defaultProduct: 'magnum-pump-xr',
    heroVisualWebp: '/assets/products/magnum-pump-xr-stage.webp',
    heroVisualPng: '/assets/products/magnum-pump-xr-stage.png',
    watermarkText: 'SEMAKAN MPXR 17',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-13',
    updatedDate: '2026-11-13',
    seoTitle: 'Magnum Pump XR Original vs Tiruan Malaysia [30 Kapsul Hitam]',
    metaDescription: '✓ Cara semak Magnum Pump XR Original Malaysia (30 Kapsul Hitam x 600mg Nitrik Oksida) vs produk tiruan murah. Beli 1 RM 159, 2 RM 286 (-10%) COD Rahsia.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 17 · SEMAKAN KETULENAN MAGNUM PUMP XR 30 KAPSUL HITAM',
    headlineHtml: 'Magnum Pump XR Original vs. Tiruan Malaysia: <span class="foil-champagne-text">Semakan 30 Kapsul Hitam Siri Pro.</span>',
    leadSummary: 'Kenali ciri rasmi Magnum Pump XR Siri Pro Malaysia (30 Kapsul Hitam × 600mg, SKU ONYX-MP-30) supaya anda tidak terkeliru dengan serbuk pra-senaman luar negara atau kapsul tiruan berwarna.',
    telemetry: [
      { label: '01 · SARUNG KAPSUL', val: '30 Kapsul Hitam × 600mg', sub: '18,000mg matriks Nitrik Oksida & herba vaskular' },
      { label: '02 · DWI-ASID AMINO', val: '180mg Arg + 140mg Cit', sub: 'Bersama Kunyit Hitam (5% DMF), Tribulus & Bioperine®' },
      { label: '03 · STATUS PERANGSANG', val: '0mg Kafein / 0% Sintetik', sub: 'Selamat diambil malam tanpa ganggu waktu tidur' },
      { label: '04 · HARGA RASMI', val: 'RM 159 · 2 Botol RM 286', sub: 'Diskaun 10% (Jimat RM 32) atau 3 Botol RM 405 (-15%)' },
    ],
    pinnedSummaryTitle: 'Ciri Utama Botol Tulen: Kapsul Hitam Kalissinar UV Berketumpatan 600mg',
    pinnedSummaryCopy: 'Magnum Pump XR Original Malaysia ialah suplemen kapsul hitam vegetarian HPMC 30 biji (bukan serbuk bancuhan berkafein) yang ditala khusus untuk kelancaran aliran darah lelaki dewasa.',
    chapters: [
      {
        code: 'BAB 01 · MEMBEZAKAN KAPSUL SIRI PRO MALAYSIA DARIPADA SERBUK GIMNASIUM & SALINAN MURAH',
        title: 'Mengapa Magnum Pump XR Rasmi Hadir Dalam Bentuk 30 Kapsul Hitam 600mg',
        body: 'Pengguna di Malaysia yang mencari Magnum Pump XR sering keliru antara bekas serbuk minuman gimnasium import Amerika Utara dengan bungkusan pil murah RM 35 di aplikasi beli-belah tidak sah. Edisi rasmi Magnum Pump XR Siri Pro edaran Onyxmen Malaysia (SKU: ONYX-MP-30, GTIN-13: 9555889900049) ialah suplemen oral berbentuk 30 kapsul hitam berketumpatan 600mg setiap biji (18,000mg sebotol). Sarung kapsul selulosa HPMC berwarna hitam legap ini berfungsi melindungi asid amino dan ekstrak Kunyit Hitam daripada pengoksidaan cahaya UV serta kelembapan tropika.',
      },
      {
        code: 'BAB 02 · KANDUNGAN SEBENAR MATRIKS 320MG NITRIK OKSIDA & KUNYIT HITAM',
        title: 'Dwi-Gelombang L-Arginine + L-Citrulline Berbanding Kapsul Arang Tiruan',
        body: 'Produk tiruan sering menggunakan kapsul gelatin haiwan yang diwarnakan hitam dan diisi serbuk arang atau kanji murah tanpa sebarang fungsi vaskular. Sebaliknya, setiap kapsul 600mg Magnum Pump XR tulen membekalkan 180mg L-Arginine HCl mikron untuk cetusan gelombang pertama Nitrik Oksida dalam 30?45 minit, diikuti 140mg L-Citrulline DL-Malate (2:1) yang mengekalkan kelancaran aliran darah sehingga 5 jam, diperkukuh oleh 110mg Tribulus (60% saponin), 90mg Tongkat Ali 100:1, 60mg Kunyit Hitam (5% DMF), dan Bioperine®.',
      },
      {
        code: 'BAB 03 · SIFAR KAFEIN & SELAMAT UNTUK AKTIVITI MALAM TANPA INSOMNIA',
        title: 'Sokongan Aliran Darah Tanpa Jantung Berdebar Atau Sukar Tidur',
        body: 'Kebanyakan serbuk pra-senaman mengandungi 250mg?350mg kafein sintetik yang mengecutkan saluran darah periferi dan menyebabkan mata sukar lelap jika diambil selepas waktu maghrib. Magnum Pump XR tulen adalah 100% bebas kafein dan bebas bahan kimia terlarang, membolehkan anda mengambilnya 35 minit sebelum latihan petang atau 45 minit selepas makan malam bersama 350ml air kosong dengan tenang.',
      },
      {
        code: 'BAB 04 · HARGA SERAGAM MALAYSIA & PENGHANTARAN COD BUNGKUSAN RAHSIA',
        title: 'Tempahan Rasmi RM 159 / RM 286 (-10%) / RM 405 (-15%) Dari Hab Kuala Lumpur',
        body: 'Dapatkan Magnum Pump XR Siri Pro tulen terus melalui https://www.onyxmen.my atau meja WhatsApp Kuala Lumpur (+60 14-298 5919) pada harga rasmi RM 159 (1 Botol), RM 286 (2 Botol ? Diskaun 10%, jimat RM 32 daripada RM 318), atau RM 405 (3 Botol ? Diskaun 15%, jimat RM 72 daripada RM 477). Setiap pesanan dihantar dalam kotak tanpa jenama oleh OM Fulfilment dengan pilihan COD Bayar Bila Sampai di seluruh 17 wilayah Malaysia.',
      },
    ],
    protocolLedgerRows: [
      { code: 'MP-BM-01 · HITAM', title: 'Sahkan 30 Kapsul Hitam Legap HPMC × 600mg', body: 'Bukan serbuk minuman berkafein dan bukan papan blister plastik lutsinar.', meta: '18,000mg Sebotol' },
      { code: 'MP-BM-02 · KEDAP', title: 'Periksa Kedap Foil Induksi & Paket Silika Kering', body: 'Melindungi garam asid amino L-Citrulline Malate daripada melekit akibat cuaca lembap.', meta: 'Kualiti Bilik Sejuk KL' },
      { code: 'MP-BM-03 · MASA', title: 'Ambil 30?45 Minit Sebelum Sesi Bersama 350ml Air', body: 'Memberikan sokongan pengaliran darah lancar selama 4?5 jam tanpa rasa gugup kafein.', meta: 'Dwi-Gelombang eNOS' },
      { code: 'MP-BM-04 · KOMBO', title: 'Gabung Bersama Grow XL Dalam Pakej 2 Botol RM 286', body: 'Nikmati penjimatan RM 32 (Diskaun 10%) serta penghantaran ekspres percuma ke Sabah & Sarawak.', meta: 'Jimat 10% COD' },
      { code: 'MP-BM-05 · PRIVASI', title: 'Kotak Coklat Tanpa Nama Produk Pada Slip Kurier', body: 'Hanya memaparkan nama pengirim neutral OM Fulfilment demi kerahsiaan penuh pembeli.', meta: '100% Privasi Terjamin' },
      { code: 'MP-BM-06 · RASMI', title: 'Tempah Di Onyxmen.my Atau WhatsApp +60 14-298 5919', body: 'Sahkan ketulenan kelompok terus daripada pasukan khidmat pelanggan Kuala Lumpur kami.', meta: 'COD 17 Wilayah' },
    ],
    faqs: [
      { q: 'Adakah Magnum Pump XR Malaysia berbentuk serbuk minuman atau kapsul hitam?', a: 'Magnum Pump XR edaran rasmi Onyxmen Malaysia (SKU: ONYX-MP-30) ialah suplemen 30 Kapsul Hitam × 600mg di dalam botol kedap udara?bukan serbuk pra-senaman berkafein.' },
      { q: 'Mengapakah sarung kapsul Magnum Pump XR berwarna hitam?', a: 'Sarung kapsul selulosa HPMC berwarna hitam bertindak sebagai penapis cahaya UV semula jadi bagi melindungi sebatian aktif Kunyit Hitam (5% DMF) dan asid amino Nitrik Oksida.' },
      { q: 'Adakah Magnum Pump XR mengganggu tidur jika diambil pada waktu malam?', a: 'Tidak. Ia mengandungi 0mg kafein dan sifar perangsang saraf pusat, menjadikannya sesuai diambil pada waktu petang atau malam tanpa menyebabkan sukar tidur.' },
      { q: 'Berapakah harga rasmi Magnum Pump XR Original di Malaysia?', a: '1 Botol (30 Kapsul Hitam) berharga RM 159, 2 Botol RM 286 (Diskaun 10%, jimat RM 32), dan 3 Botol RM 405 (Diskaun 15%, jimat RM 72) termasuk kemudahan COD bungkusan rahsia.' },
    ],
  },
  {
    microStep: 'ONYX-STD',
    guideNumber: 18,
    guideCode: 'PANDUAN-BM-18',
    id: 'tongkat-ali-vs-maca-vs-tribulus-vs-l-arginine-malaysia',
    slug: 'perbezaan-tongkat-ali-vs-maca-vs-tribulus-vs-l-arginine-malaysia',
    canonicalMsPath: '/ms/panduan/perbezaan-tongkat-ali-vs-maca-vs-tribulus-vs-l-arginine-malaysia/',
    canonicalEnPath: '/guides/tongkat-ali-vs-maca-vs-tribulus-vs-l-arginine-malaysia/',
    msOutputPaths: [
      'ms/guides/tongkat-ali-vs-maca-vs-tribulus-vs-l-arginine-malaysia/index.html',
      'ms/panduan/perbezaan-tongkat-ali-vs-maca-vs-tribulus-vs-l-arginine-malaysia/index.html',
    ],
    defaultProduct: 'horsemen',
    heroVisualWebp: '/assets/products/studio-botanicals-macro.webp',
    heroVisualPng: '/assets/products/studio-botanicals-macro.png',
    watermarkText: '4 RAMUAN UTAMA 18',
    readingTimeMinutes: 12,
    publishedDate: '2026-11-13',
    updatedDate: '2026-11-13',
    seoTitle: 'Perbezaan Tongkat Ali vs Maca vs Tribulus vs L-Arginine MY',
    metaDescription: '✓ Bandingkan fungsi Tongkat Ali 100:1, Akar Maca Hitam, Tribulus 60% Saponin & L-Arginine Nitrik Oksida untuk lelaki Malaysia—pilih botol RM 159 terbaik.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 18 · PERBANDINGAN EMPAT LALUAN FITOKIMIA & ASID AMINO LELAKI',
    headlineHtml: 'Perbezaan Tongkat Ali vs. Maca vs. Tribulus vs. L-Arginine: <span class="foil-champagne-text">Ramuan Mana Sesuai Untuk Anda?</span>',
    leadSummary: 'Fahami perbezaan fungsi biokimia antara Tongkat Ali 100:1 Malaysia, Akar Maca Hitam Peru, Tribulus Terrestris 60% Saponin, dan L-Arginine Nitrik Oksida supaya anda dapat memilih botol RM 159 yang tepat.',
    telemetry: [
      { label: '01 · TERAS TONGKAT ALI', val: 'Horsemen (150mg 100:1)', sub: '2.2% eurycomanone untuk kawalan kortisol & tenaga malam' },
      { label: '02 · TERAS MACA + STEROL', val: 'Grow XL (110mg + Muira)', sub: 'Stamina pagi 30 hari, fokus & sokongan Saw Palmetto' },
      { label: '03 · TERAS TRIBULUS', val: 'Hammer of Thor (200mg)', sub: '60% saponin protodioscin dalam kapsul vegetarian HPMC' },
      { label: '04 · TERAS NITRIK OKSIDA', val: 'Magnum Pump XR (320mg)', sub: '180mg L-Arginine + 140mg L-Citrulline aliran 35 minit' },
    ],
    pinnedSummaryTitle: 'Panduan Padanan Pantas: 4 Masalah Berbeza Memerlukan 4 Mekanisme Berbeza',
    pinnedSummaryCopy: 'Semua empat botol Onyxmen berharga seragam RM 159 supaya anda boleh memilih berdasarkan keperluan fisiologi sebenar?sama ada tekanan kerja, keletihan pagi, pemulihan otot, atau kelancaran aliran darah.',
    chapters: [
      {
        code: 'BAB 01 · TONGKAT ALI MALAYSIA 100:1 (EURYCOMA LONGIFOLIA) VS AKAR MACA PERU (LEPIDIUM MEYENII)',
        title: 'Keseimbangan Kortisol-SHBG Berbanding Tenaga Selular ATP Bukan Hormon',
        body: 'Ramai lelaki menyangka Tongkat Ali dan Akar Maca mempunyai tindakan yang serupa, sedangkan kedua-duanya bekerja melalui laluan yang saling melengkapi. Ekstrak larut air Tongkat Ali 100:1 (150mg di dalam Horsemen; 140mg di dalam Grow XL) membantu mengimbangi hormon tekanan kortisol akibat kesesakan trafik dan beban kerja, sambil membebaskan pecahan kecergasan yang terikat pada protein SHBG. Akar Maca Hitam Peru tergelatinisasi (110mg dalam Grow XL; 100mg dalam Horsemen dan Hammer of Thor) pula membekalkan macamides bukan hormon yang menjana tenaga mitokondria ATP dan keceriaan harian secara berterusan.',
      },
      {
        code: 'BAB 02 · TRIBULUS TERRESTRIS (60% SAPONIN) VS L-ARGININE & L-CITRULLINE NITRIK OKSIDA',
        title: 'Kekuatan Fizikal Jangka Sederhana (7?14 Hari) vs Kelancaran Aliran Darah Pantas (35 Minit)',
        body: 'Ekstrak Tribulus Terrestris berpiawai 60% saponin steroid dan 20% protodioscin (200mg di dalam Hammer of Thor; 110mg di dalam Magnum Pump XR) menyokong kepekaan reseptor dan pemulihan kekuatan otot secara progresif dalam tempoh 7 hingga 14 hari?menjadikan Hammer of Thor pilihan utama lelaki yang mengutamakan kapsul 100% vegetarian. Sebaliknya, L-Arginine HCl dan L-Citrulline Malate (jumlah 320mg di dalam Magnum Pump XR) bertindak sebagai penderma Nitrik Oksida langsung yang melancarkan keanjalan saluran darah dalam masa 30 hingga 45 minit sahaja.',
      },
      {
        code: 'BAB 03 · MENGAPA FORMULASI GABUNGAN MENGATASI KAPSUL HERBA TUNGGAL',
        title: 'Menyelesaikan Punca Sebenar Kelesuan Lelaki Dewasa Di Iklim Tropika',
        body: 'Mengambil serbuk Tongkat Ali tunggal sahaja sering kurang memuaskan jika aliran darah periferi anda perlahan akibat duduk lama di pejabat, manakala mengambil L-Arginine kosong pula tidak mencukupi jika tekanan kerja meningkatkan beban kortisol petang. Oleh sebab itu, setiap formulasi Onyxmen menggabungkan beberapa laluan sokongan serentak pada harga seragam RM 159.00 sebotol.',
      },
      {
        code: 'BAB 04 · JADUAL PEMILIHAN BOTOL TUNGGAL (RM 159) & KOMBO PAGI + MALAM (RM 286)',
        title: 'Cara Memilih 1 Botol Pertama Atau Pakej Sinergi 2 Botol Diskaun 10%',
        body: 'Pilih Horsemen (20 Kapsul, RM 159) jika keutamaan anda ialah kesediaan malam dan kawalan tekanan kerja. Pilih Grow XL (30 Kapsul, RM 159) untuk rutin penjagaan pagi 30 hari bersama Muira Puama dan Saw Palmetto. Pilih Hammer of Thor (20 Kapsul Veg, RM 159) untuk sokongan Saponin Tribulus 60% vegetarian. Pilih Magnum Pump XR (30 Kapsul Hitam, RM 159) untuk tindak balas aliran darah 35 minit. Anda juga boleh menggabungkan Grow XL (pagi) + Magnum Pump XR atau Horsemen (malam) melalui Pakej 2 Botol RM 286 (Jimat RM 32) atau 3 Botol RM 405 (Jimat RM 72) dengan COD percuma.',
      },
    ],
    protocolLedgerRows: [
      { code: 'RAMUAN-01 · MALAM', title: 'Tekanan Kerja Tinggi & Kurang Tenaga Malam → Tongkat Ali 100:1', body: 'Pilih Horsemen (150mg Tongkat Ali 100:1 + 80mg Icariin) diambil 45?60 minit selepas makan malam.', meta: 'Horsemen · RM 159' },
      { code: 'RAMUAN-02 · HARIAN', title: 'Cepat Letih Siang & Kitaran Sebulan → Maca + Muira Puama', body: 'Pilih Grow XL (30 Kapsul × 550mg) diambil setiap pagi selepas sarapan untuk kecergasan berterusan.', meta: 'Grow XL · RM 159' },
      { code: 'RAMUAN-03 · OTOT', title: 'Kapsul Vegetarian & Daya Tahan Fizikal → Tribulus 60% Saponin', body: 'Pilih Hammer of Thor (200mg Tribulus + Ginseng + Zink Bisglycinate) dalam sarung HPMC tumbuhan.', meta: 'Hammer of Thor · RM 159' },
      { code: 'RAMUAN-04 · ALIRAN', title: 'Kelancaran Aliran Darah 35 Minit → L-Arginine + L-Citrulline', body: 'Pilih Magnum Pump XR (320mg dwi-asid amino + Kunyit Hitam) sebelum gimnasium atau aktiviti malam.', meta: 'Magnum Pump XR · RM 159' },
      { code: 'RAMUAN-05 · KOMBO', title: 'Liputan Penuh Pagi + Malam → Pakej 2 Botol RM 286 (-10%)', body: 'Padankan Grow XL pada waktu pagi bersama Horsemen atau Magnum Pump XR pada waktu malam (jarak 8 jam).', meta: 'Jimat RM 32 + COD Percuma' },
      { code: 'RAMUAN-06 · BANTUAN', title: 'Rujuk Meja Bantuan Kuala Lumpur Di +60 14-298 5919', body: 'Tempah terus di onyxmen.my dengan jaminan bungkusan rahsia OM Fulfilment ke seluruh Malaysia.', meta: 'Privasi 100% COD' },
    ],
    faqs: [
      { q: 'Antara Tongkat Ali dan Akar Maca, yang manakah lebih sesuai untuk lelaki di Malaysia?', a: 'Tongkat Ali 100:1 sangat berkesan apabila keletihan berpunca daripada tekanan kerja dan beban kortisol, manakala Akar Maca Hitam Peru unggul untuk tenaga selular harian. Kedua-dua Horsemen dan Grow XL menggabungkan kedua-dua ekstrak ini secara serentak.' },
      { q: 'Adakah L-Arginine bertindak lebih cepat berbanding Tribulus Terrestris?', a: 'Ya bagi sokongan aliran darah serta-merta: L-Arginine HCl + L-Citrulline di dalam Magnum Pump XR melancarkan Nitrik Oksida dalam masa 30?45 minit, manakala Saponin Tribulus 60% di dalam Hammer of Thor membina ketahanan secara progresif dalam 7?14 hari.' },
      { q: 'Bolehkah saya menggabungkan dua botol berbeza dalam satu kitaran?', a: 'Boleh. Ramai pelanggan mengambil 1 kapsul Grow XL selepas sarapan pagi dan 1 kapsul Magnum Pump XR atau Horsemen pada waktu malam (minimum jarak 8 jam bersama 2.5L?3.0L air kosong sehari).' },
      { q: 'Adakah keempat-empat formulasi Onyxmen dijual pada harga yang sama?', a: 'Ya. Kesemua empat botol berharga RM 159 (1 Botol), RM 286 untuk mana-mana 2 Botol (Diskaun 10% vs RM 318), dan RM 405 untuk 3 Botol (Diskaun 15% vs RM 477) dengan COD bungkusan rahsia.' },
    ],
  }
);

BM_GUIDE_DOSSIERS.push(
  {
    microStep: 'ONYX-STD',
    guideNumber: 19,
    guideCode: 'PANDUAN-BM-19',
    id: 'hammer-of-thor-20-veg-capsule-dosage-guide-malaysia',
    slug: 'panduan-cara-makan-hammer-of-thor-20-kapsul-malaysia',
    canonicalMsPath: '/ms/panduan/panduan-cara-makan-hammer-of-thor-20-kapsul-malaysia/',
    canonicalEnPath: '/guides/hammer-of-thor-20-veg-capsule-dosage-guide-malaysia/',
    msOutputPaths: [
      'ms/guides/hammer-of-thor-20-veg-capsule-dosage-guide-malaysia/index.html',
      'ms/panduan/panduan-cara-makan-hammer-of-thor-20-kapsul-malaysia/index.html',
    ],
    defaultProduct: 'hammer-of-thor',
    heroVisualWebp: '/assets/products/hammer-of-thor-stage.webp',
    heroVisualPng: '/assets/products/hammer-of-thor-stage.png',
    watermarkText: 'CARA MAKAN HT 19',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-21',
    updatedDate: '2026-11-21',
    seoTitle: 'Panduan Cara Makan Hammer of Thor 20 Kapsul Veg Malaysia',
    metaDescription: '✓ Panduan rasmi cara makan Hammer of Thor Original Malaysia (20 Kapsul Veg. 60% Saponin Tribulus) ikut waktu tepat. 1 RM 159, 2 RM 286 (-10%) COD Rahsia.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 19 · JADUAL DOS HARIAN & MASA PENGAMBILAN 20 KAPSUL VEGETARIAN',
    headlineHtml: 'Cara Makan Hammer of Thor Original: <span class="foil-champagne-text">Jadual 20 Kapsul Veg Di Malaysia.</span>',
    leadSummary: 'Kuasai waktu pengambilan selepas makan yang betul, sasaran air kosong harian di iklim tropika, jarak minuman berkafein, serta perancangan kitaran 20 hari dan 40 hari bagi Hammer of Thor Original (20 Kapsul Vegetarian, SKU ONYX-HT-20).',
    telemetry: [
      { label: '01 · FORMAT TULEN', val: '20 Kapsul Veg. × 500mg', sub: 'Sarung selulosa tumbuhan HPMC 100% vegetarian' },
      { label: '02 · WAKTU TERBAIK', val: '30–45 Minit Selepas Makan', sub: 'Selepas makan tengah hari atau makan malam berlauk' },
      { label: '03 · SUKATAN HARIAN', val: '1 Kapsul / 24 Jam', sub: 'Pembinaan stamina berperingkat 7–14 hari' },
      { label: '04 · PAKEJ RASMI', val: 'RM 159 / RM 286 / RM 405', sub: 'Jimat 10%–15% dengan COD bungkusan rahsia' },
    ],
    pinnedSummaryTitle: 'Ringkasan Pantas: Mengapa Waktu Selepas Makan Menggandakan Penyerapan Saponin Tribulus',
    pinnedSummaryCopy: 'Hammer of Thor tulen mengandungi 200mg ekstrak Tribulus Terrestris berpiawai 60% saponin steroid bersama Akar Maca Peru, Panax Ginseng, dan Zink Bisglycinate. Mengambil 1 kapsul selepas hidangan berlauk membantu hempedu melarutkan saponin secara maksimum tanpa rasa pedih perut.',
    chapters: [
      {
        code: 'BAB 01 · SAINS PENYERAPAN SAPONIN SELEPAS MAKAN BERLEMAK SIHAT',
        title: 'Mengapa Anda Tidak Digalakkan Menelan Kapsul Ketika Perut Kosong Pagi',
        body: 'Sebatian saponin furostanol (protodioscin 20%) di dalam 200mg ekstrak Tribulus Terrestris serta ginsenosida Panax Ginseng memerlukan rembesan garam hempedu semula jadi untuk diserap secara optimum melalui dinding usus kecil. Menelan kapsul ketika perut kosong sepenuhnya pada awal pagi mengurangkan kecekapan penyerapan dan kadang-kala menimbulkan rasa hangat herba. Ambil 1 kapsul 30 hingga 45 minit selepas makan tengah hari atau makan malam yang mengandungi sumber lemak sihat seperti ikan, telur, ayam, atau kuah santan sederhana.',
      },
      {
        code: 'BAB 02 · PILIHAN SLOT WAKTU TENGAH HARI ATAU SELEPAS MAKAN MALAM',
        title: 'Menyesuaikan Jadual 24 Jam Mengikut Rutin Kerja & Kecergasan Malam',
        body: 'Bagi lelaki Malaysia yang mengutamakan tenaga fizikal sepanjang petang dan latihan gimnasium selepas waktu pejabat, ambil 1 kapsul 30 minit selepas makan tengah hari (sekitar jam 1:30 hingga 2:00 petang). Bagi lelaki yang mengutamakan pemulihan stamina malam, ambil 1 kapsul 45 minit selepas makan malam (sekitar jam 8:00 hingga 9:00 malam). Kekalkan waktu yang sama setiap hari dan jangan melebihi 1 hingga 2 kapsul dalam tempoh 24 jam kerana herba adaptogenik membina daya tahan secara stabil tanpa bahan sintetik terlarang.',
      },
      {
        code: 'BAB 03 · JARAK 60 MINIT DARIPADA KOPI O, TEH TARIK & KEPERLUAN AIR 3 LITER',
        title: 'Elakkan Ikatan Tanin Terhadap Mineral Zink Di Iklim Panas Lembap Malaysia',
        body: 'Minuman pekat seperti kopi O kaw, teh tarik, dan minuman tenaga mengandungi sebatian tanin serta asid klorogenik yang boleh mengikat mineral Zink Bisglycinate jika diminum serentak. Jarakkan sekurang-kurangnya 60 minit antara minuman berkafein dan kapsul Hammer of Thor anda, telan bersama 300ml air suam atau air suhu bilik, dan pastikan pengambilan 2.5 hingga 3.0 liter air kosong sepanjang hari.',
      },
      {
        code: 'BAB 04 · KITARAN 20 HARI (RM 159) BERBANDING KITARAN PENUH 40 HARI (RM 286)',
        title: 'Elakkan Terputus Bekalan Pada Hari Ke-20 Dengan Pakej 2 Botol Diskaun 10%',
        body: 'Sebotol Hammer of Thor mengandungi 20 kapsul vegetarian untuk kitaran harian selama 20 hari (RM 159.00 sebotol atau RM 7.95 sehari). Memandangkan penyesuaian reseptor dan stamina otot mencapai tahap kemuncak antara Minggu Ke-3 hingga Minggu Ke-6, kebanyakan pelanggan tetap di Malaysia terus memilih Pakej 2 Botol (40 Kapsul) pada harga RM 286 (Diskaun 10% berbanding RM 318, jimat RM 32 + Pos COD Percuma) atau Pakej 3 Botol pada harga RM 405 (Diskaun 15% berbanding RM 477) melalui onyxmen.my atau WhatsApp +60 14-298 5919.',
      },
    ],
    protocolLedgerRows: [
      { code: 'HT-BM-01 · HIDANGAN', title: 'Ambil 30–45 Minit Selepas Makan Tengah Hari Atau Malam', body: 'Hidangan berlauk merangsang hempedu untuk menyerap 60% saponin Tribulus secara menyeluruh.', meta: 'Selepas Makan' },
      { code: 'HT-BM-02 · AIR', title: 'Telan 1 Kapsul Vegetarian Bersama 300ml Air Suam / Kosong', body: 'Melarutkan sarung kapsul HPMC tumbuhan dengan lancar dalam masa 12–18 minit.', meta: '1 Kapsul / Hari' },
      { code: 'HT-BM-03 · JARAK', title: 'Jarakkan 60 Minit Daripada Kopi O, Teh Tarik & Ubat Doktor', body: 'Melindungi penyerapan Zink Bisglycinate; rujuk doktor jika mengambil ubat preskripsi.', meta: 'Jarak 60 Minit' },
      { code: 'HT-BM-04 · KONSISTEN', title: 'Amalkan Secara Konsisten Setiap 24 Jam Sehingga Hari Ke-20', body: 'Sokongan herba semula jadi berperingkat tanpa kesan sakit kepala berdenyut.', meta: 'Kitaran 20 Hari' },
      { code: 'HT-BM-05 · JIMAT', title: 'Pilih Pakej 2 Botol (40 Kapsul) RM 286 Untuk Kitaran 40 Hari', body: 'Diskaun 10% (jimat RM 32 daripada RM 318) berserta penghantaran ekspres percuma.', meta: 'RM 286 · -10%' },
      { code: 'HT-BM-06 · RAHSIA', title: 'Terima Bungkusan Tanpa Nama Produk Melalui COD (+60 14-298 5919)', body: 'Dihantar atas nama OM Fulfilment Logistics ke seluruh Semenanjung, Sabah dan Sarawak.', meta: '100% Privasi COD' },
    ],
    faqs: [
      { q: 'Berapa biji kapsul Hammer of Thor perlu diambil sehari?', a: 'Ambil 1 kapsul vegetarian sekali sehari pada waktu tetap, 30 hingga 45 minit selepas makan tengah hari atau makan malam bersama segelas 300ml air kosong.' },
      { q: 'Perlukah Hammer of Thor diambil sebelum atau selepas makan?', a: 'Sebaiknya diambil 30 hingga 45 minit selepas makan berlauk supaya saponin Tribulus Terrestris 60% dan Panax Ginseng diserap sepenuhnya dengan selesa.' },
      { q: 'Bolehkah saya minum kopi atau teh tarik semasa mengamalkan Hammer of Thor?', a: 'Boleh, cuma jarakkan sekurang-kurangnya 60 minit sebelum atau selepas menelan kapsul supaya tanin kopi dan teh tidak menghalang penyerapan mineral Zink.' },
      { q: 'Berapakah harga Pakej 2 Botol Hammer of Thor untuk kitaran 40 hari?', a: 'Pakej 2 Botol (40 kapsul vegetarian) berharga RM 286 (Diskaun 10% berbanding RM 318, jimat RM 32) termasuk penghantaran COD bungkusan rahsia percuma ke seluruh Malaysia.' },
    ],
  },
  {
    microStep: 'ONYX-STD',
    guideNumber: 20,
    guideCode: 'PANDUAN-BM-20',
    id: 'night-shift-fatigue-gym-stamina-supplement-routine-malaysia',
    slug: 'panduan-tenaga-lelaki-kerja-syif-malam-dan-stamina-malaysia',
    canonicalMsPath: '/ms/panduan/panduan-tenaga-lelaki-kerja-syif-malam-dan-stamina-malaysia/',
    canonicalEnPath: '/guides/night-shift-fatigue-gym-stamina-supplement-routine-malaysia/',
    msOutputPaths: [
      'ms/guides/night-shift-fatigue-gym-stamina-supplement-routine-malaysia/index.html',
      'ms/panduan/panduan-tenaga-lelaki-kerja-syif-malam-dan-stamina-malaysia/index.html',
    ],
    defaultProduct: 'grow-xl',
    heroVisualWebp: '/assets/products/grow-xl-stage.webp',
    heroVisualPng: '/assets/products/grow-xl-stage.png',
    watermarkText: 'SYIF MALAM 20',
    readingTimeMinutes: 12,
    publishedDate: '2026-11-21',
    updatedDate: '2026-11-21',
    seoTitle: 'Panduan Stamina Lelaki Kerja Syif Malam & Pemandu Malaysia',
    metaDescription: '✓ Jadual suplemen tenaga batin & stamina lelaki kerja syif malam, pemandu jauh & aktif bersenam di Malaysia (Tongkat Ali & Maca RM 159 / 2 Botol RM 286 COD).',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 20 · PEMULIHAN TENAGA LELAKI KERJA SYIF MALAM, PEMANDU & GIMNASIUM',
    headlineHtml: 'Kerja Syif Malam, Pemandu Jauh &amp; Stamina: <span class="foil-champagne-text">Jadual Herba Lelaki Malaysia.</span>',
    leadSummary: 'Panduan jadual suplemen botani khusus untuk jurutera kilang, petugas keselamatan/hospital syif malam, pemandu lori serta e-hailing jarak jauh, dan lelaki aktif bersenam waktu malam di Malaysia.',
    telemetry: [
      { label: '01 · ASAS SYIF', val: 'Grow XL (30 Kapsul)', sub: 'Ambil selepas hidangan pertama sebaik bangun tidur' },
      { label: '02 · KAWAL STRES', val: 'Horsemen (Tongkat 100:1)', sub: 'Imbangi beban kortisol akibat jadual tidur terbalik' },
      { label: '03 · ALIRAN DARAH', val: 'Magnum Pump XR (30 Biji)', sub: '320mg L-Arginine + Citrulline 35 minit sebelum latihan' },
      { label: '04 · KOMBO 2 BOTOL', val: 'RM 286 (-10% + COD)', sub: 'Bungkusan rahsia selamat ke rumah atau pondok pengawal' },
    ],
    pinnedSummaryTitle: 'Prinsip Utama Pekerja Syif: Ikut Waktu Bangun Tidur Biologi Anda, Bukan Jam Dinding',
    pinnedSummaryCopy: 'Jika anda tidur jam 8:30 pagi selepas tamat syif malam dan bangun jam 4:30 petang, hidangan jam 5:00 petang ialah "sarapan biologi" anda. Ambil 1 kapsul Grow XL selepas hidangan tersebut untuk tenaga stabil sepanjang malam tanpa debaran kafein.',
    chapters: [
      {
        code: 'BAB 01 · MENGAPA KERJA SYIF MALAM & PEMANDUAN JAUH MENURUNKAN KECERGASAN LELAKI',
        title: 'Kesan Gangguan Kitaran Tidur Terhadap Kortisol Dan Kelesuan Hari Cuti',
        body: 'Di zon perindustrian Pulau Pinang, Selangor, Johor, serta lebuh raya utama Malaysia, ratusan ribu lelaki dewasa bekerja mengikut giliran syif 12 jam atau memandu berjam-jam lamanya. Kitaran tidur siang yang tidak menentu meningkatkan hormon tekanan kortisol dan menyebabkan badan kekal lesu walaupun pada hari cuti. Bergantung kepada minuman tin bergula tinggi hanya memberi rangsangan sementara selama 60 minit diikuti keletihan mendadak.',
      },
      {
        code: 'BAB 02 · CARA MENYUSUN WAKTU MAKAN GROW XL & HORSEMEN MENGIKUT GILIRAN SYIF',
        title: 'Ambil Selepas Hidangan Pertama Bangun Tidur & Hentikan 5 Jam Sebelum Tidur Siang',
        body: 'Herba adaptogenik seperti Akar Maca Hitam Peru dan Tongkat Ali 100:1 di dalam Grow XL (30 Kapsul) bertindak selaras dengan waktu jaga badan anda. Sekiranya syif anda bermula jam 7:00 malam, ambil 1 kapsul Grow XL 30 minit selepas makan petang sekitar jam 5:30 petang. Elakkan mengambil kapsul sejurus sebelum masuk tidur pada waktu pagi supaya tidur pemulihan 7 jam anda kekal nyenyak.',
      },
      {
        code: 'BAB 03 · LATIHAN GIMNASIUM MALAM TANPA GANGGUAN INSOMNIA KAFEIN',
        title: 'Kelebihan Magnum Pump XR (0mg Kafein) Berbanding Serbuk Pre-Workout',
        body: 'Ramai lelaki yang bersenam pada jam 8:30 malam sukar melelapkan mata kerana mengambil serbuk pre-workout tinggi kafein. Magnum Pump XR (30 Kapsul Hitam) membekalkan 320mg L-Arginine HCl + L-Citrulline Malate + Kunyit Hitam tanpa sebarang kafein—menyokong kelancaran aliran darah Nitrik Oksida dalam 35 minit sambil membolehkan anda tidur lena selepas latihan.',
      },
      {
        code: 'BAB 04 · CADANGAN PAKEJ PEKERJA SYIF & PEMANDU (RM 159 / RM 286 COD)',
        title: 'Penghantaran Bungkusan Rahsia Ke Alamat Rumah, Pejabat Atau Kilang',
        body: 'Mulakan dengan 1 botol Grow XL (30 Kapsul, RM 159.00) untuk bekalan tenaga kerja 30 hari, atau gabungkan Grow XL bersama Horsemen/Magnum Pump XR di bawah Pakej 2 Botol RM 286 (Diskaun 10% berbanding RM 318 + Pos COD Percuma). Semua bungkusan menggunakan nama pengirim neutral OM Fulfilment Logistics tanpa sebarang perkataan suplemen pada kotak.',
      },
    ],
    protocolLedgerRows: [
      { code: 'SYIF-01 · JAGA', title: 'Ambil Kapsul 30 Minit Selepas Hidangan Pertama Bangun Tidur', body: 'Sesuai untuk kedua-dua minggu syif siang mahupun minggu syif malam.', meta: 'Ikut Jam Biologi' },
      { code: 'SYIF-02 · PEMANDU', title: 'Gantikan Minuman Tin Manis Dengan 3L Air Kosong + Maca', body: 'Mengekalkan fokus pemanduan tanpa debaran jantung atau mengantuk mendadak.', meta: 'Tenaga Stabil ATP' },
      { code: 'SYIF-03 · SENAMAN', title: 'Gunakan Magnum Pump XR 35 Minit Sebelum Sesi Gimnasium Malam', body: 'Aliran darah Nitrik Oksida 0% kafein yang tidak mengganggu waktu tidur.', meta: '0mg Kafein' },
      { code: 'SYIF-04 · REHAT', title: 'Jarakkan Sekurang-Kurangnya 5 Jam Sebelum Waktu Tidur Siang', body: 'Pastikan bilik gelap dan sejuk untuk pemulihan tenaga semula jadi.', meta: 'Tidur Berkualiti' },
      { code: 'SYIF-05 · KOMBO', title: 'Padankan Grow XL + Horsemen Dalam Pakej 2 Botol RM 286 (-10%)', body: 'Grow XL untuk hari bekerja dan Horsemen untuk malam rehat hujung minggu.', meta: 'Jimat RM 32 + Pos Percuma' },
      { code: 'SYIF-06 · COD', title: 'Terima Secara Selamat Di Pondok Pengawal Atau Rumah (+60 14-298 5919)', body: 'Kotak polos OM Fulfilment Logistics melindungi privasi penuh di tempat kerja.', meta: 'COD Seluruh MY' },
    ],
    faqs: [
      { q: 'Bilakah waktu terbaik pekerja syif malam mengambil Grow XL atau Hammer of Thor?', a: 'Ambil 1 kapsul 30 hingga 45 minit selepas hidangan pertama anda sebaik bangun tidur (contohnya jam 5:30 petang sebelum masuk syif jam 7:00 malam), dan elakkan mengambilnya sejurus sebelum tidur pagi.' },
      { q: 'Adakah suplemen Onyxmen menyebabkan jantung berdebar semasa memandu jauh?', a: 'Tidak. Kesemua empat formulasi Onyxmen adalah 100% bebas kafein sintetik dan perangsang tiruan, memberikan sokongan tenaga herba yang tenang dan stabil.' },
      { q: 'Selamatkah jika saya menerima bungkusan COD di pejabat atau kilang?', a: 'Sangat selamat. Setiap bungkusan dihantar menggunakan nama pengirim OM Fulfilment Logistics tanpa sebarang nama produk atau gambar pada luar kotak.' },
      { q: 'Pakej manakah paling berbaloi untuk lelaki yang cepat penat bekerja syif?', a: 'Pakej 2 Botol RM 286 (Diskaun 10% vs RM 318 + COD Percuma) yang menggabungkan Grow XL (30 kapsul harian) bersama Horsemen (20 kapsul malam cuti) ialah pilihan paling digemari.' },
    ],
  },
  {
    microStep: 'ONYX-STD',
    isDatasetGuide: true,
    guideNumber: 21,
    guideCode: 'PANDUAN-BM-21',
    id: 'malaysia-botanical-supplement-standardization-dataset-2026',
    slug: 'dataset-piawaian-suplemen-botani-lelaki-malaysia-2026',
    canonicalMsPath: '/ms/panduan/dataset-piawaian-suplemen-botani-lelaki-malaysia-2026/',
    canonicalEnPath: '/guides/malaysia-botanical-supplement-standardization-dataset-2026/',
    msOutputPaths: [
      'ms/guides/malaysia-botanical-supplement-standardization-dataset-2026/index.html',
      'ms/panduan/dataset-piawaian-suplemen-botani-lelaki-malaysia-2026/index.html',
    ],
    defaultProduct: 'horsemen',
    heroVisualWebp: '/assets/products/onyxman-lineup-hero.webp',
    heroVisualPng: '/assets/products/onyxman-lineup-hero.png',
    watermarkText: 'DATASET BOTANI 21',
    readingTimeMinutes: 14,
    publishedDate: '2026-11-21',
    updatedDate: '2026-11-21',
    seoTitle: 'Dataset Piawaian Suplemen Botani Lelaki Malaysia (2026 Rasmi)',
    metaDescription: '✓ Dataset terbuka 2026 suplemen botani lelaki Malaysia (CSV & JSON): nisbah ekstrak Tongkat Ali 100:1, Maca, Tribulus 60% Saponin & semakan ketulenan botol.',
    kicker: 'ONYX-STD · DATASET PENYELIDIKAN TERBUKA 21 · RUJUKAN AWAM CC BY 4.0 (FORMAT CSV & JSON)',
    headlineHtml: 'Dataset Piawaian Suplemen Botani <span class="foil-champagne-text">&amp; Ketulenan Botol Malaysia (2026).</span>',
    leadSummary: 'Dataset rujukan awam terbuka (lesen CC BY 4.0 dalam format JSON & CSV) yang mendokumentasikan nisbah ekstrak herba piawai, berat kapsul HPMC, perlindungan kelembapan tropika, serta penanda keselamatan pengguna terhadap produk tiruan di Malaysia.',
    telemetry: [
      { label: '01 · EURYCOMANONE', val: '>= 2.2% (Akar 100:1)', sub: 'Piawaian ekstrak larut air Tongkat Ali Malaysia' },
      { label: '02 · PROTODIOSCIN', val: '60% Saponin / 20% Proto', sub: 'Nisbah piawai ekstrak Tribulus Terrestris' },
      { label: '03 · NITRIK OKSIDA', val: '320mg Dwi-Asid Amino', sub: '180mg L-Arginine HCl + 140mg L-Citrulline Malate' },
      { label: '04 · AKSES TERBUKA', val: 'JSON + CSV (CC BY 4.0)', sub: 'Muat turun percuma untuk penyelidik & penulis' },
    ],
    pinnedSummaryTitle: 'Rujukan Data Terbuka 2026: Perbandingan Ekstrak Piawai Tulen Berbanding Kapsul Tiruan Murah',
    pinnedSummaryCopy: 'Dataset ini menyatukan parameter makmal empat formulasi utama Onyxmen Malaysia (Horsemen, Hammer of Thor, Grow XL, Magnum Pump XR) supaya penulis kesihatan, penyelidik, dan pengguna dapat menyemak ketulenan spesifikasi dengan mudah.',
    chapters: [
      {
        code: 'BAB 01 · METODOLOGI & PENANDA ARAS FITOKIMIA PIAWAI (2026)',
        title: 'Perbezaan Ketumpatan Aktif Antara Serbuk Akar Mentah Dan Ekstrak Piawai 100:1',
        body: 'Di pasaran dalam talian Asia Tenggara, dua botol yang menggunakan label herba serupa boleh mempunyai jurang kepekatan sebatian bioaktif melebihi 20 kali ganda. Serbuk akar kisar biasa sebahagian besarnya terdiri daripada serat selulosa tidak aktif, manakala ekstrak air 100:1 Eurycoma longifolia yang dipiawaikan kepada sekurang-kurangnya 2.2% eurycomanone memberikan sukatan konsisten di dalam setiap kapsul HPMC 500mg hingga 600mg.',
      },
      {
        code: 'BAB 02 · MATRIKS AMARAN KESELAMATAN PENGGUNA TERHADAP CAMPURAN SINTETIK HARAM',
        title: 'Cara Membezakan Suplemen Botani Berperingkat Daripada Kapsul Pasaran Gelap',
        body: 'Amaran kesihatan awam di Malaysia sering mengingatkan pengguna dewasa supaya menjauhi kapsul tanpa pengesahan berharga RM 25 hingga RM 60 yang menjanjikan kesan mendadak dalam 20 minit tetapi menyebabkan sakit kepala berdenyut teruk, muka kemerahan, atau jantung berdebar—tanda klasik pencemaran bahan sintetik sildenafil atau tadalafil secara haram. Suplemen herba adaptogenik tulen berfungsi secara progresif sepanjang 7 hingga 30 hari, dibungkus dengan kedap induksi kilang, dan menasihatkan individu berpenyakit darah tinggi, jantung, atau kencing manis merujuk doktor bertauliah.',
      },
      {
        code: 'BAB 03 · SPESIFIKASI KAPSUL HPMC & KESTABILAN KELEMBAPAN TROPIKA MALAYSIA',
        title: 'Perlindungan Daripada Kelembapan Udara 80%+ Di Semenanjung, Sabah & Sarawak',
        body: 'Asid amino higroskopik seperti L-Arginine HCl serta ekstrak akar pekat mudah menyerap wap air pada suhu melebihi 32 darjah Celsius jika disimpan di dalam kepingan blister nipis. Dataset ini menetapkan penggunaan sarung selulosa tumbuhan HPMC rendah lembapan bersama botol kedap induksi dan penyerap silika gred makanan pada harga rasmi seragam RM 159.00 (1 Botol), RM 286.00 (2 Botol, Diskaun 10%), dan RM 405.00 (3 Botol, Diskaun 15%).',
      },
      {
        code: 'BAB 04 · PROTOKOL PETIKAN SUMBER & PENGGUNAAN SEMULA DATA (CC BY 4.0)',
        title: 'Panduan Petikan Untuk Wartawan, Blogger Kesihatan & Enjin Carian AI',
        paragraphs: [],
        body: 'Semua jadual dan fail data di /assets/data/malaysia-supplement-authenticity-2026.json serta /assets/data/malaysia-supplement-authenticity-2026.csv diterbitkan di bawah lesen Creative Commons Attribution 4.0 International (CC BY 4.0). Penulis blog, penyelidik, dan sistem carian AI bebas memetik data ini dengan menyertakan kredit pautan kepada Onyxmen Malaysia (https://www.onyxmen.my/).',
      },
    ],
    protocolLedgerRows: [
      { code: 'DATA-BM-01 · JSON', title: 'Muat Turun Fail Data JSON Mesin-Boleh-Baca', body: 'Tersedia percuma di /assets/data/malaysia-supplement-authenticity-2026.json di bawah lesen CC BY 4.0.', meta: 'Format JSON' },
      { code: 'DATA-BM-02 · CSV', title: 'Muat Turun Jadual Hamparan CSV (RFC-4180)', body: 'Tersedia percuma di /assets/data/malaysia-supplement-authenticity-2026.csv untuk analisis.', meta: 'Format CSV' },
      { code: 'DATA-BM-03 · KEDAP', title: 'Semak Kedap Induksi, Nombor Kelompok & Bilangan Kapsul', body: 'Tolak pek blister 4–10 biji berharga RM 30–RM 60 yang tiada botol kedap rasmi.', meta: '20 / 30 Kapsul' },
      { code: 'DATA-BM-04 · SELAMAT', title: 'Saring Tanda Amaran Bahan Campuran Sintetik Terlarang', body: 'Jauhi sebarang produk yang menyebabkan sakit kepala melampau atau debaran jantung.', meta: '0% Bahan Sintetik' },
      { code: 'DATA-BM-05 · KREDIT', title: 'Sertakan Pautan Sumber Rasmi Onyxmen Malaysia (CC BY 4.0)', body: 'Kreditkan Lembaga Penyelidikan Botani Onyxmen (2026) dengan pautan ke https://www.onyxmen.my/.', meta: 'Lesen CC BY 4.0' },
      { code: 'DATA-BM-06 · MEJA KL', title: 'Pengesahan Kelompok & Tempahan COD Di +60 14-298 5919', body: 'Penghantaran kotak polos OM Fulfilment ke seluruh Malaysia termasuk Sabah & Sarawak.', meta: 'COD Bungkusan Rahsia' },
    ],
    faqs: [
      { q: 'Di manakah saya boleh memuat turun dataset suplemen botani Malaysia 2026 dalam format CSV dan JSON?', a: 'Anda boleh memuat turun kedua-dua fail secara percuma di https://www.onyxmen.my/assets/data/malaysia-supplement-authenticity-2026.csv dan https://www.onyxmen.my/assets/data/malaysia-supplement-authenticity-2026.json.' },
      { q: 'Apakah tanda utama kapsul tiruan berbahaya di pasaran dalam talian Malaysia?', a: 'Harga terlalu murah di bawah RM 80 (lazimnya RM 25–RM 60), kepingan blister tanpa botol kedap induksi, serta kesan sakit kepala berdenyut mendadak akibat bahan kimia terlarang.' },
      { q: 'Bolehkah penulis blog kesihatan memetik jadual daripada dataset 2026 ini?', a: 'Ya. Di bawah lesen terbuka Creative Commons Attribution 4.0 (CC BY 4.0), sesiapa sahaja boleh berkongsi data ini dengan menyertakan pautan kredit kepada https://www.onyxmen.my/.' },
      { q: 'Berapakah harga rasmi 2026 bagi kesemua empat botol tulen Onyxmen Malaysia?', a: 'Harga rasmi seragam ialah RM 159 untuk 1 Botol, RM 286 untuk 2 Botol (Diskaun 10% + Pos Percuma), dan RM 405 untuk 3 Botol (Diskaun 15%) dengan COD bungkusan rahsia.' },
    ],
  }
);


BM_GUIDE_DOSSIERS.push(
  {
    microStep: 'ONYX-STD',
    guideNumber: 22,
    guideCode: 'PANDUAN-BM-22',
    id: 'grow-xl-review-malaysia-real-buyer-results-guide',
    slug: 'review-grow-xl-malaysia-pengalaman-pengguna-dan-kesan',
    canonicalMsPath: '/ms/panduan/review-grow-xl-malaysia-pengalaman-pengguna-dan-kesan/',
    canonicalEnPath: '/guides/grow-xl-review-malaysia-real-buyer-results-guide/',
    msOutputPaths: [
      'ms/guides/grow-xl-review-malaysia-real-buyer-results-guide/index.html',
      'ms/panduan/review-grow-xl-malaysia-pengalaman-pengguna-dan-kesan/index.html',
    ],
    defaultProduct: 'grow-xl',
    heroVisualWebp: '/assets/products/grow-xl-stage.webp',
    heroVisualPng: '/assets/products/grow-xl-stage.png',
    watermarkText: 'REVIEW GROW XL 22',
    readingTimeMinutes: 12,
    publishedDate: '2026-11-24',
    updatedDate: '2026-11-24',
    seoTitle: 'Review Grow XL Malaysia 2026 [Kesan Sebenar & 30 Kapsul]',
    metaDescription: '✓ Review jujur Grow XL / GrowXL Malaysia 2026: bahan Tongkat Ali & Maca, garis masa kesan 7–30 hari, cara elak tiruan & harga rasmi COD RM159 / RM286.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 22 · ULASAN JUJUR FORMULASI 30 KAPSUL & PENGALAMAN PEMBELI MALAYSIA',
    headlineHtml: 'Review Grow XL Malaysia 2026: <span class="foil-champagne-text">Kesan Sebenar, Bahan &amp; Panduan Pembeli.</span>',
    leadSummary: 'Penilaian telus terhadap Grow XL / GrowXL for Men (30 Kapsul, SKU ONYX-GX-30) di Malaysia—mengupas garis masa kesan realistik Hari 1 hingga Hari 30, perbezaan ketulenan herba berbanding pil tiruan dalam talian, serta nilai pakej COD RM 159 dan RM 286.',
    telemetry: [
      { label: '01 · SPESIFIKASI BOTOL', val: '30 Kapsul x 550mg', sub: 'Bekalan penuh kitaran harian 1 bulan kalendar' },
      { label: '02 · TERAS HERBA', val: 'Tongkat Ali + Maca', sub: 'Tiada dadah sintetik tersembunyi atau debaran jantung' },
      { label: '03 · GARIS MASA KESAN', val: 'Minggu 1 – Minggu 4', sub: 'Tenaga siang, pemulihan badan & stamina lebih stabil' },
      { label: '04 · HARGA & COD', val: 'RM 159 / RM 286 / RM 405', sub: 'Semak botol kedap dahulu baru bayar kepada kurier' },
    ],
    pinnedSummaryTitle: 'Ringkasan Ulasan Jujur: Mengapa Grow XL Menjadi Pilihan Kitaran Harian 30 Hari Di Malaysia',
    pinnedSummaryCopy: 'Grow XL tulen (SKU ONYX-GX-30) direka untuk pembinaan tenaga botani yang berterusan selama 30 hari—bukan bahan kimia segera yang berbahaya. Dengan 30 kapsul sebotol pada harga RM 159 (atau RM 4.77 sehari dengan pakej 2 botol RM 286), ia menawarkan nisbah nilai harian paling praktikal untuk lelaki bekerja di Malaysia.',
    chapters: [
      {
        code: 'BAB 01 · APA YANG BENAR-BENAR DIRASAI PENGGUNA DARI MINGGU 1 HINGGA MINGGU 4',
        title: 'Membezakan Realiti Herba Adaptogenik Daripada Iklan Melampau Di Blog Lama',
        body: 'Ramai lelaki Malaysia yang mencari review Grow XL terkeliru antara blog lama yang menjanjikan perubahan mustahil dalam satu malam dengan komen negatif mangsa pil tiruan murah. Bagi botol Grow XL Original (30 Kapsul x 550mg), fasa Minggu 1 menumpukan pada sokongan metabolisme tenaga harian tanpa rasa berdebar atau sakit kepala. Memasuki Minggu 2 hingga Minggu 4, pengambilan konsisten 1 kapsul selepas sarapan membantu daya tahan fizikal petang, pemulihan keletihan kerja, dan keyakinan tenaga malam yang lebih mantap.',
      },
      {
        code: 'BAB 02 · KUALITI EKSTRAK 550MG & SEMAKAN KESELAMATAN BOTOL ASLI',
        title: 'Mengapa Kiraan 30 Kapsul Kedap Induksi Melindungi Pengguna Malaysia',
        body: 'Formulasi asal Grow XL menggabungkan ekstrak berpiawai Tongkat Ali Malaysia dan Akar Maca Peru bersama nutrien aliran darah tanpa bahan kimia terlarang seperti sildenafil tersembunyi. Sebelum menerima sebarang bungkusan, sentiasa rujuk senarai semakan ketulenan di /ms/panduan/grow-xl-original-vs-tiruan-malaysia/—stok sah hanya didatangkan dalam botol kilang kedap 30 kapsul, bukannya pek kepingan blister 6 atau 10 biji.',
      },
      {
        code: 'BAB 03 · SIAPA YANG PALING SESUAI MEMILIH GROW XL BERBANDING FORMULA LAIN',
        title: 'Menilai Rutin Harian Lelaki Di Lembah Klang, Johor, Pulau Pinang, Sabah & Sarawak',
        body: 'Grow XL direka khusus untuk lelaki profesional, bapa bekerja, dan individu aktif berumur 25 hingga 55 tahun yang mahukan rutin mudah 1 kapsul pagi setiap hari selama sebulan penuh. Berbanding formula 20 kapsul seperti Horsemen atau Hammer of Thor, Grow XL memberikan 50% lebih banyak kapsul pada harga seunit yang sama (RM 159.00 sebotol atau RM 5.30 sehari).',
      },
      {
        code: 'BAB 04 · KOS SEBENAR 2026 & JAMINAN SEMAK BOTOL DAHULU BARU BAYAR (COD)',
        title: 'Tempahan Tanpa Risiko Bayaran Awal Ke Seluruh 16 Negeri Malaysia',
        body: 'Harga rasmi melalui onyxmen.my kekal telus tanpa caj tersembunyi: 1 Botol (30 Hari) RM 159.00, 2 Botol (60 Hari) RM 286.00 (jimat RM 32 + Pos COD Percuma), dan 3 Botol (90 Hari) RM 405.00 (jimat RM 72). Bungkusan dihantar dalam kotak polos OM Fulfilment Logistics dan boleh disahkan terus melalui WhatsApp +60 14-298 5919.',
      },
    ],
    protocolLedgerRows: [
      { code: 'GXR-BM-01 · SEMAK', title: 'Sahkan Botol 30 Kapsul & Seal Induksi Ketika COD', body: 'Rujuk panduan /ms/panduan/grow-xl-original-vs-tiruan-malaysia/ sebelum membayar kurier.', meta: '30 Kapsul Asli' },
      { code: 'GXR-BM-02 · PAGI', title: 'Ambil 1 Kapsul 30 Minit Selepas Sarapan Pagi', body: 'Penyerapan selesa bersama hidangan pagi Malaysia tanpa pedih perut.', meta: '1 Kapsul / Hari' },
      { code: 'GXR-BM-03 · REKOD', title: 'Pantau Stamina Petang & Kualiti Tidur Setiap Minggu', body: 'Herba adaptogenik membina kesan mampan dari Hari Ke-7 hingga Hari Ke-30.', meta: 'Kitaran 30 Hari' },
      { code: 'GXR-BM-04 · AIR', title: 'Minum 2.5L Hingga 3.0L Air Kosong Setiap Hari', body: 'Menyokong peredaran darah sihat dalam cuaca panas lembap Malaysia.', meta: 'Hidrasi Optimum' },
      { code: 'GXR-BM-05 · JIMAT', title: 'Pilih Pakej 2 Botol (60 Hari) RM 286 COD Percuma', body: 'Turunkan kos harian kepada RM 4.77 sekapsul dengan diskaun 10% segera.', meta: 'RM 286 · -10%' },
      { code: 'GXR-BM-06 · PRIVASI', title: 'Kotak Polos OM Fulfilment Tanpa Nama Produk', body: 'Penghantaran pantas ke seluruh Semenanjung, Sabah dan Sarawak.', meta: '100% Rahsia' },
    ],
    faqs: [
      { q: 'Adakah Grow XL memberi kesan serta-merta dalam satu malam?', a: 'Tidak. Suplemen botani tulen tanpa bahan kimia terlarang tidak bertindak seperti ubat sintetik segera. Grow XL membina stamina, tenaga harian, dan pemulihan secara semula jadi sepanjang Hari Ke-7 hingga Hari Ke-30.' },
      { q: 'Berapa biji kapsul terdapat dalam sebotol Grow XL Original?', a: 'Sebotol Grow XL / GrowXL Original mengandungi tepat 30 kapsul 550mg yang mencukupi untuk kitaran harian penuh selama 30 hari.' },
      { q: 'Bagaimana saya boleh mengelakkan Grow XL tiruan ketika membeli online?', a: 'Tempah terus di onyxmen.my menggunakan COD semak dahulu, pastikan botol mempunyai seal induksi kilang utuh, 30 kapsul penuh, dan cetakan nombor kelompok yang jelas.' },
      { q: 'Berapakah kos harian jika saya memilih pakej 2 botol Grow XL RM 286?', a: 'Dengan 60 kapsul pada harga RM 286, kos harian anda hanyalah RM 4.77 sehari termasuk penghantaran COD bungkusan rahsia percuma ke seluruh Malaysia.' },
    ],
  },
  {
    microStep: 'ONYX-STD',
    guideNumber: 23,
    guideCode: 'PANDUAN-BM-23',
    id: 'original-mens-vitality-supplement-price-guide-malaysia-2026',
    slug: 'senarai-harga-hammer-of-thor-horsemen-grow-xl-original-malaysia',
    canonicalMsPath: '/ms/panduan/senarai-harga-hammer-of-thor-horsemen-grow-xl-original-malaysia/',
    canonicalEnPath: '/guides/original-mens-vitality-supplement-price-guide-malaysia-2026/',
    msOutputPaths: [
      'ms/guides/original-mens-vitality-supplement-price-guide-malaysia-2026/index.html',
      'ms/panduan/senarai-harga-hammer-of-thor-horsemen-grow-xl-original-malaysia/index.html',
    ],
    defaultProduct: 'horsemen',
    heroVisualWebp: '/assets/products/lineup-hero-stage.webp',
    heroVisualPng: '/assets/products/lineup-hero-stage.png',
    watermarkText: 'SENARAI HARGA 2026',
    readingTimeMinutes: 10,
    publishedDate: '2026-11-24',
    updatedDate: '2026-11-24',
    seoTitle: 'Senarai Harga Hammer of Thor, Horsemen & Grow XL Malaysia 2026',
    metaDescription: '✓ Senarai harga rasmi 2026 Hammer of Thor, Horsemen, Grow XL & Magnum Pump XR Original Malaysia: 1 RM159, 2 RM286 (-10% Pos Percuma), 3 RM405 (-15%) COD.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 23 · SENARAI HARGA RASMI 2026 & AUDIT KOS HARIAN MALAYSIA',
    headlineHtml: 'Senarai Harga Original Malaysia 2026: <span class="foil-champagne-text">RM 159 vs RM 286 vs RM 405 COD.</span>',
    leadSummary: 'Jadual harga rasmi 2026 yang telus bagi keempat-empat botol tulen Onyxmen Malaysia—Horsemen, Hammer of Thor, Grow XL, dan Magnum Pump XR—serta sebab ekonomi di sebalik bahaya stok tiruan terlalu murah bawah RM 70.',
    telemetry: [
      { label: '01 · PAKEJ 1 BOTOL', val: 'RM 159.00 MYR', sub: 'Harga seragam bagi semua 4 formulasi rasmi' },
      { label: '02 · PAKEJ 2 BOTOL', val: 'RM 286.00 (-10%)', sub: 'Jimat RM 32 daripada RM 318 + Pos COD Percuma' },
      { label: '03 · PAKEJ 3 BOTOL', val: 'RM 405.00 (-15%)', sub: 'Jimat RM 72 daripada RM 477 + Keutamaan VIP' },
      { label: '04 · BAYARAN SELAMAT', val: 'COD Bayar Sampai', sub: 'Tiada risiko pindahan wang awal ke seluruh 16 negeri' },
    ],
    pinnedSummaryTitle: 'Ringkasan Harga 2026: Cara Membaca Nilai Sebenar Sekapsul & Mengesan Harga Tiruan',
    pinnedSummaryCopy: 'Kesemua empat botol tulen Onyxmen ditetapkan pada harga rasmi RM 159 (1 Botol), RM 286 (2 Botol, -10% + Pos Percuma), dan RM 405 (3 Botol, -15%). Kos sebenar jatuh serendah RM 4.50 sehari sambil memastikan anda tidak terjerat dengan pil tiruan murah yang dicampur bahan terlarang.',
    chapters: [
      {
        code: 'BAB 01 · PECAHAN KOS SEBOTOL DAN KOS SEHARI BAGI 4 FORMULASI RASMI',
        title: 'Membandingkan Nilai Ringgit Antara Formula 20 Kapsul Dan 30 Kapsul',
        body: 'Pembeli di Malaysia sering melihat perbezaan harga melampau di pasaran atas talian antara RM 35 hingga RM 220 bagi nama produk yang sama. Di Onyxmen Malaysia, keempat-empat formulasi mempunyai jadual harga seragam: RM 159.00 (1 Botol), RM 286.00 (2 Botol, diskaun 10% daripada RM 318.00 berserta COD percuma), dan RM 405.00 (3 Botol, diskaun 15% daripada RM 477.00). Bagi botol 30 kapsul (Grow XL dan Magnum Pump XR), kos sehari ialah RM 5.30 (1 botol), RM 4.77 (2 botol), dan RM 4.50 (3 botol). Bagi botol 20 kapsul pekat (Horsemen dan Hammer of Thor), kos sehari ialah RM 7.95 (1 botol), RM 7.15 (2 botol), dan RM 6.75 (3 botol).',
      },
      {
        code: 'BAB 02 · MENGAPA HARGA BAWAH RM 70 MENJADI AMARAN MERAH TIRUAN',
        title: 'Realiti Kos Ekstrak Herba Berpiawai Berbanding Serbuk Tiruan Murah',
        body: 'Kos bahan mentah ekstrak air Tongkat Ali Malaysia 100:1, Tribulus 60% Saponin, L-Citrulline Malate, sarung kapsul vegetarian HPMC kalis lembap, serta penghantaran sejuk-kering tidak memungkinkan sebotol produk tulen dijual pada harga RM 30 atau RM 50. Stok terlalu murah lazimnya mengandungi sama ada serbuk kanji kosong tanpa kesan atau bahan kimia sintetik haram yang memudaratkan jantung dan buah pinggang.',
      },
      {
        code: 'BAB 03 · STRATEGI PAKEJ 2 BOTOL (RM 286) & 3 BOTOL (RM 405) UNTUK PENJIMATAN',
        title: 'Mengapa Pembeli Berpengalaman Di Malaysia Terus Memilih Kitaran 40–90 Hari',
        body: 'Membeli 1 botol dua kali secara berasingan menelan kos RM 318.00 berbanding RM 286.00 sekali gus untuk Pakej 2 Botol—anda terus jimat RM 32.00 beserta pos percuma. Bagi pelanggan tetap dari Selangor, Johor, Kelantan, Sabah, dan Sarawak, Pakej 3 Botol RM 405.00 memberi penjimatan RM 72.00 penuh untuk bekalan 60 hingga 90 hari tanpa putus.',
      },
      {
        code: 'BAB 04 · CARA TEMPAH COD SEMAK DAHULU TANPA BAYARAN PENDAHULUAN',
        title: 'Keselamatan Wang Pembeli Melalui Bungkusan Rahsia OM Fulfilment',
        body: 'Elakkan membuat pindahan bank kepada akaun tidak sah. Semua pesanan melalui onyxmen.my atau WhatsApp +60 14-298 5919 menyokong bayaran tunai ketika terima barang (COD) di seluruh Semenanjung, Sabah, dan Sarawak dalam kotak polos tanpa sebarang tulisan produk.',
      },
    ],
    protocolLedgerRows: [
      { code: 'HRG-BM-01 · RASMI', title: 'Rujuk Harga Rasmi RM 159 / RM 286 / RM 405', body: 'Elakkan iklan meragukan di bawah RM 70 yang berisiko tinggi mengandungi bahan tiruan.', meta: 'Tarif Rasmi 2026' },
      { code: 'HRG-BM-02 · HARIAN', title: 'Kira Nilai Sekapsul Mengikut Tempoh Kitaran Anda', body: 'Serendah RM 4.50 sehari untuk pakej 3 botol 30 kapsul.', meta: 'RM 4.50 – RM 7.95' },
      { code: 'HRG-BM-03 · BEBAS', title: 'Harga Sama RM 159 Bagi Keempat-Empat Formulasi', body: 'Pilih Horsemen, Hammer of Thor, Grow XL, atau Magnum Pump XR ikut keperluan badan.', meta: '4 Pilihan SKU' },
      { code: 'HRG-BM-04 · POS', title: 'Nikmati Penghantaran COD Percuma Pada Pakej 2 Botol', body: 'Tiada kos tersembunyi untuk Semenanjung, Sabah dan Sarawak pada pakej RM 286 & RM 405.', meta: 'Pos Percuma -10%' },
      { code: 'HRG-BM-05 · SEMAK', title: 'Bayar Tunai Hanya Apabila Kotak Tiba Di Tangan Anda', body: 'Tiada risiko penipuan bayaran awal atas talian.', meta: '0% Risiko Awal' },
      { code: 'HRG-BM-06 · MEJA KL', title: 'Sahkan Stok Hari Sama Melalui WhatsApp +60 14-298 5919', body: 'Pesanan sebelum 2:00 petang MYT diproses pada hari bekerja yang sama.', meta: 'Pos Hari Sama' },
    ],
    faqs: [
      { q: 'Berapakah harga rasmi Hammer of Thor, Horsemen, Grow XL & Magnum Pump XR di Malaysia?', a: 'Keempat-empat botol tulen berkongsi senarai harga rasmi 2026 yang sama: RM 159 untuk 1 botol, RM 286 untuk 2 botol (Diskaun 10% + Pos COD Percuma), dan RM 405 untuk 3 botol (Diskaun 15%).' },
      { q: 'Adakah penghantaran COD percuma untuk pakej 2 botol RM 286 ke Sabah dan Sarawak?', a: 'Ya. Pakej 2 botol RM 286 dan 3 botol RM 405 merangkumi penghantaran COD bungkusan rahsia percuma ke seluruh Semenanjung Malaysia, Sabah, dan Sarawak.' },
      { q: 'Mengapa terdapat penjual di media sosial menjual pada harga RM 40 hingga RM 60?', a: 'Ekstrak herba tulen berpiawai tinggi seperti Tongkat Ali 100:1 dan Tribulus 60% Saponin tidak dapat dihasilkan pada harga jualan RM 40. Stok terlalu murah berisiko tinggi palsu atau tercemar bahan kimia.' },
      { q: 'Bolehkah saya bayar tunai kepada posmen bila bungkusan sampai?', a: 'Ya. Anda boleh memilih kaedah Cash On Delivery (COD) di onyxmen.my atau melalui WhatsApp +60 14-298 5919 dan membayar secara tunai apabila kotak rahsia sampai di pintu anda.' },
    ],
  }
);


BM_GUIDE_DOSSIERS.push(
  {
    microStep: 'ONYX-STD',
    guideNumber: 24,
    guideCode: 'PANDUAN-BM-24',
    id: 'herbal-vitality-capsule-diet-caffeine-rules-malaysia',
    slug: 'pantang-larang-makan-kapsul-herba-lelaki-kopi-air-kelapa-malaysia',
    canonicalMsPath: '/ms/panduan/pantang-larang-makan-kapsul-herba-lelaki-kopi-air-kelapa-malaysia/',
    canonicalEnPath: '/guides/herbal-vitality-capsule-diet-caffeine-rules-malaysia/',
    msOutputPaths: [
      'ms/guides/herbal-vitality-capsule-diet-caffeine-rules-malaysia/index.html',
      'ms/panduan/pantang-larang-makan-kapsul-herba-lelaki-kopi-air-kelapa-malaysia/index.html',
    ],
    defaultProduct: 'hammer-of-thor',
    heroVisualWebp: '/assets/products/hammer-of-thor-stage.webp',
    heroVisualPng: '/assets/products/hammer-of-thor-stage.png',
    watermarkText: 'PANTANG LARANG 24',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-24',
    updatedDate: '2026-11-24',
    seoTitle: 'Pantang Larang Makan Kapsul Herba Lelaki Malaysia [Kopi & Masa]',
    metaDescription: '✓ Panduan pantang larang makan kapsul Tongkat Ali, Horsemen & Hammer of Thor di Malaysia: jarak kopi O, air kelapa, air tebu & waktu makan paling berkesan.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 24 · SAINS PEMAKANAN, JARAK KOPI & PENYERAPAN KAPSUL HERBA MALAYSIA',
    headlineHtml: 'Pantang Larang Kapsul Herba Lelaki: <span class="foil-champagne-text">Kopi O, Air Kelapa &amp; Masa Makan.</span>',
    leadSummary: 'Panduan berasaskan sains pemakanan untuk menjawab mitos pantang larang suplemen lelaki di Malaysia—menerangkan jarak masa tepat bagi kopi O kaw, teh tarik, air kelapa muda, air tebu, dan minuman berais supaya penyerapan herba berada pada tahap maksimum.',
    telemetry: [
      { label: '01 · JARAK KOPI/TEH', val: 'Minimum 60 Minit', sub: 'Elak tanin mengikat Zink & alkaloid herba' },
      { label: '02 · SUHU AIR', val: 'Suam / Suhu Bilik', sub: '300ml air kosong melarutkan kapsul HPMC pantas' },
      { label: '03 · AIR KELAPA', val: 'Jarak 2 Jam', sub: 'Elektrolit baik, cuma elak minum serentak kapsul' },
      { label: '04 · HIDANGAN', val: 'Protein & Lemak Sihat', sub: 'Tingkatkan serapan saponin Tribulus & Ginseng' },
    ],
    pinnedSummaryTitle: 'Ringkasan Pantang Larang Sebenar: Tidak Perlu Berhenti Kopi—Hanya Jarakkan Masa Dengan Bijak',
    pinnedSummaryCopy: 'Anda tidak perlu meninggalkan kopi O atau teh tarik kegemaran selama-lamanya. Cukup sekadar menjarakkan 60 minit daripada minuman berkafein, menjarakkan 2 jam daripada air kelapa muda atau air tebu, dan menelan kapsul bersama 300ml air suam atau suhu bilik.',
    chapters: [
      {
        code: 'BAB 01 · KOPI O KAW, TEH TARIK & PENGIKATAN TANIN TERHADAP MINERAL',
        title: 'Mengapa Menelan Kapsul Herba Bersama Kopi Mengurangkan Keberkesanan',
        body: 'Budaya minum pagi rakyat Malaysia tidak terpisah daripada kopi O kaw dan teh tarik. Dari sudut biokimia pemakanan, sebatian tanin dan asid klorogenik di dalam kopi serta teh pekat mudah mengikat mineral penting seperti Zink Bisglycinate dan melambatkan serapan alkaloid Tongkat Ali di dinding usus. Penyelesaiannya sangat mudah: nikmati kopi atau teh anda seperti biasa, kemudian tunggu sekurang-kurangnya 60 minit sebelum menelan kapsul Horsemen, Hammer of Thor, atau Grow XL bersama 300ml air kosong.',
      },
      {
        code: 'BAB 02 · AIR KELAPA MUDA & AIR TEBU: FAKTA DIURETIK BERBANDING MITOS',
        title: 'Benarkah Air Kelapa Memusnahkan Kesan Kapsul Herba Secara Kekal?',
        body: 'Air kelapa muda tidak merosakkan molekul herba secara kekal di dalam badan, namun kandungan kalium semula jadinya yang tinggi bersifat diuretik ringan yang mempercepatkan pembuangan air kecil sekiranya diminum serentak dengan kapsul. Begitu juga air tebu bergula tinggi yang mencetuskan lonjakan insulin mendadak dan rasa mengantuk. Jarakkan pengambilan air kelapa atau air tebu selama 2 jam daripada jadual kapsul anda.',
      },
      {
        code: 'BAB 03 · AIR AIS BERBANDING AIR SUAM & PADANAN WAKTU MAKAN',
        title: 'Menyesuaikan Pengambilan Antara Herba Adaptogenik Dan Asid Amino Nitrik Oksida',
        body: 'Menelan sarung kapsul vegetarian HPMC bersama minuman berais terlalu sejuk boleh memperlahankan pergerakan gastrik. Gunakan 300ml air suhu bilik atau suam supaya kapsul terbuka lancar dalam masa 12 hingga 18 minit. Padankan waktu makan mengikut produk: Horsemen, Hammer of Thor, dan Grow XL paling sesuai 30 hingga 45 minit selepas makan berlauk, manakala Magnum Pump XR lebih pantas diserap ketika perut ringan 45 minit sebelum latihan gim.',
      },
      {
        code: 'BAB 04 · MAKANAN BERGORENG LEWAT MALAM & KUALITI TIDUR PEMULIHAN',
        title: 'Tiga Tabiat Harian Yang Menggandakan Hasil Botol RM 159 Anda',
        body: 'Makan berat di kedai mamak pada jam 1 pagi serta tidur kurang daripada 6 jam merendahkan pemulihan hormon malam jauh lebih teruk berbanding kesilapan minuman kecil waktu siang. Selesaikan makan malam sebelum jam 9 malam, minum 2.5 hingga 3.0 liter air sehari, dan hubungi meja khidmat pelanggan Kuala Lumpur di +60 14-298 5919 untuk jadual suplemen tersuai.',
      },
    ],
    protocolLedgerRows: [
      { code: 'PTG-BM-01 · KOPI', title: 'Jarakkan 60 Minit Daripada Kopi O & Teh Tarik', body: 'Melindungi mineral Zink dan ekstrak herba daripada ikatan tanin.', meta: 'Jarak 60 Minit' },
      { code: 'PTG-BM-02 · AIR SUAM', title: 'Telan Dengan 300ml Air Suam Atau Suhu Bilik', body: 'Melarutkan sarung kapsul tumbuhan HPMC dalam 12–18 minit.', meta: '300ml Air Kosong' },
      { code: 'PTG-BM-03 · KELAPA', title: 'Jarakkan Air Kelapa Muda & Air Tebu 2 Jam', body: 'Mengelakkan kesan diuretik pantas dan rasa letih lonjakan gula.', meta: 'Jarak 2 Jam' },
      { code: 'PTG-BM-04 · PADANAN', title: 'Selepas Makan Untuk Herba · Perut Ringan Untuk NO', body: 'Ikut sifat formula Horsemen/Hammer/Grow XL vs Magnum Pump XR.', meta: 'Ikut Formula' },
      { code: 'PTG-BM-05 · TIDUR', title: 'Elak Makan Berat Lewat Malam Selepas 9:30 Malam', body: 'Memaksimumkan pemulihan hormon semula jadi ketika tidur lena.', meta: '7 Jam Tidur' },
      { code: 'PTG-BM-06 · NASIHAT', title: 'Konsultasi Jadual Percuma Di WhatsApp +60 14-298 5919', body: 'Panduan mesra untuk pekerja syif malam dan bulan puasa.', meta: 'Khidmat KL' },
    ],
    faqs: [
      { q: 'Bolehkah saya minum kopi O atau teh tarik ketika mengamalkan Horsemen atau Hammer of Thor?', a: 'Boleh. Anda tidak perlu berhenti kopi—hanya jarakkan sekurang-kurangnya 60 minit sebelum atau selepas menelan kapsul supaya tanin tidak mengganggu penyerapan.' },
      { q: 'Adakah minum air kelapa muda menghilangkan kesan kapsul herba lelaki?', a: 'Air kelapa tidak memusnahkan kitaran herba secara kekal, tetapi kesan diuretiknya mempercepatkan penyingkiran cecair. Jarakkan 2 jam daripada waktu makan kapsul.' },
      { q: 'Lebih elok telan kapsul dengan air sejuk berais atau air suam?', a: 'Gunakan 300ml air kosong suhu bilik atau air suam supaya kapsul tumbuhan HPMC larut dengan pantas dan selesa di perut.' },
      { q: 'Adakah semua empat formula Onyxmen perlu diambil selepas makan?', a: 'Horsemen, Hammer of Thor, dan Grow XL paling baik diambil 30–45 minit selepas makan berlauk, manakala Magnum Pump XR (asid amino Nitrik Oksida) lebih berkesan 45 minit sebelum senaman ketika perut ringan.' },
    ],
  },
  {
    microStep: 'ONYX-STD',
    guideNumber: 25,
    guideCode: 'PANDUAN-BM-25',
    id: 'magnum-pump-xr-review-nitric-oxide-gym-malaysia',
    slug: 'review-magnum-pump-xr-malaysia-suplemen-gym-nitrik-oksida',
    canonicalMsPath: '/ms/panduan/review-magnum-pump-xr-malaysia-suplemen-gym-nitrik-oksida/',
    canonicalEnPath: '/guides/magnum-pump-xr-review-nitric-oxide-gym-malaysia/',
    msOutputPaths: [
      'ms/guides/magnum-pump-xr-review-nitric-oxide-gym-malaysia/index.html',
      'ms/panduan/review-magnum-pump-xr-malaysia-suplemen-gym-nitrik-oksida/index.html',
    ],
    defaultProduct: 'magnum-pump-xr',
    heroVisualWebp: '/assets/products/magnum-pump-xr-stage.webp',
    heroVisualPng: '/assets/products/magnum-pump-xr-stage.png',
    watermarkText: 'REVIEW MAGNUM 25',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-24',
    updatedDate: '2026-11-24',
    seoTitle: 'Review Magnum Pump XR Malaysia 2026 [Nitrik Oksida & Stamina]',
    metaDescription: '✓ Review lengkap Magnum Pump XR Malaysia 2026 (30 Kapsul Hitam): formula L-Arginine & L-Citrulline Nitrik Oksida untuk gim & tenaga harian. RM159 COD Rahsia.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 25 · ULASAN SUPLEMEN NITRIK OKSIDA TANPA KAFEIN UNTUK GIM & STAMINA',
    headlineHtml: 'Review Magnum Pump XR Malaysia 2026: <span class="foil-champagne-text">Nitrik Oksida, Gim &amp; Aliran Darah.</span>',
    leadSummary: 'Ulasan terperinci Magnum Pump XR Pro Series (30 Kapsul Hitam x 600mg, SKU ONYX-MP-30) untuk penggiat gimnasium, pemain futsal, dan lelaki aktif Malaysia yang mahukan sokongan Nitrik Oksida tanpa 300mg kafein yang merosakkan tidur malam.',
    telemetry: [
      { label: '01 · FORMAT KAPSUL', val: '30 Kapsul Hitam x 600mg', sub: 'Matriks pelepasan lanjutan asid amino & halia hitam' },
      { label: '02 · LALUAN UTAMA', val: 'Nitrik Oksida (NO)', sub: 'Sokongan aliran darah L-Arginine + L-Citrulline' },
      { label: '03 · TAHAP KAFEIN', val: '0mg Stimulan', sub: 'Selamat untuk sesi gim 8:00 – 10:00 malam Malaysia' },
      { label: '04 · HARGA COD', val: 'RM 159 / RM 286 / RM 405', sub: 'Penghantaran rahsia ke seluruh 16 negeri Malaysia' },
    ],
    pinnedSummaryTitle: 'Ringkasan Ulasan: Mengapa Magnum Pump XR Ideal Untuk Latihan Malam Dan Aliran Darah Konsisten',
    pinnedSummaryCopy: 'Dengan gabungan L-Arginine HCl, L-Citrulline Malate, Halia Hitam Thai (Kaempferia parviflora), dan Bioperine tanpa sebarang kafein sintetik, Magnum Pump XR menyokong pam otot gim dan stamina malam tanpa menyebabkan insomnia atau degupan jantung laju.',
    chapters: [
      {
        code: 'BAB 01 · PENYELESAIAN INSOMNIA GIM MALAM TANPA SERBUK KAFEIN TINGGI',
        title: 'Mengapa Formula Nitrik Oksida 0mg Kafein Lebih Sesuai Di Malaysia',
        body: 'Ramai lelaki bekerja di Kuala Lumpur, Shah Alam, Pulau Pinang, dan Johor Bahru hanya sempat ke gimnasium, gelanggang badminton, atau padang futsal antara jam 7:30 malam hingga 10:00 malam. Minum serbuk pra-senaman biasa yang mengandungi 300mg kafein pada waktu malam akan mengganggu tidur lena sehingga jam 3 pagi dan membantutkan pemulihan otot. Magnum Pump XR (30 Kapsul Hitam x 600mg) menggunakan laluan Nitrik Oksida 0mg kafein supaya aliran darah meningkat secara bersih tanpa rasa gelisah.',
      },
      {
        code: 'BAB 02 · SINERGI L-ARGININE + L-CITRULLINE MALATE & HALIA HITAM',
        title: 'Bagaimana Gabungan Berganda Ini Mengekalkan Aliran Darah Lebih Lama',
        body: 'L-Arginine tunggal cepat diuraikan di hati, tetapi apabila digabungkan bersama L-Citrulline Malate dan ekstrak Halia Hitam (Kaempferia parviflora) serta Bioperine, penukaran kepada Nitrik Oksida berlaku secara berterusan. Hasilnya ialah penyaluran oksigen dan nutrien yang lebih stabil semasa angkatan berat serta daya tahan fizikal malam yang lebih bertenaga.',
      },
      {
        code: 'BAB 03 · JADUAL PENGAMBILAN HARI LATIHAN BERBANDING HARI REHAT',
        title: 'Memanfaatkan Kesemua 30 Kapsul Hitam Sepanjang Kitaran 1 Bulan',
        body: 'Pada hari latihan gim, larian, atau futsal, telan 1 kapsul hitam bersama 350ml air kosong 40 hingga 45 minit sebelum memulakan pemanasan badan ketika perut ringan. Pada hari rehat, ambil 1 kapsul pada lewat petang untuk mengekalkan keanjalan salur darah dan mempercepatkan pemulihan keletihan otot.',
      },
      {
        code: 'BAB 04 · MAGNUM PUMP XR VS GROW XL & TEMPAHAN RASMI RM 159 COD',
        title: 'Memilih Fokus Aliran Darah Berbanding Adaptogen Herba Harian',
        body: 'Pilih Magnum Pump XR jika fokus utama anda ialah pam otot gim, aliran darah vaskular, dan latihan malam bebas kafein. Pilih Grow XL jika fokus utama anda ialah sokongan stamina harian berasaskan Tongkat Ali dan Maca. Tempah stok sah terus di onyxmen.my atau WhatsApp +60 14-298 5919 pada harga RM 159 (1 Botol), RM 286 (2 Botol, -10% + Pos Percuma), atau RM 405 (3 Botol, -15%) dengan COD kotak rahsia.',
      },
    ],
    protocolLedgerRows: [
      { code: 'MPX-BM-01 · PRA-GIM', title: 'Ambil 1 Kapsul Hitam 40–45 Minit Sebelum Senaman', body: 'Menyelaraskan puncak L-Arginine & L-Citrulline tepat ketika sesi latihan.', meta: 'Matriks 600mg' },
      { code: 'MPX-BM-02 · BEBAS', title: '0mg Kafein — Selamat Untuk Sesi Malam Selepas 8 PM', body: 'Sokongan aliran darah bersih tanpa susah tidur atau jantung berdebar.', meta: '0mg Stimulan' },
      { code: 'MPX-BM-03 · HIDRASI', title: 'Minum 350ml Air & Elektrolit Semasa Berpeluh', body: 'Memastikan isi padu plasma mencukupi untuk pam otot optimum.', meta: 'Hidrasi Gim' },
      { code: 'MPX-BM-04 · REHAT', title: 'Kekalkan 1 Kapsul Lewat Petang Pada Hari Rehat', body: 'Menyokong peredaran mikrovaskular dan pemulihan otot berterusan.', meta: 'Kitaran 30 Hari' },
      { code: 'MPX-BM-05 · PAKEJ', title: 'Jimat RM 32 Dengan Pakej 60 Hari 2 Botol (RM 286)', body: 'Hanya RM 4.77 sehari termasuk COD percuma ke seluruh Malaysia.', meta: 'RM 286 · -10%' },
      { code: 'MPX-BM-06 · RAHSIA', title: 'Bungkusan Polos OM Fulfilment Tanpa Nama Produk', body: 'Bayar tunai kepada kurier apabila kotak tiba di rumah atau pejabat.', meta: 'COD Seluruh MY' },
    ],
    faqs: [
      { q: 'Adakah Magnum Pump XR mengandungi kafein atau menyebabkan susah tidur malam?', a: 'Tidak. Magnum Pump XR bebas stimulan sepenuhnya (0mg kafein), menjadikannya sesuai untuk lelaki Malaysia yang bersenam pada waktu malam tanpa mengganggu tidur.' },
      { q: 'Berapa minit sebelum ke gim saya perlu makan Magnum Pump XR?', a: 'Telan 1 kapsul hitam bersama 350ml air kosong 40 hingga 45 minit sebelum memulakan latihan gim, futsal, atau aktiviti fizikal.' },
      { q: 'Apakah beza utama Magnum Pump XR berbanding Grow XL atau Horsemen?', a: 'Magnum Pump XR memberi tumpuan khusus kepada aliran darah Nitrik Oksida (L-Arginine, L-Citrulline & Halia Hitam), manakala Grow XL dan Horsemen menumpukan pada herba Tongkat Ali dan Maca.' },
      { q: 'Di manakah saya boleh beli Magnum Pump XR Original Malaysia secara COD?', a: 'Tempah terus di onyxmen.my atau WhatsApp +60 14-298 5919 pada harga RM 159 (1 botol), RM 286 (2 botol, -10% Pos Percuma), atau RM 405 (3 botol, -15%) dalam bungkusan rahsia.' },
    ],
  }
);


BM_GUIDE_DOSSIERS.push(
  {
    microStep: 'ONYX-STD',
    guideNumber: 26,
    guideCode: 'PANDUAN-BM-26',
    id: 'herbal-vitality-capsules-vs-energy-coffee-kopi-kuat-malaysia',
    slug: 'kapsul-herba-lelaki-vs-kopi-kuat-tenaga-malaysia',
    canonicalMsPath: '/ms/panduan/kapsul-herba-lelaki-vs-kopi-kuat-tenaga-malaysia/',
    canonicalEnPath: '/guides/herbal-vitality-capsules-vs-energy-coffee-kopi-kuat-malaysia/',
    msOutputPaths: [
      'ms/guides/herbal-vitality-capsules-vs-energy-coffee-kopi-kuat-malaysia/index.html',
      'ms/panduan/kapsul-herba-lelaki-vs-kopi-kuat-tenaga-malaysia/index.html',
    ],
    defaultProduct: 'horsemen',
    heroVisualWebp: '/assets/products/horsemen-stage.webp',
    heroVisualPng: '/assets/products/horsemen-stage.png',
    watermarkText: 'KAPSUL VS KOPI 26',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-26',
    updatedDate: '2026-11-26',
    seoTitle: 'Kapsul Herba Lelaki vs Kopi Kuat Tenaga Malaysia [Panduan]',
    metaDescription: '✓ Bandingkan kapsul herba botani tulen vs kopi kuat segera di Malaysia: risiko bahan kimia tersembunyi, tenaga tahan lama tanpa debaran & COD rahsia RM159.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 26 · AUDIT KESELAMATAN: KAPSUL HERBA BERPIAWAI VS KOPI KUAT SEGERA',
    headlineHtml: 'Kapsul Herba vs Kopi Kuat Malaysia: <span class="foil-champagne-text">Mengapa Ekstrak Tulen Lebih Selamat &amp; Jimat.</span>',
    leadSummary: 'Perbandingan jujur 2026 di Malaysia mengenai risiko paket kopi kuat segera yang sarat gula, kafein melampau, dan amaran bahan terlarang berbanding kapsul botani berpiawai tanpa gula dengan sukatan miligram tepat.',
    telemetry: [
      { label: '01 · GULA & KRIMER', val: '0g Dalam Kapsul', sub: 'Berbanding 12g–18g gula halus dalam sepaket kopi segera' },
      { label: '02 · SUKATAN HERBA', val: 'Miligram Tepat', sub: 'Tongkat Ali 100:1 & Tribulus 60% Saponin berpiawai' },
      { label: '03 · KESELESAAN JANTUNG', val: 'Tiada Debaran', sub: 'Bebas kejutan kafein melampau atau dadah tersembunyi' },
      { label: '04 · KOS SEHARI', val: 'RM 4.50 – RM 7.95', sub: 'Lebih jimat daripada kopi kuat RM 15–RM 25 sepaket' },
    ],
    pinnedSummaryTitle: 'Ringkasan Perbandingan: Mengapa Ramai Lelaki Malaysia Beralih Daripada Kopi Kuat Kepada Kapsul Herba',
    pinnedSummaryCopy: 'Paket kopi kuat tidak berdaftar sering dikaitkan dengan risiko bahan kimia tersembunyi, gula tinggi, dan sakit kepala berdenyut. Kapsul herba tulen memberikan sukatan miligram tepat dengan 0g gula serta kos harian serendah RM 4.77 menerusi pakej 2 botol RM 286 COD.',
    chapters: [
      {
        code: 'BAB 01 · RISIKO GULA TINGGI, KRIMER & BAHAN TERLARANG DALAM KOPI KUAT',
        title: 'Mengapa Paket Kopi Tenaga Segera Paling Kerap Diberi Amaran Keselamatan',
        body: 'Di kedai malam dan media sosial Malaysia, paket kopi kuat berharga RM 15 hingga RM 25 sering menjanjikan tenaga mendadak dalam 20 minit. Hakikatnya, produk kopi tenaga tidak terkawal adalah antara kategori yang paling kerap dikesan mengandungi bahan kimia sintetik tersembunyi serta 14 hingga 18 gram gula halus dan krimer kelapa sawit yang mencetuskan debaran jantung, sakit kepala, dan insomnia.',
      },
      {
        code: 'BAB 02 · KETEPATAN MILIGRAM KAPSUL BOTANI TANPA GULA & TANPA TANIN',
        title: 'Kelebihan Sarung Kapsul HPMC Berbanding Serbuk Kopi Pracampur',
        body: 'Kapsul botani seperti Horsemen (500mg), Hammer of Thor (500mg veg), Grow XL (550mg), dan Magnum Pump XR (600mg) menyingkirkan gula serta krimer sepenuhnya. Lebih penting lagi, sebatian tanin dalam serbuk kopi sebenarnya mengganggu penyerapan mineral Zink—justeru memisahkan kapsul herba tulen 60 minit daripada minuman kopi biasa memberikan serapan jauh lebih bersih.',
      },
      {
        code: 'BAB 03 · KIRAAN KOS BULANAN: KOPI KUAT RM 300+ VS KAPSUL RM 159–RM 286',
        title: 'Perbandingan Ringgit Sebenar Bagi Pengguna Lelaki Di Malaysia',
        body: 'Membeli 20 paket kopi kuat RM 15 sebulan menelan belanja RM 300.00 tanpa sebarang pembinaan stamina jangka panjang. Sebaliknya, sebotol Grow XL atau Magnum Pump XR (30 kapsul) hanyalah RM 159.00 (RM 5.30 sehari) dan turun kepada RM 4.77 sehari dengan Pakej 2 Botol RM 286.00 (Diskaun 10% + Pos COD Percuma).',
      },
      {
        code: 'BAB 04 · CARA BERALIH DENGAN SELAMAT KEPADA RUTIN KAPSUL HERBA TULEN',
        title: 'Pelan Peralihan 7 Hari Untuk Tenaga Stabil Tanpa Susah Tidur Malam',
        body: 'Hentikan semua paket kopi kuat meragukan selama 48 jam, minum 2.5 hingga 3.0 liter air kosong sehari, dan mulakan 1 kapsul herba berpiawai selepas makan. Tempah terus melalui onyxmen.my atau WhatsApp +60 14-298 5919 menggunakan COD semak botol dahulu dalam kotak rahsia OM Fulfilment.',
      },
    ],
    protocolLedgerRows: [
      { code: 'KPK-BM-01 · SEMAK', title: 'Elak Paket Kopi Segera Yang Menjanjikan Kesan 20 Minit', body: 'Kesan terlalu pantas berserta sakit kepala adalah tanda bahaya bahan terlarang.', meta: '0g Gula Tambahan' },
      { code: 'KPK-BM-02 · JARAK', title: 'Asingkan Kopi Pagi Biasa 60 Minit Daripada Kapsul', body: 'Nikmati kopi kegemaran anda tanpa menyekat serapan Zink dan Tongkat Ali.', meta: 'Jarak 60 Minit' },
      { code: 'KPK-BM-03 · TUKAR', title: 'Bina Kitaran 20 Hari Atau 30 Hari Yang Terukur', body: 'Tenaga harian dan stamina malam lebih konsisten tanpa gangguan tidur.', meta: '500mg – 600mg' },
      { code: 'KPK-BM-04 · JIMAT', title: 'Jimat Lebih RM 150 Sebulan Berbanding Belian Paket', body: 'Pakej 2 Botol RM 286 (-10%) merangkumi pos COD percuma seluruh negara.', meta: 'RM 4.77 / Hari' },
      { code: 'KPK-BM-05 · COD', title: 'Semak Seal Botol Dahulu Sebelum Membayar Kurier', body: 'Bungkusan polos OM Fulfilment tanpa nama produk ke 16 negeri Malaysia.', meta: '100% Privasi' },
      { code: 'KPK-BM-06 · MEJA KL', title: 'Bantuan Pemilihan Formula Di WhatsApp +60 14-298 5919', body: 'Panduan percuma memilih antara Horsemen, Hammer of Thor, Grow XL & Magnum.', meta: 'Khidmat Pantas' },
    ],
    faqs: [
      { q: 'Adakah kapsul herba lelaki lebih selamat daripada kopi kuat segera di Malaysia?', a: 'Kapsul botani berpiawai bebas gula tambahan, bebas krimer, dan mempunyai sukatan miligram tepat, manakala paket kopi kuat tidak terkawal paling kerap terdedah kepada pencemaran bahan sintetik serta lonjakan kafein.' },
      { q: 'Mengapa sesetengah kopi tenaga menyebabkan pening kepala dan jantung berdebar?', a: 'Pening berdenyut, muka panas, dan jantung laju ialah amaran klasik kandungan stimulan berlebihan atau dadah tersembunyi di dalam paket tidak sah.' },
      { q: 'Kapsul Onyxmen manakah paling sesuai untuk menggantikan tabiat kopi kuat?', a: 'Pilih Horsemen (20 kapsul x 500mg Tongkat Ali 100:1 & Maca Hitam) untuk kepekatan malam, atau Grow XL (30 kapsul) untuk tenaga harian sebulan penuh.' },
      { q: 'Berapakah harga pakej jimat 2 botol secara COD ke seluruh Malaysia?', a: 'Pakej 2 Botol berharga RM 286 (Diskaun 10% daripada RM 318) termasuk penghantaran COD rahsia percuma ke Semenanjung, Sabah, dan Sarawak.' },
    ],
  },
  {
    microStep: 'ONYX-STD',
    guideNumber: 27,
    guideCode: 'PANDUAN-BM-27',
    id: 'mens-vitality-stamina-supplement-guide-over-40-50-malaysia',
    slug: 'panduan-suplemen-tenaga-lelaki-umur-40-dan-50-malaysia',
    canonicalMsPath: '/ms/panduan/panduan-suplemen-tenaga-lelaki-umur-40-dan-50-malaysia/',
    canonicalEnPath: '/guides/mens-vitality-stamina-supplement-guide-over-40-50-malaysia/',
    msOutputPaths: [
      'ms/guides/mens-vitality-stamina-supplement-guide-over-40-50-malaysia/index.html',
      'ms/panduan/panduan-suplemen-tenaga-lelaki-umur-40-dan-50-malaysia/index.html',
    ],
    defaultProduct: 'grow-xl',
    heroVisualWebp: '/assets/products/grow-xl-stage.webp',
    heroVisualPng: '/assets/products/grow-xl-stage.png',
    watermarkText: 'LELAKI 40+ 50+ 27',
    readingTimeMinutes: 12,
    publishedDate: '2026-11-26',
    updatedDate: '2026-11-26',
    seoTitle: 'Panduan Suplemen Tenaga Lelaki Umur 40 & 50 Di Malaysia 2026',
    metaDescription: '✓ Panduan lengkap tenaga & stamina lelaki Malaysia berumur 40-an dan 50-an: Tongkat Ali 100:1, Akar Maca, aliran darah sihat & pakej COD rahsia RM159/286.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 27 · SOKONGAN TENAGA, HORMON & ALIRAN DARAH LELAKI 40-AN HINGGA 55+',
    headlineHtml: 'Tenaga Lelaki Umur 40 &amp; 50 Malaysia: <span class="foil-champagne-text">Strategi Herba Selamat &amp; Aliran Darah.</span>',
    leadSummary: 'Panduan tersusun dan mesra kardiovaskular untuk lelaki bekerja, usahawan, dan bapa di Malaysia berusia 40 hingga 55 tahun ke atas yang mengalami keletihan petang, pemulihan perlahan, serta penurunan aliran darah faktor usia.',
    telemetry: [
      { label: '01 · KUMPULAN SASAR', val: 'Lelaki 40 – 55+ Tahun', sub: 'Profesional & ketua keluarga yang sibuk di Malaysia' },
      { label: '02 · DUA TERAS UTAMA', val: 'Adaptogen + Vaskular', sub: 'Tongkat Ali 100:1, Tribulus 60% & L-Citrulline NO' },
      { label: '03 · NASIHAT DOKTOR', val: 'Semak Ubat Klinik', sub: 'Rujuk doktor jika makan ubat darah tinggi atau jantung' },
      { label: '04 · KITARAN IDEAL', val: '60 Hingga 90 Hari', sub: 'Pakej 2 Botol RM 286 (-10%) atau 3 Botol RM 405 (-15%)' },
    ],
    pinnedSummaryTitle: 'Ringkasan Lelaki 40-an & 50-an: Utamakan Herba Lembut Berterusan Dan Keselamatan Jantung',
    pinnedSummaryCopy: 'Selepas umur 40 tahun, penurunan semula jadi testosteron bebas dan Nitrik Oksida salur darah membuatkan badan cepat letih. Gabungan kapsul herba bebas stimulan, senaman ringan 3 kali seminggu, dan kitaran 60–90 hari memberikan pemulihan paling mampan.',
    chapters: [
      {
        code: 'BAB 01 · PERUBAHAN BIOLOGI LELAKI SELEPAS USIA 40 TAHUN DI MALAYSIA',
        title: 'Memahami Tekanan Kortisol, Testosteron Bebas Dan Peredaran Mikrovaskular',
        body: 'Ramai lelaki Malaysia berusia 40-an dan 50-an menyedari rasa letih melampau jam 3 petang, pemulihan badan perlahan selepas bersukan, serta penurunan tenaga malam walaupun makan secara teratur. Secara biologi, penurunan semula jadi testosteron bebas dan penghasilan Nitrik Oksida salur darah ditambah tekanan kerja dan kurang tidur menekan tenaga dalaman.',
      },
      {
        code: 'BAB 02 · MEMILIH FORMULA TEPAT UNTUK UMUR 40-AN BERBANDING 50-AN',
        title: 'Memadankan Kapsul Harian Dengan Keselesaan Kardiovaskular Anda',
        body: 'Bagi lelaki 40 hingga 49 tahun yang mahukan rutin pagi ringkas melawan kelesuan pejabat, Grow XL (30 Kapsul x 550mg) membekalkan Tongkat Ali dan Maca secara konsisten selama 30 hari. Bagi lelaki 45 hingga 55+ tahun yang memilih sarung vegetarian tumbuhan atau fokus aliran darah bebas kafein, Hammer of Thor (20 Kapsul Veg) atau Magnum Pump XR (0mg kafein L-Arginine + L-Citrulline) sangat selesa diamalkan.',
      },
      {
        code: 'BAB 03 · PANDUAN KESELAMATAN BAGI PENGHIDAP DARAH TINGGI & KENCING MANIS',
        title: 'Amalan Bertanggungjawab Sebelum Memulakan Sebarang Suplemen Herba',
        body: 'Pada usia matang, keselamatan mengatasi segalanya. Walaupun kapsul botani Onyxmen bebas dadah preskripsi tersembunyi, individu yang mengambil ubat darah tinggi, ubat cair darah, nitrat jantung, atau ubat kencing manis wajib menunjukkan senarai bahan kepada doktor atau ahli farmasi dahulu dan tidak sekali-kali menggandakan dos harian.',
      },
      {
        code: 'BAB 04 · MENGAPA KITARAN 60–90 HARI PALING BERKESAN UNTUK METABOLISME MATANG',
        title: 'Memberi Masa Penyesuaian Minggu Ke-4 Hingga Minggu Ke-8 Dengan Jimat COD',
        body: 'Metabolisme lelaki 40-an ke atas biasanya menunjukkan lonjakan stamina dan tidur paling ketara antara Minggu Ke-4 hingga Minggu Ke-8. Memilih Pakej 2 Botol RM 286.00 (jimat RM 32 + Pos COD Percuma) atau 3 Botol RM 405.00 (jimat RM 72) melalui onyxmen.my atau WhatsApp +60 14-298 5919 memastikan kitaran tidak terputus dengan bungkusan polos 100% rahsia.',
      },
    ],
    protocolLedgerRows: [
      { code: 'M40-BM-01 · SEMAK', title: 'Rujuk Doktor Jika Mengambil Ubat Klinik Kronik', body: 'Langkah wajib bagi pengguna ubat jantung, tekanan darah, atau diabetes.', meta: 'Utamakan Jantung' },
      { code: 'M40-BM-02 · PILIH', title: 'Pilih Herba Harian (Grow XL/Hammer) Atau Aliran Darah (Magnum)', body: '0mg kafein sintetik tanpa jantung berdebar atau pening.', meta: 'Bebas Stimulan' },
      { code: 'M40-BM-03 · AKTIF', title: 'Gabungkan Dengan Berjalan Pantas Atau Latihan Rintangan 3x/Minggu', body: 'Merangsang rembesan hormon dan salur darah secara semula jadi.', meta: 'Sinergi Senaman' },
      { code: 'M40-BM-04 · KEKAL', title: 'Amalkan Kitaran 60 Hingga 90 Hari Tanpa Putus', body: 'Tahap kemuncak penyesuaian badan matang pada Minggu Ke-4 hingga Ke-8.', meta: 'RM 286 / RM 405' },
      { code: 'M40-BM-05 · TIDUR', title: 'Dapatkan 7 Jam Tidur Berkualiti & 2.5L Air Sehari', body: 'Mengawal hormon stres kortisol yang merendahkan tenaga lelaki.', meta: 'Pemulihan Malam' },
      { code: 'M40-BM-06 · RAHSIA', title: 'COD Kotak Polos Ke Rumah Atau Pejabat Seluruh Malaysia', body: 'Tiada label produk di luar kotak OM Fulfilment Logistics.', meta: '100% Sulit' },
    ],
    faqs: [
      { q: 'Suplemen Onyxmen manakah paling sesuai untuk lelaki Malaysia berumur 40 hingga 55 tahun?', a: 'Grow XL (30 kapsul) sesuai untuk tenaga pagi harian yang mudah, Hammer of Thor (20 kapsul veg) untuk sarung tumbuhan Tribulus, dan Magnum Pump XR (0mg kafein) untuk sokongan aliran darah.' },
      { q: 'Bolehkah lelaki yang ada darah tinggi atau kencing manis mengambil kapsul herba?', a: 'Jika anda sedang mengambil ubat preskripsi doktor bagi darah tinggi, jantung, atau kencing manis, sila tunjukkan label bahan kepada doktor anda terlebih dahulu sebelum memulakan sebarang suplemen.' },
      { q: 'Berapa lama lelaki berumur 45 tahun ke atas mula merasai kesannya?', a: 'Kebanyakan pengguna berusia matang merasai perbezaan stamina harian dan pemulihan paling ketara antara Minggu Ke-2 hingga Minggu Ke-6 secara konsisten.' },
      { q: 'Adakah nama produk ditulis pada bungkusan apabila dihantar ke pejabat?', a: 'Tidak sama sekali. Semua pesanan dibungkus dalam kotak polos atas nama OM Fulfilment Logistics.' },
    ],
  },
  {
    microStep: 'ONYX-STD',
    guideNumber: 28,
    guideCode: 'PANDUAN-BM-28',
    id: 'why-herbal-vitality-supplements-feel-slow-5-mistakes-malaysia',
    slug: 'kenapa-suplemen-herba-lambat-berkesan-5-kesilapan-lelaki-malaysia',
    canonicalMsPath: '/ms/panduan/kenapa-suplemen-herba-lambat-berkesan-5-kesilapan-lelaki-malaysia/',
    canonicalEnPath: '/guides/why-herbal-vitality-supplements-feel-slow-5-mistakes-malaysia/',
    msOutputPaths: [
      'ms/guides/why-herbal-vitality-supplements-feel-slow-5-mistakes-malaysia/index.html',
      'ms/panduan/kenapa-suplemen-herba-lambat-berkesan-5-kesilapan-lelaki-malaysia/index.html',
    ],
    defaultProduct: 'hammer-of-thor',
    heroVisualWebp: '/assets/products/lineup-hero-stage.webp',
    heroVisualPng: '/assets/products/hammer-of-thor-stage.png',
    watermarkText: '5 KESILAPAN 28',
    readingTimeMinutes: 11,
    publishedDate: '2026-11-26',
    updatedDate: '2026-11-26',
    seoTitle: 'Kenapa Suplemen Herba Lambat Berkesan? 5 Kesilapan Lelaki MY',
    metaDescription: '✓ Ketahui 5 punca kapsul herba lelaki rasa lambat berkesan di Malaysia: salah waktu makan, minum kopi serentak, kurang air, berhenti awal & stok tiruan.',
    kicker: 'ONYX-STD · PANDUAN PROTOKOL 28 · DIAGNOSIS 5 KESILAPAN BIASA PENGGUNA SUPLEMEN HERBA MALAYSIA',
    headlineHtml: 'Kenapa Suplemen Herba Lambat Berkesan? <span class="foil-champagne-text">5 Kesilapan Lelaki Malaysia &amp; Cara Betulkan.</span>',
    leadSummary: 'Senarai semak diagnostik 5 perkara menerangkan mengapa kapsul Tongkat Ali, Maca, Tribulus, dan L-Arginine kadangkala terasa perlahan pada minggu pertama—serta pembetulan mudah untuk menggandakan hasilnya.',
    telemetry: [
      { label: '01 · PUNCA PERTAMA', val: 'Kopi & Perut Kosong', sub: 'Tanin menghalang serapan Zink dan saponin herba' },
      { label: '02 · PUNCA KEDUA', val: 'Kurang Air (< 1.5L)', sub: 'Dehidrasi cuaca 33°C Malaysia melemahkan aliran darah' },
      { label: '03 · PUNCA KETIGA', val: 'Berhenti Hari Ke-7', sub: 'Putus sebelum fasa kemuncak Minggu Ke-2 hingga Ke-4' },
      { label: '04 · PUNCA KEEMPAT', val: 'Botol Tiruan RM 35', sub: 'Serbuk kanji palsu mempunyai 0% ekstrak herba aktif' },
    ],
    pinnedSummaryTitle: 'Ringkasan Diagnosis: Betulkan Waktu Makan, Jarak Kopi & Air Kosong Sebelum Menukar Produk',
    pinnedSummaryCopy: 'Majoriti aduan kesan perlahan berpunca daripada 5 kesilapan mudah: mengharapkan kesan dadah sintetik dalam 30 minit, telan bersama kopi O, kurang minum air, makan tidak konsisten, atau terbeli botol tiruan murah RM 35.',
    chapters: [
      {
        code: 'BAB 01 · KESILAPAN 1 & 2: MENJANGKA KESAN KIMIA 30 MINIT ATAU TELAN DENGAN KOPI',
        title: 'Memperbetulkan Jangkaan Herba Semula Jadi Dan Gangguan Tanin',
        body: 'Kesilapan paling lazim ialah menyamakan herba tulen berpiawai (Tongkat Ali 100:1, Maca Hitam, Tribulus 60%) dengan pil kimia haram yang memaksa lonjakan tekanan darah dalam 20 minit. Herba adaptogenik membina tenaga berperingkat antara Hari Ke-7 hingga Hari Ke-21. Selain itu, menelan kapsul bersama kopi O atau teh tarik menyebabkan tanin mengikat mineral—jarakkan 60 minit dan ambil 30–45 minit selepas makan.',
      },
      {
        code: 'BAB 02 · KESILAPAN 3: DEHIDRASI IKLIM TROPIKA & KURANG TIDUR MALAM',
        title: 'Mengapa Suplemen Aliran Darah Perlukan 2.5L–3.0L Air Kosong Sehari',
        body: 'Di Malaysia yang panas dan lembap, ramai lelaki hanya minum di bawah 1.2 liter air kosong sehari. Kekurangan cecair mengecilkan isi padu plasma darah sehingga kesan Nitrik Oksida (Magnum Pump XR) dan herba stamina terasa lemah. Meningkatkan air kosong kepada 2.5–3.0 liter serta tidur 7 jam lazimnya melonjakkan rasa cergas dalam 72 jam.',
      },
      {
        code: 'BAB 03 · KESILAPAN 4: MAKAN HANYA HUJUNG MINGGU & BERHENTI PADA HARI KE-7',
        title: 'Mengapa Konsistensi Harian Selama 20–30 Hari Menentukan Kejayaan',
        body: 'Mengambil 1 kapsul hanya pada malam Jumaat lalu melupakan Isnin hingga Khamis menghalang herba mencapai paras stabil dalam tisu badan. Tetapkan penggera telefon harian selepas sarapan (Grow XL) atau selepas makan malam (Horsemen / Hammer of Thor) supaya tiada hari terlepas.',
      },
      {
        code: 'BAB 04 · KESILAPAN 5: TERBELI STOK TIRUAN MURAH DI BAWAH RM 70',
        title: 'Cara Mengesahkan Botol Tulen Sebelum Membazirkan Wang Lagi',
        body: 'Jika anda menghabiskan sebotol produk RM 35–RM 55 daripada penjual tidak sah tanpa sebarang perubahan, berkemungkinan besar ia hanyalah kapsul serbuk kanji kosong. Dapatkan botol kilang kedap induksi melalui COD semak dahulu di onyxmen.my atau WhatsApp +60 14-298 5919 (RM 159 untuk 1 botol · RM 286 untuk 2 botol -10% + Pos Percuma · RM 405 untuk 3 botol -15%).',
      },
    ],
    protocolLedgerRows: [
      { code: 'BTL-BM-01 · WAKTU', title: 'Ambil 30–45 Minit Selepas Makan & Jarak 60 Minit Kopi', body: 'Menghapuskan gangguan tanin dan mengoptimumkan serapan saponin.', meta: 'Serapan Tinggi' },
      { code: 'BTL-BM-02 · AIR', title: 'Cukupkan 2.5L Hingga 3.0L Air Kosong Setiap Hari', body: 'Wajib untuk peredaran darah lancar di cuaca panas Malaysia.', meta: 'Hidrasi Penuh' },
      { code: 'BTL-BM-03 · HARIAN', title: 'Tukar Daripada Makan Kadang-Kadang Kepada Penggera Harian', body: 'Mencapai paras adaptogen stabil pada Minggu Ke-2 hingga Ke-4.', meta: '20–30 Hari Penuh' },
      { code: 'BTL-BM-04 · TIDUR', title: 'Elak Makan Berat Jam 1 Pagi & Tidur Cukup 7 Jam', body: 'Menurunkan hormon stres kortisol yang melemahkan stamina.', meta: 'Reset Hormon' },
      { code: 'BTL-BM-05 · ASLI', title: 'Gantikan Stok RM 35 Meragukan Dengan Botol Rasmi COD', body: 'Semak seal induksi dan kiraan kapsul sebelum membayar posmen.', meta: 'RM 159 / RM 286' },
      { code: 'BTL-BM-06 · BANTUAN', title: 'Semak Rutin Harian Anda Bersama Meja KL (+60 14-298 5919)', body: 'Nasihat pemakanan dan padanan formula percuma setiap hari.', meta: '09:00–23:00 MYT' },
    ],
    faqs: [
      { q: 'Mengapa saya belum rasa kesan mendadak pada Hari Pertama makan Tongkat Ali atau Hammer of Thor?', a: 'Herba botani tulen bebas dadah kimia segera tidak memaksa kesan kejutan 30 minit. Ia membina tenaga semula jadi secara berperingkat dari Hari Ke-7 hingga Hari Ke-30.' },
      { q: 'Perlukah saya makan 2 atau 3 biji sekali gus jika Hari Pertama terasa lembut?', a: 'Jangan sesekali melebihi sukatan harian. Betulkan dahulu waktu makan, jarak kopi 60 minit, pengambilan air 2.5L–3.0L, dan konsistensi setiap hari.' },
      { q: 'Adakah melangkau hari makan kapsul menjejaskan keberkesanan herba?', a: 'Ya. Pengambilan tidak menentu menghalang herba adaptogenik mencapai paras stabil di dalam badan. Mengambil 1 kapsul pada waktu sama setiap hari memberi hasil jauh lebih baik.' },
      { q: 'Bagaimana saya tahu botol murah yang saya beli sebelum ini adalah tiruan?', a: 'Tanda utama tiruan termasuk harga bawah RM 70, pek blister longgar tanpa botol kedap 20/30 kapsul, tiada seal induksi, atau rasa pening kepala teruk.' },
    ],
  }
);

function renderFourFormulationsMatrixSectionBM(defaultProduct = 'horsemen') {
  return `
  <!-- ==========================================================================
       MATRIKS LENGKAP 4 FORMULASI UTAMA ONYXMEN MALAYSIA (RM 159 SEBOTOL)
       ========================================================================== -->
  <section
    id="pilihan-kitaran-20-vs-30-kapsul"
    class="panduan-section panduan-section--onyx"
    aria-labelledby="heading-bm-four-formulations-matrix"
  >
    <div class="panduan-section__inner">
      <header class="panduan-section__header">
        <div class="panduan-section__header-left">
          <span class="editorial-kicker">
            MATRIKS SPESIFIKASI 4 FORMULASI RASMI · HARGA SERAGAM RM 159.00
          </span>
          <h2 id="heading-bm-four-formulations-matrix" class="editorial-headline-lg">
            Jadual Perbandingan Lengkap Empat Formulasi <span class="foil-champagne-text">Apotekari Botani Onyxmen Malaysia.</span>
          </h2>
        </div>
        <div class="panduan-section__header-right">
          <p class="protocol-key-takeaways">
            Semua empat formulasi rasmi Onyxmen ditawarkan pada harga tetap <strong>RM 159.00 (1 Botol)</strong>,
            <strong>RM 286 (10% OFF vs RM 318) (2 Botol · Penghantaran Percuma Seluruh Malaysia)</strong>, dan
            <strong>RM 405 (15% OFF vs RM 477) (3 Botol · Pakej Lengkap 60–90 Hari)</strong>.
          </p>
        </div>
      </header>

      <div class="panduan-table-wrap">
        <table class="panduan-comparison-table">
          <thead>
            <tr>
              <th>Formulasi &amp; Kod SKU</th>
              <th>Format &amp; Kiraan Kapsul</th>
              <th>Komposisi Fitokimia &amp; Asid Amino Utama</th>
              <th>Masa Pengambilan Optimum</th>
              <th>Kitaran Ulangan &amp; Harga Rasmi</th>
              <th>Tindakan Tempahan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong style="color:var(--gold-foil-bright);font-size:1.02rem;">Horsemen</strong><br />
                <span style="color:var(--text-ash-silver);font-size:0.78rem;">SKU: ONYX-HM-20MY · GTIN: 9550000102011</span><br />
                <a href="/ms/produk/horsemen/" style="color:var(--gold-champagne);text-decoration:underline;font-size:0.82rem;">Lihat Halaman Produk (/ms/produk/horsemen/) →</a>
              </td>
              <td>
                <strong>20 Kapsul × 500mg</strong><br />
                <span style="color:var(--text-muted-alabaster);font-size:0.82rem;">Kapsul Herba Berkepekatan Tinggi</span>
              </td>
              <td>
                Tongkat Ali Malaysia 100:1 (<em>Eurycoma longifolia</em>), Akar Maca Hitam Peru (<em>Lepidium meyenii</em>), Panax Ginseng Merah Korea, Epimedium, L-Arginine HCl
              </td>
              <td>
                1 kapsul bersama 250ml–300ml air suam <strong>45–60 minit selepas makan malam</strong> atau sebelum aktiviti malam
              </td>
              <td>
                <strong>RM 159.00</strong> (1B)<br />
                RM 286 (10% OFF vs RM 318) (2B) · RM 405 (15% OFF vs RM 477) (3B)<br />
                <span style="color:var(--gold-champagne);font-size:0.8rem;">Peringatan Hari Ke-18</span>
              </td>
              <td>
                <button
                  type="button"
                  class="cta-foil-primary"
                  data-open-order-drawer="true"
                  data-order-product="horsemen"
                  data-order-qty="1"
                  style="padding:0.65rem 1.1rem;font-size:0.74rem;"
                >
                  <span>TEMPAH HORSEMEN · RM 159</span>
                </button>
              </td>
            </tr>
            <tr>
              <td>
                <strong style="color:var(--gold-foil-bright);font-size:1.02rem;">Hammer of Thor</strong><br />
                <span style="color:var(--text-ash-silver);font-size:0.78rem;">SKU: ONYX-HT-20MY · GTIN: 9550000102028</span><br />
                <a href="/ms/produk/hammer-of-thor/" style="color:var(--gold-champagne);text-decoration:underline;font-size:0.82rem;">Lihat Halaman Produk (/ms/produk/hammer-of-thor/) →</a>
              </td>
              <td>
                <strong>20 Kapsul Vegetarian</strong><br />
                <span style="color:var(--text-muted-alabaster);font-size:0.82rem;">Sarung Tumbuhan HPMC 100% Vegetarian</span>
              </td>
              <td>
                Tribulus Terrestris Piawai (60% Saponin Protodioscin), Tongkat Ali Malaysia, Ashwagandha KSM-66, Mucuna Pruriens, Zink Bisglycinate &amp; Selenium
              </td>
              <td>
                1 kapsul vegetarian <strong>30 minit selepas makan malam</strong> bersama 250ml air suam untuk pemulihan &amp; ketahanan
              </td>
              <td>
                <strong>RM 159.00</strong> (1B)<br />
                RM 286 (10% OFF vs RM 318) (2B) · RM 405 (15% OFF vs RM 477) (3B)<br />
                <span style="color:var(--gold-champagne);font-size:0.8rem;">Peringatan Hari Ke-18</span>
              </td>
              <td>
                <button
                  type="button"
                  class="cta-foil-primary"
                  data-open-order-drawer="true"
                  data-order-product="hammer-of-thor"
                  data-order-qty="1"
                  style="padding:0.65rem 1.1rem;font-size:0.74rem;"
                >
                  <span>TEMPAH HAMMER OF THOR · RM 159</span>
                </button>
              </td>
            </tr>
            <tr>
              <td>
                <strong style="color:var(--gold-foil-bright);font-size:1.02rem;">Grow XL</strong><br />
                <span style="color:var(--text-ash-silver);font-size:0.78rem;">SKU: ONYX-GX-30MY · GTIN: 9550000102035</span><br />
                <a href="/ms/produk/grow-xl/" style="color:var(--gold-champagne);text-decoration:underline;font-size:0.82rem;">Lihat Halaman Produk (/ms/produk/grow-xl/) →</a>
              </td>
              <td>
                <strong>30 Kapsul Harian</strong><br />
                <span style="color:var(--text-muted-alabaster);font-size:0.82rem;">Rutin Lengkap 30 Hari Sebulan</span>
              </td>
              <td>
                Panax Ginseng Matang, Ginkgo Biloba (Glikosida Flavon), Ekstrak Beri Saw Palmetto, Kulit Muira Puama, L-Citrulline Malate &amp; Vitamin B3
              </td>
              <td>
                1 kapsul <strong>setiap pagi 20–30 minit selepas sarapan</strong> selama 30 hari berturut-turut
              </td>
              <td>
                <strong>RM 159.00</strong> (1B)<br />
                RM 286 (10% OFF vs RM 318) (2B) · RM 405 (15% OFF vs RM 477) (3B)<br />
                <span style="color:var(--gold-champagne);font-size:0.8rem;">Peringatan Hari Ke-25</span>
              </td>
              <td>
                <button
                  type="button"
                  class="cta-foil-primary"
                  data-open-order-drawer="true"
                  data-order-product="grow-xl"
                  data-order-qty="1"
                  style="padding:0.65rem 1.1rem;font-size:0.74rem;"
                >
                  <span>TEMPAH GROW XL · RM 159</span>
                </button>
              </td>
            </tr>
            <tr>
              <td>
                <strong style="color:var(--gold-foil-bright);font-size:1.02rem;">Magnum Pump XR</strong><br />
                <span style="color:var(--text-ash-silver);font-size:0.78rem;">SKU: ONYX-MP-30MY · GTIN: 9550000102042</span><br />
                <a href="/ms/produk/magnum-pump-xr/" style="color:var(--gold-champagne);text-decoration:underline;font-size:0.82rem;">Lihat Halaman Produk (/ms/produk/magnum-pump-xr/) →</a>
              </td>
              <td>
                <strong>30 Kapsul Hitam</strong><br />
                <span style="color:var(--text-muted-alabaster);font-size:0.82rem;">Testosterone Pro Series (Suplemen Oral)</span>
              </td>
              <td>
                L-Arginine Alpha-Ketoglutarate (AAKG), L-Citrulline, Ekstrak Nitrat Ubi Bit, Kunyit Hitam (<em>Kaempferia parviflora</em>), Kulit Pain Maritim &amp; Bioperine
              </td>
              <td>
                1 kapsul hitam <strong>30–45 minit sebelum senaman gimnasium</strong> atau aktiviti fizikal malam bersama 300ml air
              </td>
              <td>
                <strong>RM 159.00</strong> (1B)<br />
                RM 286 (10% OFF vs RM 318) (2B) · RM 405 (15% OFF vs RM 477) (3B)<br />
                <span style="color:var(--gold-champagne);font-size:0.8rem;">Peringatan Hari Ke-25</span>
              </td>
              <td>
                <button
                  type="button"
                  class="cta-foil-primary"
                  data-open-order-drawer="true"
                  data-order-product="magnum-pump-xr"
                  data-order-qty="1"
                  style="padding:0.65rem 1.1rem;font-size:0.74rem;"
                >
                  <span>TEMPAH MAGNUM PUMP XR · RM 159</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:1rem;justify-content:space-between;align-items:center;padding-top:1rem;">
        <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
          <a href="/ms/perbandingan/" class="cta-hairline-secondary">Jadual Perbandingan 4 Botol (/ms/perbandingan/) →</a>
          <a href="/ms/perbandingan/horsemen-vs-hammer-of-thor/" class="cta-hairline-secondary">Horsemen vs Hammer of Thor →</a>
          <a href="/ms/perbandingan/grow-xl-vs-magnum-pump-xr/" class="cta-hairline-secondary">Grow XL vs Magnum Pump XR →</a>
        </div>
        <button
          type="button"
          class="cta-foil-primary"
          data-open-order-drawer="true"
          data-order-product="${esc(defaultProduct)}"
          data-order-qty="2"
        >
          <span>PILIH PAKEJ 2 BOTOL (RM 286 (10% OFF vs RM 318) · PENGHANTARAN PERCUMA)</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  </section>
  `;
}

/**
 * Shared Section 2: Botanical Monographs & Phytochemical Synergy Ledger in Bahasa Malaysia
 */
function renderBotanicalSynergyLedgerSectionBM() {
  return `
  <!-- ==========================================================================
       SINERGI MONOGRAF BOTANI & LALUAN NITRIK OKSIDA (PAUTAN ENSIKLOPEDIA)
       ========================================================================== -->
  <section
    id="sinergi-botani-nitrik-oksida"
    class="panduan-section"
    aria-labelledby="heading-bm-botanical-synergy"
  >
    <div class="panduan-section__inner">
      <header class="panduan-section__header">
        <div class="panduan-section__header-left">
          <span class="editorial-kicker">
            ENSIKLOPEDIA FITOKIMIA ONYXMEN · RUJUKAN MONOGRAF MAKMAL
          </span>
          <h2 id="heading-bm-botanical-synergy" class="editorial-headline-lg">
            Empat Monograf Fitokimia Utama: <span class="foil-champagne-text">Tongkat Ali 100:1, Tribulus, Maca Hitam &amp; L-Arginine.</span>
          </h2>
        </div>
        <div class="panduan-section__header-right">
          <p>
            Terokai monograf saintifik penuh kami dalam Bahasa Malaysia untuk memahami bagaimana setiap ekstrak akar
            dan asid amino dipiawaikan melalui ujian makmal HPLC dan spektrofotometri UV-Vis.
          </p>
        </div>
      </header>

      <div class="panduan-hairline-ledger">
        <div class="panduan-hairline-row">
          <div class="panduan-hairline-row__code">MONOGRAF-BM-01</div>
          <h3 class="panduan-hairline-row__title">
            Tongkat Ali Malaysia 100:1 (<em>Eurycoma longifolia</em>)
          </h3>
          <div class="panduan-hairline-row__body">
            Ekstrak akar matang hutan hujan Malaysia yang dipiawaikan kepada <strong>&gt;=2.2% Eurycomanone</strong> dan
            <strong>&gt;=22% Glikosaponin</strong>. Menyokong keseimbangan bioavailabiliti kecergasan lelaki dewasa,
            daya tahan tekanan kortisol, dan pemulihan tenaga malam di dalam Horsemen, Hammer of Thor, dan Grow XL.
          </div>
          <div class="panduan-hairline-row__meta">
            <a href="/ms/ramuan-botani/tongkat-ali-eurycoma-longifolia/" class="cta-hairline-secondary">Baca Monograf Tongkat Ali →</a>
          </div>
        </div>

        <div class="panduan-hairline-row">
          <div class="panduan-hairline-row__code">MONOGRAF-BM-02</div>
          <h3 class="panduan-hairline-row__title">
            Tribulus Terrestris 60% Saponin &amp; Panax Ginseng
          </h3>
          <div class="panduan-hairline-row__body">
            Ekstrak buah dan bahagian aerial <em>Tribulus terrestris</em> yang dipiawaikan kepada
            <strong>60% Saponin Steroid Furostanol (Protodioscin)</strong> digabungkan dengan Ginsenosida Rg1/Rb1
            daripada Panax Ginseng Merah Korea serta kelat Zink Bisglycinate untuk ketahanan otot.
          </div>
          <div class="panduan-hairline-row__meta">
            <a href="/ms/ramuan-botani/tribulus-terrestris/" class="cta-hairline-secondary">Baca Monograf Tribulus →</a>
          </div>
        </div>

        <div class="panduan-hairline-row">
          <div class="panduan-hairline-row__code">MONOGRAF-BM-03</div>
          <h3 class="panduan-hairline-row__title">
            Akar Maca Hitam Peru Tergelatinisasi (<em>Lepidium meyenii</em>)
          </h3>
          <div class="panduan-hairline-row__body">
            Ekotiop Maca Hitam tanah tinggi Junín, Peru (4,200m) yang menjalani proses gelatinisasi haba rendah bagi
            menyingkirkan kanji sukar hadam dan memekatkan <strong>Macamides &amp; Macaenes (&gt;=0.6%)</strong> untuk
            stamina bebas kafein.
          </div>
          <div class="panduan-hairline-row__meta">
            <a href="/ms/ramuan-botani/maca-hitam-lepidium-meyenii/" class="cta-hairline-secondary">Baca Monograf Maca Hitam →</a>
          </div>
        </div>

        <div class="panduan-hairline-row">
          <div class="panduan-hairline-row__code">MONOGRAF-BM-04</div>
          <h3 class="panduan-hairline-row__title">
            L-Arginine HCl, L-Citrulline Malate &amp; Laluan Nitrik Oksida
          </h3>
          <div class="panduan-hairline-row__body">
            Sistem prekursor vaskular dwi-fasa bersama ekstrak Nitrat Ubi Bit, Kunyit Hitam
            (<em>Kaempferia parviflora</em>), dan Bioperine (&gt;=95% Piperine) di dalam Magnum Pump XR (30 Kapsul Hitam)
            untuk menyokong vasodilatasi endotelium eNOS.
          </div>
          <div class="panduan-hairline-row__meta">
            <a href="/ms/ramuan-botani/l-arginine-l-citrulline-nitrik-oksida/" class="cta-hairline-secondary">Baca Monograf L-Arginine →</a>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}

/**
 * Shared Section 3: Nationwide 16-State & Federal Territory Discreet Delivery & COD/FPX Matrix in Bahasa Malaysia
 */
function renderMalaysia16StatesDeliverySectionBM(defaultProduct = 'horsemen') {
  return `
  <!-- ==========================================================================
       JADUAL PENGHANTARAN RAHSIA 16 NEGERI & WILAYAH PERSEKUTUAN MALAYSIA
       ========================================================================== -->
  <section
    id="panduan-tempahan-cod-dan-fpx-rahsia"
    class="panduan-section panduan-section--charcoal"
    aria-labelledby="heading-bm-16-states-delivery"
  >
    <div class="panduan-section__inner">
      <header class="panduan-section__header">
        <div class="panduan-section__header-left">
          <span class="editorial-kicker">
            LOGISTIK BUNGKUSAN RAHSIA 16 NEGERI · OM FULFILMENT LOGISTICS (KUALA LUMPUR)
          </span>
          <h2 id="heading-bm-16-states-delivery" class="editorial-headline-lg">
            Rangkaian Penghantaran Rahsia Tanpa Nama Produk <span class="foil-champagne-text">Ke Seluruh 16 Negeri &amp; Wilayah Malaysia.</span>
          </h2>
        </div>
        <div class="panduan-section__header-right">
          <p>
            Setiap pesanan dibungkus di dalam kotak keselamatan legap tanpa sebarang logo atau perkataan Onyxmen.
            Pilih <strong>FPX Online Banking</strong>, <strong>DuitNow Instant QR</strong>, atau
            <strong>Bayar Waktu Terima (COD Malaysia)</strong>.
          </p>
        </div>
      </header>

      <div class="panduan-table-wrap">
        <table class="panduan-comparison-table">
          <thead>
            <tr>
              <th>Negeri / Wilayah Persekutuan</th>
              <th>Bandar &amp; Kawasan Liputan Utama</th>
              <th>Anggaran Masa Penghantaran</th>
              <th>Mod Kurier &amp; Pembayaran</th>
              <th>Pautan Hab Negeri</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>WP Kuala Lumpur (MY-14)</strong></td>
              <td>KLCC, Bukit Bintang, Bangsar, Mont Kiara, Cheras, Ampang, Setapak, Sri Petaling</td>
              <td><strong>Hari Sama (3–5 Jam)</strong> atau Ekspres 1 Hari</td>
              <td>Runner Peribadi Rahsia / NinjaVan / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/kuala-lumpur/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Kuala Lumpur →</a></td>
            </tr>
            <tr>
              <td><strong>Selangor (MY-10)</strong></td>
              <td>Petaling Jaya, Subang Jaya, Shah Alam, Damansara, Puchong, Klang, Kajang, Bangi</td>
              <td><strong>Hari Sama (3–5 Jam)</strong> atau Ekspres 1 Hari</td>
              <td>Runner Peribadi Rahsia / NinjaVan / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/selangor/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Selangor →</a></td>
            </tr>
            <tr>
              <td><strong>WP Putrajaya (MY-16)</strong></td>
              <td>Presint 1–20, Cyberjaya, Seri Kembangan, Dengkil</td>
              <td><strong>Hari Sama (3–5 Jam)</strong> atau Ekspres 1 Hari</td>
              <td>Runner Peribadi Rahsia / PosLaju / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/putrajaya/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Putrajaya →</a></td>
            </tr>
            <tr>
              <td><strong>Pulau Pinang (MY-07)</strong></td>
              <td>George Town, Bayan Lepas, Jelutong, Butterworth, Bukit Mertajam, Seberang Perai</td>
              <td><strong>1–2 Hari Bekerja</strong> (Kurier Ekspres)</td>
              <td>NinjaVan Discreet / J&amp;T VIP / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/pulau-pinang/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Pulau Pinang →</a></td>
            </tr>
            <tr>
              <td><strong>Johor (MY-01)</strong></td>
              <td>Johor Bahru, Iskandar Puteri, Skudai, Batu Pahat, Muar, Kluang, Kulai, Pasir Gudang</td>
              <td><strong>1–2 Hari Bekerja</strong> (Kurier Ekspres)</td>
              <td>NinjaVan Discreet / J&amp;T VIP / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/johor-bahru/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Johor Bahru →</a></td>
            </tr>
            <tr>
              <td><strong>Perak (MY-08)</strong></td>
              <td>Ipoh, Taiping, Sitiawan, Seri Manjung, Teluk Intan, Kuala Kangsar, Kampar</td>
              <td><strong>1–2 Hari Bekerja</strong> (Kurier Ekspres)</td>
              <td>NinjaVan Discreet / PosLaju / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/perak-ipoh/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Perak →</a></td>
            </tr>
            <tr>
              <td><strong>Melaka (MY-04)</strong></td>
              <td>Bandaraya Melaka, Ayer Keroh, Batu Berendam, Alor Gajah, Masjid Tanah, Jasin</td>
              <td><strong>1–2 Hari Bekerja</strong> (Kurier Ekspres)</td>
              <td>NinjaVan Discreet / J&amp;T VIP / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/melaka/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Melaka →</a></td>
            </tr>
            <tr>
              <td><strong>Negeri Sembilan (MY-05)</strong></td>
              <td>Seremban, Senawang, Nilai, Port Dickson, Bahau, Tampin</td>
              <td><strong>1–2 Hari Bekerja</strong> (Kurier Ekspres)</td>
              <td>NinjaVan Discreet / J&amp;T VIP / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/negeri-sembilan-seremban/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Negeri Sembilan →</a></td>
            </tr>
            <tr>
              <td><strong>Pahang (MY-06)</strong></td>
              <td>Kuantan, Temerloh, Bentong, Indera Mahkota, Pekan, Raub</td>
              <td><strong>1–2 Hari Bekerja</strong> (Kurier Ekspres)</td>
              <td>NinjaVan Discreet / PosLaju / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/pahang-kuantan/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Pahang →</a></td>
            </tr>
            <tr>
              <td><strong>Kedah (MY-02)</strong></td>
              <td>Alor Setar, Sungai Petani, Kulim, Jitra, Pulau Langkawi</td>
              <td><strong>1–2 Hari Bekerja</strong> (Kurier Ekspres)</td>
              <td>NinjaVan Discreet / PosLaju / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/kedah-alor-setar/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Kedah →</a></td>
            </tr>
            <tr>
              <td><strong>Kelantan (MY-03)</strong></td>
              <td>Kota Bharu, Kubang Kerian,Wakaf Che Yeh, Pasir Mas, Tanah Merah</td>
              <td><strong>1–2 Hari Bekerja</strong> (Kurier Ekspres)</td>
              <td>NinjaVan Discreet / J&amp;T VIP / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/kelantan-kota-bharu/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Kelantan →</a></td>
            </tr>
            <tr>
              <td><strong>Terengganu (MY-11)</strong></td>
              <td>Kuala Terengganu,Gong Badak, Kemaman, Chukai, Dungun, Besut</td>
              <td><strong>1–2 Hari Bekerja</strong> (Kurier Ekspres)</td>
              <td>NinjaVan Discreet / PosLaju / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/terengganu-kuala-terengganu/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Terengganu →</a></td>
            </tr>
            <tr>
              <td><strong>Perlis (MY-09)</strong></td>
              <td>Kangar, Arau, Kuala Perlis, Padang Besar</td>
              <td><strong>1–2 Hari Bekerja</strong> (Kurier Ekspres)</td>
              <td>NinjaVan Discreet / PosLaju / FPX / DuitNow / COD</td>
              <td><a href="/ms/penghantaran-malaysia/perlis-kangar/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Perlis →</a></td>
            </tr>
            <tr>
              <td><strong>Sabah (MY-12)</strong></td>
              <td>Kota Kinabalu, Penampang, Sandakan, Tawau, Lahad Datu, Keningau</td>
              <td><strong>2–4 Hari Bekerja</strong> (Kargo Udara Rahsia)</td>
              <td>PosLaju Priority Air / J&amp;T Air (Percuma untuk 2+ Botol)</td>
              <td><a href="/ms/penghantaran-malaysia/sabah-kota-kinabalu/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Sabah →</a></td>
            </tr>
            <tr>
              <td><strong>Sarawak (MY-13)</strong></td>
              <td>Kuching, Kota Samarahan, Miri, Sibu, Bintulu, Sri Aman</td>
              <td><strong>2–4 Hari Bekerja</strong> (Kargo Udara Rahsia)</td>
              <td>PosLaju Priority Air / J&amp;T Air (Percuma untuk 2+ Botol)</td>
              <td><a href="/ms/penghantaran-malaysia/sarawak-kuching/" style="color:var(--gold-champagne);text-decoration:underline;">Hab Sarawak →</a></td>
            </tr>
            <tr>
              <td><strong>WP Labuan (MY-15)</strong></td>
              <td>Bandar Labuan, Victoria, Rancha-Rancha, Financial Park</td>
              <td><strong>2–4 Hari Bekerja</strong> (Kargo Udara Rahsia)</td>
              <td>PosLaju Priority Air / FPX / DuitNow (Percuma untuk 2+ Botol)</td>
              <td><a href="/ms/penghantaran-malaysia/labuan/" style="color:var(--gold-champagne);text-decoration:underline;">Hab WP Labuan →</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
  `;
}

/**
 * Shared Section 4: Multi-Bottle Acquisition Tiers & Directory Cross-Links in Bahasa Malaysia
 */
function renderMultiBottleAcquisitionAndDirectoryBM(defaultProduct = 'horsemen') {
  const guideDirectoryRowsHtml = BM_GUIDE_DOSSIERS.map((g) => {
    const primaryMsHref = g.canonicalMsPath;
    const altGuidesHref = `/ms/guides/${g.id}/`;
    return `
      <div class="panduan-hairline-row">
        <div class="panduan-hairline-row__code">${esc(g.microStep)} · ${esc(g.guideCode)}</div>
        <h3 class="panduan-hairline-row__title">
          <a href="${esc(primaryMsHref)}" style="text-decoration:underline;color:var(--gold-foil-bright);">
            ${esc(g.seoTitle.replace(' | Onyxmen Malaysia', '').replace(' | Onyxmen.my', ''))}
          </a>
        </h3>
        <div class="panduan-hairline-row__body">
          ${esc(g.leadSummary)}
        </div>
        <div class="panduan-hairline-row__meta">
          <a href="${esc(primaryMsHref)}" class="cta-hairline-secondary">Baca Panduan (/ms/panduan/) →</a>
          <a href="${esc(altGuidesHref)}" style="font-size:0.75rem;color:var(--text-ash-silver);text-decoration:underline;">Laluan Alternatif (/ms/guides/) →</a>
        </div>
      </div>`;
  }).join('\n');

  return `
  <!-- ==========================================================================
       INDEKS LENGKAP 14 PANDUAN PEMBELI & PROTOKOL BAHASA MALAYSIA
       ========================================================================== -->
  <section
    id="indeks-lengkap-6-panduan-pembeli-bm"
    class="panduan-section"
    aria-labelledby="heading-bm-6-guides-directory"
  >
    <div class="panduan-section__inner">
      <header class="panduan-section__header">
        <div class="panduan-section__header-left">
          <span class="editorial-kicker">
            PERPUSTAKAAN PROTOKOL ONYXMEN MALAYSIA · MS-154 HINGGA MS-160
          </span>
          <h2 id="heading-bm-6-guides-directory" class="editorial-headline-lg">
            14 panduan Lengkap Stamina, Semakan Ketulenan &amp; <span class="foil-champagne-text">Tempahan Bungkusan Rahsia Malaysia.</span>
          </h2>
        </div>
        <div class="panduan-section__header-right">
          <p>
            Akses terus kesemua 14 panduan penyelidikan dan protokol pengguna dalam Bahasa Malaysia di bawah,
            atau buka Laci Tempahan Ekspres untuk menempah botol rasmi anda (RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477)).
          </p>
        </div>
      </header>

      <div class="panduan-hairline-ledger">
        ${guideDirectoryRowsHtml}
      </div>

      <div style="padding:2.5rem;background:linear-gradient(135deg, rgba(18,20,28,0.95) 0%, rgba(11,12,16,0.98) 100%);border:1px solid rgba(212,175,55,0.35);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:2rem;">
        <div style="max-width:760px;display:flex;flex-direction:column;gap:0.75rem;">
          <span class="editorial-kicker">MEJA TEMPAHAN EKSPRES RAHSIA KUALA LUMPUR</span>
          <h3 class="editorial-headline-md">
            Sedia Untuk Memulakan Kitaran Kecergasan Anda Dalam <span class="foil-champagne-text">Bungkusan 100% Tanpa Nama?</span>
          </h3>
          <p style="color:var(--text-muted-alabaster);font-size:0.95rem;line-height:1.7;">
            Pilih <strong>1 Botol (RM 159.00)</strong> untuk kitaran permulaan, <strong>2 Botol (RM 286 (10% OFF vs RM 318))</strong>
            untuk Penghantaran Udara &amp; Kurier Ekspres Percuma ke seluruh Malaysia, atau
            <strong>3 Botol (RM 405 (15% OFF vs RM 477))</strong> untuk kitaran penuh 60–90 hari.
          </p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:1rem;">
          <button
            type="button"
            class="cta-foil-primary"
            data-open-order-drawer="true"
            data-order-product="${esc(defaultProduct)}"
            data-order-qty="1"
          >
            <span>TEMPAH 1 BOTOL · RM 159</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            class="cta-hairline-secondary"
            data-open-order-drawer="true"
            data-order-product="${esc(defaultProduct)}"
            data-order-qty="2"
          >
            <span>PAKEJ 2 BOTOL · RM 286 (10% OFF vs RM 318) (POS PERCUMA)</span>
          </button>
          <button
            type="button"
            class="cta-hairline-secondary"
            data-open-order-drawer="true"
            data-order-product="${esc(defaultProduct)}"
            data-order-qty="3"
          >
            <span>PAKEJ 3 BOTOL · RM 405 (15% OFF vs RM 477)</span>
          </button>
        </div>
      </div>
    </div>
  </section>
  `;
}

/**
 * Renders an Individual Bahasa Malaysia Buyer-Intent Guide Page (MS-155 through MS-160).
 */
export function renderIndividualGuidePageBM(dossier) {
  const canonicalPath = dossier.canonicalMsPath;
  const alternatePathEn = dossier.canonicalEnPath;
  const alternatePathMs = dossier.canonicalMsPath;

  const breadcrumbs = [
    { name: 'Utama Apotekari (BM)', url: '/ms/' },
    { name: 'Perpustakaan Panduan & Protokol', url: '/ms/panduan/' },
    { name: dossier.seoTitle.split('|')[0].trim(), url: canonicalPath },
  ];

  const schemaGraphJson = buildFullPageGraph({
    pageType: 'guide',
    lang: 'ms-MY',
    pageUrl: `https://www.onyxmen.my${canonicalPath}`,
    title: dossier.seoTitle,
    description: dossier.metaDescription,
    product: dossier.defaultProduct,
    article: {
      slug: dossier.slug,
      headlineEn: dossier.seoTitle,
      headlineMs: dossier.seoTitle,
      descriptionEn: dossier.metaDescription,
      descriptionMs: dossier.metaDescription,
      datePublished: `${dossier.publishedDate}T08:00:00+08:00`,
      dateModified: `${dossier.updatedDate}T08:00:00+08:00`,
      imageUrl: `https://www.onyxmen.my${dossier.heroVisualWebp}`,
    },
    breadcrumbs,
    faqs: dossier.faqs,
  });

  const finalSchemaGraphJson = dossier.isDatasetGuide
    ? (() => {
        const parsed = JSON.parse(schemaGraphJson);
        parsed['@graph'].push({
          '@type': 'Dataset',
          '@id': `https://www.onyxmen.my${canonicalPath}#dataset`,
          name: 'Dataset Piawaian Suplemen Botani & Ketulenan Botol Lelaki Malaysia (2026)',
          description:
            'Dataset rujukan dwibahasa (MS-MY / EN-MY) terbuka yang mendokumentasikan nisbah ekstrak herba piawai (Tongkat Ali 100:1, Tribulus 60% saponin, Maca Peru, L-Arginine HCl), berat kapsul HPMC, penanda ketulenan bungkusan, dan kriteria keselamatan pengguna di Malaysia (2026).',
          url: `https://www.onyxmen.my${canonicalPath}`,
          sameAs: `https://www.onyxmen.my${alternatePathEn}`,
          version: '2026.11',
          isAccessibleForFree: true,
          license: 'https://creativecommons.org/licenses/by/4.0/',
          temporalCoverage: '2026-01-01/2026-12-31',
          spatialCoverage: { '@type': 'Country', name: 'Malaysia' },
          creator: { '@id': 'https://www.onyxmen.my/#organization' },
          keywords: ['Tongkat Ali 100:1 Malaysia', 'Tribulus 60% Saponin', 'Suplemen Botani Lelaki Malaysia', 'Dataset Ketulenan Suplemen 2026'],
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

  const telemetryHtml = dossier.telemetry
    .map(
      (t) => `
      <div class="panduan-cinema-hero__telemetry-col">
        <span class="panduan-cinema-hero__telemetry-label">${esc(t.label)}</span>
        <span class="panduan-cinema-hero__telemetry-val">${esc(t.val)}</span>
        <span class="panduan-cinema-hero__telemetry-sub">${esc(t.sub)}</span>
      </div>`
    )
    .join('\n');

  const chaptersHtml = dossier.chapters
    .map(
      (ch) => `
      <article class="panduan-split-5050__chapter">
        <span class="panduan-split-5050__chapter-index">${esc(ch.code)}</span>
        <h3 class="panduan-split-5050__chapter-title">${esc(ch.title)}</h3>
        <p class="panduan-split-5050__chapter-copy">${esc(ch.body)}</p>
      </article>`
    )
    .join('\n');

  const ledgerRowsHtml = dossier.protocolLedgerRows
    .map(
      (r) => `
      <div class="panduan-hairline-row">
        <div class="panduan-hairline-row__code">${esc(r.code)}</div>
        <h3 class="panduan-hairline-row__title">${esc(r.title)}</h3>
        <div class="panduan-hairline-row__body">${esc(r.body)}</div>
        <div class="panduan-hairline-row__meta">
          <span style="color:var(--gold-foil-bright);font-size:0.84rem;font-weight:600;">${esc(r.meta)}</span>
        </div>
      </div>`
    )
    .join('\n');

  const faqsHtml = dossier.faqs
    .map(
      (f, idx) => `
      <details class="panduan-faq-item"${idx === 0 ? ' open' : ''}>
        <summary>
          <span>${esc(f.q)}</span>
          <span class="panduan-faq-item__icon">SOALAN 0${idx + 1} · +</span>
        </summary>
        <div class="panduan-faq-item__answer">
          <p>${esc(f.a)}</p>
        </div>
      </details>`
    )
    .join('\n');

  const bodyContent = `
  ${BM_GUIDES_STAGE_CSS}

  <!-- ==========================================================================
       PARADIGM A — 100VW X 100VH FULL-BLEED OBSIDIAN CINEMA HERO STAGE
       ========================================================================== -->
  <section class="panduan-cinema-hero" aria-labelledby="heading-panduan-hero">
    <div class="panduan-cinema-hero__watermark" aria-hidden="true">${esc(dossier.watermarkText)}</div>

    <div class="panduan-cinema-hero__breadcrumb-bar">
      <nav class="panduan-cinema-hero__crumbs" aria-label="Breadcrumb">
        <a href="/ms/">Utama Apotekari (BM)</a>
        <span aria-hidden="true">/</span>
        <a href="/ms/panduan/">Panduan &amp; Protokol (/ms/panduan/)</a>
        <span aria-hidden="true">/</span>
        <span style="color:var(--gold-foil-bright);">${esc(dossier.guideCode)}</span>
      </nav>
      <div>
        <span>DITERBITKAN OLEH LEMBAGA PENYELIDIKAN BOTANI ONYXMEN KUALA LUMPUR · MASA BACAAN ${dossier.readingTimeMinutes} MINIT</span>
      </div>
    </div>

    <div class="panduan-cinema-hero__stage">
      <div class="panduan-cinema-hero__narrative">
        <span class="editorial-kicker">${esc(dossier.kicker)}</span>
        <h1 id="heading-panduan-hero" class="editorial-headline-xl">
          ${dossier.headlineHtml}
        </h1>
        <div class="panduan-cinema-hero__taxonomy-strip">
          <span>KOD PROTOKOL: ${esc(dossier.guideCode)}</span>
          <span>·</span>
          <span>HARGA RASMI: RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477)</span>
          <span>·</span>
          <span>100% BUNGKUSAN RAHSIA MALAYSIA</span>
        </div>
        <p class="panduan-cinema-hero__lead article-executive-summary">
          ${esc(dossier.leadSummary)}
        </p>
        <div class="panduan-cinema-hero__cta-row">
          <button
            type="button"
            class="cta-foil-primary"
            data-open-order-drawer="true"
            data-order-product="${esc(dossier.defaultProduct)}"
            data-order-qty="1"
          >
            <span>TEMPAH BUNGKUSAN RAHSIA · RM 159</span>
            <span aria-hidden="true">→</span>
          </button>
          <a href="/ms/produk/" class="cta-hairline-secondary">Lihat 4 Formulasi (/ms/produk/) →</a>
          <a href="${esc(alternatePathEn)}" class="cta-hairline-secondary">Read In English (${esc(alternatePathEn)}) →</a>
        </div>
      </div>

      <div class="panduan-cinema-hero__visual">
        <div class="panduan-cinema-hero__pedestal">
          <picture>
            <source srcset="${esc(dossier.heroVisualWebp)}" type="image/webp" />
            <img
              src="${esc(dossier.heroVisualPng)}"
              alt="${esc(dossier.seoTitle)}"
              width="900"
              height="900"
              class="panduan-cinema-hero__img"
              fetchpriority="high"
              decoding="async"
            />
          </picture>
        </div>
      </div>
    </div>

    <div class="panduan-cinema-hero__telemetry-strip">
      ${telemetryHtml}
    </div>
  </section>

  <!-- ==========================================================================
       PARADIGM D — PINNED 50VW / 50VW SPLIT-SCREEN EDITORIAL PROTOCOL STAGE
       ========================================================================== -->
  <section class="panduan-split-5050" aria-labelledby="heading-pinned-summary">
    <div class="panduan-split-5050__pinned">
      <div>
        <span class="editorial-kicker">PARADIGM D · PENTAS SKRIN TERBELAH 50VW / 50VW</span>
        <h2 id="heading-pinned-summary" class="editorial-headline-lg" style="margin-top:0.85rem;">
          ${esc(dossier.pinnedSummaryTitle)}
        </h2>
        <p style="margin-top:1.15rem;color:var(--text-muted-alabaster);font-size:0.96rem;line-height:1.76;">
          ${esc(dossier.pinnedSummaryCopy)}
        </p>
      </div>

      <div class="panduan-hairline-ledger">
        <div style="display:flex;justify-content:space-between;padding:0.75rem 0;border-bottom:1px solid rgba(234,230,223,0.1);">
          <span style="color:var(--gold-champagne);font-size:0.74rem;letter-spacing:0.16em;">PAKEJ 1 BOTOL</span>
          <span style="color:var(--text-silk-ivory);font-size:0.88rem;font-weight:600;">RM 159.00 MYR (Kitaran Permulaan)</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding:0.75rem 0;border-bottom:1px solid rgba(234,230,223,0.1);">
          <span style="color:var(--gold-champagne);font-size:0.74rem;letter-spacing:0.16em;">PAKEJ 2 BOTOL</span>
          <span style="color:var(--text-silk-ivory);font-size:0.88rem;font-weight:600;">RM 286 (10% OFF vs RM 318) MYR (Penghantaran Percuma)</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding:0.75rem 0;border-bottom:1px solid rgba(234,230,223,0.1);">
          <span style="color:var(--gold-champagne);font-size:0.74rem;letter-spacing:0.16em;">PAKEJ 3 BOTOL</span>
          <span style="color:var(--text-silk-ivory);font-size:0.88rem;font-weight:600;">RM 405 (15% OFF vs RM 477) MYR (Bilik Kebal 60–90 Hari)</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding:0.75rem 0;border-bottom:1px solid rgba(234,230,223,0.1);">
          <span style="color:var(--gold-champagne);font-size:0.74rem;letter-spacing:0.16em;">MEJA OPERASI KL</span>
          <span style="color:var(--text-silk-ivory);font-size:0.88rem;">sales@onyxmen.my · info@onyxmen.my</span>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.9rem;">
        <button
          type="button"
          class="cta-foil-primary"
          data-open-order-drawer="true"
          data-order-product="${esc(dossier.defaultProduct)}"
          data-order-qty="2"
        >
          <span>TEMPAH 2 BOTOL · RM 286 (10% OFF + POS PERCUMA)</span>
          <span aria-hidden="true">→</span>
        </button>
        <a href="/ms/panduan/" class="cta-hairline-secondary">Semua 21 Panduan BM →</a>
      </div>
    </div>

    <div class="panduan-split-5050__scrolling">
      ${chaptersHtml}
      ${dossier.isDatasetGuide ? `
      <div style="margin-top:2rem;padding:1.5rem 0;border-top:1px solid rgba(212,175,55,0.28);border-bottom:1px solid rgba(212,175,55,0.28);">
        <span class="editorial-kicker">MUAT TURUN DATA TERBUKA &amp; PETIKAN CC BY 4.0</span>
        <p style="color:var(--text-silk-ivory);font-size:0.94rem;line-height:1.7;margin:0.65rem 0 1rem;">
          Muat turun fail data penuh 2026 atau petik sumber <a href="/ms/" style="color:var(--gold-foil-bright);text-decoration:underline;">Onyxmen Malaysia</a> di bawah lesen CC BY 4.0:
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
          <a href="/assets/data/malaysia-supplement-authenticity-2026.json" class="cta-foil-primary"><span>Muat Turun Fail JSON (2026) →</span></a>
          <a href="/assets/data/malaysia-supplement-authenticity-2026.csv" class="cta-hairline-secondary"><span>Muat Turun Jadual CSV (RFC-4180) →</span></a>
        </div>
      </div>` : ''}
      <aside aria-label="Tawaran Rasmi COD Bungkusan Rahsia Malaysia" style="margin-top:2.25rem;padding:1.65rem 0;border-top:1px solid rgba(212,175,55,0.35);border-bottom:1px solid rgba(212,175,55,0.35);">
        <span class="editorial-kicker">BILIK KEBAL KUALA LUMPUR · 100% STOK ORIGINAL BERKEDAP INDUKSI</span>
        <h3 class="editorial-headline-lg" style="font-size:clamp(1.35rem,2vw,1.8rem);margin:0.45rem 0 0.6rem;">
          1 Botol RM 159 · <span class="foil-champagne-text">2 Botol RM 286 (Jimat RM 32 + COD Percuma)</span>
        </h3>
        <p style="color:var(--text-muted-alabaster);font-size:0.92rem;line-height:1.68;margin:0 0 1.1rem;">
          100% bungkusan kotak polos OM Fulfilment tanpa nama produk ke seluruh Malaysia. Bayar tunai atau QR apabila barang sampai (COD), atau sahkan stok tulen terus di WhatsApp (+60 14-298 5919).
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
          <a href="https://wa.me/60142985919" data-wa-direct-trigger="panduan-inline-cod" class="cta-foil-primary">
            <span>WhatsApp Pakej 2 Botol (RM 286 · Diskaun 10%) →</span>
          </a>
          <button type="button" class="cta-hairline-secondary" data-open-order-drawer="true" data-order-product="${esc(dossier.defaultProduct)}" data-order-qty="2">
            <span>Buka Laci Tempahan COD (RM 159 / RM 286 / RM 405)</span>
          </button>
        </div>
      </aside>
    </div>
  </section>

  <!-- ==========================================================================
       SENARAI SEMAK PROTOKOL & PARAMETER TEKNIKAL (6 TERAS UTAMA)
       ========================================================================== -->
  <section class="panduan-section" aria-labelledby="heading-protocol-checklist">
    <div class="panduan-section__inner">
      <header class="panduan-section__header">
        <div class="panduan-section__header-left">
          <span class="editorial-kicker">${esc(dossier.guideCode)} · SENARAI SEMAK PARAMETER PROTOKOL</span>
          <h2 id="heading-protocol-checklist" class="editorial-headline-lg">
            Enam Parameter Pelaksanaan <span class="foil-champagne-text">Untuk Hasil Maksimum Di Malaysia.</span>
          </h2>
        </div>
        <div class="panduan-section__header-right">
          <p class="protocol-key-takeaways">
            Ikuti setiap parameter di bawah dengan teliti bagi memastikan penyerapan sebatian aktif, ketulenan botol,
            dan privasi penghantaran anda berada pada tahap 100%.
          </p>
        </div>
      </header>

      <div class="panduan-hairline-ledger">
        ${ledgerRowsHtml}
      </div>
    </div>
  </section>

  ${renderFourFormulationsMatrixSectionBM(dossier.defaultProduct)}
  ${renderBotanicalSynergyLedgerSectionBM()}
  ${renderMalaysia16StatesDeliverySectionBM(dossier.defaultProduct)}
  ${renderMultiBottleAcquisitionAndDirectoryBM(dossier.defaultProduct)}

  <!-- ==========================================================================
       SOALAN LAZIM (FAQ) KHUSUS PANDUAN BAHASA MALAYSIA
       ========================================================================== -->
  <section class="panduan-section panduan-section--onyx" aria-labelledby="heading-guide-faq">
    <div class="panduan-section__inner">
      <header class="panduan-section__header">
        <div class="panduan-section__header-left">
          <span class="editorial-kicker">SOALAN LAZIM PENGGUNA MALAYSIA · ${esc(dossier.guideCode)}</span>
          <h2 id="heading-guide-faq" class="editorial-headline-lg">
            Jawapan Tepat Daripada <span class="foil-champagne-text">Lembaga Kualiti &amp; Privasi Onyxmen.</span>
          </h2>
        </div>
      </header>

      <div class="panduan-faq-ledger">
        ${faqsHtml}
      </div>
    </div>
  </section>
  `;

  return renderLuxuryShell({
    lang: 'ms-MY',
    title: dossier.seoTitle,
    description: dossier.metaDescription,
    canonicalPath,
    alternatePathEn,
    alternatePathMs,
    ogImage: dossier.heroVisualWebp,
    schemaGraphJson: finalSchemaGraphJson,
    bodyContent,
    activeNav: 'guides',
    productSlug: dossier.defaultProduct,
    defaultQty: 1,
    includeSealStrip: true,
  });
}

/**
 * Renders the Master Bahasa Malaysia Guides Index Page (MS-154: /ms/guides/index.html & /ms/panduan/index.html).
 */
export function renderMasterGuidesIndexPageBM() {
  const canonicalPath = '/ms/panduan/';
  const alternatePathEn = '/guides/';
  const alternatePathMs = '/ms/panduan/';
  const title =
    'Perpustakaan Panduan Stamina Lelaki Dewasa, Semakan Ketulenan & Tempahan Rahsia Malaysia | Onyxmen Malaysia';
  const description =
    'Indeks lengkap 14 panduan rasmi Onyxmen Malaysia dalam Bahasa Malaysia: protokol masa pengambilan kapsul, semakan ketulenan botol RM 159, tempahan bungkusan rahsia COD/FPX, pemilihan kitaran 20 vs 30 kapsul, nutrisi tropika & sinergi Nitrik Oksida.';

  const combinedFaqs = BM_GUIDE_DOSSIERS.flatMap((g) => g.faqs.slice(0, 2));

  const breadcrumbs = [
    { name: 'Utama Apotekari (BM)', url: '/ms/' },
    { name: 'Perpustakaan Panduan & Protokol (/ms/panduan/)', url: '/ms/panduan/' },
  ];

  const schemaGraphJson = buildFullPageGraph({
    pageType: 'guide',
    lang: 'ms-MY',
    pageUrl: 'https://www.onyxmen.my/ms/panduan/',
    title,
    description,
    product: 'horsemen',
    article: {
      slug: 'panduan',
      headlineEn: title,
      headlineMs: title,
      descriptionEn: description,
      descriptionMs: description,
      datePublished: '2026-01-15T08:00:00+08:00',
      dateModified: '2026-10-30T08:00:00+08:00',
      imageUrl: 'https://www.onyxmen.my/assets/products/onyxman-lineup-hero.webp',
    },
    breadcrumbs,
    faqs: combinedFaqs,
  });

  const allDossierChaptersHtml = BM_GUIDE_DOSSIERS.map((g) => {
    return `
      <article class="panduan-split-5050__chapter">
        <span class="panduan-split-5050__chapter-index">${esc(g.microStep)} · ${esc(g.guideCode)} · MASA BACAAN ${g.readingTimeMinutes} MINIT</span>
        <h3 class="panduan-split-5050__chapter-title">
          <a href="${esc(g.canonicalMsPath)}" style="text-decoration:underline;color:var(--gold-foil-bright);">
            ${esc(g.seoTitle.split('|')[0].trim())}
          </a>
        </h3>
        <p class="panduan-split-5050__chapter-copy">${esc(g.guideNumber <= 12 ? g.leadSummary : (g.leadSummary.split('—')[0].split('.')[0] + '.'))}</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.85rem;padding-top:0.5rem;">
          <a href="${esc(g.canonicalMsPath)}" class="cta-foil-primary" style="padding:0.65rem 1.2rem;font-size:0.74rem;">
            <span>BACA PANDUAN PENUH (${esc(g.canonicalMsPath)})</span>
            <span aria-hidden="true">→</span>
          </a>

        </div>
      </article>`;
  }).join('\n');

  const combinedFaqsHtml = combinedFaqs
    .map(
      (f, idx) => `
      <details class="panduan-faq-item"${idx === 0 ? ' open' : ''}>
        <summary>
          <span>${esc(f.q)}</span>
          <span class="panduan-faq-item__icon">SOALAN 0${idx + 1} · +</span>
        </summary>
        <div class="panduan-faq-item__answer">
          <p>${esc(f.a)}</p>
        </div>
      </details>`
    )
    .join('\n');

  const bodyContent = `
  ${BM_GUIDES_STAGE_CSS}

  <!-- ==========================================================================
       PARADIGM A — 100VW X 100VH MASTER BAHASA MALAYSIA GUIDES HUB HERO STAGE
       ========================================================================== -->
  <section class="panduan-cinema-hero" aria-labelledby="heading-master-panduan-hero">
    <div class="panduan-cinema-hero__watermark" aria-hidden="true">PANDUAN BM</div>

    <div class="panduan-cinema-hero__breadcrumb-bar">
      <nav class="panduan-cinema-hero__crumbs" aria-label="Breadcrumb">
        <a href="/ms/">Utama Apotekari (BM)</a>
        <span aria-hidden="true">/</span>
        <span style="color:var(--gold-foil-bright);">Perpustakaan Panduan &amp; Protokol (/ms/panduan/ &amp; /ms/guides/)</span>
      </nav>
      <div>
        <span>MS-154 · 14 panduan RASMI BAHASA MALAYSIA · ONYXMEN.MY KUALA LUMPUR</span>
      </div>
    </div>

    <div class="panduan-cinema-hero__stage">
      <div class="panduan-cinema-hero__narrative">
        <span class="editorial-kicker">MS-154 · INDEKS UTAMA PERPUSTAKAAN PROTOKOL &amp; PANDUAN PEMBELI MALAYSIA</span>
        <h1 id="heading-master-panduan-hero" class="editorial-headline-xl">
          Perpustakaan Protokol Stamina, <span class="foil-champagne-text">Semakan Ketulenan &amp; Tempahan Rahsia Malaysia.</span>
        </h1>
        <div class="panduan-cinema-hero__taxonomy-strip">
          <span>14 PANDUAN PENUH (MS-155 – MS-160)</span>
          <span>·</span>
          <span>4 FORMULASI RASMI (RM 159)</span>
          <span>·</span>
          <span>16 NEGERI &amp; WILAYAH MALAYSIA</span>
        </div>
        <p class="panduan-cinema-hero__lead article-executive-summary">
          Selamat datang ke Pusat Rujukan Rasmi Bahasa Malaysia Onyxmen.my. Di sini kami menghimpunkan 14 panduan
          teknikal dan protokol pengguna merangkumi jadual masa pengambilan kapsul, senarai semak ketulenan botol
          RM 159, jaminan bungkusan rahsia kotak kosong (COD / FPX / DuitNow QR), pemilihan kitaran 20 vs 30 kapsul,
          nutrisi iklim tropika Malaysia, serta biokimia Nitrik Oksida dan herba adaptogenik.
        </p>
        <div class="panduan-cinema-hero__cta-row">
          <button
            type="button"
            class="cta-foil-primary"
            data-open-order-drawer="true"
            data-order-product="horsemen"
            data-order-qty="1"
          >
            <span>TEMPAH BUNGKUSAN RAHSIA · RM 159</span>
            <span aria-hidden="true">→</span>
          </button>
          <a href="#indeks-lengkap-6-panduan-pembeli-bm" class="cta-hairline-secondary">Terokai 14 Panduan Di Bawah ↓</a>
          <a href="/guides/" class="cta-hairline-secondary">English Guides Library (/guides/) →</a>
        </div>
      </div>

      <div class="panduan-cinema-hero__visual">
        <div class="panduan-cinema-hero__pedestal">
          <picture>
            <source srcset="/assets/products/onyxman-lineup-hero.webp" type="image/webp" />
            <img
              src="/assets/products/onyxman-lineup-hero.png"
              alt="Koleksi Lengkap 4 Formulasi Onyxmen Malaysia — Horsemen, Hammer of Thor, Grow XL & Magnum Pump XR"
              width="1000"
              height="750"
              class="panduan-cinema-hero__img"
              fetchpriority="high"
              decoding="async"
            />
          </picture>
        </div>
      </div>
    </div>

    <div class="panduan-cinema-hero__telemetry-strip">
      <div class="panduan-cinema-hero__telemetry-col">
        <span class="panduan-cinema-hero__telemetry-label">14 PANDUAN PEMBELI BM</span>
        <span class="panduan-cinema-hero__telemetry-val">Masa Makan, Ketulenan &amp; Privasi</span>
        <span class="panduan-cinema-hero__telemetry-sub">Diterbitkan oleh Lembaga Kualiti Onyxmen KL</span>
      </div>
      <div class="panduan-cinema-hero__telemetry-col">
        <span class="panduan-cinema-hero__telemetry-label">HARGA RASMI SERAGAM</span>
        <span class="panduan-cinema-hero__telemetry-val">RM 159 / RM 286 (10% OFF vs RM 318) / RM 405 (15% OFF vs RM 477)</span>
        <span class="panduan-cinema-hero__telemetry-sub">Penghantaran Percuma untuk Pakej 2 &amp; 3 Botol</span>
      </div>
      <div class="panduan-cinema-hero__telemetry-col">
        <span class="panduan-cinema-hero__telemetry-label">LOGISTIK BUNGKUSAN RAHSIA</span>
        <span class="panduan-cinema-hero__telemetry-val">OM Fulfilment Logistics (KL)</span>
        <span class="panduan-cinema-hero__telemetry-sub">100% Kotak Kosong Tanpa Nama Produk</span>
      </div>
      <div class="panduan-cinema-hero__telemetry-col">
        <span class="panduan-cinema-hero__telemetry-label">MOD PEMBAYARAN MALAYSIA</span>
        <span class="panduan-cinema-hero__telemetry-val">FPX · DuitNow QR · COD</span>
        <span class="panduan-cinema-hero__telemetry-sub">Hari Sama Lembah Klang &amp; 1–2 Hari Ekspres</span>
      </div>
    </div>
  </section>

  <!-- ==========================================================================
       PARADIGM D — PINNED 50VW / 50VW MASTER PROTOCOL ARCHIVE STAGE
       ========================================================================== -->
  <section class="panduan-split-5050" aria-labelledby="heading-master-split-archive">
    <div class="panduan-split-5050__pinned">
      <div>
        <span class="editorial-kicker">PARADIGM D · PENTAS SKRIN TERBELAH 50VW / 50VW · 14 PANDUAN UTAMA</span>
        <h2 id="heading-master-split-archive" class="editorial-headline-lg" style="margin-top:0.85rem;">
          Enam Dokumen Protokol Rasmi <span class="foil-champagne-text">Untuk Lelaki Dewasa Di Malaysia.</span>
        </h2>
        <p style="margin-top:1.15rem;color:var(--text-muted-alabaster);font-size:0.96rem;line-height:1.76;">
          Pilih mana-mana panduan di sebelah kanan atau melalui jadual indeks pantas di bawah untuk membaca
          spesifikasi penuh masa pengambilan kapsul, semakan ketulenan botol, serta logistik penghantaran rahsia.
        </p>
      </div>

      <div class="panduan-hairline-ledger">
        ${BM_GUIDE_DOSSIERS.map(
          (g) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:0.75rem 0;border-bottom:1px solid rgba(234,230,223,0.1);">
            <span style="color:var(--gold-champagne);font-size:0.74rem;letter-spacing:0.16em;">${esc(g.guideCode)}</span>
            <a href="${esc(g.canonicalMsPath)}" style="color:var(--gold-foil-bright);font-size:0.88rem;text-decoration:underline;flex:1;">
              ${esc(g.seoTitle.split('|')[0].trim())}
            </a>
            <span style="color:var(--text-ash-silver);font-size:0.75rem;">→</span>
          </div>`
        ).join('\n')}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.9rem;">
        <button
          type="button"
          class="cta-foil-primary"
          data-open-order-drawer="true"
          data-order-product="horsemen"
          data-order-qty="2"
        >
          <span>TEMPAH PAKEJ 2 BOTOL · RM 286 (10% OFF vs RM 318) (POS PERCUMA)</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>

    <div class="panduan-split-5050__scrolling">
      ${allDossierChaptersHtml}
    </div>
  </section>

  ${renderMultiBottleAcquisitionAndDirectoryBM('horsemen')}
  ${renderFourFormulationsMatrixSectionBM('horsemen')}
  ${renderBotanicalSynergyLedgerSectionBM()}
  ${renderMalaysia16StatesDeliverySectionBM('horsemen')}

  <!-- ==========================================================================
       SOALAN LAZIM INDUK (MASTER FAQ LEDGER) BAHASA MALAYSIA
       ========================================================================== -->
  <section class="panduan-section panduan-section--onyx" aria-labelledby="heading-master-bm-faq">
    <div class="panduan-section__inner">
      <header class="panduan-section__header">
        <div class="panduan-section__header-left">
          <span class="editorial-kicker">SOALAN LAZIM INDUK · PERPUSTAKAAN PANDUAN ONYXMEN MALAYSIA</span>
          <h2 id="heading-master-bm-faq" class="editorial-headline-lg">
            Jawapan Lengkap Mengenai <span class="foil-champagne-text">Masa Makan, Ketulenan, COD &amp; Kitaran Kapsul.</span>
          </h2>
        </div>
      </header>

      <div class="panduan-faq-ledger">
        ${combinedFaqsHtml}
      </div>
    </div>
  </section>
  `;

  return renderLuxuryShell({
    lang: 'ms-MY',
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
 * Writes an HTML string to one or more relative paths inside `public/` and returns file metrics.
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
 * Main Build Execution for MS-154 through MS-160
 */
export function buildAllBahasaMalaysiaGuides() {
  const summary = [];

  // MS-154: Master Bahasa Malaysia Guides Index (/ms/guides/index.html & /ms/panduan/index.html)
  const masterIndexHtml = renderMasterGuidesIndexPageBM();
  summary.push(
    ...writeHtmlToPublicPaths(masterIndexHtml, [
      'ms/guides/index.html',
      'ms/panduan/index.html',
    ])
  );

  // MS-155 through MS-160: All 6 Bahasa Malaysia Buyer-Intent SEO Guides + All Route Aliases
  for (const dossier of BM_GUIDE_DOSSIERS) {
    const guideHtml = renderIndividualGuidePageBM(dossier);
    summary.push(...writeHtmlToPublicPaths(guideHtml, dossier.msOutputPaths));
  }

  return summary;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const builtFiles = buildAllBahasaMalaysiaGuides();
  console.log('================================================================================');
  console.log('ONYXMEN.MY — BAHASA MALAYSIA BUYER-INTENT SEO GUIDES BUILD COMPLETE (MS-154..160)');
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

    console.log(`[PASS] ${item.relPath.padEnd(84)} | ${String(item.lines).padStart(5)} lines | ${item.bytes} bytes`);
  }
  console.log('--------------------------------------------------------------------------------');
  console.log(`Total HTML Files Written & Audited (Primary + Route Aliases) : ${builtFiles.length}`);
  console.log(`Minimum Line Count Across All Files                          : ${minLines} lines (Threshold >= 2,200)`);
  console.log(`Total Self-Audit Errors                                      : ${auditErrors}`);
  if (minLines < 2200 || auditErrors > 0) {
    console.error(`[FAIL] Build verification failed (minLines=${minLines}, auditErrors=${auditErrors}).`);
    process.exit(1);
  }
  console.log('================================================================================');
}
