// Simpan di: src/JuaraFinalTes.jsx
// HANYA Final Tes Marathon yang masuk sini
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

const LABEL_JUARA = ["JUARA 1", "JUARA 2", "JUARA 3"];
const WARNA_BADGE = ["#FFC107", "#CFD8DC", "#FF8A65"];
const WARNA_MEDALI = ["#FFC107", "#CFD8DC", "#CD7F32"];

function Medali({ nomor }) {
  const warna = WARNA_MEDALI[nomor];
  return (
    <div style={{ width: 44, flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 2, marginBottom: -6 }}>
        <div style={{ width: 8, height: 14, background: warna, transform: "rotate(25deg)", borderRadius: 2 }} />
        <div style={{ width: 8, height: 14, background: warna, transform: "rotate(-25deg)", borderRadius: 2 }} />
      </div>
      <div style={{
        width: 34, height: 34, borderRadius: "50%",
        background: warna, color: "#000",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontWeight: 900, fontSize: 16,
        border: "2px solid #fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.5)"
      }}>
        {nomor + 1}
      </div>
    </div>
  );
}

export default function JuaraFinalTes() {
  const [juara, setJuara] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("skor")
        .select("nama, outlet, skor, total, created_at")
        .eq("game", "Final Tes Marathon")
        .order("skor", { ascending: false })
        .order("created_at", { ascending: true })
        .limit(100);

      if (error) { setLoading(false); return; }

      const terbaikPerOrang = {};
      for (const row of data || []) {
        const key = `${row.nama?.toLowerCase().trim()}|${row.outlet?.toLowerCase().trim()}`;
        if (!terbaikPerOrang[key] || row.skor > terbaikPerOrang[key].skor) {
          terbaikPerOrang[key] = row;
        }
      }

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
      <h3 style={{ color: "#FFC107", margin: "0 0 8px", fontSize: 20, fontWeight: 900, letterSpacing: 0.5 }}>
        JUARA MINGGU INI - FINAL TES
      </h3>

      {juara.length === 0 ? (
        <p style={{ color: "#fff", margin: 0 }}>Belum ada yang ngerjain Final Tes Marathon minggu ini.</p>
      ) : (
        juara.map((j, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < juara.length - 1 ? "1px solid #222" : "none" }}>
            <Medali nomor={i} />
            <div style={{ flex: 1, color: "#fff", fontWeight: 700, fontSize: 15, textTransform: "uppercase", lineHeight: 1.3 }}>
              {j.nama} - {j.outlet} - {j.skor}/{j.total ?? j.skor}
            </div>
            <span style={{ background: WARNA_BADGE[i], color: "#000", fontWeight: 800, fontSize: 12, padding: "6px 10px", borderRadius: 20, whiteSpace: "nowrap" }}>
              {LABEL_JUARA[i]}
            </span>
          </div>
        ))
      )}
    </div>
  );
}
