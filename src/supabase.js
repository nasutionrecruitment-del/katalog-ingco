// File sambungan Supabase untuk Katalog Ingco
// Cara pakai: upload file ini ke GitHub repo katalog-ingco, taro di folder src/ dengan nama supabase.js
// Terus di file App / game-nya, ganti cara simpan skor lama jadi pakai fungsi di bawah ini.

import { createClient } from '@supabase/supabase-js'

export const SUPABASE_URL = 'https://bvvjbpmzhndrntsirefq.supabase.co'
export const SUPABASE_KEY = 'sb_publishable_Bj7O9Ef4ZVfcb18RIw9pWQ_fArBaInB'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

// Simpan skor - panggil ini tiap selesai main game
export async function simpanSkor({ nama, outlet, game, skor }) {
  const tanggal = new Date().toLocaleDateString('id-ID')
  const { data, error } = await supabase
    .from('scores')
    .insert([{ nama, outlet, game, skor, tanggal }])
    .select()
  if (error) { console.error('Gagal simpan skor:', error); return null }
  return data
}

// Ambil semua skor untuk Papan Skor Terpusat
export async function ambilSemuaSkor() {
  const { data, error } = await supabase
    .from('scores')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(500)
  if (error) { console.error('Gagal ambil skor:', error); return [] }
  return data
}

// Ambil history 1 pemain
export async function ambilHistorySaya(nama, outlet) {
  const { data, error } = await supabase
    .from('scores')
    .select('*')
    .eq('nama', nama)
    .eq('outlet', outlet)
    .order('created_at', { ascending: false })
  if (error) { console.error('Gagal ambil history:', error); return [] }
  return data
}
