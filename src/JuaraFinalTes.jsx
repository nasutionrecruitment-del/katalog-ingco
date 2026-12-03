// Simpan di: src/JuaraFinalTes.jsx
// Kotak JUARA MINGGU INI - FINAL TES
// HANYA yang ngerjain Final Tes Marathon yang masuk sini.
// Skor Tebak Kode / Tebak Gambar / Tebak Fungsi TIDAK masuk sini.
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

const MEDALI = ["🥇", "🥈", "🥉"];
const LABEL_JUARA = ["JUARA 1", "JUARA 2", "JUARA 3"];
const WARNA_JUARA = ["#FFC107", "#CFD8DC", "#FF8A65"]; // emas, perak, perunggu

export default function JuaraFinalTes() {
  const [juara, setJuara] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      // 1. Ambil HANYA Final Tes Marathon
      const { data, error } = await supabase
        .from("skor")
        .select("nama, outlet, skor, total, created_at")
        .eq("game", "Final Tes Marathon")
        .order("skor", { ascending: false })
        .order("created_at", { ascending: true })
        .limit(100);

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      // 2. Kalau 1 orang main berkali-kali, ambil skor TERBAIKNYA aja
      // Biar 1 nama gak ngisi Juara 1, 2, 3 sendirian
      const terbaikPerOrang = {};
      for (const row of data || []) {
        const key = `${row.nama?.toLowerCase().trim()}|${row.outlet?.toLowerCase().trim()}`;
        if (!terbaikPerOrang[key] || row.skor > terbaikPerOrang[key].skor) {
          terbaikPerOrang[key] = row;
        }
      }

      // 3. Urutkan lagi, ambil 3 besar
      const top3 = Object.values(terbaikPerOrang)
        .sort((a, b) => b.skor - a.skor || new Date(a.created_at) - new Date(b.created_at))
        .slice(0, 3);

      setJuara(top3);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return null;

  return (
    <div style={{ background: "#000", border: "2px solid #FFC107", borderRadius: 16, padding: 16, margin: "12px 0" }}>
      <h3 style={{ color: "#FFC107", margin: "0 0 12px", fontSize: 18, fontWeight: 900 }}>
        JUARA MINGGU INI - FINAL TES
      </h3>

      {juara.length === 0 ? (
        <p style={{ color: "#fff", margin: 0 }}>Belum ada yang ngerjain Final Tes Marathon minggu ini.</p>
      ) : (
        juara.map((j, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < juara.length - 1 ? "1px solid #333" : "none" }}>
            <span style={{ fontSize: 28, width: 36, textAlign: "center" }}>{MEDALI[i]}</span>
            <div style={{ flex: 1, color: "#fff", fontWeight: 700, textTransform: "uppercase" }}>
              {j.nama} - {j.outlet} - {j.skor}/{j.total ?? j.skor}
            </div>
            <span style={{ background: WARNA_JUARA[i], color: "#000", fontWeight: 800, fontSize: 12, padding: "5px 10px", borderRadius: 20 }}>
              {LABEL_JUARA[i]}
            </span>
          </div>
        ))
      )}

      <p style={{ color: "#999", fontSize: 11, margin: "10px 0 0" }}>
        * Hanya dihitung dari Final Tes Marathon. Game Tebak Kode / Gambar / Fungsi tidak masuk peringkat ini.
      </p>
    </div>
  );
}
