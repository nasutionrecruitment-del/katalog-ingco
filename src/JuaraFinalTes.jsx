// Simpan di: src/JuaraFinalTes.jsx
// HANYA Final Tes Marathon yang masuk sini
import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import fotoJuara1 from "./foto_juara_1.jpg";
import fotoJuara2 from "./foto_juara_2.jpg";
import fotoJuara3 from "./foto_juara_3.jpg";

const FOTO_TRIAL = [fotoJuara1, fotoJuara2, fotoJuara3];
const LABEL_JUARA = ["JUARA 1", "JUARA 2", "JUARA 3"];
const WARNA_BADGE = ["#FFC107", "#CFD8DC", "#FF8A65"];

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
        if (!terbaikPerOrang[key] || row.skor > terbaikPerOrang[key].skor) terbaikPerOrang[key] = row;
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
  const urutanPodium = [juara[1], juara[0], juara[2]];
  const nomorPodium = [1, 0, 2];
  const tinggiPodium = [70, 100, 55];

  return (
    <div style={{ background:"#000", border:"2px solid #FFC107", borderRadius:16, padding:16, margin:"12px 0", textAlign:"center" }}>
      <h3 style={{ color:"#FFC107", margin:"0 0 12px", fontSize:22, fontWeight:900 }}>🏆 JUARA BERTAHAN</h3>
      {juara.length===0 ? (
        <p style={{color:"#fff"}}>Belum ada yang ngerjain Final Tes Marathon minggu ini.</p>
      ) : (<>
        <img src={FOTO_TRIAL[0]} alt="Juara 1" style={{width:110,height:110,borderRadius:"50%",objectFit:"cover",border:"4px solid #FFC107"}} />
        <div style={{color:"#fff",fontWeight:900,fontSize:18,textTransform:"uppercase",marginTop:8}}>{juara[0].nama} - {juara[0].outlet}</div>
        <div style={{color:"#FFC107",fontWeight:800}}>{juara[0].skor} Poin • JUARA 1</div>

        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"center",gap:10,marginTop:20}}>
          {urutanPodium.map((j,idx)=>{
            const nomor=nomorPodium[idx];
            if(!j) return <div key={idx} style={{flex:1}} />;
            return (
              <div key={idx} style={{flex:1}}>
                <img src={FOTO_TRIAL[nomor]} alt={LABEL_JUARA[nomor]} style={{width:nomor===0?84:64,height:nomor===0?84:64,borderRadius:"50%",objectFit:"cover",border:`3px solid ${WARNA_BADGE[nomor]}`}} />
                <div style={{color:"#fff",fontWeight:700,fontSize:12,textTransform:"uppercase",margin:"6px 0"}}>{j.nama}<br/>{j.skor} Poin</div>
                <div style={{background:WARNA_BADGE[nomor],height:tinggiPodium[idx],borderRadius:"10px 10px 0 0",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:28,color:"#000"}}>{nomor+1}</div>
              </div>
            );
          })}
        </div>
      </>)}
    </div>
  );
}
