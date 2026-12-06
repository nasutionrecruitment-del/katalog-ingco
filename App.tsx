import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Sparkles, X, Search, ChevronLeft, ChevronRight, Lock, Trophy } from 'lucide-react';
import JuaraFinalTes from './src/JuaraFinalTes';
// Tahap 1 photos: only the photos below fit the 19.9 MiB publish cap alongside all 27 Tahap 2 photos; the other Tahap 1 products fall back to the existing illustrations.
import photoS1FBLI20021 from './29359e94930a980e-image_search_10_ingco_fbli20021_battery_20v_2ah.png';
import photoS1HGVP01 from './816c8b62c890cdf0-image_search_2_ingco_hgv_p01_rubber_gloves.png';
import photoS1HTC06001 from './6c9691ab8946877a-image_search_3_ingco_htc06001_tile_cutter_60cm.png';
import photoS1HTC08001 from './ea910e4c81fbed38-image_search_2_ingco_htc08001_tile_cutter_80cm.png';
import photoS1SPG3508 from './ef842537b483a06a-image_search_6_ingco_spg3508_electric_spray_gun.jpg';
import photoS2AAC1408 from './90a0a2fce56cfe4b-image_search_0_ingco_aac1408_mini_air_compressor.png';
import photoS2AB8038 from './bd9baf4110497c5e-image_search_1_ingco_ab8038_blower_800w.png';
import photoS2ACN50401 from './01a9e6a4e9dc4da3-image_search_2_ingco_acn50401_air_nailer_stapler.png';
import photoS2AG200018 from './b2b0fb8739e275d5-image_search_3_ingco_ag200018_angle_grinder_2000w_7_inch.png';
import photoS2AIW341302 from './4f83ff75c1a890d1-image_search_4_ingco_aiw341302_air_impact_wrench_3_4.png';
import photoS2BG61502 from './7fef3167d1bf3004-image_search_0_ingco_bg61502_bench_grinder_6_inch.png';
import photoS2CABLI20428 from './822e95c62632ec2c-image_search_0_ingco_cabli20428_cordless_blower_leaf_blower.png';
import photoS2CAGLI7601 from './7876872fefe99efb-image_search_0_ingco_cagli7601_mini_angle_grinder_20v_3_inch.png';
import photoS2CBNLI2068 from './b9ec835f52501618-image_search_1_ingco_cbnli2068_brad_nailer_cordless_20v.png';
import photoS2CCVLI2025021 from './3caa2ab5672e8ebb-image_search_2_ingco_ccvli2025021_concrete_vibrator_cordless_20v.png';
import photoS2CDLI12456 from './b717000a94bd5de8-image_search_3_ingco_cdli12456_cordless_drill_12v.png';
import photoS2CGTLI20301 from './622ca3513abfd999-image_search_4_ingco_cgtli20301_grass_trimmer_20v.png';
import photoS2CTHLI20018 from './16612b47dfa1a99f-image_search_5_ingco_cthli20018_hedge_trimmer_20v.png';
import photoS2CIDLI12206 from './aa3ed63e1b738581-image_search_6_ingco_cidli12206_impact_drill_12v.png';
import photoS2CIRLI2028 from './559fbe69ba3f7549-image_search_0_ingco_cirli2028_impact_driver_20v.png';
import photoS2CMGLI0801 from './2d5b99624ee9835e-image_search_1_ingco_cmgli0801_mini_die_grinder_8v.png';
import photoS2CPWLI20382 from './49018de05f1af6a9-image_search_2_ingco_cpwli20382_jet_cleaner_cordless_20v.png';
import photoS2CRCLI2005 from './75de17d06ea92246-image_search_3_ingco_crcli2005_hydraulic_cable_cutter_battery.png';
import photoS2CRLI20401 from './ffa08c48b2cb227e-image_search_4_ingco_crli20401_cordless_planer_20v.png';
import photoS2CSLI20042 from './0679a86218f76473-image_search_5_ingco_csli20042_spray_gun_cordless_20v.png';
import photoS2CSLI1851 from './aa1fe641d1285c22-image_search_6_ingco_csli1851_circular_saw_20v_185mm.png';
import photoS2CTVLI20018 from './1b9b074334bedd08-image_search_0_ingco_ctvli20018_tile_vibrator_20v.png';
import photoS2CVLI20158 from './57ad69ba135ad9f7-image_search_1_ingco_cvli20158_vacuum_cleaner_mini_20v.png';
import photoS2DCM62001 from './2797adfe0bd27ffd-image_search_2_ingco_dcm62001_clamp_meter_digital.png';
import photoS2FBCPK2212 from './a05299a32767b582-image_search_3_ingco_fbcpk2212_battery_pack_20v_2ah_charger.png';
import photoS2FBLI12153 from './3a09ece16a60d920-image_search_4_ingco_fbli12153_battery_12v_1_5ah.png';
import photoS2FBLI20011 from './2dc584600ef7776e-image_search_5_ingco_fbli20011_battery_20v_2ah.png';

// Tahap 1 and Tahap 2 show their real product photos from productPhotos.

type ScoreEntry = { id: string; name: string; outlet: string; date: string; game: string; score: number; total: number; benar?: number; salah?: number; dijawab?: number; poin?: number };

function localDateString(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

async function callRecords(action: string, args: Record<string, unknown>) {
  const SB_URL = 'https://bvwjbpmzhndrntsirefq.supabase.co';
  const SB_KEY = 'sb_publishable_Bj7O9Ef4ZVfcb18RIw9pWQ_fArBaInB';
  const H = { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', 'Prefer': 'return=representation' };
  try {
    if (action === 'records.list') {
      const r = await fetch(SB_URL + '/rest/v1/scores?select=*&order=created_at.desc&limit=100', { headers: H });
      const d = await r.json();
      return { records: d.map((x: any, i: number) => ({ id: String(x.id || i), value: { name: x.nama, outlet: x.outlet, date: x.tanggal, game: x.game, score: x.skor, total: x.game === 'Final Tes Marathon' ? (x.dijawab ?? x.skor) : 27 } })) };
    }
    if (action === 'records.put' || action === 'records.create') {
      const v: any = (args as any).value || args;
      await fetch(SB_URL + '/rest/v1/scores', { method: 'POST', headers: H, body: JSON.stringify({ nama: v.name, outlet: v.outlet, game: v.game, skor: v.score ?? v.total ?? 0, tanggal: v.date }) });
      return { ok: true };
    }
  } catch (e) { console.log('supabase error', e); }
  return { records: [] };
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
type MarathonQuestion = { type: MarathonType; product: Product; statement: string; correctStatement: string; correct: string; options: string[]; isTrue: boolean };
type MarathonState = { id: string; endAt: number; remaining: number; current: MarathonQuestion; selected: string | null; answered: number; correct: number; wrong: number; points: number; phase: 'playing' | 'finished'; saveError: string | null };

const marathonSpecs: Record<string, { true: string; false: string }> = {
  AAC1408: { true: 'AAC1408 memompa ban pakai colokan mobil 12V', false: 'AAC1408 memompa ban pakai colokan mobil 220V' },
  AB8038: { true: 'AB8038 adalah blower 800 watt', false: 'AB8038 adalah blower 1200 watt' },
  ACN50401: { true: 'ACN50401 men
