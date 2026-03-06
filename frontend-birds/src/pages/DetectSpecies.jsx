import { useState } from "react";
import { detectBird } from "../services/api";
export default function DetectSpecies() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState(null);
  const [err, setErr] = useState("");

  async function onDetect() {
    if (!file) return;

    setLoading(true);
    setErr("");
    setRes(null);

    try {
      const fd = new FormData();
      fd.append("image", file);

      const data = await detectBird(file);
      setRes(data);
    } catch (e) {
      setErr(e.message || "Erreur IA");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container main">
      <h1>Reconnaissance d’espèce (IA)</h1>

      <div className="formCard">
        <div className="field">
          <label>Image d’oiseau</label>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </div>

        <div className="formActions">
          <button className="btn" type="button" disabled={!file || loading} onClick={onDetect}>
            {loading ? "Analyse..." : "Lancer la reconnaissance"}
          </button>
        </div>

        {err && <p className="msg err">{err}</p>}

        {res && (
          <div style={{ marginTop: 12 }}>
            <h3 style={{ marginTop: 0 }}>Résultat</h3>
            <div><strong>Espèce :</strong> {res.label}</div>
            <div><strong>Confiance :</strong> {(res.score * 100).toFixed(2)}%</div>

            <h4>Top 5</h4>
            <ul>
              {res.top5?.map((p) => (
                <li key={p.label}>
                  {p.label} — {(p.score * 100).toFixed(2)}%
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}