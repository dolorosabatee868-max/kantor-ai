import { useState } from "react";

export default function App() {
  const [geminiKey, setGeminiKey] = useState("");
  const [githubToken, setGithubToken] = useState("");
  const [repo, setRepo] = useState("");
  const [webhook, setWebhook] = useState("");
  const [topik, setTopik] = useState("");
  const [platform, setPlatform] = useState("YouTube Shorts");
  const [durasi, setDurasi] = useState(15);
  const [status, setStatus] = useState("Siaga (AI siap memilih jam FYP & bekerja 24 jam)");

  const jalankanAutoFYP = async () => {
    if (!topik || !geminiKey || !githubToken || !repo || !webhook) {
      setStatus("Isi semua kolom di atas terlebih dahulu!");
      return;
    }
    setStatus("Mengirim perintah ke Server Cloud...");
    try {
      const apiGithub = "https://github.com" + repo.trim() + "/actions/workflows/kantor-ai.yml/dispatches";
      const res = await fetch(apiGithub, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + githubToken.trim(),
          Accept: "application/vnd.github.v3+json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ref: "main",
          inputs: {
            topik,
            platform,
            durasi: String(durasi),
            gemini_key: geminiKey.trim(),
            webhook_url: webhook.trim(),
          },
        }),
      });
      if (!res.ok) throw new Error("Gagal terhubung ke GitHub Actions (Cek Repo/Token)");
      setStatus("BERHASIL! Server Cloud sedang membuat ide, alur, naskah, caption, video MP4 & menentukan jam FYP otomatis. HP kamu sudah boleh dimatikan!");
    } catch (e) {
      setStatus("Kendala: " + e.message);
    }
  };

  const inp = { width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #475569", background: "#1e293b", color: "#fff", marginBottom: "8px", boxSizing: "border-box" };

  return (
    <div style={{ fontFamily: "sans-serif", background: "#0f172a", color: "#fff", minHeight: "100vh", padding: "16px" }}>
      <h2 style={{ margin: "0 0 6px" }}>Kantor AI Auto-FYP (Cloud 24 Jam)</h2>
      <p style={{ margin: "0 0 12px", fontSize: "12px", color: "#94a3b8" }}>100% Gratis • Jadwal tayang diatur otomatis oleh AI • Tetap jalan saat HP mati</p>

      <input type="password" placeholder="1. API Key Gemini AIzaSy... (Gratis)" value={geminiKey} onChange={(e) => setGeminiKey(e.target.value)} style={inp} />
      <input type="password" placeholder="2. GitHub Token ghp_... (Gratis)" value={githubToken} onChange={(e) => setGithubToken(e.target.value)} style={inp} />
      <input type="text" placeholder="3. Username/NamaRepo (contoh: budi/kantor-ai)" value={repo} onChange={(e) => setRepo(e.target.value)} style={inp} />
      <input type="text" placeholder="4. URL Webhook Make.com / n8n (Gratis)" value={webhook} onChange={(e) => setWebhook(e.target.value)} style={inp} />
      <input type="text" placeholder="5. Tulis topik konten..." value={topik} onChange={(e) => setTopik(e.target.value)} style={inp} />

      <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
        <select value={platform} onChange={(e) => setPlatform(e.target.value)} style={{ ...inp, marginBottom: 0, flex: 1 }}>
          <option>YouTube Shorts</option>
          <option>Instagram Reels</option>
          <option>TikTok</option>
        </select>
        <input type="number" min="5" max="300" placeholder="Durasi (detik)" value={durasi} onChange={(e) => setDurasi(e.target.value)} style={{ ...inp, marginBottom: 0, flex: 1 }} />
      </div>

      <button onClick={jalankanAutoFYP} style={{ width: "100%", padding: "13px", borderRadius: "8px", background: "#059669", color: "#fff", border: "none", fontWeight: "bold", fontSize: "14px", marginBottom: "12px" }}>
        1 Klik Produksi & AI Jadwalkan FYP (HP Mati Tetap Jalan)
      </button>

      <div style={{ background: "#1e293b", padding: "12px", borderRadius: "8px", fontSize: "13px", lineHeight: "1.5" }}>
        <b>Status Server Cloud:</b> {status}
      </div>
    </div>
  );
}
