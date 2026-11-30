async function callRecords(action: string, args: Record<string, unknown>) {
  const SB_URL = 'https://bvwjbpmzhndrntsirefq.supabase.co';
  const SB_KEY = 'sb_publishable_Bj7O9Ef4ZVfcb18RIw9pWQ_fArBaInB';
  const H = { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', 'Prefer': 'return=representation' };
  try {
    if (action === 'records.list') {
      const r = await fetch(SB_URL + '/rest/v1/scores?select=*&order=created_at.desc&limit=100', { headers: H });
      if (!r.ok) { console.log('supabase list error', await r.text()); return { records: [] }; }
      const d = await r.json();
      return { records: d.map((x: any, i: number) => ({ id: String(x.id || i), value: { name: x.nama, outlet: x.outlet, date: x.tanggal, game: x.game, score: x.skor, total: 27, benar: x.benar, salah: x.salah, dijawab: x.dijawab, poin: x.poin } })) };
    }
    if (action === 'records.put' || action === 'records.create') {
      const v: any = (args as any).value || args;
      // Profil jangan masuk ke tabel scores, simpan lokal saja
      if ((args as any).collection === 'ingco_profile') return { ok: true, id: 'local', value: v };
      const payload: any = { nama: v.name, outlet: v.outlet, game: v.game, skor: v.score ?? v.total ?? v.poin ?? 0, tanggal: v.date, jam: new Date().toLocaleTimeString('id-ID') };
      // Coba simpan lengkap dulu, kalau kolom benar/salah belum ada, simpan versi minimal
      let r = await fetch(SB_URL + '/rest/v1/scores', { method: 'POST', headers: H, body: JSON.stringify({ ...payload, benar: v.benar, salah: v.salah, dijawab: v.dijawab, poin: v.poin }) });
      if (!r.ok) {
        console.log('supabase insert full gagal, coba minimal', await r.text());
        r = await fetch(SB_URL + '/rest/v1/scores', { method: 'POST', headers: H, body: JSON.stringify(payload) });
      }
      if (!r.ok) console.log('supabase insert error', await r.text());
      return { ok: r.ok };
    }
    if (action === 'records.delete') return { ok: true };
  } catch (e) { console.log('supabase error', e); }
  return { records: [] };
}
