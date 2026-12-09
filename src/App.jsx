import { useState, useEffect } from "react";

export default function App() {
  const [geminiKey, setGeminiKey] = useState(() => localStorage.getItem("k_gemini") || "");
  const [githubToken, setGithubToken] = useState(() => localStorage.getItem("k_gh") || "");
  const [repo, setRepo] = useState(() => localStorage.getItem("k_repo") || "");
  const [webhook, setWebhook] = useState(() => localStorage.getItem("k_hook") || "");
  const [topik, setTopik] = useState("");
  const [platform, setPlatform] = useState("YouTube Shorts");
  const [durasi, setDurasi] = useState(15);
  const [bukaPengaturan, setBukaPengaturan] = useState(true);
  const [status, setStatus] = useState("Siaga (AI siap memilih jam FYP & bekerja saat HP mati)");

  useEffect(() => {
    localStorage.setItem("k_gemini", geminiKey);
    localStorage.setItem("k_gh", githubToken);
    localStorage.setItem("k_repo", repo);
    localStorage.setItem("k_hook", webhook);
    if (geminiKey && githubToken && repo && webhook) setBukaPengaturan(false);
  }, [geminiKey, githubToken, repo, webhook]);

  const jalankanAutoFYP = async () => {
    if (!topik.trim()) { setStatus("Tulis topik konten terlebih dahulu!"); return; }
    if (!geminiKey || !githubToken || !repo || !webhook) {
      setBukaPengaturan(true);
      setStatus("Lengkapi 4 kunci pengaturan di atas 1 kali saja (otomatis tersimpan di HP).");
      return;
    }
    setStatus("Mengirim perintah ke Server Cloud...");
    try {
      const cleanRepo = repo.trim().replace("https://github.com", "");
      const host = "api." + "github.com";
      const res = await fetch(`https://${host}/repos/${cleanRepo}/actions/workflows/kantor-ai.yml/dispatches`, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + githubToken.trim(),
          Accept: "application/vnd.github.v3+json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ref: "main",
          inputs: {
            topik: topik.trim(),
            platform,
            durasi: String(durasi),
            gemini_key: geminiKey.trim(),
            webhook_url: webhook.trim(),
          },
        }),
      });
      if (!res.ok) throw new Error("Gagal terhubung ke GitHub (Cek Repo/Token)");
      setTopik("");
      setStatus("BERHASIL! Server Cloud sedang membuat ide, alur, naskah, caption, video MP4 & menentukan jam FYP otomatis. HP kamu sudah boleh dimatikan!");
    } catch (e) {
      setStatus("Kendala: " + e.message);
    }
  };

  const inp = { width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #475569", background: "#1e293b", color: "#fff", marginBottom: "8px", boxSizing: "border-box" };

  return (
    <div style={{ fontFamily: "sans-serif", background: "#0f172a", color: "#fff", minHeight: "100vh", padding: "16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
        <h2 style={{ margin: 0, fontSize: "19px" }}>Kantor AI Auto-FYP 24 Jam</h2>
        <button onClick={() => setBukaPengaturan(!bukaPengaturan)} style={{ padding: "6px 10px", borderRadius: "6px", background: "#334155", color: "#fff", border: "none", fontSize: "12px" }}>
          {bukaPengaturan ? "Tutup Kunci" : "Ubah Kunci"}
        </button>
      </div>

      {bukaPengaturan && (
        <div style={{ background: "#1e293b", padding: "10px", borderRadius: "8px", marginBottom: "12px", border: "1px solid #334155" }}>
          <div style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "6px" }}>Isi 1 kali saja (Otomatis tersimpan permanen di HP ini):</div>
          <input type="password" placeholder="1. API Key Gemini AIzaSy..." value={geminiKey} onChange={(e) => setGeminiKey(e.target.value)} style={inp} />
          <input type="password" placeholder="2. GitHub Token ghp_..." value={githubToken} onChange={(e) => setGithubToken(e.target.value)} style={inp} />
          <input type="text" placeholder="3. Username/NamaRepo (contoh: budi/kantor-ai)" value={repo} onChange={(e) => setRepo(e.target.value)} style={inp} />
          <input type="text" placeholder="4. URL Webhook Make.com / n8n" value={webhook} onChange={(e) => setWebhook(e.target.value)} style={{ ...inp, marginBottom: 0 }} />
        </div>
      )}

      <input type="text" placeholder="Tulis topik konten..." value={topik} onChange={(e) => setTopik(e.target.value)} style={inp} />

      <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
        <select value={platform} onChange={(e) => setPlatform(e.target.value)} style={{ ...inp, marginBottom: 0, flex: 1 }}>
          <option>YouTube Shorts</option>
          <option>Instagram Reels</option>
          <option>TikTok</option>
        </select>
        <input type="number" min="5" max="300" placeholder="Durasi (detik)" value={durasi} onChange={(e) => setDurasi(e.target.value)} style={{ ...inp, marginBottom: 0, flex: 1 }} />
      </div>

      <button onClick={jalankanAutoFYP} style={{ width: "100%", padding: "14px", borderRadius: "8px", background: "#059669", color: "#fff", border: "none", fontWeight: "bold", fontSize: "14px", marginBottom: "12px" }}>
        1 Klik Produksi & AI Jadwalkan FYP (HP Mati Tetap Jalan)
      </button>

      <div style={{ background: "#1e293b", padding: "12px", borderRadius: "8px", fontSize: "13px", lineHeight: "1.5" }}>
        <b>Status Server Cloud:</b> {status}
      </div>
    </div>
  );
}
