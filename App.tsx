import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Sparkles, X, Search, ChevronLeft, ChevronRight, Lock, Trophy } from 'lucide-react';
import JuaraFinalTes from './src/JuaraFinalTes';
import fotoJuara1 from './src/foto_juara_1.jpg';
import fotoJuara2 from './src/foto_juara_2.jpg';
import fotoJuara3 from './src/foto_juara_3.jpg';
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
import photoS2CHTLI20018 from './16612b47dfa1a99f-image_search_5_ingco_cthli20018_hedge_trimmer_20v.png';
import photoS2CIDLI12206 from './aa3ed63e1b738581-image_search_6_ingco_cidli12206_impact_drill_12v.png';
import photoS2CIRLI2028 from './559fbe69ba3f7549-image_search_0_ingco_cirli2028_impact_driver_20v.png';
import photoS2CMGLI0801 from './2d5b99624ee9835e-image_search_1_ingco_cmgli0801_mini_die_grinder_8v.png';
import photoS2CPWLI20382 from './49018de05f1af6a9-image_search_2_ingco_cpwli20382_jet_cleaner_cordless_20v.png';
import photoS2CRCLI2005 from './75de17d06ea92246-image_search_3_ingco_crcli2005_hydraulic_cable_cutter_battery.png';
import photoS2CRLI20401 from './ffa08c48b2cb227e-image_search_4_ingco_crli20401_cordless_planer_20v.png';
import photoS2CSGLI20042 from './0679a86218f76473-image_search_5_ingco_csli20042_spray_gun_cordless_20v.png';
import photoS2CSLI1851 from './aa1fe641d1285c22-image_search_6_ingco_csli1851_circular_saw_20v_185mm.png';
import photoS2CTVLI20018 from './1b9b074334bedd08-image_search_0_ingco_ctvli20018_tile_vibrator_20v.png';
import photoS2CVLI20158 from './57ad69ba135ad9f7-image_search_1_ingco_cvli20158_vacuum_cleaner_mini_20v.png';
import photoS2DCM62001 from './2797adfe0bd27ffd-image_search_2_ingco_dcm62001_clamp_meter_digital.png';
import photoS2FBCPK2212 from './a05299a32767b582-image_search_3_ingco_fbcpk2212_battery_pack_20v_2ah_charger.png';
import photoS2FBLI12153 from './3a09ece16a60d920-image_search_4_ingco_fbli12153_battery_12v_1_5ah.png';
import photoS2FBLI20011 from './2dc584600ef7776e-image_search_5_ingco_fbli20011_battery_20v_2ah.png';
import photoS3FBLI20031 from './FBLI20031.jpg';
import photoS3FCLI2001 from './FCLI2001.png';
import photoS3FCLI20411 from './FCLI20411.jpg';
import photoS3FS3216 from './FS3216.jpg';
import photoS3HCDCP58206 from './HCDCP58206.jpg';
import photoS3HDCD28150 from './HDCD28150.jpg';
import photoS3HDCP08168 from './HDCP08168.jpg';
import photoS3HG205086 from './HG205086.jpg';
import photoS3HGMG01XL from './HGMG01-XL.jpg';
import photoS3HGNG64 from './HGNG64.jpg';
import photoS3HGVL05 from './HGVL05.jpg';
import photoS3HKPS28318 from './HKPS28318.jpg';
import photoS3HPWR20008 from './HPWR20008.jpg';
import photoS3HRS108 from './HRS108.jpg';
import photoS3HSDT1408 from './HSDT1408.jpg';
import photoS3HSMT08519 from './HSMT08519.jpg';
import photoS3HSMT08825 from './HSMT08825.jpg';
import photoS3HTCS273561 from './HTCS273561.jpg';
import photoS3HTSN0110S from './HTSN0110S.jpg';
import photoS3HUK6118 from './HUK6118.jpg';
import photoS3INGMMA13049 from './ING-MMA13049.png';
import photoS3INGMMA16049 from './ING-MMA16049.jpg';
import photoS3JS57028 from './JS57028.jpg';
import photoS3MG13328 from './MG13328.jpg';
import photoS3PLM6001 from './PLM6001.jpg';
import photoS3PS2416 from './PS2416.jpg';
import photoS3RS7508 from './RS7508.jpg';
import photoS3SPG5008 from './SPG5008.jpg';

type ScoreEntry = { id: string; name: string; outlet: string; date: string; game: string; score: number; total: number; benar?: number; salah?: number; dijawab?: number; poin?: number };
function localDateString(d = new Date()) { const y = d.getFullYear(); const m = String(d.getMonth() + 1).padStart(2, '0'); const day = String(d.getDate()).padStart(2, '0'); return `${y}-${m}-${day}`; }
async function callRecords(action: string, args: Record<string, unknown>) {
  const SB_URL = 'https://bvwjbpmzhndrntsirefq.supabase.co';
  const SB_KEY = 'sb_publishable_Bj7O9Ef4ZVfcb18RIw9pWQ_fArBaInB';
  const H = { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', 'Prefer': 'return=representation' };
  try {
    if (action === 'records.list') {
      const r = await fetch(SB_URL + '/rest/v1/scores?select=*&order=created_at.desc&limit=1000', { headers: H });
      const d = await r.json();
      return { records: d.map((x: any, i: number) => ({ id: String(x.id || i), value: { name: x.nama, outlet: x.outlet, date: x.tanggal, game: x.game, score: x.skor, total: x.game === 'Final Tes Marathon' ? (x.dijawab ?? x.skor) : (x.poin ?? 27), benar: x.benar, salah: x.salah, dijawab: x.dijawab, poin: x.poin } })) };
    }
    if (action === 'records.put' || action === 'records.create') {
      const v: any = (args as any).value || args;
      await fetch(SB_URL + '/rest/v1/scores', { method: 'POST', headers: H, body: JSON.stringify({ nama: v.name, outlet: v.outlet, game: v.game, skor: v.score ?? v.total ?? 0, tanggal: v.date, benar: v.benar ?? null, salah: v.salah ?? null, dijawab: v.dijawab ?? null, poin: v.poin ?? null }) });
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
type GameKind = 'kode' | 'gambar' | 'fungsi' | 'pasangan' | 'marathon';
type Product = { number: number; code: string; name: string; variant: string; spec: string; kind?: string };
const productPhotos: Record<string, string> = {
  FBLI20021: photoS1FBLI20021, 'HGV P01': photoS1HGVP01, HTC06001: photoS1HTC06001, HTC08001: photoS1HTC08001, SPG3508: photoS1SPG3508,
  AAC1408: photoS2AAC1408, AB8038: photoS2AB8038, ACN50401: photoS2ACN50401, AG200018: photoS2AG200018, AIW341302: photoS2AIW341302, BG61502: photoS2BG61502,
  CABLI20428: photoS2CABLI20428, CAGLI7601: photoS2CAGLI7601, CBNLI2068: photoS2CBNLI2068, CCVLI2025021: photoS2CCVLI2025021, CDLI12456: photoS2CDLI12456, CGTLI20301: photoS2CGTLI20301, CHTLI20018: photoS2CHTLI20018, CIDLI12206: photoS2CIDLI12206, CIRLI2028: photoS2CIRLI2028, CMGLI0801: photoS2CMGLI0801, CPWLI20382: photoS2CPWLI20382, CRCLI2005: photoS2CRCLI2005, CRLI20401: photoS2CRLI20401, CSGLI20042: photoS2CSGLI20042, CSLI1851: photoS2CSLI1851, CTVLI20018: photoS2CTVLI20018, CVLI20158: photoS2CVLI20158, DCM62001: photoS2DCM62001, FBCPK2212: photoS2FBCPK2212, FBLI12153: photoS2FBLI12153, FBLI20011: photoS2FBLI20011,
    'FBLI20031': photoS3FBLI20031, 'FCLI2001': photoS3FCLI2001, 'FCLI20411': photoS3FCLI20411, 'FS3216': photoS3FS3216, 'HCDCP58206': photoS3HCDCP58206, 'HDCD28150': photoS3HDCD28150, 'HDCP08168': photoS3HDCP08168, 'HG205086': photoS3HG205086, 'HGMG01-XL': photoS3HGMG01XL, 'HGNG64': photoS3HGNG64, 'HGVL05': photoS3HGVL05, 'HKPS28318': photoS3HKPS28318, 'HPWR20008': photoS3HPWR20008, 'HRS108': photoS3HRS108, 'HSDT1408': photoS3HSDT1408, 'HSMT08519': photoS3HSMT08519, 'HSMT08825': photoS3HSMT08825, 'HTCS273561': photoS3HTCS273561, 'HTSN0110S': photoS3HTSN0110S, 'HUK6118': photoS3HUK6118, 'ING-MMA13049': photoS3INGMMA13049, 'ING-MMA16049': photoS3INGMMA16049, 'JS57028': photoS3JS57028, 'MG13328': photoS3MG13328, 'PLM6001': photoS3PLM6001, 'PS2416': photoS3PS2416, 'RS7508': photoS3RS7508, 'SPG5008': photoS3SPG5008,
};
const stages = [
  { id: 1 as StageId, label: 'Best 25 Product', subtitle: '25 Best Product', book: 'text-[#1FA84F]', totalLabel: '25 Best Product' },
  { id: 2 as StageId, label: 'Tahap 1 27 Product', subtitle: '27 Produk', book: 'text-[#2B7FFF]', totalLabel: '27 Produk' },
  { id: 3 as StageId, label: 'Tahap 2 28 Product', subtitle: '28 Produk', book: 'text-[#FF7A00]', totalLabel: '28 Produk' },
];
const games: { kind: GameKind; lines: string[] }[] = [
  { kind: 'kode', lines: ['Tebak Kode'] },
  { kind: 'gambar', lines: ['Tebak', 'Gambar'] },
  { kind: 'fungsi', lines: ['Tebak', 'Fungsi'] },
];
const gamesTahap2: { kind: GameKind; lines: string[] }[] = [
  { kind: 'kode', lines: ['Tebak Kode'] },
  { kind: 'gambar', lines: ['Tebak', 'Gambar'] },
  { kind: 'pasangan', lines: ['Tebak', 'Pasangan'] },
];
const gameCopy: Record<GameKind, { title: string; text: string }> = {
  kode: { title: 'Tebak Kode', text: 'Lihat nama produknya, lalu tebak kodenya. Cocok untuk menghafal produk di tahap ini.' },
  gambar: { title: 'Tebak Gambar', text: 'Lihat foto produknya, lalu tebak nama produknya. Perhatikan bentuk dan fungsinya.' },
  fungsi: { title: 'Tebak Fungsi', text: 'Baca fungsinya, lalu tebak produk apa yang dimaksud. Fokus satu tahap sampai hafal.' },
    pasangan: { title: 'Tebak Pasangan', text: 'Tap 1 kode di kiri, lalu tap 1 gambar pasangannya di kanan. Dari 4 kode dan 4 gambar, cuma 1 pasangan yang benar. Total 28 soal, minimal 26 benar untuk LULUS.' },
  marathon: { title: 'Final Tes Marathon', text: 'Soal diacak tiap sesi, tidak ada soal yang sama persis 2x dalam 1 sesi. Timer tidak bisa di-pause.' },
};
type MarathonType = 'foto-kode' | 'nama-kode' | 'kode-nama' | 'spek' | 'gambar' | 'pasangan';
type MarathonQuestion = { type: MarathonType; product: Product; statement: string; correctStatement: string; correct: string; options: string[]; isTrue: boolean; pairCodes?: string[]; pairImages?: string[] };
type MarathonState = { id: string; endAt: number; remaining: number; current: MarathonQuestion; selected: string | null; answered: number; correct: number; wrong: number; points: number; phase: 'playing' | 'finished'; saveError: string | null; pickCode: string | null; pickImage: string | null };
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
  CHTLI20018: { true: 'CHTLI20018 adalah hedge trimmer 20V', false: 'CHTLI20018 adalah hedge trimmer 12V' },
  CIDLI12206: { true: 'CIDLI12206 adalah impact drill 12V', false: 'CIDLI12206 adalah impact drill 20V' },
  CIRLI2028: { true: 'CIRLI2028 adalah impact driver 20V', false: 'CIRLI2028 adalah impact driver 12V' },
  CMGLI0801: { true: 'CMGLI0801 adalah mini die grinder baterai 8V', false: 'CMGLI0801 adalah mini die grinder baterai 20V' },
  CPWLI20382: { true: 'CPWLI20382 adalah jet cleaner tanpa kabel 20V', false: 'CPWLI20382 adalah jet cleaner pakai kabel' },
  CRCLI2005: { true: 'CRCLI2005 adalah cable cutter hidrolik pakai baterai', false: 'CRCLI2005 adalah cable cutter manual' },
  CRLI20401: { true: 'CRLI20401 adalah planer / serut kayu tanpa kabel 20V', false: 'CRLI20401 adalah planer / serut kayu tanpa kabel 12V' },
  CSGLI20042: { true: 'CSGLI20042 adalah spray gun tanpa kabel 20V', false: 'CSGLI20042 adalah spray gun pakai kabel' },
  CSLI1851: { true: 'CSLI1851 adalah circular saw 20V mata 185 mm', false: 'CSLI1851 adalah circular saw 20V mata 140 mm' },
  CTVLI20018: { true: 'CTVLI20018 adalah tile vibrator 20V', false: 'CTVLI20018 adalah tile vibrator 12V' },
  CVLI20158: { true: 'CVLI20158 adalah vacuum mini tanpa kabel 20V', false: 'CVLI20158 adalah vacuum mini tanpa kabel 12V' },
  DCM62001: { true: 'DCM62001 adalah clamp meter untuk ukur arus listrik', false: 'DCM62001 adalah clamp meter untuk ukur tekanan ban' },
  FBCPK2212: { true: 'FBCPK2212 adalah paket 2 baterai 20V 2.0Ah + 1 charger', false: 'FBCPK2212 adalah paket 1 baterai 20V 2.0Ah + 1 charger' },
  FBLI12153: { true: 'FBLI12153 adalah baterai 12V 1.5Ah bisa dicas Type-C', false: 'FBLI12153 adalah baterai 20V 1.5Ah bisa dicas Type-C' },
  FBLI20011: { true: 'FBLI20011 adalah baterai 20V 2.0Ah', false: 'FBLI20011 adalah baterai 20V 4.0Ah' },
};
const marathonSpecsTahap2: Record<string, { true: string; false: string }> = { FBLI20031: { true: 'FBLI20031 adalah baterai 20V 5.0Ah', false: 'FBLI20031 adalah baterai 20V 2.0Ah' }, FCLI2001: { true: 'FCLI2001 adalah charger baterai 20V', false: 'FCLI2001 adalah charger baterai 12V' }, FCLI20411: { true: 'FCLI20411 adalah fast intelligent charger 20V 4A', false: 'FCLI20411 adalah fast intelligent charger 20V 2A' }, FS3216: { true: 'FS3216 adalah finishing sander 320W', false: 'FS3216 adalah finishing sander 240W' }, HCDCP58206: { true: 'HCDCP58206 adalah tang potong multifungsi 8 inci', false: 'HCDCP58206 adalah tang potong multifungsi 6 inci' }, HDCD28150: { true: 'HDCD28150 adalah jangka sorong digital 150mm', false: 'HDCD28150 adalah jangka sorong digital 200mm' }, HDCP08168: { true: 'HDCP08168 adalah tang potong 6 inci', false: 'HDCP08168 adalah tang potong 8 inci' }, HG205086: { true: 'HG205086 adalah heat gun 2050W', false: 'HG205086 adalah heat gun 1500W' }, 'HGMG01-XL': { true: 'HGMG01-XL adalah sarung tangan mekanik ukuran XL', false: 'HGMG01-XL adalah sarung tangan mekanik ukuran L' }, HGNG64: { true: 'HGNG64 adalah sarung tangan proyek nitrile ukuran XL', false: 'HGNG64 adalah sarung tangan proyek latex ukuran XL' }, HGVL05: { true: 'HGVL05 adalah sarung tangan latex tebal ukuran XL', false: 'HGVL05 adalah sarung tangan nitrile ukuran XL' }, HKPS28318: { true: 'HKPS28318 adalah set tang isi 3 pcs', false: 'HKPS28318 adalah set tang isi 5 pcs' }, HPWR20008: { true: 'HPWR20008 adalah jet cleaner industrial 2000W 150 bar', false: 'HPWR20008 adalah jet cleaner industrial 2000W 100 bar' }, HRS108: { true: 'HRS108 adalah tang rivet 10,5 inci', false: 'HRS108 adalah tang rivet 8 inci' }, HSDT1408: { true: 'HSDT1408 adalah testpen 140mm untuk AC 100-500V', false: 'HSDT1408 adalah testpen 140mm untuk AC 12-24V' }, HSMT08519: { true: 'HSMT08519 adalah meteran 5M x 19mm', false: 'HSMT08519 adalah meteran 8M x 19mm' }, HSMT08825: { true: 'HSMT08825 adalah meteran 8M x 25mm', false: 'HSMT08825 adalah meteran 5M x 25mm' }, HTCS273561: { true: 'HTCS273561 adalah toolset kabinet 356 pcs', false: 'HTCS273561 adalah toolset kabinet 136 pcs' }, HTSN0110S: { true: 'HTSN0110S adalah gunting puring 10 inci potong lurus', false: 'HTSN0110S adalah gunting puring 10 inci potong kanan' }, HUK6118: { true: 'HUK6118 adalah cutter serbaguna isi 5 mata', false: 'HUK6118 adalah cutter serbaguna isi 3 mata' }, 'ING-MMA13049': { true: 'ING-MMA13049 adalah trafo las 130A', false: 'ING-MMA13049 adalah trafo las 160A' }, 'ING-MMA16049': { true: 'ING-MMA16049 adalah trafo las 160A', false: 'ING-MMA16049 adalah trafo las 130A' }, JS57028: { true: 'JS57028 adalah jig saw 570W', false: 'JS57028 adalah jig saw 750W' }, MG13328: { true: 'MG13328 adalah mini die grinder 130W', false: 'MG13328 adalah mini die grinder 320W' }, PLM6001: { true: 'PLM6001 adalah trimmer laminasi 600W', false: 'PLM6001 adalah trimmer laminasi 550W' }, PS2416: { true: 'PS2416 adalah palm sander 240W', false: 'PS2416 adalah palm sander 320W' }, RS7508: { true: 'RS7508 adalah reciprocating saw 750W', false: 'RS7508 adalah reciprocating saw 570W' }, SPG5008: { true: 'SPG5008 adalah spray gun listrik 550W tabung 800ml', false: 'SPG5008 adalah spray gun listrik 550W tabung 500ml' } }; function buildMarathonQuestion(used: Set<string>, stage: StageId): MarathonQuestion | null { const list = stage === 3 ? stage3Products : stage2Products; const specs = stage === 3 ? marathonSpecsTahap2 : marathonSpecs;
  for (let attempt = 0; attempt < 100; attempt++) {
    const types: MarathonType[] = stage === 3 ? ['foto-kode', 'gambar', 'pasangan', 'spek'] : ['foto-kode', 'nama-kode', 'kode-nama', 'spek'];
    const type = types[Math.floor(Math.random() * types.length)];
    const product = list[Math.floor(Math.random() * list.length)];
    if (type === 'spek') {
      const spec = specs[product.code];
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
    if (type === 'gambar') { const correct = product.name; const wrong = shuffleArray(list.filter((p) => p.name !== correct)).map((p) => p.name).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3); if (wrong.length < 3) continue; return { type, product, statement: '', correctStatement: '', correct, options: shuffleArray([correct, ...wrong]), isTrue: true }; } if (type === 'pasangan') { const decoyImages = shuffleArray(list.filter((p) => p.code !== product.code)).slice(0, 3).map((p) => p.code); const decoyCodes = shuffleArray(list.filter((p) => p.code !== product.code && !decoyImages.includes(p.code))).slice(0, 3).map((p) => p.code); return { type, product, statement: '', correctStatement: '', correct: product.code, options: [], isTrue: true, pairCodes: shuffleArray([product.code, ...decoyCodes]), pairImages: shuffleArray([product.code, ...decoyImages]) }; } if (type === 'kode-nama') {
      const correct = product.name;
      const wrong = shuffleArray(list.filter((p) => p.name !== correct)).map((p) => p.name).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
      if (wrong.length < 3) continue;
      return { type, product, statement: '', correctStatement: '', correct, options: shuffleArray([correct, ...wrong]), isTrue: true };
    }
    const correct = product.code;
    const wrong = shuffleArray(list.filter((p) => p.code !== correct)).map((p) => p.code).slice(0, 3);
    return { type, product, statement: '', correctStatement: '', correct, options: shuffleArray([correct, ...wrong]), isTrue: true };
  }
  return null;
}
function formatMarathonTime(ms: number) { const m = Math.floor(ms / 60000); const s = Math.floor((ms % 60000) / 1000); const milli = ms % 1000; return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(milli).padStart(3, '0')}`; }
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
  CHTLI20018: "Memangkas dan merapikan pagar tanaman / semak tanpa kabel. Untuk taman dan halaman.",
  CIDLI12206: "Mengebor tembok, kayu, dan besi tipis dengan fungsi impact, pakai baterai 12V. Bor ringan untuk pasang-pasang di rumah.",
  CIRLI2028: "Memasang dan melepas sekrup / baut dengan hentakan (impact) tanpa kabel. Untuk rakit furniture dan kerja kayu.",
  CMGLI0801: "Menggerinda, mengukir, dan menghaluskan detail kecil pakai baterai 8V. Untuk kerajinan, poles kecil, dan finishing.",
  CPWLI20382: "Menyemprot air bertekanan tanpa kabel untuk mencuci motor, mobil, dan lantai. Pakai baterai 20V.",
  CRCLI2005: "Memotong kabel besar / kabel tembaga dengan tenaga hidrolik baterai. Untuk kerja instalasi listrik.",
  CRLI20401: "Menyerut dan meratakan permukaan kayu tanpa kabel. Untuk merapikan papan dan kusen kayu.",
  CSGLI20042: "Menyemprot cat ke tembok, pagar, dan furniture tanpa kabel. Untuk pengecatan lebih cepat dan rata.",
  CSLI1851: "Memotong papan kayu, triplek, dan multiplek dengan mata 185mm tanpa kabel. Untuk kerja kayu dan bangunan.",
  CTVLI20018: "Meratakan dan merekatkan keramik / granit ke adukan dengan getaran. Supaya keramik tidak kopong.",
  CVLI20158: "Menyedot debu kecil di mobil, meja kerja, dan sudut ruangan tanpa kabel. Vakum mini pakai baterai 20V.",
  DCM62001: "Mengukur arus listrik, tegangan, dan memeriksa kabel tanpa memutus rangkaian. Untuk cek instalasi listrik.",
  FBCPK2212: "Paket 2 baterai 20V 2.0Ah + 1 charger. Sumber tenaga cadangan untuk semua perkakas 20V.",
  FBLI12153: "Baterai 12V 1.5Ah untuk perkakas 12V (S12). Bisa dicas lewat Type-C.",
  FBLI20011: "Baterai 20V 2.0Ah untuk semua perkakas 20V. Tenaga cadangan untuk kerja tanpa kabel.",
};

const kegunaanTahap3: Record<string, string> = {
  'FBLI20031': "Baterai cadangan untuk semua tools cordless INGCO seri P20S 20V, kapasitas besar jadi kerja lebih lama sebelum dicas lagi.",
  'FCLI2001': "Mengecas baterai 20V INGCO, lampu indikator menunjukkan baterai lagi dicas atau sudah penuh.",
  'FCLI20411': "Mengecas baterai 20V lebih cepat, cocok untuk baterai kapasitas besar seperti 4Ah dan 5Ah.",
  'FS3216': "Menghaluskan permukaan kayu yang lebar dan rata, seperti papan, pintu, dan meja, sebelum dicat atau difinishing.",
  'HCDCP58206': "Tang potong multifungsi untuk memotong kawat dan kabel, mekanisme compound action bikin potongan lebih ringan tenaga, bisa juga untuk deburring atau merapikan sisa potongan.",
  'HDCD28150': "Mengukur diameter, ketebalan, dan kedalaman benda dengan hasil digital yang gampang dibaca, untuk bengkel dan bubut.",
  'HDCP08168': "Memotong kawat, kabel, dan paku kecil, terutama di tempat sempit dan pekerjaan listrik.",
  'HG205086': "Meniup udara panas untuk melepas cat lama, menekuk pipa PVC, menyusutkan selang bakar, dan mengeringkan.",
  'HGMG01-XL': "Melindungi tangan mekanik dari lecet dan kotoran saat bongkar pasang mesin, tetap enak buat megang baut kecil.",
  'HGNG64': "Sarung tangan proyek berlapis nitrile untuk melindungi tangan saat kerja proyek dan bengkel, pegangannya tidak licin walaupun kena minyak, tetap enak buat megang benda kecil.",
  'HGVL05': "Sarung tangan kerja umum, telapak latexnya bikin pegangan tidak licin saat angkat barang dan kerja bangunan.",
  'HKPS28318': "Satu set tang dasar untuk bengkel dan listrik: menjepit, memotong kawat, dan menjangkau tempat sempit.",
  'HPWR20008': "Mencuci kendaraan, lantai, dan dinding dengan semprotan air bertekanan tinggi, kotoran membandel cepat lepas.",
  'HRS108': "Memasang paku rivet untuk menyambung plat, seng, dan rangka ringan tanpa las.",
  'HSDT1408': "Mengecek ada tidaknya arus listrik di kabel, stopkontak, dan peralatan, lampu menyala kalau ada tegangan.",
  'HSMT08519': "Mengukur panjang untuk tukang dan proyek, kunci autostop bikin pita tidak langsung masuk sendiri.",
  'HSMT08825': "Mengukur jarak lebih panjang seperti ruangan dan lahan, pita lebar 25mm lebih kaku tidak gampang menekuk.",
  'HTCS273561': "Set tools lengkap bengkel dalam satu kabinet beroda, dari kunci sok, obeng, tang, sampai kunci ring pas.",
  'HTSN0110S': "Menggunting plat seng, baja ringan, dan spandek dengan potongan lurus dan rapi.",
  'HUK6118': "Cutter serbaguna untuk memotong kardus, karpet, plastik, dan bahan lain, mata cadangannya tersimpan di gagang.",
  'ING-MMA13049': "Mesin las listrik mini untuk las besi dan pagar, ringan dibawa, cocok untuk bengkel dan tukang las keliling.",
  'ING-MMA16049': "Mesin las listrik untuk besi yang lebih tebal dari tipe 130A, untuk bengkel las dan konstruksi ringan.",
  'JS57028': "Memotong kayu dan papan dengan pola lurus maupun melengkung, untuk membuat lubang dan bentuk custom.",
  'MG13328': "Alat putar mini untuk mengukir, menghaluskan, memoles, dan membersihkan detail kecil di kayu, logam, dan plastik.",
  'PLM6001': "Merapikan tepi laminasi dan HPL, membuat profil dan alur di kayu untuk pekerjaan furniture.",
  'PS2416': "Mengamplas kayu di area kecil dan sudut, bentuknya ringkas digenggam satu tangan.",
  'RS7508': "Gergaji bolak-balik untuk memotong kayu, pipa, dan besi, enak untuk bongkaran dan potong di tempat sempit.",
  'SPG5008': "Menyemprot cat ke dinding, pagar, dan furniture tanpa kompresor, hasil lebih rata daripada kuas.",
};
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
  { number: 13, code: 'CHTLI20018', name: 'MESIN PANGKAS DAHAN CORDLESS 20V HD', variant: 'HD', spec: '20V | CORDLESS | HD', kind: 'hedge' },
  { number: 14, code: 'CIDLI12206', name: 'MESIN BOR IMPACT CORDLESS 12V*', variant: '2B TYPE C', spec: '12V | CORDLESS | 2 BATERAI | TYPE C', kind: 'drill' },
  { number: 15, code: 'CIRLI2028', name: 'MESIN IMPACT DRIVER 20V', variant: '2B&1FC', spec: '20V | 2 BATERAI & 1 CHARGER', kind: 'impact-driver' },
  { number: 16, code: 'CMGLI0801', name: 'MESIN MINI DIE GRINDER 8V', variant: '8V', spec: '8V | MINI DIE GRINDER', kind: 'die-grinder' },
  { number: 17, code: 'CPWLI20382', name: 'MESIN JET CLEANER CORDLESS 20V', variant: '20V', spec: '20V | CORDLESS | JET CLEANER', kind: 'jet-cleaner' },
  { number: 18, code: 'CRCLI2005', name: 'MESIN POTONG PENGUPAS KABEL HIDROLIK BATERAI', variant: 'HIDROLIK BATERAI', spec: 'HIDROLIK | BATERAI | POTONG & PENGUPAS KABEL', kind: 'cable-cutter' },
  { number: 19, code: 'CRLI20401', name: 'MESIN KETAM CORDLESS 20V', variant: '20V', spec: '20V | CORDLESS | KETAM', kind: 'planer' },
  { number: 20, code: 'CSGLI20042', name: 'SPRAY GUN CORDLESS 20V', variant: '1B+1FC', spec: '20V | CORDLESS | 1 BATERAI + 1 CHARGER', kind: 'spray' },
  { number: 21, code: 'CSLI1851', name: 'MESIN CIRCULAR SAW CORDLESS 20V', variant: '20V', spec: '20V | CORDLESS | CIRCULAR SAW', kind: 'saw' },
  { number: 22, code: 'CTVLI20018', name: 'MESIN VIBRASI UBIN 20V', variant: '1B&1FC', spec: '20V | 1 BATERAI & 1 CHARGER', kind: 'tile-vibrator' },
  { number: 23, code: 'CVLI20158', name: 'VACUUM CLEANER MINI 20V', variant: '20V', spec: '20V | MINI | VACUUM CLEANER', kind: 'vacuum' },
  { number: 24, code: 'DCM62001', name: 'TANG AMPERE DIGITAL', variant: 'DIGITAL', spec: 'DIGITAL | TANG AMPERE', kind: 'multimeter' },
  { number: 25, code: 'FBCPK2212', name: 'BATERAI PAKET 2B 20V 2AH + 1FC', variant: '2B 20V 2AH + 1FC', spec: '20V | 2AH | 2 BATERAI + 1 CHARGER', kind: 'battery-pack' },
  { number: 26, code: 'FBLI12153', name: 'BATERAI 1.5 AH TYPE C', variant: 'TYPE C', spec: '1.5 AH | TYPE C', kind: 'battery' },
  { number: 27, code: 'FBLI20011', name: 'BATERAI LITHIUM-ION 20V 2AH', variant: '2AH', spec: '20V | LITHIUM-ION | 2.0 AH', kind: 'battery' },
];
const stage3Products: Product[] = [
    { number: 1, code: 'FBLI20031', name: 'BATERAI LITHIUM-ION 20V 5AH', variant: '20V MAX SHARE 5.0Ah', spec: 'Lithium-ion 20V, kapasitas 5.0Ah, indikator baterai LED' },
  { number: 2, code: 'FCLI2001', name: 'FAST CHARGER LITHIUM-ION 20V', variant: 'Fast Charger 20V', spec: 'Untuk baterai lithium-ion 20V P20S, lampu indikator pengisian' },
  { number: 3, code: 'FCLI20411', name: 'FAST INTELLIGENT CHARGER CORDLESS', variant: 'Fast Intelligent Charger 20V', spec: 'Untuk baterai lithium-ion 20V P20S, pengisian cepat 4A, indikator LED' },
  { number: 4, code: 'FS3216', name: 'MESIN SANDER PANJANG', variant: 'Finishing Sander 320W', spec: 'Daya 320W, alas amplas 180x90mm, termasuk kertas amplas' },
  { number: 5, code: 'HCDCP58206', name: 'TANG POTONG MULTIFUNGSI', variant: 'Compound Action 8 Inci / 200mm', spec: 'Panjang 200mm / 8 inci, baja Cr-V, compound action hemat tenaga 70% dibanding tang biasa, lapisan Teflon, gagang TPR' },
  { number: 6, code: 'HDCD28150', name: 'JANGKA SORONG DIGITAL 6 INCI', variant: 'Digital Caliper 150mm', spec: 'Ukuran 0-150mm / 6 inci, layar digital, satuan mm dan inci, IP54' },
  { number: 7, code: 'HDCP08168', name: 'TANG POTONG 6 INCI', variant: 'Diagonal Cutting Pliers 6 Inci', spec: 'Panjang 160mm / 6 inci, baja Cr-V, gagang karet dua warna' },
  { number: 8, code: 'HG205086', name: 'MESIN HEAT GUN INDUSTRIAL', variant: 'Heat Gun 2050W Industrial', spec: 'Daya 2050W, 3 tingkat panas, termasuk nozzle dan pengikis cat' },
  { number: 9, code: 'HGMG01-XL', name: 'SARUNG TANGAN MEKANIK HD', variant: 'Mechanic Gloves Size XL', spec: 'Ukuran XL, telapak diperkuat, strap pergelangan' },
  { number: 10, code: 'HGNG64', name: 'SARUNG TANGAN PROYEK', variant: 'Nitrile Gloves Size XL', spec: 'Ukuran XL, lapisan dalam polyester 13 gauge, coating nitrile, tahan aus, anti slip dan tahan minyak, standar EN388:2016 4121X' },
  { number: 11, code: 'HGVL05', name: 'SARUNG TANGAN LATEX TEBAL', variant: 'Latex Gloves Size XL', spec: 'Ukuran XL, lapisan latex di telapak, standar EN388' },
  { number: 12, code: 'HKPS28318', name: 'TANG KARET INDUSTRIAL SET 3 PCS', variant: 'Pliers Set 3 Pcs Cr-V', spec: 'Isi 3 tang: kombinasi, potong diagonal, dan lancip, baja Cr-V, gagang karet' },
  { number: 13, code: 'HPWR20008', name: 'MESIN JET CLEANER INDUSTRIAL 2000W', variant: 'High Pressure Washer 2000W', spec: 'Daya 2000W, tekanan 150 bar, termasuk spray gun dan selang' },
  { number: 14, code: 'HRS108', name: 'TANG RIVET 10,5 INCI', variant: 'Hand Riveter 10,5 Inci', spec: 'Panjang 10,5 inci, 4 ukuran nosepiece rivet' },
  { number: 15, code: 'HSDT1408', name: 'TESTPEN KECIL', variant: 'Test Pen 140mm', spec: 'Tes tegangan AC 100-500V, panjang 140mm, lampu neon indikator' },
  { number: 16, code: 'HSMT08519', name: 'METERAN KARET AUTOSTOP 5M X 19MM', variant: 'Steel Measuring Tape 5M', spec: 'Panjang 5 meter, lebar pita 19mm, kunci autostop' },
  { number: 17, code: 'HSMT08825', name: 'METERAN KARET AUTOSTOP 8M X 25MM', variant: 'Steel Measuring Tape 8M', spec: 'Panjang 8 meter, lebar pita 25mm, kunci autostop' },
  { number: 18, code: 'HTCS273561', name: 'TOOLSET 356 PCS', variant: 'Tool Cabinet Set 356 Pcs', spec: '356 pcs tools, kabinet dorong 7 laci, kunci sok 1/4, 3/8, 1/2 inci' },
  { number: 19, code: 'HTSN0110S', name: 'GUNTING PURING GAGANG KARET 10 INCI', variant: 'Aviation Snips 10 Inci', spec: 'Panjang 250mm / 10 inci, potong lurus, untuk plat baja karbon sampai 1,2mm' },
  { number: 20, code: 'HUK6118', name: 'CUTTER MINI SERBAGUNA 5 MATA', variant: 'Utility Knife 5 Blade', spec: 'Termasuk 5 mata cutter trapesium, gagang karet' },
  { number: 21, code: 'ING-MMA13049', name: 'TRAFO LAS LISTRIK 130A', variant: 'Inverter MMA 130A', spec: 'Arus las sampai 130A, teknologi IGBT, layar digital' },
  { number: 22, code: 'ING-MMA16049', name: 'TRAFO LAS LISTRIK 160A', variant: 'Inverter MMA 160A', spec: 'Arus las sampai 160A, teknologi IGBT, layar digital' },
  { number: 23, code: 'JS57028', name: 'MESIN JIG SAW INDUSTRIAL', variant: 'Jig Saw 570W', spec: 'Daya 570W, termasuk mata jig saw kayu' },
  { number: 24, code: 'MG13328', name: 'MESIN MINI DIE GRINDER HD', variant: 'Mini Die Grinder 130W', spec: 'Daya 130W, kecepatan variabel, termasuk 109 aksesoris' },
  { number: 25, code: 'PLM6001', name: 'MESIN TRIMMER', variant: 'Laminate Trimmer 600W', spec: 'Daya 600W, alas transparan, termasuk guide' },
  { number: 26, code: 'PS2416', name: 'MESIN SANDER PETAK', variant: 'Palm Sander 240W', spec: 'Daya 240W, alas amplas 110x100mm' },
  { number: 27, code: 'RS7508', name: 'MESIN RECIPROCATING SAW', variant: 'Reciprocating Saw 750W', spec: 'Daya 750W, termasuk mata gergaji kayu dan logam' },
  { number: 28, code: 'SPG5008', name: 'SPRAY GUN LISTRIK INDUSTRIAL SELANG', variant: 'Spray Gun Elektrik 550W', spec: 'Daya 550W, tabung cat 800ml, selang udara' },
];
const productsByStage: Record<StageId, Product[]> = { 1: stage1Products, 2: stage2Products, 3: stage3Products };
function ProductArt({ view, kind, code }: { view: number; kind?: string; code: string }) {
  const photo = productPhotos[code];
  if (photo) return (<img src={photo} alt={`Foto produk ${code}`} className="h-full w-full bg-white object-contain" />);
  if (kind === 'placeholder') return (<div className="flex h-full w-full flex-col items-center justify-center bg-[#EDEFF2] px-3 py-6 text-center"><span className="text-[11px] font-black tracking-[0.18em] text-black/45">80 HOT ITEM</span><span className="mt-2 w-full text-sm font-black leading-tight text-black/70 [overflow-wrap:anywhere]">{code}</span></div>);
  return (<svg viewBox="0 0 320 190" className="h-full w-full" role="img" aria-label={`Ilustrasi produk INGCO ${code}`}><text x="12" y="22" fontSize="11" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">{code}</text><rect x="112" y="58" width="132" height="58" rx="24" fill="#FFCC00" stroke="#111" strokeWidth="4" /><text x="178" y="93" textAnchor="middle" fontSize="17" fontWeight="900" fill="#111" fontFamily="Archivo, sans-serif">INGCO</text><rect x="150" y="112" width="58" height="18" rx="8" fill="#111" /></svg>);
}
type QuizQuestion = { product: Product; correct: string; options: string[]; pairCodes?: string[]; pairImages?: string[] };
type QuizState = { id: string; kind: GameKind; questions: QuizQuestion[]; index: number; selected: string | null; score: number; pickCode: string | null; pickImage: string | null };
function shuffleArray<T>(items: T[]): T[] { return [...items].sort(() => Math.random() - 0.5); }
function buildQuestions(kind: GameKind, stageId: StageId): QuizQuestion[] {
  const list = productsByStage[stageId];
  const picked = shuffleArray(list);
  return picked.map((product) => {
    const correct = kind === 'kode' || kind === 'pasangan' ? product.code : product.name;
    const pool = list.filter((p) => (kind === 'kode' || kind === 'pasangan' ? p.code : p.name) !== correct);
    const wrong = shuffleArray(pool).slice(0, 3).map((p) => (kind === 'kode' || kind === 'pasangan' ? p.code : p.name));
    const decoyImages = kind === 'pasangan' ? shuffleArray(list.filter((p) => p.code !== product.code)).slice(0, 3).map((p) => p.code) : []; const decoyCodes = kind === 'pasangan' ? shuffleArray(list.filter((p) => p.code !== product.code && !decoyImages.includes(p.code))).slice(0, 3).map((p) => p.code) : []; return { product, correct, options: shuffleArray([correct, ...wrong]), pairCodes: kind === 'pasangan' ? shuffleArray([product.code, ...decoyCodes]) : undefined, pairImages: kind === 'pasangan' ? shuffleArray([product.code, ...decoyImages]) : undefined };
  });
}
export default function App() {
  const [stageId, setStageId] = useState<StageId>(2);
  const [game, setGame] = useState<GameKind | null>(null);
  const [quiz, setQuiz] = useState<QuizState | null>(null);
  const [playerName, setPlayerName] = useState<string | null>(null);   const [masterAccess, setMasterAccess] = useState(false);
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
    const crewGroups: { gerai: string; nama: string[] }[] = [
    { gerai: 'Gerai Gatsu', nama: ['Marco Pratama', 'Ramawita Simbolon'] },
    { gerai: 'Gerai Bogor', nama: ['Agung Pratama', 'Novelia Anggraini'] },
    { gerai: 'Gerai Setia Budi', nama: ['Yusnani Purba', 'M. Ridho Putra'] },
    { gerai: 'Gerai Pekanbaru', nama: ['Istiqomah', 'Nikita Annabella'] },
    { gerai: 'Gerai Katamso', nama: ['Syaiful Amri', 'Ahmad Zahran Riziq'] },
    { gerai: 'Gerai HM Yamin', nama: ['Rozan Arafif', 'M. Prayogi'] },
    { gerai: 'Gerai City Hardware', nama: ['Dian Novita', 'Kirana Dewi', 'M. Wahyudi', 'Shalahuddin Al Ayubi'] },     { gerai: 'HO', nama: ['Arliana Boru Sembiring', 'Bella Cyintia Maramis'] },
  ];
  const [crewPick, setCrewPick] = useState('');
  const [readyTick, setReadyTick] = useState(false);
  const [nowTick, setNowTick] = useState(Date.now());
  const marathonCrewRef = useRef<{ name: string; outlet: string } | null>(null);
  useEffect(() => { const t = setInterval(() => setNowTick(Date.now()), 20000); return () => clearInterval(t); }, []);
  const jakartaNow = new Date(new Date(nowTick).toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
  const isFinalOpen = masterAccess || (jakartaNow.getDay() === 6 && jakartaNow.getHours() >= 13 && jakartaNow.getHours() < 15); const jamTes = jakartaNow.getHours() >= 13 && jakartaNow.getHours() < 15; const hariTes: Partial<Record<GameKind, number>> = { kode: 1, gambar: 3, fungsi: 5, pasangan: 5 }; const labelTes: Partial<Record<GameKind, string>> = { kode: 'SENIN 13.00-15.00', gambar: 'RABU 13.00-15.00', fungsi: 'JUMAT 13.00-15.00', pasangan: 'JUMAT 13.00-15.00' }; const isGameOpen = (kind: GameKind) => masterAccess || ((stageId === 2 || stageId === 3) && jakartaNow.getDay() === hariTes[kind] && jamTes);
  const finalDateKey = localDateString(jakartaNow);
  const hpSudahMain = (() => { try { return !!localStorage.getItem('finaltes_' + finalDateKey); } catch { return false; } })();
  const namaSudahMain = crewPick ? scores.some((s) => s.game === 'Final Tes Marathon' && s.date === finalDateKey && s.name === crewPick.split('|')[0]) : false; const crewName = crewPick ? crewPick.split('|')[0] : ''; const totalTes = stageId === 3 ? 28 : 27; const sudahLulus = (title: string) => !!crewName && scores.some((s) => s.game === title && s.total === totalTes && s.score >= totalTes - 2 && (s.name === crewName || crewName.toLowerCase().startsWith(s.name.trim().toLowerCase()))); const lulusKode = sudahLulus('Tebak Kode'); const lulusGambar = sudahLulus('Tebak Gambar'); const lulusPasangan = sudahLulus('Tebak Pasangan'); const lulusFungsi = sudahLulus('Tebak Fungsi'); const canFinal = masterAccess || (stageId === 3 ? (lulusKode && lulusGambar && lulusPasangan) : stageId === 2 ? (lulusKode && lulusGambar && lulusFungsi) : true);
  const marathonFeedbackTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const saved = localStorage.getItem('ingco_profile');
        if (saved) { const v = JSON.parse(saved); if (v?.name) { setPlayerName(String(v.name)); setPlayerOutlet(String(v.outlet ?? '')); setProfileId('local'); } }
        if (!cancelled) setProfileError('Nama belum bisa dimuat. Coba muat ulang halaman.');
      } finally { if (!cancelled) setProfileLoading(false); }
      try {
        const loaded = await fetchAllScores();
        if (cancelled) return;
        cachedScoresRef.current = loaded; setScores(loaded); setScoresOffline(false); setScoresError(null);
      } catch { if (!cancelled) { setScoresError('Gagal memuat papan skor, cek internet lalu buka lagi.'); if (cachedScoresRef.current.length > 0) setScoresOffline(true); } }
    })();
    return () => { cancelled = true; };
  }, []);

  const reloadScores = async () => {
    setScoresLoading(true); setScoresError(null); setScoresOffline(false);
    try { const loaded = await fetchAllScores(); cachedScoresRef.current = loaded; setScores(loaded); }
    catch { setScoresError('Gagal memuat papan skor, cek internet lalu buka lagi.'); if (cachedScoresRef.current.length > 0) { setScores(cachedScoresRef.current); setScoresOffline(true); } }
    finally { setScoresLoading(false); }
  };

  useEffect(() => {
    if (!quiz || quiz.index < quiz.questions.length || !playerName || !playerOutlet || masterAccess) return;
    if (savedQuizId.current === quiz.id) return;
    savedQuizId.current = quiz.id; setScoreSaveError(null);
    const value = { name: playerName, outlet: playerOutlet, date: localDateString(), game: gameCopy[quiz.kind].title, score: quiz.score, total: quiz.questions.length, poin: quiz.questions.length, timestamp: new Date().toISOString() };
    callRecords("records.create", { collection: 'ingco_scores', value, idempotency_key: `score-${quiz.id}` }).then(() => reloadScores()).catch((e) => setScoreSaveError(e instanceof Error ? e.message : 'Skor belum tersimpan.'));
  }, [quiz, playerName, playerOutlet]);

  useEffect(() => {
    if (!marathon || marathon.phase !== 'finished' || !playerName || !playerOutlet || masterAccess) return;
    if (savedMarathonId.current === marathon.id) return;
    savedMarathonId.current = marathon.id;
    const value = { name: marathonCrewRef.current?.name ?? playerName, outlet: marathonCrewRef.current?.outlet ?? playerOutlet, date: finalDateKey, game: 'Final Tes Marathon', score: marathon.points, total: marathon.answered, benar: marathon.correct, salah: marathon.wrong, dijawab: marathon.answered, poin: marathon.points, timestamp: new Date().toISOString() };
    callRecords("records.create", { collection: 'ingco_scores', value, idempotency_key: `marathon-${marathon.id}` }).then(() => reloadScores()).catch((e) => setMarathon((prev) => (prev ? { ...prev, saveError: e instanceof Error ? e.message : 'Skor belum tersimpan.' } : prev)));
  }, [marathon, playerName, playerOutlet]);

  useEffect(() => {
    if (!marathon || marathon.phase !== 'playing') return;
    const t = setInterval(() => { setMarathon((prev) => { if (!prev || prev.phase !== 'playing') return prev; const remaining = Math.max(0, prev.endAt - Date.now()); if (remaining === 0) return { ...prev, remaining: 0, phase: 'finished' }; return { ...prev, remaining }; }); }, 31);
    return () => clearInterval(t);
  }, [marathon?.phase, marathon?.id]);

  const submitLogin = async () => {
    const name = loginName.trim(); const outlet = loginOutlet.trim();
    if (name.length < 2) { setLoginError('Tulis nama minimal 2 karakter.'); return; }
    if (outlet.length < 2) { setLoginError('Tulis outlet minimal 2 karakter.'); return; }
    setLoginError(null); setLoginBusy(true);
    try { localStorage.setItem('ingco_profile', JSON.stringify({ name, outlet })); setPlayerName(name); setPlayerOutlet(outlet); setProfileId('local'); setLoginName(''); setLoginOutlet(''); }
    catch (e) { setLoginError(e instanceof Error ? e.message : 'Nama belum tersimpan. Coba lagi.'); }
    finally { setLoginBusy(false); }
  };
  const changeName = async () => { localStorage.removeItem('ingco_profile'); setPlayerName(null); setPlayerOutlet(null); setProfileId(null); setLoginName(''); setLoginOutlet(''); setLoginError(null); setShowScores(false); };
  const closeGame = () => { setGame(null); setQuiz(null); setMarathon(null); };
  const closeMarathon = () => { if (marathonFeedbackTimeoutRef.current !== null) { window.clearTimeout(marathonFeedbackTimeoutRef.current); marathonFeedbackTimeoutRef.current = null; } setMarathon(null); setGame(null); };
  const startMarathon = () => {
        const hpCheck = (() => { try { return !!localStorage.getItem('finaltes_' + finalDateKey); } catch { return false; } })();
    if (!isFinalOpen || !crewPick || !readyTick || (!masterAccess && (hpCheck || namaSudahMain)) || !canFinal) return;
    const crewParts = crewPick.split('|');
    marathonCrewRef.current = { name: crewParts[0], outlet: crewParts[1] };
    if (!masterAccess) { try { localStorage.setItem('finaltes_' + finalDateKey, crewParts[0]); } catch {} }
    if (marathonFeedbackTimeoutRef.current !== null) { window.clearTimeout(marathonFeedbackTimeoutRef.current); marathonFeedbackTimeoutRef.current = null; }
    marathonUsedRef.current = new Set(); const first = buildMarathonQuestion(marathonUsedRef.current, stageId); if (!first) return;
    setMarathon({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, endAt: Date.now() + 7 * 60 * 1000, remaining: 7 * 60 * 1000, current: first, selected: null, answered: 0, correct: 0, wrong: 0, points: 0, phase: 'playing', saveError: null, pickCode: null, pickImage: null });
  };
  const answerMarathon = (option: string) => {
    if (!marathon || marathon.phase !== 'playing' || marathon.selected !== null) return;
    const isCorrect = option === marathon.current.correct;
    setMarathon({ ...marathon, selected: option, answered: marathon.answered + 1, correct: isCorrect ? marathon.correct + 1 : marathon.correct, wrong: isCorrect ? marathon.wrong : marathon.wrong + 1, points: marathon.points + (isCorrect ? 4 : -2) });
    if (marathonFeedbackTimeoutRef.current !== null) window.clearTimeout(marathonFeedbackTimeoutRef.current);
    marathonFeedbackTimeoutRef.current = window.setTimeout(() => { marathonFeedbackTimeoutRef.current = null; setMarathon((prev) => { if (!prev || prev.phase !== 'playing' || prev.selected === null) return prev; const next = buildMarathonQuestion(marathonUsedRef.current, stageId); if (!next) return { ...prev, phase: 'finished' }; return { ...prev, current: next, selected: null, pickCode: null, pickImage: null }; }); }, 900);
  };
  const choosePairMarathon = (side: 'code' | 'image', value: string) => { if (!marathon || marathon.phase !== 'playing' || marathon.selected !== null) return; const pickCode = side === 'code' ? value : marathon.pickCode; const pickImage = side === 'image' ? value : marathon.pickImage; if (pickCode && pickImage) { const ok = pickCode === marathon.current.correct && pickImage === marathon.current.correct; setMarathon({ ...marathon, pickCode, pickImage, selected: ok ? marathon.current.correct : 'SALAH', answered: marathon.answered + 1, correct: ok ? marathon.correct + 1 : marathon.correct, wrong: ok ? marathon.wrong : marathon.wrong + 1, points: marathon.points + (ok ? 4 : -2) }); if (marathonFeedbackTimeoutRef.current !== null) window.clearTimeout(marathonFeedbackTimeoutRef.current); marathonFeedbackTimeoutRef.current = window.setTimeout(() => { marathonFeedbackTimeoutRef.current = null; setMarathon((prev) => { if (!prev || prev.phase !== 'playing' || prev.selected === null) return prev; const next = buildMarathonQuestion(marathonUsedRef.current, stageId); if (!next) return { ...prev, phase: 'finished' }; return { ...prev, current: next, selected: null, pickCode: null, pickImage: null }; }); }, 900); } else { setMarathon({ ...marathon, pickCode, pickImage }); } };   const finishMarathonNow = () => { if (!marathon || marathon.phase !== 'playing') return; if (marathonFeedbackTimeoutRef.current !== null) { window.clearTimeout(marathonFeedbackTimeoutRef.current); marathonFeedbackTimeoutRef.current = null; } setMarathon({ ...marathon, phase: 'finished' }); };
  useEffect(() => () => { if (marathonFeedbackTimeoutRef.current !== null) { window.clearTimeout(marathonFeedbackTimeoutRef.current); marathonFeedbackTimeoutRef.current = null; } }, []);
  const startQuiz = (kind: GameKind) => { setQuiz({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, kind, questions: buildQuestions(kind, stageId), index: 0, selected: null, score: 0, pickCode: null, pickImage: null }); };
  const chooseAnswer = (option: string) => { if (!quiz || quiz.selected !== null) return; const correct = quiz.questions[quiz.index]?.correct; setQuiz({ ...quiz, selected: option, score: option === correct ? quiz.score + 1 : quiz.score }); };
  const choosePair = (side: 'code' | 'image', value: string) => { if (!quiz || quiz.selected !== null) return; const pickCode = side === 'code' ? value : quiz.pickCode; const pickImage = side === 'image' ? value : quiz.pickImage; if (pickCode && pickImage) { const correct = quiz.questions[quiz.index]?.correct; const ok = pickCode === correct && pickImage === correct; setQuiz({ ...quiz, pickCode, pickImage, selected: ok ? correct : 'SALAH', score: ok ? quiz.score + 1 : quiz.score }); } else { setQuiz({ ...quiz, pickCode, pickImage }); } }; const nextQuestion = () => { if (!quiz) return; setQuiz({ ...quiz, index: quiz.index + 1, selected: null, pickCode: null, pickImage: null }); };
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [thumb, setThumb] = useState(0);
  const [detail, setDetail] = useState<Product | null>(null);
  const stage = stages.find((s) => s.id === stageId)!;
  const allProducts = productsByStage[stageId];
  const filtered = useMemo(() => { const q = query.trim().toLowerCase(); if (!q) return allProducts; return allProducts.filter((p) => p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || p.variant.toLowerCase().includes(q)); }, [allProducts, query]);
  const safeIndex = Math.min(index, Math.max(0, filtered.length - 1));
  const product = filtered[safeIndex] ?? allProducts[0];
  const pad = String(product.number).padStart(2, '0');
  const chooseStage = (id: StageId) => { if (id === 1) return; if (id === 3 && !masterAccess && !scores.some((s) => (s.name === playerName || (!!playerName && s.name.toLowerCase().startsWith(playerName.trim().toLowerCase()))) && (!s.name.includes('Ahmad Zahran') || s.date >= '2026-12-21') && s.game === 'Final Tes Marathon' && (s.poin ?? s.score) >= 320)) return; setStageId(id); setIndex(0); setThumb(0); setQuery(''); };
  const goTo = (next: number) => { setIndex(next); setThumb(0); };
  const filteredScores = useMemo(() => scores.filter((s) => s.date === scoreDate && (scoreFilter === 'Semua' || gameCopy[scoreFilter].title === s.game)).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name)), [scores, scoreDate, scoreFilter]);
  const topToday = useMemo(() => filteredScores[0] ?? null, [filteredScores]);
  const myScores = useMemo(() => scores.filter((s) => s.date === scoreDate && playerName !== null && s.name === playerName).sort((a, b) => b.score - a.score), [scores, scoreDate, playerName]);
  const juaraMingguIni = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    const diffToMonday = (day + 6) % 7;
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - diffToMonday);
    const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
    const fmt = (d: Date) => localDateString(d);
    const start = fmt(monday);
    const end = fmt(sunday);
    const list = scores.filter((s) => s.game === 'Final Tes Marathon' && s.date >= start && s.date <= end && !s.name.includes('Ahmad Zahran') && !s.name.includes('Ahmad Zahran'));
    const byName = new Map<string, ScoreEntry>();
    list.forEach((s) => { const key = s.name + '|' + s.outlet; const prev = byName.get(key); const poin = s.poin ?? s.score; const prevPoin = prev ? (prev.poin ?? prev.score) : -9999; if (!prev || poin > prevPoin) byName.set(key, s); });
    return Array.from(byName.values()).sort((a, b) => (b.poin ?? b.score) - (a.poin ?? a.score)).slice(0, 3);
  }, [scores]);
    const juaraBertahan = useMemo(() => {
    const list = scores.filter((s) => s.game === 'Final Tes Marathon' && (s.poin ?? s.score) >= 320 && (!s.name.includes('Ahmad Zahran') || s.date >= '2026-12-21'));
    return list.sort((a, b) => (b.poin ?? b.score) - (a.poin ?? a.score))[0] ?? null;
  }, [scores]);
  const penantangMingguIni = useMemo(() => {
    const diffToSaturday = (jakartaNow.getDay() + 1) % 7;
    const saturday = new Date(jakartaNow.getFullYear(), jakartaNow.getMonth(), jakartaNow.getDate() - diffToSaturday);
    const friday = new Date(saturday.getFullYear(), saturday.getMonth(), saturday.getDate() + 6);
    const start = localDateString(saturday);
    const end = localDateString(friday);
    const list = scores.filter((s) => s.game === 'Final Tes Marathon' && s.date >= start && s.date <= end && !s.name.includes('Ahmad Zahran') && (s.poin ?? s.score) >= 320 && s.name !== juaraBertahan?.name);
    const byName = new Map<string, ScoreEntry>();
    list.forEach((s) => { const prev = byName.get(s.name); if (!prev || (s.poin ?? s.score) > (prev.poin ?? prev.score)) byName.set(s.name, s); });
    return Array.from(byName.values()).sort((a, b) => (b.poin ?? b.score) - (a.poin ?? a.score)).slice(0, 2);
  }, [scores, juaraBertahan, finalDateKey]);
  const isLoggedIn = playerName !== null && playerOutlet !== null;

  return (
    <div data-safe-area-inset-root style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }} className="min-h-dvh w-full overflow-x-clip bg-[#D3DCE6]">
      {profileLoading ? (
        <div className="flex min-h-[calc(100dvh-var(--safe-area-inset-top))] w-full items-center justify-center bg-[#111111] px-4"><p className="text-center text-lg font-black text-[#FFCC00]">Memuat katalog…</p></div>
      ) : !isLoggedIn ? (
        <div className="flex min-h-[calc(100dvh-var(--safe-area-inset-top))] w-full items-center justify-center bg-[#111111] px-4 py-10">
          <main className="w-full max-w-[520px] rounded-[24px] bg-[#FFCC00] px-5 py-8 text-center text-black sm:px-8">
            <h1 className="text-[clamp(1.75rem,6.2vw,3.2rem)] font-black leading-[0.95]" onClick={() => { if (masterAccess) { setMasterAccess(false); return; } const pin = window.prompt('Masukkan PIN'); if (pin === '1312') setMasterAccess(true); }}>INGCO TEKNIKA<br />INDONESIA</h1>
            <p className="mt-4 text-[clamp(0.95rem,3.1vw,1.4rem)] font-black">KATALOG 80 HOT ITEM</p>
            {profileError && <p className="mt-4 rounded-xl bg-black/10 px-3 py-2 text-sm font-bold" role="status">{profileError}</p>}
            <label className="mt-6 block text-left text-sm font-black" htmlFor="nama-pemain">Nama</label>
            <input id="nama-pemain" value={loginName} onChange={(e) => setLoginName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') submitLogin(); }} placeholder="Tulis nama kamu..." className="mt-2 h-14 w-full rounded-full bg-white px-5 text-base font-bold text-black outline-none" />
            <label className="mt-4 block text-left text-sm font-black" htmlFor="outlet-pemain">Outlet</label>
            <input id="outlet-pemain" value={loginOutlet} onChange={(e) => setLoginOutlet(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') submitLogin(); }} placeholder="Tulis nama outlet / toko kamu..." className="mt-2 h-14 w-full rounded-full bg-white px-5 text-base font-bold text-black outline-none" />
            {loginError && <p className="mt-3 text-sm font-black" role="alert">{loginError}</p>}
            <button type="button" onClick={submitLogin} disabled={loginBusy || loginName.trim().length < 2 || loginOutlet.trim().length < 2} className="mt-4 h-14 w-full rounded-full bg-black text-lg font-black text-[#FFCC00] disabled:opacity-50">MASUK</button>
            <p className="mt-4 text-xs font-bold text-black/70">Nama dan outlet dipakai untuk Papan Skor.</p>
          </main>
        </div>
      ) : (
      <>
      <main className="mx-auto flex min-h-[calc(100dvh-var(--safe-area-inset-top))] w-full max-w-[720px] flex-col bg-[#111111]">
        <header className="w-full bg-[#FFCC00] px-4 pb-6 pt-6 text-center text-black"><h1 className="mx-auto w-full max-w-[560px] text-[clamp(1.75rem,6.2vw,3.55rem)] font-black leading-[0.95]" onClick={() => { if (masterAccess) { setMasterAccess(false); return; } const pin = window.prompt('Masukkan PIN'); if (pin === '1312') setMasterAccess(true); }}>INGCO TEKNIKA<br />INDONESIA</h1><p className="mx-auto mt-4 w-full max-w-[520px] text-[clamp(0.95rem,3.1vw,1.55rem)] font-black">KATALOG 80 HOT ITEM</p></header>
        <div className="flex w-full flex-wrap items-center justify-between gap-2 bg-[#111111] px-3 pt-3 sm:px-5"><div className="min-w-0 flex-1"><p className="text-[clamp(0.95rem,3.2vw,1.2rem)] font-black text-[#FFCC00]">Halo, {playerName}</p><p className="mt-0.5 text-xs font-bold text-white/70">Outlet: {playerOutlet}</p></div><button type="button" onClick={changeName} className="h-9 shrink-0 rounded-full bg-white/15 px-4 text-xs font-black text-white">Ganti Nama / Outlet</button></div>
        <div className="flex flex-1 flex-col bg-[#111111] px-3 pb-12 pt-4 sm:px-5">
          <div className="grid w-full grid-cols-3 gap-2" role="group" aria-label="Pilih tahap katalog">
            {stages.map((s) => { const active = s.id === stageId; const locked = s.id === 1; return (<button key={s.id} type="button" onClick={locked ? undefined : () => chooseStage(s.id)} disabled={locked} className={`flex min-h-[68px] flex-col items-center justify-center rounded-[13px] bg-[#FFCC00] px-2 py-2.5 text-black ${locked ? 'cursor-not-allowed opacity-60' : ''} ${active ? 'shadow-[0_0_0_3px_#FFFFFF]' : ''}`}><span className="flex items-center gap-1">{locked ? <Lock className="h-3.5 w-3.5" /> : <BookOpen className={`h-3.5 w-3.5 fill-current ${s.book}`} />}</span><span className="mt-1 text-[clamp(0.78rem,2.8vw,1.05rem)] font-black">{s.label}</span><span className="mt-0.5 text-[clamp(0.6rem,2.1vw,0.78rem)] font-black">{locked ? 'TERKUNCI' : s.subtitle}</span></button>); })}
          </div>
          <div className="mt-3 flex w-full items-center gap-2.5 rounded-full bg-[#FFCC00] px-3 py-3 text-black"><BookOpen className="h-5 w-5 shrink-0 fill-current text-[#1FA84F]" /><p className="min-w-0 flex-1 text-[clamp(0.76rem,2.65vw,1.02rem)] font-black">Kamu lagi di {stage.label} — {stage.subtitle}. Fokus sini dulu.</p></div>
          {stageId === 2 && (<><section aria-label="Juara Bertahan" className="mt-3 w-full rounded-2xl bg-[#111111] p-3 sm:mt-4 sm:p-4 border-4 border-[#FFCC00] text-center">
  <h2 className="text-[clamp(1rem,3.6vw,1.55rem)] font-black text-[#FFCC00]">👑 JUARA BERTAHAN 👑</h2>
  <p className="mt-1 text-xs font-bold text-white/70">Final Tes Marathon • Sabtu 13.00 - 15.00 WIB</p>
  <div className="mt-4 flex items-end justify-center gap-2">
    <div className="w-[30%]">
      <img src={fotoJuara2} alt="Juara 2" className="mx-auto h-20 w-20 rounded-full border-4 border-gray-300 object-cover object-center" />
      <p className="mt-2 font-black text-white">{penantangMingguIni[0]?.name ?? 'Belum Ada'}</p><p className="text-xs font-bold text-white/70">{penantangMingguIni[0] ? (penantangMingguIni[0].poin ?? penantangMingguIni[0].score) + ' Poin' : 'Target 320 Poin'}</p>
      <div className="mt-2 rounded-t-xl bg-gray-300 py-3 text-2xl font-black text-black">2</div>
    </div>
    <div className="w-[34%]">
      <p className="text-3xl">👑</p>
      <img src={fotoJuara1} alt="Juara 1" className="mx-auto h-24 w-24 rounded-full border-4 border-[#FFCC00] object-cover object-center" />
      <p className="mt-2 text-lg font-black text-[#FFCC00]">{juaraBertahan?.name ?? 'Belum Ada'}</p><p className="text-xs font-bold text-white/70">{juaraBertahan ? (juaraBertahan.poin ?? juaraBertahan.score) + ' Poin' : 'Target 320 Poin'}</p>
      <p className="text-xs font-black text-white">JUARA BERTAHAN</p>
      <div className="mt-2 rounded-t-xl bg-[#FFCC00] py-6 text-3xl font-black text-black">1</div>
    </div>
    <div className="w-[30%]">
      <img src={fotoJuara3} alt="Juara 3" className="mx-auto h-20 w-20 rounded-full border-4 border-amber-600 object-cover object-center" />
      <p className="mt-2 font-black text-white">{penantangMingguIni[1]?.name ?? 'Belum Ada'}</p><p className="text-xs font-bold text-white/70">{penantangMingguIni[1] ? (penantangMingguIni[1].poin ?? penantangMingguIni[1].score) + ' Poin' : 'Target 320 Poin'}</p>
      <div className="mt-2 rounded-t-xl bg-amber-600 py-2 text-2xl font-black text-white">3</div>
    </div>
  </div>
</section><section aria-label="Juara Minggu Ini" className="mt-3 w-full rounded-[20px] bg-[#111111] p-3 sm:mt-4 sm:p-4 border-[3px] border-[#FFCC00]">
            <h2 className="text-[clamp(1rem,3.6vw,1.55rem)] font-black leading-tight text-[#FFCC00] [overflow-wrap:anywhere]">JUARA MINGGU INI - FINAL TES</h2>
            {juaraMingguIni.length === 0 ? (
              <p className="mt-2 text-sm font-bold text-white/80 [overflow-wrap:anywhere]">Belum ada yang ngerjain Final Tes Marathon minggu ini.</p>
            ) : (
              <div className="mt-3 grid gap-2">
                {juaraMingguIni.map((s, idx) => {
                  const medals = ['🥇', '🥈', '🥉'];
                  const poin = s.poin ?? s.score;
                  const benar = s.benar ?? 0;
                  const salah = s.salah ?? 0;
                  return (
                    <div key={s.id} className="flex items-center gap-3 rounded-[16px] bg-white p-3 text-black">
                      <span className="text-2xl shrink-0">{medals[idx] ?? '🏅'}</span>
                      <span className="min-w-0 flex-1"><span className="block font-black leading-tight [overflow-wrap:anywhere]">{s.name} - {s.outlet}</span><span className="block text-xs font-bold text-black/60 [overflow-wrap:anywhere]">{poin} Poin</span></span>
                      <span className="shrink-0 rounded-full bg-black px-3 py-1 text-xs font-black text-[#FFCC00]">JUARA {idx + 1}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
          </>)}<section aria-label="Menu game" className="mt-3 w-full rounded-[20px] bg-white p-3 sm:mt-4 sm:p-4">
            <div className="flex items-center justify-between gap-2"><h2 className="min-w-0 flex-1 text-[clamp(1rem,3.6vw,1.55rem)] font-black leading-tight text-black [overflow-wrap:anywhere]">MENU GAME — Biar Cepat Diingat</h2><Sparkles aria-hidden="true" className="h-5 w-5 shrink-0 text-black" /></div>
            <div className="mt-4 grid w-full grid-cols-3 gap-2 sm:gap-3">{(stageId === 3 ? gamesTahap2 : games).map((item) => (<button key={item.kind} type="button" onClick={() => { if (isGameOpen(item.kind)) setGame(item.kind); }} className="flex min-h-[92px] min-w-0 flex-col items-center justify-center rounded-[20px] bg-[#FFCC00] px-1 py-4 text-center text-black active:scale-[0.97] sm:min-h-[104px]">{item.lines.map((line) => (<span key={line} className="block w-full text-[clamp(0.78rem,2.8vw,1.15rem)] font-black leading-[1.08] tracking-tight [overflow-wrap:anywhere]">{line}</span>))}{(stageId === 2 || stageId === 3) && (<span className="mt-1 block w-full text-xs font-black leading-tight">{isGameOpen(item.kind) ? labelTes[item.kind] : '🔒 ' + labelTes[item.kind]}</span>)}</button>))}</div>
            <div className="mt-2 grid w-full gap-2">
              <button type="button" onClick={() => { setScoreDate(localDateString()); setShowScores(true); }} className="flex min-h-[64px] w-full items-center gap-3 rounded-[16px] border-2 border-black/10 bg-white px-3 py-3 text-left text-black shadow-sm active:scale-[0.99]"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black/5 text-lg">🚩</span><span className="min-w-0 flex-1"><span className="block text-[clamp(0.85rem,3vw,1.1rem)] font-black leading-tight [overflow-wrap:anywhere]">Klasmen Sementara</span><span className="block text-[clamp(0.72rem,2.5vw,0.9rem)] font-bold text-black/60 [overflow-wrap:anywhere]">Lihat Skor</span></span><ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0" /></button>
              <button type="button" onClick={() => setGame('marathon')} className="flex min-h-[64px] w-full items-center gap-3 rounded-[16px] border-2 border-black/10 bg-white px-3 py-3 text-left text-black shadow-sm active:scale-[0.99]"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black/5 text-lg">🏆</span><span className="min-w-0 flex-1"><span className="block text-[clamp(0.85rem,3vw,1.1rem)] font-black leading-tight [overflow-wrap:anywhere]">Final Tes Marathon</span><span className="block text-[clamp(0.72rem,2.5vw,0.9rem)] font-bold text-black/60 [overflow-wrap:anywhere]">Uji Semua Tahap Sekaligus</span></span><ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0" /></button>
            </div>
          </section>
          <section aria-label="Katalog produk" className="mt-5 w-full">
            <label className="flex w-full items-center gap-2.5 rounded-full bg-white px-4 py-3.5 text-black"><Search className="h-5 w-5 text-black/60" /><input value={query} onChange={(e) => { setQuery(e.target.value); setIndex(0); }} placeholder="Cari kode / nama produk di tahap ini..." className="min-w-0 flex-1 bg-transparent text-[clamp(0.88rem,3.2vw,1.05rem)] font-bold outline-none" />{query && (<button type="button" onClick={() => { setQuery(''); setIndex(0); }} className="grid h-7 w-7 place-items-center rounded-full bg-black/10 font-black">×</button>)}</label>
            <div className="mt-5 px-1 text-[#FFCC00]"><p className="text-[clamp(0.72rem,2.5vw,0.9rem)] font-bold">{stage.label} • {stage.totalLabel} • Menampilkan {filtered.length ? safeIndex + 1 : 0} / {allProducts.length}</p><p className="mt-1 text-[clamp(1.55rem,6vw,2.6rem)] font-black">{pad} • {product.code}</p></div>
            {filtered.length === 0 ? (<div className="mt-4 rounded-[24px] bg-white/10 p-6 text-center"><p className="font-black text-white">Tidak ada produk yang cocok.</p><button type="button" onClick={() => { setQuery(''); setIndex(0); }} className="mt-4 h-11 rounded-full bg-[#FFCC00] px-6 font-black text-black">TAMPILKAN SEMUA</button></div>) : (
              <article onClick={() => { if (stageId === 2 || stageId === 3) setDetail(product); }} className="mt-4 w-full overflow-hidden rounded-[24px] bg-[#FFCC00] text-black shadow-xl cursor-pointer">
                <div className="flex items-center justify-between border-b-2 border-black px-4 py-3"><span className="text-[clamp(1.05rem,3.8vw,1.5rem)] font-black">INGCO.</span><span className="text-[clamp(1.05rem,3.8vw,1.5rem)] font-black">{pad}</span></div>
                <div className="px-3 pt-3"><div className="w-full overflow-hidden rounded-[18px] bg-white p-2"><div className="aspect-[16/10] w-full"><ProductArt view={thumb} kind={product.kind} code={product.code} /></div></div></div>
                <div className="px-4 pb-4 pt-4"><h3 className="text-[clamp(1.55rem,6.2vw,2.55rem)] font-black">{product.code}</h3><p className="mt-2 text-[clamp(1.02rem,3.8vw,1.45rem)] font-black">{product.name}</p><p className="mt-1 text-[clamp(0.95rem,3.5vw,1.3rem)] font-black">{product.variant}</p><p className="mt-3 text-[clamp(0.72rem,2.6vw,0.9rem)] font-bold">SPEK: {product.spec}</p></div>
              </article>
            )}
            {filtered.length > 0 && (<div className="mt-4 grid grid-cols-2 gap-2.5"><button type="button" onClick={() => goTo(Math.max(0, safeIndex - 1))} disabled={safeIndex === 0} className="flex h-12 items-center justify-center gap-1 rounded-full bg-[#FFCC00] px-3 font-black text-black disabled:opacity-40"><ChevronLeft className="h-5 w-5" />Sebelumnya</button><button type="button" onClick={() => goTo(Math.min(filtered.length - 1, safeIndex + 1))} disabled={safeIndex >= filtered.length - 1} className="flex h-12 items-center justify-center gap-1 rounded-full bg-[#FFCC00] px-3 font-black text-black disabled:opacity-40">Berikutnya<ChevronRight className="h-5 w-5" /></button></div>)}
          </section>
        </div>
      </main>
      </>
      )}

      {detail && (stageId === 2 || stageId === 3) && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-3 pb-5 pt-4" role="dialog" aria-modal="true"><div className="flex min-h-full items-center justify-center"><div className="w-full max-w-[390px] overflow-hidden rounded-[24px] bg-[#FFCC00] text-black"><div className="flex items-center justify-between border-b-2 border-black px-4 py-3"><h2 className="text-xl font-black">{detail.code}</h2><button type="button" onClick={() => setDetail(null)} className="grid h-9 w-9 place-items-center rounded-full bg-black text-[#FFCC00]"><X size={18} /></button></div><div className="px-3 pt-3"><div className="w-full overflow-hidden rounded-[18px] bg-white p-2"><div className="aspect-[16/10] w-full"><ProductArt view={thumb} kind={detail.kind} code={detail.code} /></div></div></div><div className="px-4 pb-4 pt-4"><p className="text-[clamp(1.02rem,3.8vw,1.45rem)] font-black">{detail.name}</p><p className="mt-1 font-black">{detail.variant}</p><p className="mt-3 text-xs font-bold">SPEK: {detail.spec}</p><div className="mt-4 rounded-[16px] bg-black p-4 text-white"><h3 className="font-black text-[#FFCC00]">KEGUNAAN</h3><p className="mt-2 text-sm font-bold">{(stageId === 3 ? kegunaanTahap3 : kegunaanTahap2)[detail.code]}</p></div><button type="button" onClick={() => setDetail(null)} className="mt-4 h-11 w-full rounded-full bg-black font-black text-[#FFCC00]">TUTUP</button></div></div></div></div>
      )}

      {marathon && game === 'marathon' && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-3 pb-5 pt-4" role="dialog" aria-modal="true"><div className="flex min-h-full items-center justify-center"><div className="w-full max-w-md overflow-hidden rounded-3xl bg-[#111] text-white">
          <div className="flex items-center justify-between bg-[#FFCC00] p-3 text-black"><h2 className="text-xl font-black">Final Tes Marathon</h2><button type="button" onClick={closeMarathon} className="grid h-9 w-9 place-items-center rounded-full bg-black text-[#FFCC00]"><X size={18} /></button></div>
          {marathon.phase === 'finished' ? (<div className="p-4 text-center"><h3 className="text-2xl font-black text-[#FFCC00]">HASIL FINAL TES MARATHON</h3><div className="mt-4 grid grid-cols-2 gap-2 text-left"><div className="rounded-2xl bg-white/10 p-3"><p className="text-xs font-black text-white/70">Dijawab</p><p className="mt-1 text-2xl font-black">{marathon.answered}</p></div><div className="rounded-2xl bg-white/10 p-3"><p className="text-xs font-black text-white/70">Benar</p><p className="mt-1 text-2xl font-black text-[#1FA84F]">{marathon.correct}</p></div><div className="rounded-2xl bg-white/10 p-3"><p className="text-xs font-black text-white/70">Salah</p><p className="mt-1 text-2xl font-black text-[#D33A2C]">{marathon.wrong}</p></div><div className="rounded-2xl bg-white/10 p-3"><p className="text-xs font-black text-white/70">Poin</p><p className="mt-1 text-2xl font-black text-[#FFCC00]">{marathon.points}</p></div></div>{marathon.saveError && <p className="mt-3 text-sm font-bold text-[#FFCC00]">Skor belum tersimpan: {marathon.saveError}</p>}<button type="button" onClick={startMarathon} className="mt-5 h-12 w-full rounded-full bg-[#FFCC00] font-black text-black">MAIN LAGI</button><button type="button" onClick={closeMarathon} className="mt-2 h-12 w-full rounded-full bg-white/15 font-black text-white">KELUAR</button></div>) : (
            <div><div className="bg-black px-4 py-3 text-center"><p className="text-xs font-black text-white/80">SISA WAKTU • TIMER JALAN TERUS</p><p className="mt-1 text-[clamp(2rem,9vw,3rem)] font-black text-[#FFCC00]">{formatMarathonTime(marathon.remaining)}</p><p className="mt-2 text-xs font-black">Soal ke-{marathon.answered + 1} • Dijawab {marathon.answered} • Benar {marathon.correct} • Salah {marathon.wrong} • Poin {marathon.points}</p></div>
            <div className="p-4"><p className="text-center text-xs font-black text-[#FFCC00]">{marathon.current.type === 'foto-kode' ? 'Foto → Kode' : marathon.current.type === 'nama-kode' ? 'Nama → Kode' : marathon.current.type === 'kode-nama' ? 'Kode → Nama' : marathon.current.type === 'gambar' ? 'Tebak Gambar' : marathon.current.type === 'pasangan' ? 'Tebak Pasangan' : 'Benar / Salah Spek'}</p>
            {marathon.current.type === 'foto-kode' && (<div className="mt-3"><div className="w-full overflow-hidden rounded-2xl bg-white p-2"><div className="aspect-[16/10] w-full"><ProductArt view={0} kind={marathon.current.product.kind} code={marathon.current.product.code} /></div></div><p className="mt-3 text-center text-lg font-black">Foto di atas punya kode apa?</p></div>)}
            {marathon.current.type === 'gambar' && (<div className="mt-3"><div className="w-full overflow-hidden rounded-2xl bg-white p-2"><div className="aspect-[16/10] w-full"><ProductArt view={0} kind={marathon.current.product.kind} code={marathon.current.product.code} /></div></div><p className="mt-3 text-center text-lg font-black">Produk apa ini?</p></div>)}{marathon.current.type === 'pasangan' && (<div className="mt-3"><p className="text-center text-sm font-black text-[#FFCC00]">Tap 1 kode di kiri, lalu tap 1 gambar pasangannya di kanan</p><div className="mt-3 grid grid-cols-[0.8fr_1.2fr] gap-2"><div className="grid content-start gap-2">{(marathon.current.pairCodes ?? []).map((code) => { const picked = marathon.pickCode === code; const answered = marathon.selected !== null; const cls = answered && code === marathon.current.correct ? 'bg-[#1FA84F] text-white' : answered && picked ? 'bg-[#D33A2C] text-white' : picked ? 'bg-[#FFCC00] text-black' : 'bg-white text-black'; return (<button key={code} type="button" onClick={() => choosePairMarathon('code', code)} disabled={answered} className={`flex h-20 items-center justify-center rounded-2xl px-1 text-center text-sm font-black [overflow-wrap:anywhere] ${cls}`}>{code}</button>); })}</div><div className="grid content-start gap-2">{(marathon.current.pairImages ?? []).map((imageCode) => { const picked = marathon.pickImage === imageCode; const answered = marathon.selected !== null; const cls = answered && imageCode === marathon.current.correct ? 'bg-[#1FA84F]' : answered && picked ? 'bg-[#D33A2C]' : picked ? 'bg-[#FFCC00]' : 'bg-white'; return (<button key={imageCode} type="button" onClick={() => choosePairMarathon('image', imageCode)} disabled={answered} className={`h-20 overflow-hidden rounded-2xl p-1 ${cls}`}><ProductArt view={0} code={imageCode} /></button>); })}</div></div></div>)}{marathon.current.type === 'nama-kode' && (<div className="mt-3 rounded-2xl bg-white p-4 text-center text-black"><p className="text-xl font-black">{marathon.current.product.name}</p><p className="mt-3 text-lg font-black">Produk di atas punya kode apa?</p></div>)}
            {marathon.current.type === 'kode-nama' && (<div className="mt-3 text-center"><span className="inline-block rounded-full bg-black px-5 py-2.5 text-xl font-black text-[#FFCC00]">{marathon.current.product.code}</span><p className="mt-3 text-lg font-black">Produk dengan kode di atas namanya apa?</p></div>)}
            {marathon.current.type === 'spek' && (<div className="mt-3 rounded-2xl bg-white p-4 text-center text-black"><p className="text-xl font-black">{marathon.current.statement}</p><p className="mt-3 text-lg font-black">Pernyataan ini Benar atau Salah?</p></div>)}
            <div className="mt-4 grid gap-2">{marathon.current.options.map((option, i) => { const answered = marathon.selected !== null; const isCorrectOption = option === marathon.current.correct; const isSelected = option === marathon.selected; const cls = answered && isCorrectOption ? 'bg-[#1FA84F] text-white' : answered && isSelected ? 'bg-[#D33A2C] text-white' : answered ? 'bg-white/60 text-black' : 'bg-white text-black'; const label = marathon.current.type === 'spek' ? (option === 'BENAR' ? '✓ BENAR' : '✕ SALAH') : `${'ABCD'[i]}. ${option}`; const spekCls = marathon.current.type === 'spek' ? (option === 'BENAR' ? 'bg-[#1FA84F] text-white' : 'bg-[#D33A2C] text-white') : cls; return (<button key={option} type="button" onClick={() => answerMarathon(option)} disabled={answered} className={`min-h-12 w-full rounded-full px-4 py-3 text-left font-black ${marathon.current.type === 'spek' && !answered ? spekCls : cls}`}>{label}</button>); })}</div>
            {marathon.selected !== null && (<div className={`mt-4 rounded-2xl p-4 text-center ${marathon.selected === marathon.current.correct ? 'bg-[#1FA84F]' : 'bg-[#D33A2C]'}`}><p className="text-lg font-black">{marathon.selected === marathon.current.correct ? 'BENAR!' : 'SALAH'}</p><p className="mt-1 text-sm font-bold">{marathon.current.type === 'spek' ? `Pernyataan yang benar: ${marathon.current.correctStatement}` : marathon.current.type === 'kode-nama' || marathon.current.type === 'gambar' ? `Nama yang benar: ${marathon.current.correct}` : marathon.current.type === 'pasangan' ? `Pasangan yang benar: ${marathon.current.product.code} - ${marathon.current.product.name}` : `Kode yang benar: ${marathon.current.correct}`}</p></div>)}
            <button type="button" onClick={finishMarathonNow} className="mt-4 h-11 w-full rounded-full bg-white/15 text-sm font-black text-white">Selesaikan Sekarang ({marathon.answered} terjawab)</button></div></div>
          )}
        </div></div></div>
      )}

      {quiz && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-3 pb-5 pt-4"><div className="flex min-h-full items-center justify-center"><div className="w-full max-w-md overflow-hidden rounded-3xl bg-[#111] text-white"><div className="flex items-center justify-between bg-[#FFCC00] p-3 text-black"><h2 className="text-xl font-black">{gameCopy[quiz.kind].title}</h2><button onClick={closeGame} className="grid h-9 w-9 place-items-center rounded-full bg-black text-[#FFCC00]"><X size={18} /></button></div><div className="p-4">
          {quiz.index >= quiz.questions.length ? (<div className="text-center"><p className="mt-3 text-3xl font-black">Skor: {quiz.score} / {quiz.questions.length}</p><p className={`mt-3 inline-block rounded-full px-5 py-2 text-xl font-black ${quiz.score >= quiz.questions.length - 2 ? 'bg-[#1FA84F] text-white' : 'bg-[#D33A2C] text-white'}`}>{quiz.score >= quiz.questions.length - 2 ? 'LULUS ✅' : 'BELUM LULUS ❌'}</p><p className="mt-2 text-sm font-bold text-white/70">Minimal {quiz.questions.length - 2} benar dari {quiz.questions.length} soal untuk LULUS</p>{scoreSaveError && <p className="mt-2 text-sm font-bold text-[#FFCC00]">Skor belum tersimpan: {scoreSaveError}</p>}<button onClick={() => startQuiz(quiz.kind)} className="mt-5 h-12 w-full rounded-full bg-[#FFCC00] font-black">MAIN LAGI</button><button onClick={closeGame} className="mt-2 h-12 w-full rounded-full bg-white/15 font-black text-white">KELUAR</button></div>) : (() => { const q = quiz.questions[quiz.index]; const answered = quiz.selected !== null; const isCorrect = answered && quiz.selected === q.correct; return (<div><div className="flex items-center justify-between gap-2"><p className="text-sm font-black text-[#FFCC00]">Soal {quiz.index + 1} dari {quiz.questions.length}</p><p className="text-sm font-black">Skor: {quiz.score} / {quiz.questions.length}</p></div>{quiz.kind === 'kode' && (<div className="mt-3"><div className="w-full overflow-hidden rounded-2xl bg-white p-2"><div className="aspect-[16/10] w-full"><ProductArt view={0} kind={q.product.kind} code={q.product.code} /></div></div><p className="mt-2 text-center text-sm font-bold">Apa kodenya?</p></div>)}{quiz.kind === 'gambar' && (<div className="mt-3"><div className="w-full overflow-hidden rounded-2xl bg-white p-2"><div className="aspect-[16/10] w-full"><ProductArt view={0} kind={q.product.kind} code={q.product.code} /></div></div><p className="mt-3 text-center text-lg font-black">Produk apa ini?</p></div>)}{quiz.kind === 'pasangan' && (<div className="mt-3"><p className="text-center text-sm font-black text-[#FFCC00]">Tap 1 kode di kiri, lalu tap 1 gambar pasangannya di kanan</p><div className="mt-3 grid grid-cols-[0.8fr_1.2fr] gap-2"><div className="grid content-start gap-2">{(q.pairCodes ?? []).map((code) => { const picked = quiz.pickCode === code; const cls = answered && code === q.correct ? 'bg-[#1FA84F] text-white' : answered && picked ? 'bg-[#D33A2C] text-white' : picked ? 'bg-[#FFCC00] text-black' : 'bg-white text-black'; return (<button key={code} type="button" onClick={() => choosePair('code', code)} disabled={answered} className={`flex h-20 items-center justify-center rounded-2xl px-1 text-center text-sm font-black [overflow-wrap:anywhere] ${cls}`}>{code}</button>); })}</div><div className="grid content-start gap-2">{(q.pairImages ?? []).map((imageCode) => { const picked = quiz.pickImage === imageCode; const cls = answered && imageCode === q.correct ? 'bg-[#1FA84F]' : answered && picked ? 'bg-[#D33A2C]' : picked ? 'bg-[#FFCC00]' : 'bg-white'; return (<button key={imageCode} type="button" onClick={() => choosePair('image', imageCode)} disabled={answered} className={`h-20 overflow-hidden rounded-2xl p-1 ${cls}`}><ProductArt view={0} code={imageCode} /></button>); })}</div></div></div>)}{quiz.kind === 'fungsi' && (<div className="mt-3"><div className="rounded-2xl bg-white p-4 text-black"><p className="text-sm font-bold">{kegunaanTahap2[q.product.code]}</p></div><p className="mt-3 text-center text-lg font-black">Produk apa yang punya kegunaan ini?</p></div>)}{quiz.kind !== 'pasangan' && (<div className="mt-4 grid gap-2">{q.options.map((option) => { const cls = answered && option === q.correct ? 'bg-[#1FA84F] text-white' : answered && option === quiz.selected ? 'bg-[#D33A2C] text-white' : answered ? 'bg-white/60 text-black' : 'bg-white text-black'; return (<button key={option} onClick={() => chooseAnswer(option)} disabled={answered} className={`min-h-12 w-full rounded-full px-4 py-3 text-left font-black ${cls}`}>{quiz.kind === 'pasangan' ? (<span className="block overflow-hidden rounded-xl bg-white p-1"><span className="block aspect-[16/10]"><ProductArt view={0} code={option} /></span></span>) : option}</button>); })}</div>)}{answered && (<div className={`mt-4 rounded-2xl p-4 text-center ${isCorrect ? 'bg-[#1FA84F]' : 'bg-[#D33A2C]'}`}><p className="text-lg font-black">{isCorrect ? 'BENAR!' : 'SALAH'}</p><p className="mt-1 text-sm font-bold">Jawaban: {q.product.code}</p></div>)}{answered && (<button onClick={nextQuestion} className="mt-4 h-12 w-full rounded-full bg-[#FFCC00] font-black text-black">{quiz.index === quiz.questions.length - 1 ? 'LIHAT HASIL' : 'LANJUT'}</button>)}</div>); })()}
        </div></div></div></div>
      )}

      {showScores && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-3 pb-5 pt-4" role="dialog" aria-modal="true" aria-label="Papan Skor"><div className="flex min-h-full items-center justify-center"><div className="w-full max-w-md overflow-hidden rounded-3xl bg-[#111] text-white">
          <div className="flex items-center justify-between bg-[#FFCC00] p-3 text-black"><h2 className="flex items-center gap-2 text-xl font-black"><Trophy className="h-5 w-5" />PAPAN SKOR</h2><button type="button" onClick={() => setShowScores(false)} className="grid h-9 w-9 place-items-center rounded-full bg-black text-[#FFCC00]"><X size={18} /></button></div>
          <div className="p-4">
            <label className="block text-sm font-black text-[#FFCC00]" htmlFor="tanggal-skor">Pilih tanggal</label>
            <input id="tanggal-skor" type="date" value={scoreDate} onChange={(e) => setScoreDate(e.target.value || localDateString())} className="mt-2 h-12 w-full rounded-full bg-white px-4 font-black text-black" />
            <p className="mt-2 text-xs font-bold text-white/70">Skor dari semua HP terkumpul di sini.</p>
            <p className="mt-3 text-sm font-black">Skor tanggal: {scoreDate}</p>
            <div className="mt-3 flex flex-wrap gap-2">{(['Semua', 'kode', 'gambar', 'fungsi', 'pasangan'] as const).map((f) => (<button key={f} type="button" onClick={() => setScoreFilter(f)} className={`h-10 rounded-full px-4 text-sm font-black ${scoreFilter === f ? 'bg-[#FFCC00] text-black' : 'bg-white/15 text-white'}`}>{f === 'Semua' ? 'Semua' : gameCopy[f].title}</button>))}</div>
            {/* === BAGIAN YANG SUDAH DIPERBAIKI - TERATAS HARI INI === */}
            {topToday ? (
              <div className="mt-3 rounded-2xl bg-[#FFCC00] p-4 text-black">
                <p className="text-xs font-black tracking-wide">TERATAS HARI INI • {scoreDate}</p>
                <p className="mt-1 text-lg font-black leading-tight">{topToday.name}</p>
                <p className="mt-0.5 text-sm font-bold">{topToday.outlet} • {topToday.game}</p>
                {topToday.game === 'Final Tes Marathon' && topToday.benar != null ? (
                  <p className="mt-1 text-xl font-black">Benar {topToday.benar} • Salah {topToday.salah ?? 0} • Poin {topToday.poin ?? topToday.score}</p>
                ) : (
                  <>
                    <p className="mt-1 text-xl font-black">Skor {topToday.score} / {topToday.total}</p>
                    <p className="mt-1 text-sm font-black">{topToday.score >= topToday.total - 2 ? 'LULUS ✅' : 'BELUM LULUS ❌'}</p>
                  </>
                )}
              </div>
            ) : (
              <div className="mt-3 rounded-2xl bg-white/10 p-4 text-center"><p className="text-sm font-black text-white/80">Belum ada yang teratas hari ini.</p></div>
            )}
            <button type="button" onClick={reloadScores} disabled={scoresLoading} className="mt-3 h-10 w-full rounded-full bg-white/15 text-sm font-black text-white disabled:opacity-50">MUAT ULANG SKOR</button>
            {scoresError && <p className="mt-3 text-sm font-bold text-[#FFCC00]">{scoresError}</p>}
            {scoresOffline && <p className="mt-2 rounded-xl bg-white/10 px-3 py-2 text-sm font-bold text-white">Skor di perangkat ini (offline)</p>}
            {scoresLoading ? <p className="mt-4 text-center text-sm font-bold text-white/70">Memuat skor…</p> : filteredScores.length === 0 ? (<p className="mt-4 rounded-2xl bg-white/10 p-4 text-center font-black">Belum ada skor di tanggal ini.</p>) : (
              <div className="mt-4 overflow-hidden rounded-2xl bg-white text-black">
                <div className="grid grid-cols-[0.9fr_1fr_0.9fr_1fr_0.6fr_0.9fr] gap-1 bg-black px-2 py-2 text-[10px] font-black text-[#FFCC00]"><span>Tanggal</span><span>Nama</span><span>Outlet</span><span>Game</span><span className="text-right">Skor</span><span className="text-right">Keterangan</span></div>
                {filteredScores.map((s) => { const isMarathon = s.game === 'Final Tes Marathon'; const lulus = !isMarathon && s.score >= s.total - 2; return (<div key={s.id} className="grid grid-cols-[0.9fr_1fr_0.9fr_1fr_0.6fr_0.9fr] items-center gap-1 border-t border-black/10 px-2 py-2.5 text-xs font-bold"><span>{s.date || '-'}</span><span>{s.name}</span><span>{s.outlet || '-'}</span><span>{s.game}</span><span className="text-right font-black">{isMarathon && s.benar != null ? `${s.poin ?? s.score} Poin` : `${s.score} / ${s.total}`}</span><span className={`text-right font-black ${isMarathon ? 'text-black/40' : lulus ? 'text-[#1FA84F]' : 'text-[#D33A2C]'}`}>{isMarathon ? '-' : lulus ? 'LULUS ✅' : 'BELUM LULUS ❌'}</span></div>); })}
              </div>
            )}
            <div className="mt-4 rounded-2xl bg-white/10 p-4"><h3 className="font-black text-[#FFCC00]">Skor kamu • {playerOutlet} — {scoreDate}</h3>{myScores.length === 0 ? <p className="mt-2 text-sm font-bold text-white/80">Belum ada skor kamu di tanggal ini.</p> : (<ul className="mt-2 grid gap-1 text-sm font-bold">{myScores.map((s) => <li key={s.id}>{s.game === 'Final Tes Marathon' && s.benar != null ? `${s.game}: Benar ${s.benar} • Salah ${s.salah ?? 0} • Poin ${s.poin ?? s.score} • Dijawab ${s.dijawab ?? s.total}` : `${s.game}: ${s.score} / ${s.total}`}</li>)}</ul>)}</div>
            <p className="mt-3 text-center text-xs font-bold text-white/60">Skor tersimpan di papan skor ini.</p>
            <button type="button" onClick={() => setShowScores(false)} className="mt-4 h-12 w-full rounded-full bg-[#FFCC00] font-black text-black">KEMBALI</button>
          </div>
        </div></div></div>
      )}

      {!quiz && game && !(game === 'marathon' && marathon) && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-3 pb-5 pt-4" role="dialog" aria-modal="true"><div className="flex min-h-full items-center justify-center"><div className="w-full max-w-[390px] overflow-hidden rounded-[24px] bg-[#111111] text-white"><div className="flex items-center justify-between bg-[#FFCC00] px-4 py-3 text-black"><h2 className="text-xl font-black">{gameCopy[game].title}</h2><button type="button" onClick={() => setGame(null)} className="grid h-9 w-9 place-items-center rounded-full bg-black text-[#FFCC00]"><X size={18} /></button></div><div className="p-4"><p className="text-sm font-bold text-white/90">{gameCopy[game].text}</p><p className="mt-3 rounded-xl bg-white/10 p-3 text-center text-sm font-black text-[#FFCC00]">Kamu lagi di {stage.label} — {stage.subtitle}</p>{game === 'marathon' && (<div className="mt-4 rounded-2xl bg-white/10 p-3 text-left"><p className="text-sm font-black text-[#FFCC00]">Pilih nama kamu</p><select value={crewPick} onChange={(e) => { setCrewPick(e.target.value); setReadyTick(false); }} className="mt-2 h-12 w-full rounded-full bg-white px-4 font-black text-black"><option value="">-- Tick nama kamu --</option>{crewGroups.map((g) => (<optgroup key={g.gerai} label={g.gerai}>{g.nama.map((n) => (<option key={n} value={n + '|' + g.gerai}>{n} - {g.gerai}</option>))}</optgroup>))}</select>{crewPick && (stageId === 2 || stageId === 3) && (<div className="mt-3 rounded-xl bg-black/40 p-3 text-sm font-black text-white"><p>Tebak Kode: {lulusKode ? 'LULUS ✅' : 'BELUM LULUS ❌'}</p><p className="mt-1">Tebak Gambar: {lulusGambar ? 'LULUS ✅' : 'BELUM LULUS ❌'}</p><p className="mt-1">{stageId === 3 ? 'Tebak Pasangan: ' + (lulusPasangan ? 'LULUS ✅' : 'BELUM LULUS ❌') : 'Tebak Fungsi: ' + (lulusFungsi ? 'LULUS ✅' : 'BELUM LULUS ❌')}</p>{!canFinal && (<p className="mt-2 text-[#FFCC00]">🔒 Final Tes terkunci. Lulusin dulu tes yang belum, minimal {stageId === 3 ? '26 dari 28' : '25 dari 27'}.</p>)}</div>)}<p className="mt-3 text-xs font-bold text-white/80">Final Tes hanya 1x per Sabtu. Keluar di tengah tetap dihitung. Skor pertama yang resmi.</p><label className="mt-3 flex items-center gap-2 text-sm font-black text-white"><input type="checkbox" checked={readyTick} onChange={(e) => setReadyTick(e.target.checked)} className="h-5 w-5" />Saya siap, mulai sekarang</label>{!isFinalOpen && <p className="mt-3 rounded-xl bg-black/40 p-3 text-center text-sm font-black text-[#FFCC00]">🔒 Final Tes dibuka Sabtu 13.00-15.00 WIB</p>}{!masterAccess && (hpSudahMain || namaSudahMain) && <p className="mt-3 rounded-xl bg-black/40 p-3 text-center text-sm font-black text-[#FFCC00]">Kamu sudah ikut Final Tes minggu ini. Terkunci sampai Sabtu depan.</p>}</div>)}<button onClick={() => { if (game === 'marathon') startMarathon(); else startQuiz(game); }} className="mt-4 h-12 w-full rounded-full bg-[#FFCC00] font-black text-black">MULAI MAIN</button><button onClick={() => setGame(null)} className="mt-2 h-11 w-full rounded-full bg-white/15 font-black text-white">TUTUP</button></div></div></div></div>
      )}
    </div>
  );
}
