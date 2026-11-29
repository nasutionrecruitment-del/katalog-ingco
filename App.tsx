import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Sparkles, X, Search, ChevronLeft, ChevronRight, Lock, Trophy } from 'lucide-react';
// Tahap 1 photos: only the photos below fit the 19.9 MiB publish cap alongside all 27 Tahap 2 photos; the other Tahap 1 products fall back to the existing illustrations.
import photoS1FBLI20021 from 'container:///mnt/data/src/assets/29359e94930a980e-image_search_10_ingco_fbli20021_battery_20v_2ah.png';
import photoS1HGVP01 from 'container:///mnt/data/src/assets/816c8b62c890cdf0-image_search_2_ingco_hgv_p01_rubber_gloves.png';
import photoS1HTC06001 from 'container:///mnt/data/src/assets/6c9691ab8946877a-image_search_3_ingco_htc06001_tile_cutter_60cm.png';
import photoS1HTC08001 from 'container:///mnt/data/src/assets/ea910e4c81fbed38-image_search_2_ingco_htc08001_tile_cutter_80cm.png';
import photoS1SPG3508 from 'container:///mnt/data/src/assets/ef842537b483a06a-image_search_6_ingco_spg3508_electric_spray_gun.jpg';
import photoS2AAC1408 from 'container:///mnt/data/src/assets/90a0a2fce56cfe4b-image_search_0_ingco_aac1408_mini_air_compressor.png';
import photoS2AB8038 from 'container:///mnt/data/src/assets/bd9baf4110497c5e-image_search_1_ingco_ab8038_blower_800w.png';
import photoS2ACN50401 from 'container:///mnt/data/src/assets/01a9e6a4e9dc4da3-image_search_2_ingco_acn50401_air_nailer_stapler.png';
import photoS2AG200018 from 'container:///mnt/data/src/assets/b2b0fb8739e275d5-image_search_3_ingco_ag200018_angle_grinder_2000w_7_inch.png';
import photoS2AIW341302 from 'container:///mnt/data/src/assets/4f83ff75c1a890d1-image_search_4_ingco_aiw341302_air_impact_wrench_3_4.png';
import photoS2BG61502 from 'container:///mnt/data/src/assets/7fef3167d1bf3004-image_search_0_ingco_bg61502_bench_grinder_6_inch.png';

import photoS2CABLI20428 from 'container:///mnt/data/src/assets/822e95c62632ec2c-image_search_0_ingco_cabli20428_cordless_blower_leaf_blower.png';
import photoS2CAGLI7601 from 'container:///mnt/data/src/assets/7876872fefe99efb-image_search_0_ingco_cagli7601_mini_angle_grinder_20v_3_inch.png';
import photoS2CBNLI2068 from 'container:///mnt/data/src/assets/b9ec835f52501618-image_search_1_ingco_cbnli2068_brad_nailer_cordless_20v.png';
import photoS2CCVLI2025021 from 'container:///mnt/data/src/assets/3caa2ab5672e8ebb-image_search_2_ingco_ccvli2025021_concrete_vibrator_cordless_20v.png';
import photoS2CDLI12456 from 'container:///mnt/data/src/assets/b717000a94bd5de8-image_search_3_ingco_cdli12456_cordless_drill_12v.png';
import photoS2CGTLI20301 from 'container:///mnt/data/src/assets/622ca3513abfd999-image_search_4_ingco_cgtli20301_grass_trimmer_20v.png';
import photoS2CTHLI20018 from 'container:///mnt/data/src/assets/16612b47dfa1a99f-image_search_5_ingco_cthli20018_hedge_trimmer_20v.png';
import photoS2CIDLI12206 from 'container:///mnt/data/src/assets/aa3ed63e1b738581-image_search_6_ingco_cidli12206_impact_drill_12v.png';
import photoS2CIRLI2028 from 'container:///mnt/data/src/assets/559fbe69ba3f7549-image_search_0_ingco_cirli2028_impact_driver_20v.png';
import photoS2CMGLI0801 from 'container:///mnt/data/src/assets/2d5b99624ee9835e-image_search_1_ingco_cmgli0801_mini_die_grinder_8v.png';
import photoS2CPWLI20382 from 'container:///mnt/data/src/assets/49018de05f1af6a9-image_search_2_ingco_cpwli20382_jet_cleaner_cordless_20v.png';
import photoS2CRCLI2005 from 'container:///mnt/data/src/assets/75de17d06ea92246-image_search_3_ingco_crcli2005_hydraulic_cable_cutter_battery.png';
import photoS2CRLI20401 from 'container:///mnt/data/src/assets/ffa08c48b2cb227e-image_search_4_ingco_crli20401_cordless_planer_20v.png';
import photoS2CSLI20042 from 'container:///mnt/data/src/assets/0679a86218f76473-image_search_5_ingco_csli20042_spray_gun_cordless_20v.png';
import photoS2CSLI1851 from 'container:///mnt/data/src/assets/aa1fe641d1285c22-image_search_6_ingco_csli1851_circular_saw_20v_185mm.png';
import photoS2CTVLI20018 from 'container:///mnt/data/src/assets/1b9b074334bedd08-image_search_0_ingco_ctvli20018_tile_vibrator_20v.png';
import photoS2CVLI20158 from 'container:///mnt/data/src/assets/57ad69ba135ad9f7-image_search_1_ingco_cvli20158_vacuum_cleaner_mini_20v.png';
import photoS2DCM62001 from 'container:///mnt/data/src/assets/2797adfe0bd27ffd-image_search_2_ingco_dcm62001_clamp_meter_digital.png';
import photoS2FBCPK2212 from 'container:///mnt/data/src/assets/a05299a32767b582-image_search_3_ingco_fbcpk2212_battery_pack_20v_2ah_charger.png';
import photoS2FBLI12153 from 'container:///mnt/data/src/assets/3a09ece16a60d920-image_search_4_ingco_fbli12153_battery_12v_1_5ah.png';
import photoS2FBLI20011 from 'container:///mnt/data/src/assets/2dc584600ef7776e-image_search_5_ingco_fbli20011_battery_20v_2ah.png';











// Tahap 1 and Tahap 2 show their real product photos from productPhotos.

type ScoreEntry = { id: string; name: string; outlet: string; date: string; game: string; score: number; total: number; benar?: number; salah?: number; dijawab?: number; poin?: number };

function localDateString(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

async function callRecords(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, args }) });
  const json = await res.json().catch(() => ({} as Record<string, unknown>));
  if (!res.ok || (json as Record<string, unknown>).error) {
    const msg = (json as Record<string, unknown>).error;
    throw new Error(typeof msg === 'string' && msg ? msg : `Gagal menyimpan data (${res.status})`);
  }
  return (json as Record<string, unknown>).data;
}

async function fetchAllScores(): Promise<ScoreEntry[]> {
  const all: { id: string; value: { name?: string; outlet?: string; date?: string; game?: string; score?: number; total?: number; benar?: number; salah?: number; dijawab?: number; poin?: number } }[] = [];
  let cursor: string | undefined = undefined;
  for (let page = 0; page < 20; page++) {
    const data = await callRecords("records.list", { collection: 'ingco_scores', limit: 100, ...(cursor ? { cursor } : {}) }) as { records?: { id: string; value: { name?: string; outlet?: string; date?: string; game?: string; score?: number; total?: number; benar?: number; salah?: number; dijawab?: number; poin?: number } }[]; next_cursor?: string | null };
    const pageRecords = data?.records ?? [];
    all.push(...pageRecords);
    const next = data?.next_cursor;
    if (!next) break;
    cursor = String(next);
    if (pageRecords.length === 0) break;
  }
  return all.map((r) => ({ id: r.id, name: String(r.value?.name ?? ''), outlet: String(r.value?.outlet ?? ''), date: String(r.value?.date ?? ''), game: String(r.value?.game ?? ''), score: Number(r.value?.score ?? 0), total: Number(r.value?.total ?? 27), benar: r.value?.benar != null ? Number(r.value.benar) : undefined, salah: r.value?.salah != null ? Number(r.value.salah) : undefined, dijawab: r.value?.dijawab != null ? Number(r.value.dijawab) : undefined, poin: r.value?.poin != null ? Number(r.value.poin) : undefined }));
}

type StageId = 1 | 2 | 3;
type GameKind = 'kode' | 'gambar' | 'fungsi' | 'marathon';

type Product = {
  number: number;
  code: string;
  name: string;
  variant: string;
  spec: string;
  kind?: string;
};

const productPhotos: Record<string, string> = {
  FBLI20021: photoS1FBLI20021,
  'HGV P01': photoS1HGVP01,
  HTC06001: photoS1HTC06001,
  HTC08001: photoS1HTC08001,
  SPG3508: photoS1SPG3508,


  AAC1408: photoS2AAC1408,
  AB8038: photoS2AB8038,
  ACN50401: photoS2ACN50401,
  AG200018: photoS2AG200018,
  AIW341302: photoS2AIW341302,
  BG61502: photoS2BG61502,

  CABLI20428: photoS2CABLI20428,
  CAGLI7601: photoS2CAGLI7601,
  CBNLI2068: photoS2CBNLI2068,
  CCVLI2025021: photoS2CCVLI2025021,
  CDLI12456: photoS2CDLI12456,
  CGTLI20301: photoS2CGTLI20301,
  CTHLI20018: photoS2CTHLI20018,
  CIDLI12206: photoS2CIDLI12206,
  CIRLI2028: photoS2CIRLI2028,
  CMGLI0801: photoS2CMGLI0801,
  CPWLI20382: photoS2CPWLI20382,
  CRCLI2005: photoS2CRCLI2005,
  CRLI20401: photoS2CRLI20401,
  CSLI20042: photoS2CSLI20042,
  CSLI1851: photoS2CSLI1851,
  CTVLI20018: photoS2CTVLI20018,
  CVLI20158: photoS2CVLI20158,
  DCM62001: photoS2DCM62001,
  FBCPK2212: photoS2FBCPK2212,
  FBLI12153: photoS2FBLI12153,
  FBLI20011: photoS2FBLI20011,
};

const stages = [
  { id: 1 as StageId, label: 'TAHAP 1', subtitle: '25 Best Product', book: 'text-[#1FA84F]', totalLabel: '25 Best Product' },
  { id: 2 as StageId, label: 'TAHAP 2', subtitle: '27 Produk', book: 'text-[#2B7FFF]', totalLabel: '27 Produk' },
  { id: 3 as StageId, label: 'TAHAP 3', subtitle: '28 Produk', book: 'text-[#FF7A00]', totalLabel: '28 Produk' },
];

const games: { kind: GameKind; lines: string[] }[] = [
  { kind: 'kode', lines: ['Tebak Kode'] },
  { kind: 'gambar', lines: ['Tebak', 'Gambar'] },
  { kind: 'fungsi', lines: ['Tebak', 'Fungsi'] },
];

const gameCopy: Record<GameKind, { title: string; text: string }> = {
  kode: { title: 'Tebak Kode', text: 'Lihat nama produknya, lalu tebak kodenya. Cocok untuk menghafal 27 Produk di tahap ini.' },
  gambar: { title: 'Tebak Gambar', text: 'Lihat foto produknya, lalu tebak nama produknya. Perhatikan bentuk dan fungsinya.' },
  fungsi: { title: 'Tebak Fungsi', text: 'Baca fungsinya, lalu tebak produk apa yang dimaksud. Fokus satu tahap sampai hafal.' },
  marathon: { title: 'Final Tes Marathon', text: 'Soal diacak tiap sesi, tidak ada soal yang sama persis 2x dalam 1 sesi. Timer tidak bisa di-pause.' },
};

type MarathonType = 'foto-kode' | 'nama-kode' | 'kode-nama' | 'spek';

type MarathonQuestion = {
  type: MarathonType;
  product: Product;
  statement: string;
  correctStatement: string;
  correct: string;
  options: string[];
  isTrue: boolean;
};

type MarathonState = {
  id: string;
  endAt: number;
  remaining: number;
  current: MarathonQuestion;
  selected: string | null;
  answered: number;
  correct: number;
  wrong: number;
  points: number;
  phase: 'playing' | 'finished';
  saveError: string | null;
};

const marathonSpecs: Record<string, { true: string; false: string }> = {
  AAC1408: { true: 'AAC1408 memompa ban pakai colokan mobil 12V', false: 'AAC1408 memompa ban pakai colokan mobil 220V' },
  AB8038: { true: 'AB8038 adalah blower 800 watt', false: 'AB8038 adalah blower 1200 watt' },
  ACN50401: { true: 'ACN50401 menembakkan paku / staples pakai angin kompresor', false: 'ACN50401 menembakkan paku / staples pakai baterai' },
  AG200018: { true: 'AG200018 adalah angle grinder 2000 watt mata 7 inci', false: 'AG200018 adalah angle grinder 2000 watt mata 4 inci' },
  AIW341302: { true: 'AIW341302 adalah impact wrench angin 3/4 inci', false: 'AIW341302 adalah impact wrench angin 1/2 inci' },
  BG61502: { true: 'BG61502 adalah bench grinder 6 inci, 150W', false: 'BG61502 adalah bench grinder 8 inci, 150W' },
  CABLI20428: { true: 'CABLI20428 adalah blower tanpa kabel baterai 20V', false: 'CABLI20428 adalah blower tanpa kabel baterai 12V' },
  CAGLI7601: { true: 'CAGLI7601 adalah mini angle grinder 20V mata 3 inci', false: 'CAGLI7601 adalah mini angle grinder 20V mata 5 inci' },
  CBNLI2068: { true: 'CBNLI2068 adalah brad nailer tanpa kabel baterai 20V', false: 'CBNLI2068 adalah brad nailer tanpa kabel baterai 12V' },
  CCVLI2025021: { true: 'CCVLI2025021 adalah vibrator beton tanpa kabel 20V', false: 'CCVLI2025021 adalah vibrator beton pakai kabel' },
  CDLI12456: { true: 'CDLI12456 adalah bor 12V', false: 'CDLI12456 adalah bor 20V' },
  CGTLI20301: { true: 'CGTLI20301 adalah grass trimmer tanpa kabel 20V', false: 'CGTLI20301 adalah grass trimmer tanpa kabel 12V' },
  CTHLI20018: { true: 'CTHLI20018 adalah hedge trimmer 20V', false: 'CTHLI20018 adalah hedge trimmer 12V' },
  CIDLI12206: { true: 'CIDLI12206 adalah impact drill 12V', false: 'CIDLI12206 adalah impact drill 20V' },
  CIRLI2028: { true: 'CIRLI2028 adalah impact driver 20V', false: 'CIRLI2028 adalah impact driver 12V' },
  CMGLI0801: { true: 'CMGLI0801 adalah mini die grinder baterai 8V', false: 'CMGLI0801 adalah mini die grinder baterai 20V' },
  CPWLI20382: { true: 'CPWLI20382 adalah jet cleaner tanpa kabel 20V', false: 'CPWLI20382 adalah jet cleaner pakai kabel' },
  CRCLI2005: { true: 'CRCLI2005 adalah cable cutter hidrolik pakai baterai', false: 'CRCLI2005 adalah cable cutter manual' },
  CRLI20401: { true: 'CRLI20401 adalah planer / serut kayu tanpa kabel 20V', false: 'CRLI20401 adalah planer / serut kayu tanpa kabel 12V' },
  CSLI20042: { true: 'CSLI20042 adalah spray gun tanpa kabel 20V', false: 'CSLI20042 adalah spray gun pakai kabel' },
  CSLI1851: { true: 'CSLI1851 adalah circular saw 20V mata 185 mm', false: 'CSLI1851 adalah circular saw 20V mata 140 mm' },
  CTVLI20018: { true: 'CTVLI20018 adalah tile vibrator 20V', false: 'CTVLI20018 adalah tile vibrator 12V' },
  CVLI20158: { true: 'CVLI20158 adalah vacuum mini tanpa kabel 20V', false: 'CVLI20158 adalah vacuum mini tanpa kabel 12V' },
  DCM62001: { true: 'DCM62001 adalah clamp meter untuk ukur arus listrik', false: 'DCM62001 adalah clamp meter untuk ukur tekanan ban' },
  FBCPK2212: { true: 'FBCPK2212 adalah paket 2 baterai 20V 2.0Ah + 1 charger', false: 'FBCPK2212 adalah paket 1 baterai 20V 2.0Ah + 1 charger' },
  FBLI12153: { true: 'FBLI12153 adalah baterai 12V 1.5Ah bisa dicas Type-C', false: 'FBLI12153 adalah baterai 20V 1.5Ah bisa dicas Type-C' },
  FBLI20011: { true: 'FBLI20011 adalah baterai 20V 2.0Ah', false: 'FBLI20011 adalah baterai 20V 4.0Ah' },
};

function buildMarathonQuestion(used: Set<string>): MarathonQuestion | null {
  for (let attempt = 0; attempt < 100; attempt++) {
    const types: MarathonType[] = ['foto-kode', 'nama-kode', 'kode-nama', 'spek'];
    const type = types[Math.floor(Math.random() * types.length)];
    const product = stage2Products[Math.floor(Math.random() * stage2Products.length)];
    if (type === 'spek') {
      const spec = marathonSpecs[product.code];
      if (!spec) continue;
      const isTrue = Math.random() < 0.5;
      const key = `spek-${product.code}-${isTrue ? 'true' : 'false'}`;
      if (used.has(key)) continue;
      used.add(key);
      return { type, product, statement: isTrue ? spec.true : spec.false, correctStatement: spec.true, correct: isTrue ? 'BENAR' : 'SALAH', options: ['BENAR', 'SALAH'], isTrue };
    }
    const key = `${type}-${product.code}`;
    if (used.has(key)) continue;
    used.add(key);
    if (type === 'kode-nama') {
      const correct = product.name;
      const wrong = shuffleArray(stage2Products.filter((p) => p.name !== correct)).map((p) => p.name).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
      if (wrong.length < 3) continue;
      return { type, product, statement: '', correctStatement: '', correct, options: shuffleArray([correct, ...wrong]), isTrue: true };
    }
    const correct = product.code;
    const wrong = shuffleArray(stage2Products.filter((p) => p.code !== correct)).map((p) => p.code).slice(0, 3);
    return { type, product, statement: '', correctStatement: '', correct, options: shuffleArray([correct, ...wrong]), isTrue: true };
  }
  return null;
}

function formatMarathonTime(ms: number) {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const milli = ms % 1000;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(milli).padStart(3, '0')}`;
}

const kegunaanTahap2: Record<string, string> = {
  AAC1408: "Memompa / mengisi angin ban mobil, motor, dan bola. Praktis dibawa karena pakai colokan mobil 12V.",
  AB8038: "Meniup debu dan daun, sekaligus bisa menyedot debu dengan kantong penampung. Untuk bersih-bersih bengkel dan halaman.",
  ACN50401: "Menembakkan paku tembak (brad nail) dan staples ke kayu pakai angin kompresor. Untuk rangka kayu, list, dan furniture.",
  AG200018: "Memotong dan menggerinda besi / logam dengan mata 7 inci. Untuk pekerjaan potong besi yang besar dan berat.",
  AIW341302: "Membuka dan mengencangkan baut besar ukuran 3/4 inci pakai angin. Untuk bengkel truk, alat berat, dan roda besar.",
  BG61502: "Mengasah dan meratakan mata pisau, pahat, mata bor, dan perkakas logam di atas meja kerja.",
  CABLI20428: "Meniup daun dan debu tanpa kabel, pakai baterai 20V. Untuk bersih-bersih halaman dan bengkel.",
  CAGLI7601: "Memotong dan menggerinda kecil dengan mata 3 inci tanpa kabel. Untuk potong pipa, keramik kecil, dan detail logam.",
  CBNLI2068: "Menembakkan paku tembak kecil ke kayu tanpa kabel. Untuk list kayu, rangka ringan, dan furniture.",
  CCVLI2025021: "Memadatkan adukan beton supaya tidak berongga saat pengecoran. Untuk cor tiang, balok, dan lantai.",
  CDLI12456: "Mengebor kayu, besi tipis, dan memasang / melepas sekrup pakai baterai 12V. Bor ringan untuk kerja harian.",
  CGTLI20301: "Memotong rumput dan merapikan pinggiran taman tanpa kabel. Untuk halaman rumah dan taman.",
  CTHLI20018: "Memangkas dan merapikan pagar tanaman / semak tanpa kabel. Untuk taman dan halaman.",
  CIDLI12206: "Mengebor tembok, kayu, dan besi tipis dengan fungsi impact, pakai baterai 12V. Bor ringan untuk pasang-pasang di rumah.",
  CIRLI2028: "Memasang dan melepas sekrup / baut dengan hentakan (impact) tanpa kabel. Untuk rakit furniture dan kerja kayu.",
  CMGLI0801: "Menggerinda, mengukir, dan menghaluskan detail kecil pakai baterai 8V. Untuk kerajinan, poles kecil, dan finishing.",
  CPWLI20382: "Menyemprot air bertekanan tanpa kabel untuk mencuci motor, mobil, dan lantai. Pakai baterai 20V.",
  CRCLI2005: "Memotong kabel besar / kabel tembaga dengan tenaga hidrolik baterai. Untuk kerja instalasi listrik.",
  CRLI20401: "Menyerut dan meratakan permukaan kayu tanpa kabel. Untuk merapikan papan dan kusen kayu.",
  CSLI20042: "Menyemprot cat ke tembok, pagar, dan furniture tanpa kabel. Untuk pengecatan lebih cepat dan rata.",
  CSLI1851: "Memotong papan kayu, triplek, dan multiplek dengan mata 185mm tanpa kabel. Untuk kerja kayu dan bangunan.",
  CTVLI20018: "Meratakan dan merekatkan keramik / granit ke adukan dengan getaran. Supaya keramik tidak kopong.",
  CVLI20158: "Menyedot debu kecil di mobil, meja kerja, dan sudut ruangan tanpa kabel. Vakum mini pakai baterai 20V.",
  DCM62001: "Mengukur arus listrik, tegangan, dan memeriksa kabel tanpa memutus rangkaian. Untuk cek instalasi listrik.",
  FBCPK2212: "Paket 2 baterai 20V 2.0Ah + 1 charger. Sumber tenaga cadangan untuk semua perkakas 20V.",
  FBLI12153: "Baterai 12V 1.5Ah untuk perkakas 12V (S12). Bisa dicas lewat Type-C.",
  FBLI20011: "Baterai 20V 2.0Ah untuk semua perkakas 20V. Tenaga cadangan untuk kerja tanpa kabel.",
};

// TAHAP 1 — 25 produk persis dari lampiran, urut 01–25.
const stage1Products: Product[] = [
  { number: 1, code: 'CAGLI261021', name: 'MESIN GERINDA 20V', variant: 'BRUSHLESS (1B&1FC)', spec: '20V | BRUSHLESS | 1 BATERAI & 1 CHARGER', kind: 'grinder' },
  { number: 2, code: 'CIDLI20668', name: 'MESIN BOR IMPACT 20V', variant: '66 N.m', spec: '20V | IMPACT DRILL | 66 N.m', kind: 'drill' },
  { number: 3, code: 'CIDLI209685', name: 'MESIN BOR IMPACT 20V', variant: '96 N.m', spec: '20V | IMPACT DRILL | 96 N.m', kind: 'drill' },
  { number: 4, code: 'CIWLI201356', name: 'MESIN BUKA BAUT CORDLESS 3/4" 20V', variant: '1.350 N.m (2B&1C)', spec: '20V | 3/4" | 1.350 N.m | 2 BATERAI & 1 CHARGER', kind: 'wrench' },
  { number: 5, code: 'CIWLI20451', name: 'MESIN BUKA BAUT CORDLESS 20V', variant: '405 N.m', spec: '20V | IMPACT WRENCH | 405 N.m', kind: 'wrench' },
  { number: 6, code: 'CIWLI20551', name: 'MESIN BUKA BAUT 1/2" CORDLESS 20V', variant: '550 N.m', spec: '20V | 1/2" | 550 N.m', kind: 'wrench' },
  { number: 7, code: 'CIWLI2085', name: 'MESIN BUKA BAUT 20V', variant: '2B 4.0AH & 1FC', spec: '20V | 2 BATERAI 4.0AH & 1 CHARGER', kind: 'wrench' },
  { number: 8, code: 'CSLI1402', name: 'MESIN CIRCULAR SAW MINI CORDLESS 20V', variant: 'BRUSHLESS', spec: '20V | MINI | BRUSHLESS', kind: 'saw' },
  { number: 9, code: 'CTL12005', name: 'TANG PRESS SKUN LITHIUM', variant: '2 BATERAI 5 AH', spec: 'LITHIUM | 2 BATERAI 5 AH', kind: 'crimper' },
  { number: 10, code: 'ED15038', name: 'MESIN BOR LISTRIK 10MM', variant: 'LISTRIK', spec: '10MM | MESIN BOR LISTRIK', kind: 'drill-corded' },
  { number: 11, code: 'FBLI20021', name: 'BATERAI 20V LITHIUM-ION', variant: '4AH', spec: '20V | LITHIUM-ION | 4.0 AH', kind: 'battery' },
  { number: 12, code: 'HGCG02-XL', name: 'SARUNG TANGAN SAFETY', variant: 'DOZEN • XL', spec: 'SAFETY | PER LUSIN | XL', kind: 'glove' },
  { number: 13, code: 'HGV P01', name: 'SARUNG TANGAN KARET TEBAL', variant: 'KARET TEBAL', spec: 'KARET TEBAL | SAFETY', kind: 'glove-rubber' },
  { number: 14, code: 'HTC06001', name: 'ALAT POTONG GRANIT MANUAL', variant: '60CM', spec: 'MANUAL | 60 CM', kind: 'cutter' },
  { number: 15, code: 'HTC08001', name: 'ALAT POTONG GRANIT MANUAL', variant: '80CM', spec: 'MANUAL | 80 CM', kind: 'cutter' },
  { number: 16, code: 'HTCS261368', name: 'TOOLSET', variant: '136 PCS', spec: 'SET LENGKAP | 136 PCS', kind: 'toolset' },
  { number: 17, code: 'ID6808', name: 'MESIN BOR 13MM 680W', variant: '+ 1 SET AKDB0801', spec: '13MM | 680W | + 1 SET AKDB0801', kind: 'drill-corded' },
  { number: 18, code: 'PDB130018', name: 'MESIN DEMOLITION MODEL BOR', variant: '7KG', spec: 'MODEL BOR | 7 KG', kind: 'demolition' },
  { number: 19, code: 'PDB17008', name: 'MESIN DEMOLITION MODEL PH 65', variant: '16KG', spec: 'MODEL PH 65 | 16 KG', kind: 'demolition' },
  { number: 20, code: 'PL5508', name: 'MESIN KETAM KAYU', variant: '550W', spec: '550W | KETAM KAYU', kind: 'planer' },
  { number: 21, code: 'RGH9028', name: 'MESIN ROTARY HAMMER 26MM', variant: '800 WATT', spec: '26MM | 800 WATT', kind: 'rotary' },
  { number: 22, code: 'RGH9028-2', name: 'MESIN ROTARY 26MM 800W', variant: '+ ADAPTOR', spec: '26MM | 800W | + ADAPTOR', kind: 'rotary' },
  { number: 23, code: 'RH10506', name: 'MESIN ROTARY HAMMER 26MM', variant: '4.5J', spec: '26MM | 4.5 JOULE', kind: 'rotary' },
  { number: 24, code: 'RH18008', name: 'MESIN ROTARY HAMMER 36MM', variant: '36MM', spec: '36MM | ROTARY HAMMER', kind: 'rotary' },
  { number: 25, code: 'SPG3508', name: 'SPRAY GUN LISTRIK', variant: 'HD', spec: 'LISTRIK | HD', kind: 'spray' },
];

// TAHAP 2 — 27 produk persis dari lampiran, urut 01–27.
const stage2Products: Product[] = [
  { number: 1, code: 'AAC1408', name: 'KOMPRESOR MINI', variant: 'MINI', spec: 'KOMPRESOR MINI | PORTABEL', kind: 'compressor' },
  { number: 2, code: 'AB8038', name: 'MESIN BLOWER ANGIN 800 WATT', variant: '800 WATT', spec: '800 WATT | BLOWER ANGIN', kind: 'blower' },
  { number: 3, code: 'ACN50401', name: 'HEKTER TEMBAK ANGIN', variant: 'ABN10301', spec: 'ANGIN | HEKTER TEMBAK | ABN10301', kind: 'nailer' },
  { number: 4, code: 'AG200018', name: 'MESIN GERINDA 7" 2000W INDUSTRIAL', variant: 'INDUSTRIAL', spec: '7" | 2000W | INDUSTRIAL', kind: 'grinder' },
  { number: 5, code: 'AIW341302', name: 'PEMBUKA RODA ANGIN/AIR IMPACT 19MM', variant: '3/4"', spec: 'ANGIN/AIR IMPACT | 19MM | 3/4"', kind: 'impact-wrench-air' },
  { number: 6, code: 'BG61502', name: 'MESIN GERINDA DUDUK 6"', variant: '6"', spec: 'GERINDA DUDUK | 6"', kind: 'bench-grinder' },
  { number: 7, code: 'CABLI20428', name: 'MESIN BLOWER HD 20V', variant: 'BRUSHLESS', spec: '20V | HD | BRUSHLESS', kind: 'blower' },
  { number: 8, code: 'CAGLI7601', name: 'MESIN GERINDA 3" 20V', variant: '3"', spec: '20V | 3"', kind: 'grinder' },
  { number: 9, code: 'CBNLI2068', name: 'HEKTER TEMBAK CORDLESS 20V 35MM', variant: '35MM', spec: '20V | CORDLESS | 35MM', kind: 'nailer' },
  { number: 10, code: 'CCVLI2025021', name: 'MESIN VIBRATOR CORDLESS 20V', variant: '2B&1FC', spec: '20V | 2 BATERAI & 1 CHARGER', kind: 'vibrator' },
  { number: 11, code: 'CDLI12456', name: 'MESIN BOR CORDLESS 12V', variant: '1B+M.OBENG', spec: '12V | CORDLESS | 1 BATERAI + M.OBENG', kind: 'drill' },
  { number: 12, code: 'CGTLI20301', name: 'MESIN POTONG RUMPUT 20V', variant: '1B&1FC', spec: '20V | 1 BATERAI & 1 CHARGER', kind: 'grass' },
  { number: 13, code: 'CTHLI20018', name: 'MESIN PANGKAS DAHAN CORDLESS 20V HD', variant: 'HD', spec: '20V | CORDLESS | HD', kind: 'hedge' },
  { number: 14, code: 'CIDLI12206', name: 'MESIN BOR IMPACT CORDLESS 12V*', variant: '2B TYPE C', spec: '12V | CORDLESS | 2 BATERAI | TYPE C', kind: 'drill' },
  { number: 15, code: 'CIRLI2028', name: 'MESIN IMPACT DRIVER 20V', variant: '2B&1FC', spec: '20V | 2 BATERAI & 1 CHARGER', kind: 'impact-driver' },
  { number: 16, code: 'CMGLI0801', name: 'MESIN MINI DIE GRINDER 8V', variant: '8V', spec: '8V | MINI DIE GRINDER', kind: 'die-grinder' },
  { number: 17, code: 'CPWLI20382', name: 'MESIN JET CLEANER CORDLESS 20V', variant: '20V', spec: '20V | CORDLESS | JET CLEANER', kind: 'jet-cleaner' },
  { number: 18, code: 'CRCLI2005', name: 'MESIN POTONG PENGUPAS KABEL HIDROLIK BATERAI', variant: 'HIDROLIK BATERAI', spec: 'HIDROLIK | BATERAI | POTONG & PENGUPAS KABEL', kind: 'cable-cutter' },
  { number: 19, code: 'CRLI20401', name: 'MESIN KETAM CORDLESS 20V', variant: '20V', spec: '20V | CORDLESS | KETAM', kind: 'planer' },
  { number: 20, code: 'CSLI20042', name: 'SPRAY GUN CORDLESS 20V', variant: '1B+1FC', spec: '20V | CORDLESS | 1 BATERAI + 1 CHARGER', kind: 'spray' },
  { number: 21, code: 'CSLI1851', name: 'MESIN CIRCULAR SAW CORDLESS 20V', variant: '20V', spec: '20V | CORDLESS | CIRCULAR SAW', kind: 'saw' },
  { number: 22, code: 'CTVLI20018', name: 'MESIN VIBRASI UBIN 20V', variant: '1B&1FC', spec: '20V | 1 BATERAI & 1 CHARGER', kind: 'tile-vibrator' },
  { number: 23, code: 'CVLI20158', name: 'VACUUM CLEANER MINI 20V', variant: '20V', spec: '20V | MINI | VACUUM CLEANER', kind: 'vacuum' },
  { number: 24, code: 'DCM62001', name: 'TANG AMPERE DIGITAL', variant: 'DIGITAL', spec: 'DIGITAL | TANG AMPERE', kind: 'multimeter' },
  { number: 25, code: 'FBCPK2212', name: 'BATERAI PAKET 2B 20V 2AH + 1FC', variant: '2B 20V 2AH + 1FC', spec: '20V | 2AH | 2 BATERAI + 1 CHARGER', kind: 'battery-pack' },
  { number: 26, code: 'FBLI12153', name: 'BATERAI 1.5 AH TYPE C', variant: 'TYPE C', spec: '1.5 AH | TYPE C', kind: 'battery' },
  { number: 27, code: 'FBLI20011', name: 'BATERAI LITHIUM-ION 20V 2AH', variant: '2AH', spec: '20V | LITHIUM-ION | 2.0 AH', kind: 'battery' },
];

// TAHAP 3 — 28 produk persis dari lampiran, urut 01–28.
const stage3Products: Product[] = [
  { number: 1, code: 'FBLI20031', name: 'BATERAI LITHIUM-ION 20V 5AH', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 2, code: 'FCLI2001', name: 'FAST CHARGER LITHIUM-ION 20V', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 3, code: 'FCLI20411', name: 'FAST INTELLIGENT CHARGER CORDLESS', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 4, code: 'FS3216', name: 'MESIN SANDER PANJANG', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 5, code: 'HDCP58206', name: 'TANG POTONG MULTIFUNGSI', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 6, code: 'HDCD28150', name: 'JANGKA SORONG DIGITAL 6"', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 7, code: 'HDCP08168', name: 'TANG POTONG 6"', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 8, code: 'HG205086', name: 'MESIN HEAT GUN INDUSTRIAL', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 9, code: 'HGMG01-XL', name: 'SARUNG TANGAN MEKANIK HD', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 10, code: 'HGN64', name: 'SARUNG TANGAN PROYEK', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 11, code: 'HGVL05', name: 'SARUNG TANGAN LATEX TEBAL', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 12, code: 'HKPS28318', name: 'TANG KARET INDUSTRIAL SET 3 PCS', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 13, code: 'HPWR20008', name: 'MESIN JET CLEANER INDUSTRIAL 2000W', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 14, code: 'HRS108', name: 'TANG RIVET 10,5"', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 15, code: 'HSDT1408', name: 'TESTPEN KECIL', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 16, code: 'HSMT08519', name: 'METERAN KARET AUTOSTOP 5M X 19MM', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 17, code: 'HSMT08825', name: 'METERAN KARET AUTOSTOP 8M X 25MM', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 18, code: 'HTCS273561', name: 'TOOLSET 356 PCS', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 19, code: 'HTSN0110S', name: 'GUNTING PURING GAGANG KARET 10"', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 20, code: 'HTSK6118', name: 'CUTTER MINI SERBAGUNA (5MATA)', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 21, code: 'ING-MMA13049', name: 'TRAFO LAS LISTRIK 130A', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 22, code: 'ING-MMA16049', name: 'TRAFO LAS LISTRIK 160A', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 23, code: 'JS57028', name: 'MESIN JIG SAW INDUSTRIAL', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 24, code: 'MG13328', name: 'MESIN MINI DIE GRINDER HD', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 25, code: 'PLM6001', name: 'MESIN TRIMMER', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 26, code: 'PS2416', name: '(MESIN SANDER PETAK)', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 27, code: 'RS7508', name: 'MESIN RECIPROCATING SAW', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
  { number: 28, code: 'SPG5008', name: 'SPRAY GUN LISTRIK INDUSTRIAL (SELANG)', variant: '80 HOT ITEM', spec: '80 HOT ITEM', kind: 'placeholder' },
];

const productsByStage: Record<StageId, Product[]> = {
  1: stage1Products,
  2: stage2Products,
  3: stage3Products,
};

function ProductArt({ view, kind, code }: { view: number; kind?: string; code: string }) {
  const photo = productPhotos[code];
  if (photo) {
    return (
      <img src={photo} alt={`Foto produk ${code}`} className="h-full w-full bg-white object-contain" />
    );
  }
  if (kind === 'placeholder') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#EDEFF2] px-3 py-6 text-center">
        <span className="text-[11px] font-black tracking-[0.18em] text-black/45">80 HOT ITEM</span>
        <span className="mt-2 w-full text-sm font-black leading-tight text-black/70 [overflow-wrap:anywhere]">{code}</span>
      </div>
    );
  }
  // Tampilan 1 = baterai, 2 = charger — sama seperti sebelumnya.
  if (view === 1) {
    return (
      <svg viewBox="0 0 320 190" className="h-full w-full" role="img" aria-label={`Ilustrasi baterai 20V untuk ${code}`}>
        <text x="12" y="22" fontSize="11" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">{code}</text>
        <rect x="58" y="52" width="112" height="78" rx="14" fill="#111" />
        <rect x="58" y="52" width="112" height="78" rx="14" fill="none" stroke="#333" strokeWidth="3" />
        <rect x="78" y="24" width="72" height="34" rx="8" fill="#FFCC00" />
        <text x="114" y="46" textAnchor="middle" fontSize="17" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">20V</text>
        <rect x="76" y="72" width="76" height="38" rx="7" fill="#FFCC00" />
        <text x="114" y="97" textAnchor="middle" fontSize="16" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="178" y="92" width="74" height="36" rx="9" fill="#111" />
        <text x="215" y="115" textAnchor="middle" fontSize="12" fontWeight="900" fill="#FFCC00" fontFamily="Archivo, sans-serif">CHARGER</text>
        <circle cx="212" cy="142" r="7" fill="#1FA84F" />
        <text x="226" y="147" fontSize="11" fontWeight="800" fill="#111" fontFamily="Archivo, sans-serif">PENUH</text>
      </svg>
    );
  }
  if (view === 2) {
    return (
      <svg viewBox="0 0 320 190" className="h-full w-full" role="img" aria-label={`Ilustrasi charger untuk ${code}`}>
        <text x="12" y="22" fontSize="11" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">{code}</text>
        <rect x="42" y="62" width="110" height="70" rx="12" fill="#111" />
        <rect x="60" y="80" width="74" height="34" rx="6" fill="#FFCC00" />
        <text x="97" y="102" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">20V</text>
        <rect x="178" y="42" width="102" height="98" rx="12" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="198" y="58" width="62" height="10" rx="5" fill="#111" />
        <rect x="198" y="76" width="62" height="10" rx="5" fill="#111" />
        <circle cx="229" cy="118" r="12" fill="#1FA84F" />
        <text x="229" y="158" textAnchor="middle" fontSize="11" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">FAST CHARGE</text>
      </svg>
    );
  }

  let shape: React.ReactNode = null;
  if (kind === 'drill' || kind === 'drill-corded') {
    shape = (
      <g>
        <rect x="86" y="52" width="128" height="52" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="86" y="52" width="42" height="52" rx="16" fill="#111" />
        <text x="150" y="84" textAnchor="middle" fontSize="15" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="214" y="66" width="46" height="22" rx="6" fill="#111" />
        <rect x="260" y="72" width="34" height="10" rx="5" fill="#8A9098" />
        <rect x="158" y="100" width="34" height="52" rx="10" fill="#111" />
        <rect x="152" y="150" width="52" height="26" rx="7" fill="#111" />
        <rect x="164" y="158" width="28" height="10" rx="4" fill="#FFCC00" />
        {kind === 'drill-corded' && <path d="M178 176 Q178 184 210 184 L292 184" fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" />}
      </g>
    );
  } else if (kind === 'wrench') {
    shape = (
      <g>
        <rect x="78" y="52" width="126" height="54" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="78" y="52" width="40" height="54" rx="16" fill="#111" />
        <text x="141" y="84" textAnchor="middle" fontSize="15" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="204" y="64" width="38" height="28" rx="7" fill="#111" />
        <rect x="242" y="56" width="34" height="44" rx="10" fill="#111" />
        <rect x="251" y="64" width="16" height="28" rx="4" fill="#FFCC00" />
        <rect x="150" y="102" width="34" height="52" rx="10" fill="#111" />
        <rect x="144" y="150" width="52" height="26" rx="7" fill="#111" />
        <rect x="156" y="158" width="28" height="10" rx="4" fill="#FFCC00" />
      </g>
    );
  } else if (kind === 'saw') {
    shape = (
      <g>
        <circle cx="102" cy="118" r="52" fill="#D8DDE3" stroke="#767C84" strokeWidth="3" />
        <circle cx="102" cy="118" r="40" fill="#A9AFB7" />
        <circle cx="102" cy="118" r="12" fill="#111" />
        <path d="M102 66 L110 106 L102 170 L94 106 Z" fill="#8A9098" />
        <path d="M50 118 L154 110 L154 126 L50 126 Z" fill="#8A9098" />
        <rect x="128" y="42" width="130" height="56" rx="20" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="193" y="76" textAnchor="middle" fontSize="16" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="188" y="94" width="34" height="46" rx="10" fill="#111" />
        <rect x="182" y="136" width="52" height="24" rx="7" fill="#111" />
        <rect x="194" y="143" width="28" height="10" rx="4" fill="#FFCC00" />
      </g>
    );
  } else if (kind === 'glove' || kind === 'glove-rubber') {
    shape = (
      <g>
        <rect x="102" y="42" width="24" height="56" rx="11" fill={kind === 'glove-rubber' ? '#111' : '#FFCC00'} stroke="#111" strokeWidth="3" />
        <rect x="130" y="36" width="24" height="64" rx="11" fill={kind === 'glove-rubber' ? '#111' : '#FFCC00'} stroke="#111" strokeWidth="3" />
        <rect x="158" y="42" width="24" height="56" rx="11" fill={kind === 'glove-rubber' ? '#111' : '#FFCC00'} stroke="#111" strokeWidth="3" />
        <rect x="186" y="54" width="24" height="46" rx="11" fill={kind === 'glove-rubber' ? '#111' : '#FFCC00'} stroke="#111" strokeWidth="3" />
        <rect x="102" y="92" width="108" height="72" rx="22" fill={kind === 'glove-rubber' ? '#111' : '#FFCC00'} stroke="#111" strokeWidth="4" />
        <rect x="102" y="132" width="108" height="32" rx="12" fill="#111" />
        <text x="156" y="154" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFCC00" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="70" y="104" width="36" height="42" rx="14" fill={kind === 'glove-rubber' ? '#111' : '#FFCC00'} stroke="#111" strokeWidth="3" transform="rotate(-28 88 125)" />
      </g>
    );
  } else if (kind === 'cutter') {
    shape = (
      <g>
        <rect x="32" y="128" width="256" height="22" rx="8" fill="#111" />
        <rect x="44" y="108" width="232" height="20" rx="8" fill="#D8DDE3" stroke="#111" strokeWidth="3" />
        <rect x="52" y="56" width="216" height="10" rx="5" fill="#8A9098" />
        <rect x="136" y="44" width="48" height="72" rx="12" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="148" y="54" width="24" height="18" rx="5" fill="#111" />
        <circle cx="160" cy="126" r="12" fill="#111" />
        <text x="160" y="90" textAnchor="middle" fontSize="9" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
      </g>
    );
  } else if (kind === 'toolset') {
    shape = (
      <g>
        <rect x="52" y="46" width="216" height="108" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="52" y="46" width="216" height="108" rx="18" fill="none" stroke="#111" strokeWidth="4" />
        <rect x="132" y="34" width="56" height="18" rx="9" fill="#111" />
        <rect x="72" y="66" width="42" height="28" rx="6" fill="#111" />
        <rect x="122" y="66" width="42" height="28" rx="6" fill="#111" />
        <rect x="172" y="66" width="42" height="28" rx="6" fill="#111" />
        <rect x="222" y="66" width="26" height="28" rx="6" fill="#111" />
        <rect x="72" y="104" width="42" height="28" rx="6" fill="#111" />
        <rect x="122" y="104" width="42" height="28" rx="6" fill="#111" />
        <rect x="172" y="104" width="42" height="28" rx="6" fill="#111" />
        <text x="238" y="125" textAnchor="middle" fontSize="10" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">136</text>
        <text x="160" y="146" textAnchor="middle" fontSize="13" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO • TOOLSET</text>
      </g>
    );
  } else if (kind === 'crimper') {
    shape = (
      <g>
        <path d="M92 58 Q140 58 158 96 L176 96 Q224 58 268 58 L252 82 Q214 92 198 110 L162 110 L162 126 L118 126 L118 110 L84 110 Q66 88 92 58 Z" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="118" y="122" width="16" height="50" rx="8" fill="#111" transform="rotate(10 126 147)" />
        <rect x="186" y="122" width="16" height="50" rx="8" fill="#111" transform="rotate(-10 194 147)" />
        <text x="160" y="92" textAnchor="middle" fontSize="12" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
      </g>
    );
  } else if (kind === 'battery') {
    shape = (
      <g>
        <rect x="88" y="34" width="144" height="118" rx="16" fill="#111" />
        <rect x="112" y="16" width="96" height="24" rx="8" fill="#FFCC00" />
        <text x="160" y="34" textAnchor="middle" fontSize="15" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">20V</text>
        <rect x="110" y="62" width="100" height="48" rx="8" fill="#FFCC00" />
        <text x="160" y="92" textAnchor="middle" fontSize="17" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <text x="160" y="132" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFCC00" fontFamily="Archivo, sans-serif">4.0 AH</text>
      </g>
    );
  } else if (kind === 'demolition') {
    shape = (
      <g>
        <rect x="136" y="28" width="48" height="112" rx="16" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="160" y="92" textAnchor="middle" fontSize="13" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="108" y="44" width="104" height="14" rx="7" fill="#111" />
        <rect x="148" y="136" width="24" height="28" rx="6" fill="#111" />
        <path d="M160 164 L152 182 L168 182 Z" fill="#8A9098" />
        <rect x="128" y="100" width="16" height="46" rx="7" fill="#111" />
        <rect x="176" y="100" width="16" height="46" rx="7" fill="#111" />
      </g>
    );
  } else if (kind === 'planer') {
    shape = (
      <g>
        <rect x="58" y="78" width="204" height="56" rx="20" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="160" y="112" textAnchor="middle" fontSize="16" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="78" y="58" width="42" height="26" rx="10" fill="#111" />
        <rect x="214" y="58" width="34" height="26" rx="10" fill="#111" />
        <rect x="58" y="132" width="204" height="12" rx="6" fill="#111" />
        <rect x="96" y="142" width="44" height="12" rx="6" fill="#8A9098" />
      </g>
    );
  } else if (kind === 'rotary') {
    shape = (
      <g>
        <rect x="86" y="52" width="128" height="54" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="86" y="52" width="42" height="54" rx="16" fill="#111" />
        <text x="150" y="84" textAnchor="middle" fontSize="15" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="214" y="66" width="36" height="22" rx="6" fill="#111" />
        <rect x="250" y="74" width="48" height="6" rx="3" fill="#8A9098" />
        <path d="M298 77 L310 70 L310 84 Z" fill="#8A9098" />
        <rect x="158" y="102" width="34" height="52" rx="10" fill="#111" />
        <rect x="152" y="150" width="52" height="26" rx="7" fill="#111" />
        <rect x="164" y="158" width="28" height="10" rx="4" fill="#FFCC00" />
      </g>
    );
  } else if (kind === 'compressor') {
    shape = (
      <g>
        <rect x="42" y="52" width="108" height="78" rx="38" fill="#111" />
        <rect x="62" y="72" width="68" height="38" rx="16" fill="#FFCC00" />
        <text x="96" y="96" textAnchor="middle" fontSize="12" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="150" y="42" width="116" height="52" rx="16" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="208" y="74" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="172" y="94" width="18" height="38" rx="8" fill="#111" />
        <rect x="210" y="94" width="18" height="38" rx="8" fill="#111" />
        <rect x="160" y="132" width="96" height="12" rx="6" fill="#111" />
        <circle cx="172" cy="148" r="10" fill="#111" />
        <circle cx="238" cy="148" r="10" fill="#111" />
      </g>
    );
  } else if (kind === 'blower') {
    shape = (
      <g>
        <circle cx="106" cy="108" r="56" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <circle cx="106" cy="108" r="34" fill="#111" />
        <circle cx="106" cy="108" r="12" fill="#FFCC00" />
        <path d="M160 84 L258 58 L268 88 L176 108 Z" fill="#111" />
        <rect x="238" y="66" width="52" height="30" rx="10" fill="#111" />
        <rect x="150" y="136" width="34" height="42" rx="10" fill="#111" />
        <rect x="144" y="172" width="52" height="18" rx="7" fill="#111" />
        <rect x="156" y="178" width="28" height="6" rx="3" fill="#FFCC00" />
        <text x="106" y="146" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FFCC00" fontFamily="Archivo, sans-serif">INGCO</text>
      </g>
    );
  } else if (kind === 'nailer') {
    shape = (
      <g>
        <rect x="96" y="40" width="36" height="112" rx="12" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="108" y="52" width="12" height="88" rx="6" fill="#111" />
        <rect x="130" y="58" width="118" height="46" rx="14" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="189" y="86" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="248" y="68" width="42" height="24" rx="6" fill="#111" />
        <rect x="178" y="100" width="30" height="44" rx="10" fill="#111" />
        <rect x="172" y="140" width="52" height="24" rx="7" fill="#111" />
        <rect x="184" y="147" width="28" height="10" rx="4" fill="#FFCC00" />
      </g>
    );
  } else if (kind === 'bench-grinder') {
    shape = (
      <g>
        <rect x="52" y="72" width="216" height="58" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="160" y="106" textAnchor="middle" fontSize="15" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <circle cx="60" cy="100" r="30" fill="#D8DDE3" stroke="#767C84" strokeWidth="3" />
        <circle cx="60" cy="100" r="18" fill="#A9AFB7" />
        <circle cx="260" cy="100" r="30" fill="#D8DDE3" stroke="#767C84" strokeWidth="3" />
        <circle cx="260" cy="100" r="18" fill="#A9AFB7" />
        <rect x="128" y="128" width="64" height="14" rx="7" fill="#111" />
        <rect x="112" y="140" width="96" height="24" rx="8" fill="#111" />
      </g>
    );
  } else if (kind === 'impact-wrench-air') {
    shape = (
      <g>
        <rect x="82" y="52" width="126" height="54" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="82" y="52" width="40" height="54" rx="16" fill="#111" />
        <text x="145" y="84" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="208" y="64" width="36" height="28" rx="7" fill="#111" />
        <rect x="244" y="56" width="32" height="44" rx="10" fill="#111" />
        <rect x="253" y="64" width="14" height="28" rx="4" fill="#FFCC00" />
        <rect x="152" y="102" width="34" height="50" rx="10" fill="#111" />
        <path d="M169 152 Q169 168 196 168 L240 168" fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" />
        <circle cx="252" cy="168" r="8" fill="#111" />
      </g>
    );
  } else if (kind === 'vibrator') {
    shape = (
      <g>
        <rect x="86" y="52" width="128" height="54" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="86" y="52" width="42" height="54" rx="16" fill="#111" />
        <text x="150" y="84" textAnchor="middle" fontSize="15" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="214" y="66" width="40" height="22" rx="6" fill="#111" />
        <path d="M254 77 Q286 77 286 104 Q286 132 254 132 L250 158 L238 158 L238 132 Q238 104 254 77 Z" fill="#8A9098" />
        <rect x="158" y="102" width="34" height="52" rx="10" fill="#111" />
        <rect x="152" y="150" width="52" height="26" rx="7" fill="#111" />
        <rect x="164" y="158" width="28" height="10" rx="4" fill="#FFCC00" />
      </g>
    );
  } else if (kind === 'grass') {
    shape = (
      <g>
        <rect x="58" y="48" width="204" height="18" rx="9" fill="#111" transform="rotate(18 160 57)" />
        <rect x="72" y="74" width="176" height="48" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="160" y="104" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="178" y="118" width="30" height="40" rx="10" fill="#111" />
        <rect x="172" y="154" width="48" height="20" rx="7" fill="#111" />
        <rect x="184" y="160" width="24" height="8" rx="4" fill="#FFCC00" />
        <path d="M120 122 L96 168 L132 168 L140 122 Z" fill="#111" />
      </g>
    );
  } else if (kind === 'hedge') {
    shape = (
      <g>
        <rect x="52" y="84" width="216" height="16" rx="8" fill="#8A9098" />
        <path d="M52 84 L72 68 L72 100 Z M84 84 L104 68 L104 100 Z M116 84 L136 68 L136 100 Z M148 84 L168 68 L168 100 Z M180 84 L200 68 L200 100 Z M212 84 L232 68 L232 100 Z" fill="#111" />
        <rect x="92" y="42" width="136" height="48" rx="16" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="160" y="72" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="132" y="88" width="30" height="42" rx="10" fill="#111" />
        <rect x="126" y="126" width="48" height="22" rx="7" fill="#111" />
        <rect x="138" y="133" width="24" height="8" rx="4" fill="#FFCC00" />
      </g>
    );
  } else if (kind === 'impact-driver') {
    shape = (
      <g>
        <rect x="86" y="52" width="128" height="52" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="86" y="52" width="42" height="52" rx="16" fill="#111" />
        <text x="150" y="84" textAnchor="middle" fontSize="15" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="214" y="66" width="46" height="22" rx="6" fill="#111" />
        <rect x="260" y="72" width="22" height="10" rx="5" fill="#8A9098" />
        <rect x="158" y="100" width="34" height="52" rx="10" fill="#111" />
        <rect x="152" y="150" width="52" height="26" rx="7" fill="#111" />
        <rect x="164" y="158" width="28" height="10" rx="4" fill="#FFCC00" />
      </g>
    );
  } else if (kind === 'die-grinder') {
    shape = (
      <g>
        <rect x="72" y="72" width="176" height="46" rx="22" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="72" y="72" width="52" height="46" rx="20" fill="#111" />
        <text x="170" y="100" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="248" y="82" width="34" height="24" rx="8" fill="#111" />
        <path d="M282 94 L302 86 L302 102 Z" fill="#8A9098" />
        <rect x="104" y="116" width="64" height="18" rx="8" fill="#111" />
      </g>
    );
  } else if (kind === 'jet-cleaner') {
    shape = (
      <g>
        <rect x="82" y="56" width="132" height="52" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="148" y="88" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="214" y="66" width="28" height="28" rx="7" fill="#111" />
        <path d="M242 72 L300 72 L300 82 L242 82 Z" fill="#8A9098" />
        <path d="M292 72 L300 58 L304 72 Z" fill="#8A9098" />
        <rect x="128" y="104" width="28" height="44" rx="10" fill="#111" />
        <rect x="122" y="144" width="52" height="24" rx="7" fill="#111" />
        <rect x="134" y="151" width="28" height="10" rx="4" fill="#FFCC00" />
        <path d="M112 108 Q92 132 102 158" fill="none" stroke="#8A9098" strokeWidth="5" strokeLinecap="round" />
      </g>
    );
  } else if (kind === 'cable-cutter') {
    shape = (
      <g>
        <rect x="88" y="46" width="144" height="56" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="160" y="80" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <path d="M96 102 Q140 102 158 128 L182 128 Q226 102 264 102 L248 122 Q214 130 198 146 L162 146 L162 156 L118 156 L118 146 L92 146 Q76 124 96 102 Z" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="122" y="152" width="16" height="28" rx="8" fill="#111" />
        <rect x="182" y="152" width="16" height="28" rx="8" fill="#111" />
      </g>
    );
  } else if (kind === 'tile-vibrator') {
    shape = (
      <g>
        <rect x="82" y="44" width="156" height="52" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="160" y="76" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="130" y="92" width="60" height="28" rx="10" fill="#111" />
        <rect x="108" y="116" width="104" height="18" rx="8" fill="#111" />
        <rect x="122" y="132" width="76" height="34" rx="10" fill="#111" />
        <rect x="136" y="142" width="48" height="14" rx="6" fill="#FFCC00" />
        <rect x="220" y="108" width="42" height="10" rx="5" fill="#8A9098" />
      </g>
    );
  } else if (kind === 'vacuum') {
    shape = (
      <g>
        <rect x="68" y="66" width="184" height="64" rx="20" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="160" y="104" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="252" y="80" width="36" height="34" rx="10" fill="#111" />
        <path d="M288 88 L306 80 L306 106 L288 98 Z" fill="#8A9098" />
        <rect x="96" y="126" width="52" height="20" rx="8" fill="#111" />
        <rect x="182" y="126" width="52" height="20" rx="8" fill="#111" />
        <rect x="128" y="144" width="64" height="24" rx="10" fill="#111" />
        <rect x="142" y="151" width="36" height="10" rx="4" fill="#FFCC00" />
      </g>
    );
  } else if (kind === 'multimeter') {
    shape = (
      <g>
        <rect x="104" y="32" width="112" height="128" rx="18" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="122" y="48" width="76" height="40" rx="8" fill="#111" />
        <text x="160" y="74" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFCC00" fontFamily="Archivo, sans-serif">8.8.8</text>
        <circle cx="160" cy="118" r="22" fill="#111" />
        <circle cx="160" cy="118" r="6" fill="#FFCC00" />
        <path d="M160 118 L160 102" stroke="#FFCC00" strokeWidth="4" strokeLinecap="round" />
        <text x="160" y="154" textAnchor="middle" fontSize="11" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <path d="M128 160 L112 182 M192 160 L208 182" stroke="#111" strokeWidth="4" strokeLinecap="round" />
      </g>
    );
  } else if (kind === 'battery-pack') {
    shape = (
      <g>
        <rect x="52" y="36" width="104" height="112" rx="14" fill="#111" />
        <rect x="70" y="20" width="68" height="20" rx="7" fill="#FFCC00" />
        <text x="104" y="34" textAnchor="middle" fontSize="12" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">20V</text>
        <rect x="68" y="62" width="72" height="34" rx="7" fill="#FFCC00" />
        <text x="104" y="84" textAnchor="middle" fontSize="13" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="164" y="36" width="104" height="112" rx="14" fill="#111" />
        <rect x="182" y="20" width="68" height="20" rx="7" fill="#FFCC00" />
        <text x="216" y="34" textAnchor="middle" fontSize="12" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">20V</text>
        <rect x="180" y="62" width="72" height="34" rx="7" fill="#FFCC00" />
        <text x="216" y="84" textAnchor="middle" fontSize="13" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="112" y="152" width="96" height="26" rx="8" fill="#111" />
        <text x="160" y="169" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FFCC00" fontFamily="Archivo, sans-serif">CHARGER</text>
      </g>
    );
  } else if (kind === 'spray') {
    shape = (
      <g>
        <rect x="96" y="52" width="116" height="42" rx="16" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <text x="154" y="78" textAnchor="middle" fontSize="14" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="212" y="60" width="36" height="24" rx="6" fill="#111" />
        <path d="M248 72 L280 60 L280 84 L248 78 Z" fill="#8A9098" />
        <rect x="138" y="90" width="18" height="30" rx="7" fill="#111" />
        <rect x="104" y="108" width="62" height="58" rx="14" fill="#111" />
        <rect x="118" y="120" width="34" height="24" rx="6" fill="#FFCC00" />
        <rect x="184" y="92" width="34" height="44" rx="10" fill="#111" />
      </g>
    );
  } else {
    shape = (
      <g>
        <circle cx="78" cy="112" r="48" fill="#D8DDE3" />
        <circle cx="78" cy="112" r="38" fill="#A9AFB7" />
        <circle cx="78" cy="112" r="12" fill="#111" />
        <path d="M78 64 L86 104 L78 160 L70 104 Z" fill="#8A9098" />
        <path d="M30 112 L126 104 L126 120 L30 120 Z" fill="#8A9098" />
        <rect x="112" y="58" width="132" height="58" rx="24" fill="#FFCC00" stroke="#111" strokeWidth="4" />
        <rect x="112" y="58" width="52" height="58" rx="22" fill="#111" />
        <text x="196" y="93" textAnchor="middle" fontSize="17" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text>
        <rect x="150" y="112" width="58" height="18" rx="8" fill="#111" />
        <rect x="230" y="66" width="52" height="42" rx="10" fill="#111" />
        <rect x="238" y="30" width="36" height="42" rx="8" fill="#111" />
        <rect x="244" y="18" width="24" height="16" rx="5" fill="#FFCC00" />
        <path d="M152 130 L130 168 L148 168 L166 132 Z" fill="#111" />
        <rect x="168" y="148" width="58" height="14" rx="7" fill="#111" />
      </g>
    );
  }

  return (
    <svg viewBox="0 0 320 190" className="h-full w-full" role="img" aria-label={`Ilustrasi produk INGCO ${code}`}>
      <text x="12" y="22" fontSize="11" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">{code}</text>
      {shape}
    </svg>
  );
}

type QuizQuestion = {
  product: Product;
  correct: string;
  options: string[];
};

type QuizState = {
  id: string;
  kind: GameKind;
  questions: QuizQuestion[];
  index: number;
  selected: string | null;
  score: number;
};

function shuffleArray<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5);
}

function buildQuestions(kind: GameKind): QuizQuestion[] {
  const picked = shuffleArray(stage2Products).slice(0, 27);
  return picked.map((product) => {
    const correct = kind === 'kode' ? product.code : product.name;
    const pool = stage2Products.filter((p) => (kind === 'kode' ? p.code : p.name) !== correct);
    const wrong = shuffleArray(pool).slice(0, 3).map((p) => (kind === 'kode' ? p.code : p.name));
    return { product, correct, options: shuffleArray([correct, ...wrong]) };
  });
}

export default function App() {
  const [stageId, setStageId] = useState<StageId>(2);
  const [game, setGame] = useState<GameKind | null>(null);
  const [quiz, setQuiz] = useState<QuizState | null>(null);
  const [playerName, setPlayerName] = useState<string | null>(null);
  const [playerOutlet, setPlayerOutlet] = useState<string | null>(null);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [loginName, setLoginName] = useState('');
  const [loginOutlet, setLoginOutlet] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginBusy, setLoginBusy] = useState(false);
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [scoresLoading, setScoresLoading] = useState(false);
  const [scoresError, setScoresError] = useState<string | null>(null);
  const [scoresOffline, setScoresOffline] = useState(false);
  const cachedScoresRef = useRef<ScoreEntry[]>([]);
  const [showScores, setShowScores] = useState(false);
  const [scoreDate, setScoreDate] = useState(localDateString());
  const [scoreFilter, setScoreFilter] = useState<'Semua' | GameKind>('Semua');
  const [scoreSaveError, setScoreSaveError] = useState<string | null>(null);
  const savedQuizId = useRef<string | null>(null);
  const [marathon, setMarathon] = useState<MarathonState | null>(null);
  const savedMarathonId = useRef<string | null>(null);
  const marathonUsedRef = useRef<Set<string>>(new Set());
  const marathonFeedbackTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await callRecords("records.list", { collection: 'ingco_profile' }) as { records?: { id: string; value: { name?: string; outlet?: string } }[] };
        if (cancelled) return;
        const first = data?.records?.[0];
        if (first?.value?.name) {
          setPlayerName(String(first.value.name));
          setPlayerOutlet(String(first.value.outlet ?? ''));
          setProfileId(first.id);
        }
      } catch {
        if (!cancelled) setProfileError('Nama belum bisa dimuat. Coba muat ulang halaman.');
      } finally {
        if (!cancelled) setProfileLoading(false);
      }
      try {
        const loaded = await fetchAllScores();
        if (cancelled) return;
        cachedScoresRef.current = loaded;
        setScores(loaded);
        setScoresOffline(false);
        setScoresError(null);
      } catch {
        if (!cancelled) {
          setScoresError('Gagal memuat papan skor, cek internet lalu buka lagi.');
          if (cachedScoresRef.current.length > 0) setScoresOffline(true);
        }
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const reloadScores = async () => {
    setScoresLoading(true);
    setScoresError(null);
    setScoresOffline(false);
    try {
      const loaded = await fetchAllScores();
      cachedScoresRef.current = loaded;
      setScores(loaded);
    } catch {
      setScoresError('Gagal memuat papan skor, cek internet lalu buka lagi.');
      if (cachedScoresRef.current.length > 0) {
        setScores(cachedScoresRef.current);
        setScoresOffline(true);
      }
    } finally {
      setScoresLoading(false);
    }
  };

  useEffect(() => {
    if (!quiz || quiz.index < quiz.questions.length || !playerName || !playerOutlet) return;
    if (savedQuizId.current === quiz.id) return;
    savedQuizId.current = quiz.id;
    setScoreSaveError(null);
    const value = { name: playerName, outlet: playerOutlet, date: localDateString(), game: gameCopy[quiz.kind].title, score: quiz.score, total: quiz.questions.length, timestamp: new Date().toISOString() };
    const key = `score-${quiz.id}`;
    callRecords("records.create", { collection: 'ingco_scores', value, idempotency_key: key })
      .then(() => reloadScores())
      .catch((e) => setScoreSaveError(e instanceof Error ? e.message : 'Skor belum tersimpan.'));
  }, [quiz, playerName, playerOutlet]);

  useEffect(() => {
    if (!marathon || marathon.phase !== 'finished' || !playerName || !playerOutlet) return;
    if (savedMarathonId.current === marathon.id) return;
    savedMarathonId.current = marathon.id;
    const value = { name: playerName, outlet: playerOutlet, date: localDateString(), game: 'Final Tes Marathon', score: marathon.points, total: marathon.answered, benar: marathon.correct, salah: marathon.wrong, dijawab: marathon.answered, poin: marathon.points, timestamp: new Date().toISOString() };
    callRecords("records.create", { collection: 'ingco_scores', value, idempotency_key: `marathon-${marathon.id}` })
      .then(() => reloadScores())
      .catch((e) => setMarathon((prev) => (prev ? { ...prev, saveError: e instanceof Error ? e.message : 'Skor belum tersimpan.' } : prev)));
  }, [marathon, playerName, playerOutlet]);

  useEffect(() => {
    if (!marathon || marathon.phase !== 'playing') return;
    const t = setInterval(() => {
      setMarathon((prev) => {
        if (!prev || prev.phase !== 'playing') return prev;
        const remaining = Math.max(0, prev.endAt - Date.now());
        if (remaining === 0) return { ...prev, remaining: 0, phase: 'finished' };
        return { ...prev, remaining };
      });
    }, 31);
    return () => clearInterval(t);
  }, [marathon?.phase, marathon?.id]);

  const submitLogin = async () => {
    const name = loginName.trim();
    const outlet = loginOutlet.trim();
    if (name.length < 2) { setLoginError('Tulis nama minimal 2 karakter.'); return; }
    if (outlet.length < 2) { setLoginError('Tulis outlet minimal 2 karakter.'); return; }
    setLoginError(null);
    setLoginBusy(true);
    try {
      const created = await callRecords("records.create", { collection: 'ingco_profile', value: { name, outlet }, idempotency_key: `profile-${name.toLowerCase()}-${outlet.toLowerCase()}-${Date.now()}` }) as { id: string; value: { name?: string; outlet?: string } };
      setPlayerName(name);
      setPlayerOutlet(outlet);
      setProfileId(created?.id ?? null);
      setLoginName('');
      setLoginOutlet('');
    } catch (e) {
      setLoginError(e instanceof Error ? e.message : 'Nama belum tersimpan. Coba lagi.');
    } finally {
      setLoginBusy(false);
    }
  };

  const changeName = async () => {
    if (profileId) {
      try { await callRecords("records.delete", { collection: 'ingco_profile', id: profileId }); } catch { /* nama lama tetap dihapus dari tampilan agar pengguna bisa masuk lagi */ }
    }
    setPlayerName(null);
    setPlayerOutlet(null);
    setProfileId(null);
    setLoginName('');
    setLoginOutlet('');
    setLoginError(null);
    setShowScores(false);
  };
  const closeGame = () => { setGame(null); setQuiz(null); setMarathon(null); };
  const closeMarathon = () => { if (marathonFeedbackTimeoutRef.current !== null) { window.clearTimeout(marathonFeedbackTimeoutRef.current); marathonFeedbackTimeoutRef.current = null; } setMarathon(null); setGame(null); };
  const startMarathon = () => {
    if (marathonFeedbackTimeoutRef.current !== null) { window.clearTimeout(marathonFeedbackTimeoutRef.current); marathonFeedbackTimeoutRef.current = null; }
    marathonUsedRef.current = new Set();
    const first = buildMarathonQuestion(marathonUsedRef.current);
    if (!first) return;
    setMarathon({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, endAt: Date.now() + 7 * 60 * 1000, remaining: 7 * 60 * 1000, current: first, selected: null, answered: 0, correct: 0, wrong: 0, points: 0, phase: 'playing', saveError: null });
  };
  const answerMarathon = (option: string) => {
    if (!marathon || marathon.phase !== 'playing' || marathon.selected !== null) return;
    const isCorrect = option === marathon.current.correct;
    setMarathon({ ...marathon, selected: option, answered: marathon.answered + 1, correct: isCorrect ? marathon.correct + 1 : marathon.correct, wrong: isCorrect ? marathon.wrong : marathon.wrong + 1, points: marathon.points + (isCorrect ? 4 : -2) });
    if (marathonFeedbackTimeoutRef.current !== null) window.clearTimeout(marathonFeedbackTimeoutRef.current);
    marathonFeedbackTimeoutRef.current = window.setTimeout(() => {
      marathonFeedbackTimeoutRef.current = null;
      setMarathon((prev) => {
        if (!prev || prev.phase !== 'playing' || prev.selected === null) return prev;
        const next = buildMarathonQuestion(marathonUsedRef.current);
        if (!next) return { ...prev, phase: 'finished' };
        return { ...prev, current: next, selected: null };
      });
    }, 900);
  };
  const finishMarathonNow = () => {
    if (!marathon || marathon.phase !== 'playing') return;
    if (marathonFeedbackTimeoutRef.current !== null) { window.clearTimeout(marathonFeedbackTimeoutRef.current); marathonFeedbackTimeoutRef.current = null; }
    setMarathon({ ...marathon, phase: 'finished' });
  };
  useEffect(() => () => { if (marathonFeedbackTimeoutRef.current !== null) { window.clearTimeout(marathonFeedbackTimeoutRef.current); marathonFeedbackTimeoutRef.current = null; } }, []);
  const startQuiz = (kind: GameKind) => {
    setQuiz({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, kind, questions: buildQuestions(kind), index: 0, selected: null, score: 0 });
  };
  const chooseAnswer = (option: string) => {
    if (!quiz || quiz.selected !== null) return;
    const correct = quiz.questions[quiz.index]?.correct;
    setQuiz({ ...quiz, selected: option, score: option === correct ? quiz.score + 1 : quiz.score });
  };
  const nextQuestion = () => {
    if (!quiz) return;
    setQuiz({ ...quiz, index: quiz.index + 1, selected: null });
  };
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [thumb, setThumb] = useState(0);
  const [detail, setDetail] = useState<Product | null>(null);
  const stage = stages.find((s) => s.id === stageId)!;
  const allProducts = productsByStage[stageId];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allProducts;
    return allProducts.filter((p) => p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || p.variant.toLowerCase().includes(q));
  }, [allProducts, query]);

  const safeIndex = Math.min(index, Math.max(0, filtered.length - 1));
  const product = filtered[safeIndex] ?? allProducts[0];
  const pad = String(product.number).padStart(2, '0');

  const chooseStage = (id: StageId) => {
    if (id !== 2) return;
    setStageId(id);
    setIndex(0);
    setThumb(0);
    setQuery('');
  };
  const goTo = (next: number) => {
    setIndex(next);
    setThumb(0);
  };

  const filteredScores = useMemo(() => scores.filter((s) => s.date === scoreDate && (scoreFilter === 'Semua' || gameCopy[scoreFilter].title === s.game)).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name)), [scores, scoreDate, scoreFilter]);
  const topToday = useMemo(() => filteredScores[0] ?? null, [filteredScores]);
  const myScores = useMemo(() => scores.filter((s) => s.date === scoreDate && playerName !== null && s.name === playerName).sort((a, b) => b.score - a.score), [scores, scoreDate, playerName]);

  const isLoggedIn = playerName !== null && playerOutlet !== null;

  return (
    <div
      data-safe-area-inset-root
      style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }}
      className="min-h-dvh w-full overflow-x-clip bg-[#D3DCE6]"
    >
      {profileLoading ? (
        <div className="flex min-h-[calc(100dvh-var(--safe-area-inset-top))] w-full items-center justify-center bg-[#111111] px-4">
          <p className="text-center text-lg font-black text-[#FFCC00] [overflow-wrap:anywhere]">Memuat katalog…</p>
        </div>
      ) : !isLoggedIn ? (
        <div className="flex min-h-[calc(100dvh-var(--safe-area-inset-top))] w-full items-center justify-center bg-[#111111] px-4 py-10">
          <main className="w-full max-w-[520px] rounded-[24px] bg-[#FFCC00] px-5 py-8 text-center text-black sm:px-8">
            <h1 className="text-[clamp(1.75rem,6.2vw,3.2rem)] font-black leading-[0.95] tracking-[-0.045em] [overflow-wrap:anywhere]">INGCO TEKNIKA<br />INDONESIA</h1>
            <p className="mt-4 text-[clamp(0.95rem,3.1vw,1.4rem)] font-black leading-[1.15] [overflow-wrap:anywhere]">KATALOG 80 HOT ITEM</p>
            {profileError && <p className="mt-4 rounded-xl bg-black/10 px-3 py-2 text-sm font-bold [overflow-wrap:anywhere]" role="status">{profileError}</p>}
            <label className="mt-6 block text-left text-sm font-black" htmlFor="nama-pemain">Nama</label>
            <input id="nama-pemain" value={loginName} onChange={(e) => setLoginName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') submitLogin(); }} placeholder="Tulis nama kamu..." autoComplete="name" className="mt-2 h-14 w-full rounded-full bg-white px-5 text-base font-bold text-black outline-none placeholder:text-black/45 [overflow-wrap:anywhere]" />
            <label className="mt-4 block text-left text-sm font-black" htmlFor="outlet-pemain">Outlet</label>
            <input id="outlet-pemain" value={loginOutlet} onChange={(e) => setLoginOutlet(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') submitLogin(); }} placeholder="Tulis nama outlet / toko kamu..." autoComplete="organization" className="mt-2 h-14 w-full rounded-full bg-white px-5 text-base font-bold text-black outline-none placeholder:text-black/45 [overflow-wrap:anywhere]" />
            {loginError && <p className="mt-3 text-sm font-black [overflow-wrap:anywhere]" role="alert">{loginError}</p>}
            <button type="button" onClick={submitLogin} disabled={loginBusy || loginName.trim().length < 2 || loginOutlet.trim().length < 2} className="mt-4 h-14 w-full rounded-full bg-black text-lg font-black text-[#FFCC00] disabled:opacity-50">MASUK</button>
            <p className="mt-4 text-xs font-bold text-black/70 [overflow-wrap:anywhere]">Nama dan outlet dipakai untuk Papan Skor. Tanpa kata sandi, email, atau data lain.</p>
          </main>
        </div>
      ) : (
      <>
      <main className="mx-auto flex min-h-[calc(100dvh-var(--safe-area-inset-top))] w-full max-w-[720px] flex-col bg-[#111111]">
        <header className="w-full bg-[#FFCC00] px-4 pb-6 pt-6 text-center text-black sm:px-6 sm:pb-7 sm:pt-8">
          <h1 className="mx-auto w-full max-w-[560px] text-[clamp(1.75rem,6.2vw,3.55rem)] font-black leading-[0.95] tracking-[-0.045em] [overflow-wrap:anywhere]">
            INGCO TEKNIKA<br />INDONESIA
          </h1>
          <p className="mx-auto mt-4 w-full max-w-[520px] text-[clamp(0.95rem,3.1vw,1.55rem)] font-black leading-[1.15] tracking-[-0.015em] [overflow-wrap:anywhere]">
            KATALOG 80 HOT ITEM — DIBAGI 3 TAHAP BIAR GAMPANG DIINGAT
          </p>
        </header>
        <div className="flex w-full flex-wrap items-center justify-between gap-2 bg-[#111111] px-3 pt-3 sm:px-5">
          <div className="min-w-0 flex-1">
            <p className="text-[clamp(0.95rem,3.2vw,1.2rem)] font-black leading-tight text-[#FFCC00] [overflow-wrap:anywhere]">Halo, {playerName}</p>
            <p className="mt-0.5 text-xs font-bold leading-tight text-white/70 [overflow-wrap:anywhere]">Outlet: {playerOutlet}</p>
          </div>
          <button type="button" onClick={changeName} className="h-9 shrink-0 rounded-full bg-white/15 px-4 text-xs font-black text-white">Ganti Nama / Outlet</button>
        </div>

        <div className="flex flex-1 flex-col bg-[#111111] px-3 pb-12 pt-4 sm:px-5 sm:pt-5">
          <div className="grid w-full grid-cols-3 gap-2 sm:gap-2.5" role="group" aria-label="Pilih tahap katalog">
            {stages.map((s) => {
              const active = s.id === stageId;
              const locked = s.id !== 2;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={locked ? undefined : () => chooseStage(s.id)}
                  aria-pressed={locked ? false : active}
                  aria-label={locked ? `${s.label} terkunci` : s.label}
                  disabled={locked}
                  className={`flex min-h-[68px] min-w-0 flex-1 flex-col items-center justify-center rounded-[13px] bg-[#FFCC00] px-2 py-2.5 text-center text-black sm:min-h-[72px] sm:px-2.5 sm:py-3 ${locked ? 'cursor-not-allowed opacity-60' : 'transition-transform duration-150 hover:scale-[0.99] active:scale-[0.98]'} ${active ? 'shadow-[0_0_0_3px_#FFFFFF,0_4px_10px_rgba(0,0,0,0.28)]' : 'shadow-[0_3px_8px_rgba(0,0,0,0.22)]'}`}
                >
                  <span className="flex w-full items-center justify-center gap-1 text-center leading-none">
                    {locked ? (
                      <Lock aria-hidden="true" className="h-3.5 w-3.5 shrink-0" strokeWidth={2.6} />
                    ) : (
                      <BookOpen aria-hidden="true" className={`h-3.5 w-3.5 shrink-0 fill-current ${s.book}`} strokeWidth={2.4} />
                    )}
                  </span>
                  <span className="mt-1 w-full text-center text-[clamp(0.78rem,2.8vw,1.05rem)] font-black leading-[1.15] tracking-tight [overflow-wrap:anywhere]">{s.label}</span>
                  <span className="mt-0.5 w-full max-w-[110px] text-center text-[clamp(0.6rem,2.1vw,0.78rem)] font-black leading-[1.15] [overflow-wrap:anywhere]">{locked ? 'TERKUNCI' : s.subtitle}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex w-full items-center gap-2.5 rounded-full bg-[#FFCC00] px-3 py-3 text-black sm:mt-4 sm:px-4 sm:py-3.5">
            <BookOpen aria-hidden="true" className="h-5 w-5 shrink-0 fill-current text-[#1FA84F]" strokeWidth={2.4} />
            <p className="min-w-0 flex-1 text-[clamp(0.76rem,2.65vw,1.02rem)] font-black leading-snug [overflow-wrap:anywhere]">
              Kamu lagi di {stage.label} — {stage.subtitle}. Fokus sini dulu.
            </p>
          </div>

          <section aria-label="Menu game" className="mt-3 w-full rounded-[20px] border-[3px] border-[#FFCC00] bg-[#111111] p-3 sm:mt-4 sm:p-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="min-w-0 flex-1 text-[clamp(1rem,3.6vw,1.55rem)] font-black leading-tight text-[#FFCC00] [overflow-wrap:anywhere]">MENU GAME — Biar Cepat Diingat</h2>
              <Sparkles aria-hidden="true" className="h-5 w-5 shrink-0 text-[#FFCC00]" />
            </div>
            <div className="mt-4 grid w-full grid-cols-3 gap-2 sm:gap-3">
              {games.map((item) => (
                <button key={item.kind} type="button" onClick={() => setGame(item.kind)} className="flex min-h-[92px] min-w-0 flex-col items-center justify-center rounded-[20px] bg-[#FFCC00] px-1 py-4 text-center text-black active:scale-[0.97] sm:min-h-[104px]">
                  {item.lines.map((line) => (
                    <span key={line} className="block w-full text-[clamp(0.78rem,2.8vw,1.15rem)] font-black leading-[1.08] tracking-tight [overflow-wrap:anywhere]">{line}</span>
                  ))}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setGame('marathon')} className="mt-2 flex min-h-[76px] w-full flex-col items-center justify-center gap-1 rounded-[20px] bg-[#FFCC00] px-3 py-3 text-center text-black active:scale-[0.99]">
              <span className="text-[clamp(0.95rem,3.4vw,1.25rem)] font-black leading-[1.1] tracking-tight [overflow-wrap:anywhere]">FINAL TES MARATHON</span>
              <span className="text-[clamp(0.72rem,2.5vw,0.9rem)] font-black leading-tight [overflow-wrap:anywhere]">7 Menit • Soal Jalan Terus</span>
            </button>
            <button type="button" onClick={() => { setScoreDate(localDateString()); setShowScores(true); }} className="mt-2 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[20px] bg-[#FFCC00] px-3 py-3 text-center text-black active:scale-[0.99]">
              <Trophy aria-hidden="true" className="h-5 w-5 shrink-0" />
              <span className="text-[clamp(0.85rem,3vw,1.1rem)] font-black leading-tight [overflow-wrap:anywhere]">PAPAN SKOR</span>
            </button>
          </section>

          {/* BAGIAN BAWAH — KATALOG */}
          <section aria-label="Katalog produk" className="mt-5 w-full sm:mt-6">
            <label className="flex w-full items-center gap-2.5 rounded-full bg-white px-4 py-3.5 text-black shadow-sm">
              <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-black/60" />
              <span className="sr-only">Cari kode atau nama produk di tahap ini</span>
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
                placeholder="Cari kode / nama produk di tahap ini..."
                className="min-w-0 flex-1 bg-transparent text-[clamp(0.88rem,3.2vw,1.05rem)] font-bold text-black outline-none placeholder:text-black/45 [overflow-wrap:anywhere]"
              />
              {query && (
                <button type="button" onClick={() => { setQuery(''); setIndex(0); }} aria-label="Hapus pencarian" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-black/10 font-black">×</button>
              )}
            </label>

            <div className="mt-5 px-1 text-[#FFCC00] sm:mt-6">
              <p className="text-[clamp(0.72rem,2.5vw,0.9rem)] font-bold leading-relaxed tracking-wide [overflow-wrap:anywhere]">
                {stage.label} • {stage.totalLabel} • Menampilkan {filtered.length ? safeIndex + 1 : 0} / {allProducts.length} •
              </p>
              <p className="mt-1 text-[clamp(1.55rem,6vw,2.6rem)] font-black leading-[1.05] tracking-tight [overflow-wrap:anywhere]">
                {pad} • {product.code}
              </p>
            </div>

            {filtered.length === 0 ? (
              <div className="mt-4 rounded-[24px] bg-white/10 p-6 text-center">
                <p className="font-black text-white">Tidak ada produk yang cocok.</p>
                <p className="mt-2 text-sm font-bold text-white/70 [overflow-wrap:anywhere]">Coba kata kunci lain di {stage.label}.</p>
                <button type="button" onClick={() => { setQuery(''); setIndex(0); }} className="mt-4 h-11 rounded-full bg-[#FFCC00] px-6 font-black text-black">TAMPILKAN SEMUA</button>
              </div>
            ) : (
              <article
                onClick={() => { if (stageId === 2) setDetail(product); }}
                onKeyDown={(e) => { if (stageId === 2 && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setDetail(product); } }}
                tabIndex={stageId === 2 ? 0 : undefined}
                role={stageId === 2 ? 'button' : undefined}
                aria-label={stageId === 2 ? `Lihat kegunaan ${product.code}` : undefined}
                className="mt-4 w-full overflow-hidden rounded-[24px] bg-[#FFCC00] text-black shadow-xl sm:mt-5 cursor-pointer"
              >
                <div className="flex items-center justify-between border-b-2 border-black px-4 py-3 sm:px-5">
                  <span className="text-[clamp(1.05rem,3.8vw,1.5rem)] font-black tracking-tight">INGCO.</span>
                  <span className="text-[clamp(1.05rem,3.8vw,1.5rem)] font-black">{pad}</span>
                </div>

                <div className="px-3 pt-3 sm:px-4 sm:pt-4">
                  <div className="w-full overflow-hidden rounded-[18px] bg-white p-2 sm:p-3">
                    <div className="aspect-[16/10] w-full"><ProductArt view={thumb} kind={product.kind} code={product.code} /></div>
                  </div>

                </div>

                <div className="px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
                  <h3 className="text-[clamp(1.55rem,6.2vw,2.55rem)] font-black leading-[0.95] tracking-tight [overflow-wrap:anywhere]">{product.code}</h3>
                  <p className="mt-2 text-[clamp(1.02rem,3.8vw,1.45rem)] font-black leading-tight [overflow-wrap:anywhere]">{product.name}</p>
                  <p className="mt-1 text-[clamp(0.95rem,3.5vw,1.3rem)] font-black leading-tight [overflow-wrap:anywhere]">{product.variant}</p>
                  <p className="mt-3 text-[clamp(0.72rem,2.6vw,0.9rem)] font-bold tracking-wide [overflow-wrap:anywhere]">SPEK: {product.spec}</p>
                </div>
              </article>
            )}

            {filtered.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
                <button type="button" onClick={() => goTo(Math.max(0, safeIndex - 1))} disabled={safeIndex === 0} className="flex h-12 min-w-0 items-center justify-center gap-1 rounded-full bg-[#FFCC00] px-3 text-[clamp(0.82rem,3vw,1rem)] font-black text-black disabled:opacity-40">
                  <ChevronLeft aria-hidden="true" className="h-5 w-5 shrink-0" /><span className="[overflow-wrap:anywhere]">Sebelumnya</span>
                </button>
                <button type="button" onClick={() => goTo(Math.min(filtered.length - 1, safeIndex + 1))} disabled={safeIndex >= filtered.length - 1} className="flex h-12 min-w-0 items-center justify-center gap-1 rounded-full bg-[#FFCC00] px-3 text-[clamp(0.82rem,3vw,1rem)] font-black text-black disabled:opacity-40">
                  <span className="[overflow-wrap:anywhere]">Berikutnya</span><ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                </button>
              </div>
            )}


          </section>
        </div>
      </main>
      </>
      )}

      {detail && stageId === 2 && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-3 pb-5 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label={`Detail ${detail.code}`}>
          <div className="flex min-h-full items-center justify-center">
            <div className="w-full max-w-[390px] overflow-hidden rounded-[24px] bg-[#FFCC00] text-black shadow-2xl">
              <div className="flex items-center justify-between border-b-2 border-black px-4 py-3">
                <h2 className="min-w-0 flex-1 text-xl font-black [overflow-wrap:anywhere]">{detail.code}</h2>
                <button type="button" onClick={() => setDetail(null)} aria-label="Tutup detail produk" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-black text-[#FFCC00]"><X size={18} /></button>
              </div>
              <div className="px-3 pt-3">
                <div className="w-full overflow-hidden rounded-[18px] bg-white p-2">
                  <div className="aspect-[16/10] w-full"><ProductArt view={thumb} kind={detail.kind} code={detail.code} /></div>
                </div>
              </div>
              <div className="px-4 pb-4 pt-4">
                <p className="text-[clamp(1.02rem,3.8vw,1.45rem)] font-black leading-tight [overflow-wrap:anywhere]">{detail.name}</p>
                <p className="mt-1 text-[clamp(0.95rem,3.5vw,1.3rem)] font-black leading-tight [overflow-wrap:anywhere]">{detail.variant}</p>
                <p className="mt-3 text-[clamp(0.72rem,2.6vw,0.9rem)] font-bold tracking-wide [overflow-wrap:anywhere]">SPEK: {detail.spec}</p>
                <div className="mt-4 rounded-[16px] bg-black p-4 text-white">
                  <h3 className="text-[clamp(1rem,3.6vw,1.25rem)] font-black leading-tight text-[#FFCC00]">KEGUNAAN</h3>
                  <p className="mt-2 text-sm font-bold leading-relaxed [overflow-wrap:anywhere]">{kegunaanTahap2[detail.code]}</p>
                </div>
                <button type="button" onClick={() => setDetail(null)} className="mt-4 h-11 w-full rounded-full bg-black font-black text-[#FFCC00]">TUTUP</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {marathon && game === 'marathon' && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-3 pb-5 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label="Final Tes Marathon">
          <div className="flex min-h-full items-center justify-center">
            <div className="w-full max-w-md overflow-hidden rounded-3xl bg-[#111] text-white">
              <div className="flex items-center justify-between bg-[#FFCC00] p-3 text-black">
                <h2 className="text-xl font-black">Final Tes Marathon</h2>
                <button type="button" onClick={closeMarathon} aria-label="Tutup Final Tes Marathon" className="grid h-9 w-9 place-items-center rounded-full bg-black text-[#FFCC00]"><X size={18} /></button>
              </div>
              {marathon.phase === 'finished' ? (
                <div className="p-4 text-center">
                  <h3 className="text-2xl font-black leading-tight text-[#FFCC00] [overflow-wrap:anywhere]">HASIL FINAL TES MARATHON</h3>
                  <div className="mt-4 grid grid-cols-2 gap-2 text-left">
                    <div className="rounded-2xl bg-white/10 p-3"><p className="text-xs font-black text-white/70">Dijawab</p><p className="mt-1 text-2xl font-black">{marathon.answered}</p></div>
                    <div className="rounded-2xl bg-white/10 p-3"><p className="text-xs font-black text-white/70">Benar</p><p className="mt-1 text-2xl font-black text-[#1FA84F]">{marathon.correct}</p></div>
                    <div className="rounded-2xl bg-white/10 p-3"><p className="text-xs font-black text-white/70">Salah</p><p className="mt-1 text-2xl font-black text-[#D33A2C]">{marathon.wrong}</p></div>
                    <div className="rounded-2xl bg-white/10 p-3"><p className="text-xs font-black text-white/70">Poin</p><p className="mt-1 text-2xl font-black text-[#FFCC00]">{marathon.points}</p></div>
                  </div>
                  {marathon.saveError && <p className="mt-3 text-sm font-bold text-[#FFCC00] [overflow-wrap:anywhere]" role="status">Skor belum tersimpan: {marathon.saveError}</p>}
                  <button type="button" onClick={startMarathon} className="mt-5 h-12 w-full rounded-full bg-[#FFCC00] font-black text-black">MAIN LAGI</button>
                  <button type="button" onClick={closeMarathon} className="mt-2 h-12 w-full rounded-full bg-white/15 font-black text-white">KELUAR</button>
                </div>
              ) : (
                <div>
                  <div className="bg-black px-4 py-3 text-center">
                    <p className="text-xs font-black tracking-wide text-white/80">SISA WAKTU • TIMER JALAN TERUS</p>
                    <p className="mt-1 text-[clamp(2rem,9vw,3rem)] font-black leading-none text-[#FFCC00] tabular-nums">{formatMarathonTime(marathon.remaining)}</p>
                    <p className="mt-2 text-xs font-black text-white [overflow-wrap:anywhere]">Soal ke-{marathon.answered + 1} • Dijawab {marathon.answered} • Benar {marathon.correct} • Salah {marathon.wrong} • Poin {marathon.points}</p>
                  </div>
                  <div className="p-4">
                    <p className="text-center text-xs font-black tracking-wide text-[#FFCC00]">
                      {marathon.current.type === 'foto-kode' ? 'Foto → Kode' : marathon.current.type === 'nama-kode' ? 'Nama → Kode' : marathon.current.type === 'kode-nama' ? 'Kode → Nama' : 'Benar / Salah Spek'}
                    </p>
                    {marathon.current.type === 'foto-kode' && (
                      <div className="mt-3">
                        <div className="w-full overflow-hidden rounded-2xl bg-white p-2"><div className="aspect-[16/10] w-full"><ProductArt view={0} kind={marathon.current.product.kind} code={marathon.current.product.code} /></div></div>
                        <p className="mt-3 text-center text-lg font-black">Foto di atas punya kode apa?</p>
                      </div>
                    )}
                    {marathon.current.type === 'nama-kode' && (
                      <div className="mt-3 rounded-2xl bg-white p-4 text-center text-black">
                        <p className="text-xl font-black leading-tight [overflow-wrap:anywhere]">{marathon.current.product.name}</p>
                        <p className="mt-3 text-lg font-black">Produk di atas punya kode apa?</p>
                      </div>
                    )}
                    {marathon.current.type === 'kode-nama' && (
                      <div className="mt-3 text-center">
                        <span className="inline-block rounded-full bg-black px-5 py-2.5 text-xl font-black text-[#FFCC00] [overflow-wrap:anywhere]">{marathon.current.product.code}</span>
                        <p className="mt-3 text-lg font-black">Produk dengan kode di atas namanya apa?</p>
                      </div>
                    )}
                    {marathon.current.type === 'spek' && (
                      <div className="mt-3 rounded-2xl bg-white p-4 text-center text-black">
                        <p className="text-xl font-black leading-tight [overflow-wrap:anywhere]">{marathon.current.statement}</p>
                        <p className="mt-3 text-lg font-black">Pernyataan ini Benar atau Salah?</p>
                      </div>
                    )}
                    <div className="mt-4 grid w-full gap-2">
                      {marathon.current.options.map((option, i) => {
                        const answered = marathon.selected !== null;
                        const isCorrectOption = option === marathon.current.correct;
                        const isSelected = option === marathon.selected;
                        const cls = answered && isCorrectOption ? 'bg-[#1FA84F] text-white' : answered && isSelected ? 'bg-[#D33A2C] text-white' : answered ? 'bg-white/60 text-black' : 'bg-white text-black';
                        const label = marathon.current.type === 'spek' ? (option === 'BENAR' ? '✓ BENAR' : '✕ SALAH') : `${'ABCD'[i]}. ${option}`;
                        const spekCls = marathon.current.type === 'spek' ? (option === 'BENAR' ? 'bg-[#1FA84F] text-white' : 'bg-[#D33A2C] text-white') : cls;
                        return (
                          <button key={option} type="button" onClick={() => answerMarathon(option)} disabled={answered} className={`min-h-12 w-full rounded-full px-4 py-3 text-left font-black ${marathon.current.type === 'spek' && !answered ? spekCls : cls}`}>
                            {label}
                          </button>
                        );
                      })}
                    </div>
                    {marathon.selected !== null && (
                      <div className={`mt-4 rounded-2xl p-4 text-center ${marathon.selected === marathon.current.correct ? 'bg-[#1FA84F]' : 'bg-[#D33A2C]'}`}>
                        <p className="text-lg font-black">{marathon.selected === marathon.current.correct ? 'BENAR!' : 'SALAH'}</p>
                        <p className="mt-1 text-sm font-bold [overflow-wrap:anywhere]">
                          {marathon.current.type === 'spek' ? `Pernyataan yang benar: ${marathon.current.correctStatement}` : marathon.current.type === 'kode-nama' ? `Nama yang benar: ${marathon.current.correct}` : `Kode yang benar: ${marathon.current.correct}`}
                        </p>
                      </div>
                    )}
                    <button type="button" onClick={finishMarathonNow} className="mt-4 h-11 w-full rounded-full bg-white/15 text-sm font-black text-white">Selesaikan Sekarang ({marathon.answered} terjawab)</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {quiz && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-3 pb-5 pt-[max(1rem,var(--safe-area-inset-top))]">
          <div className="flex min-h-full items-center justify-center">
            <div className="w-full max-w-md overflow-hidden rounded-3xl bg-[#111] text-white">
              <div className="flex items-center justify-between bg-[#FFCC00] p-3 text-black">
                <h2 className="text-xl font-black">{gameCopy[quiz.kind].title}</h2>
                <button onClick={closeGame} className="grid h-9 w-9 place-items-center rounded-full bg-black text-[#FFCC00]"><X size={18} /></button>
              </div>
              <div className="p-4">
                {quiz.index >= quiz.questions.length ? (
                  <div className="text-center">
                    <p className="mt-3 text-3xl font-black">Skor: {quiz.score} / 27</p>
                    {scoreSaveError && <p className="mt-2 text-sm font-bold text-[#FFCC00] [overflow-wrap:anywhere]" role="status">Skor belum tersimpan: {scoreSaveError}</p>}
                    <button onClick={() => startQuiz(quiz.kind)} className="mt-5 h-12 w-full rounded-full bg-[#FFCC00] font-black">MAIN LAGI</button>
                    <button onClick={closeGame} className="mt-2 h-12 w-full rounded-full bg-white/15 font-black text-white">KELUAR</button>
                  </div>
                ) : (() => {
                  const q = quiz.questions[quiz.index];
                  const answered = quiz.selected !== null;
                  const isCorrect = answered && quiz.selected === q.correct;
                  return (
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-black text-[#FFCC00]">Soal {quiz.index + 1} dari 27</p>
                        <p className="text-sm font-black">Skor: {quiz.score} / 27</p>
                      </div>
                      {quiz.kind === 'kode' && (
                        <div className="mt-3">
                          <div className="w-full overflow-hidden rounded-2xl bg-white p-2"><div className="aspect-[16/10] w-full"><ProductArt view={0} kind={q.product.kind} code={q.product.code} /></div></div>
                          <p className="mt-2 text-center text-sm font-bold">Apa kodenya?</p>
                        </div>
                      )}
                      {quiz.kind === 'gambar' && (
                        <div className="mt-3">
                          <div className="w-full overflow-hidden rounded-2xl bg-white p-2"><div className="aspect-[16/10] w-full"><ProductArt view={0} kind={q.product.kind} code={q.product.code} /></div></div>
                          <p className="mt-3 text-center text-lg font-black">Produk apa ini?</p>
                        </div>
                      )}
                      {quiz.kind === 'fungsi' && (
                        <div className="mt-3">
                          <div className="rounded-2xl bg-white p-4 text-black">
                            <p className="text-sm font-bold">{kegunaanTahap2[q.product.code]}</p>
                          </div>
                          <p className="mt-3 text-center text-lg font-black">Produk apa yang punya kegunaan ini?</p>
                        </div>
                      )}
                      <div className="mt-4 grid w-full gap-2">
                        {q.options.map((option) => {
                          const cls = answered && option === q.correct ? 'bg-[#1FA84F] text-white' : answered && option === quiz.selected ? 'bg-[#D33A2C] text-white' : answered ? 'bg-white/60 text-black' : 'bg-white text-black';
                          return (
                            <button key={option} onClick={() => chooseAnswer(option)} disabled={answered} className={`min-h-12 w-full rounded-full px-4 py-3 text-left font-black ${cls}`}>
                              {option}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className={`mt-4 rounded-2xl p-4 text-center ${isCorrect ? 'bg-[#1FA84F]' : 'bg-[#D33A2C]'}`}>
                          <p className="text-lg font-black">{isCorrect ? 'BENAR!' : 'SALAH'}</p>
                          <p className="mt-1 text-sm font-bold">Jawaban: {q.product.code}</p>
                        </div>
                      )}
                      {answered && (
                        <button onClick={nextQuestion} className="mt-4 h-12 w-full rounded-full bg-[#FFCC00] font-black text-black">{quiz.index === quiz.questions.length - 1 ? 'LIHAT HASIL' : 'LANJUT'}</button>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}

      {showScores && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-3 pb-5 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label="Papan Skor">
          <div className="flex min-h-full items-center justify-center">
            <div className="w-full max-w-md overflow-hidden rounded-3xl bg-[#111] text-white">
              <div className="flex items-center justify-between bg-[#FFCC00] p-3 text-black">
                <h2 className="flex items-center gap-2 text-xl font-black"><Trophy aria-hidden="true" className="h-5 w-5" />PAPAN SKOR</h2>
                <button type="button" onClick={() => setShowScores(false)} aria-label="Tutup Papan Skor" className="grid h-9 w-9 place-items-center rounded-full bg-black text-[#FFCC00]"><X size={18} /></button>
              </div>
              <div className="p-4">
                <label className="block text-sm font-black text-[#FFCC00]" htmlFor="tanggal-skor">Pilih tanggal</label>
                <input id="tanggal-skor" type="date" value={scoreDate} onChange={(e) => setScoreDate(e.target.value || localDateString())} className="mt-2 h-12 w-full rounded-full bg-white px-4 font-black text-black" />
                <p className="mt-2 text-xs font-bold text-white/70 [overflow-wrap:anywhere]">Skor dari semua HP terkumpul di sini.</p>
                <p className="mt-3 text-sm font-black [overflow-wrap:anywhere]">Skor tanggal: {scoreDate}</p>
                <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter game">
                  {(['Semua', 'kode', 'gambar', 'fungsi'] as const).map((f) => (
                    <button key={f} type="button" onClick={() => setScoreFilter(f)} aria-pressed={scoreFilter === f} className={`h-10 rounded-full px-4 text-sm font-black ${scoreFilter === f ? 'bg-[#FFCC00] text-black' : 'bg-white/15 text-white'}`}>{f === 'Semua' ? 'Semua' : gameCopy[f].title}</button>
                  ))}
                </div>
                {topToday ? (
                  <div className="mt-3 rounded-2xl bg-[#FFCC00] p-4 text-black">
                    <p className="text-xs font-black tracking-wide">TERATAS HARI INI • {scoreDate}</p>
                    <p className="mt-1 text-lg font-black leading-tight [overflow-wrap:anywhere]">{topToday.name}</p>
                    <p className="mt-0.5 text-sm font-bold [overflow-wrap:anywhere]">{topToday.outlet} • {topToday.game}</p>
                    {topToday.game === 'Final Tes Marathon' && topToday.benar != null ? (
                      <>
                        <p className="mt-1 text-xl font-black">Benar {topToday.benar} • Salah {topToday.salah ?? 0} • Poin {topToday.poin ?? topToday.score}</p>
                        <p className="mt-0.5 text-sm font-bold">Dijawab {topToday.dijawab ?? topToday.total}</p>
                      </>
                    ) : (
                      <p className="mt-1 text-xl font-black">Skor {topToday.score} / {topToday.total}</p>
                    )}
                  </div>
                ) : (
                  <div className="mt-3 rounded-2xl bg-white/10 p-4 text-center"><p className="text-sm font-black text-white/80 [overflow-wrap:anywhere]">Belum ada yang teratas hari ini.</p></div>
                )}
                <button type="button" onClick={reloadScores} disabled={scoresLoading} className="mt-3 h-10 w-full rounded-full bg-white/15 text-sm font-black text-white disabled:opacity-50">MUAT ULANG SKOR</button>
                {scoresError && <p className="mt-3 text-sm font-bold text-[#FFCC00] [overflow-wrap:anywhere]" role="status">{scoresError}</p>}
                {scoresOffline && <p className="mt-2 rounded-xl bg-white/10 px-3 py-2 text-sm font-bold text-white [overflow-wrap:anywhere]">Skor di perangkat ini (offline)</p>}
                {scoresLoading ? <p className="mt-4 text-center text-sm font-bold text-white/70">Memuat skor…</p> : filteredScores.length === 0 ? (
                  <p className="mt-4 rounded-2xl bg-white/10 p-4 text-center font-black">Belum ada skor di tanggal ini.</p>
                ) : (
                  <div className="mt-4 overflow-hidden rounded-2xl bg-white text-black">
                    <div className="grid grid-cols-[1.1fr_0.9fr_1fr_0.6fr_0.8fr] gap-1 bg-black px-2 py-2 text-[10px] font-black text-[#FFCC00]"><span>Nama</span><span>Outlet</span><span>Game</span><span className="text-right">Skor</span><span className="text-right">Tanggal</span></div>
                    {filteredScores.map((s) => (
                      <div key={s.id} className="grid grid-cols-[1.1fr_0.9fr_1fr_0.6fr_0.8fr] items-center gap-1 border-t border-black/10 px-2 py-2.5 text-xs font-bold [overflow-wrap:anywhere]">
                        <span>{s.name}</span><span>{s.outlet || '-'}</span><span>{s.game}</span><span className="text-right font-black">{s.game === 'Final Tes Marathon' && s.benar != null ? (<><span className="block">Benar {s.benar} • Salah {s.salah ?? 0} • Poin {s.poin ?? s.score}</span><span className="block text-[11px]">Dijawab {s.dijawab ?? s.total}</span></>) : `${s.score} / ${s.total}`}</span><span className="text-right">{s.date || '-'}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-4 rounded-2xl bg-white/10 p-4">
                  <h3 className="font-black text-[#FFCC00] [overflow-wrap:anywhere]">Skor kamu • {playerOutlet} — {scoreDate}</h3>
                  {myScores.length === 0 ? <p className="mt-2 text-sm font-bold text-white/80 [overflow-wrap:anywhere]">Belum ada skor kamu di tanggal ini.</p> : (
                    <ul className="mt-2 grid gap-1 text-sm font-bold [overflow-wrap:anywhere]">
                      {myScores.map((s) => <li key={s.id}>{s.game === 'Final Tes Marathon' && s.benar != null ? `${s.game}: Benar ${s.benar} • Salah ${s.salah ?? 0} • Poin ${s.poin ?? s.score} • Dijawab ${s.dijawab ?? s.total}` : `${s.game}: ${s.score} / ${s.total}`}</li>)}
                    </ul>
                  )}
                </div>
                <p className="mt-3 text-center text-xs font-bold text-white/60 [overflow-wrap:anywhere]">Skor tersimpan di papan skor ini.</p>
                <button type="button" onClick={() => setShowScores(false)} className="mt-4 h-12 w-full rounded-full bg-[#FFCC00] font-black text-black">KEMBALI</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {!quiz && game && !(game === 'marathon' && marathon) && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-3 pb-5 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label={gameCopy[game].title}>
          <div className="flex min-h-full items-center justify-center">
            <div className="w-full max-w-[390px] overflow-hidden rounded-[24px] bg-[#111111] text-white shadow-2xl">
              <div className="flex items-center justify-between bg-[#FFCC00] px-4 py-3 text-black">
                <h2 className="text-xl font-black">{gameCopy[game].title}</h2>
                <button type="button" onClick={() => setGame(null)} aria-label="Tutup popup game" className="grid h-9 w-9 place-items-center rounded-full bg-black text-[#FFCC00]"><X size={18} /></button>
              </div>
              <div className="p-4">
                <p className="text-sm font-bold leading-relaxed text-white/90">{gameCopy[game].text}</p>
                <p className="mt-3 rounded-xl bg-white/10 p-3 text-center text-sm font-black text-[#FFCC00]">Kamu lagi di {stage.label} — {stage.subtitle}</p>
                <button onClick={() => { if (game === 'marathon') startMarathon(); else startQuiz(game); }} className="mt-4 h-12 w-full rounded-full bg-[#FFCC00] font-black text-black">MULAI MAIN</button>
                <button onClick={() => setGame(null)} className="mt-2 h-11 w-full rounded-full bg-white/15 font-black text-white">TUTUP</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
