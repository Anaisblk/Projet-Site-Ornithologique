import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getEspece, deleteEspece } from "../services/api";
import "./EspeceDetails.css";

function rangeTxt(min, max, unit) {
  if (min == null && max == null) return "—";
  if (min != null && max != null) return `${min}–${max} ${unit}`;
  if (min != null) return `≥ ${min} ${unit}`;
  return `≤ ${max} ${unit}`;
}

export default function EspeceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [bird, setBird] = useState(null);
  const [err, setErr] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    getEspece(id)
      .then((res) => {
        if (cancelled) return;
        setBird(res);
        setErr("");
      })
      .catch((e) => {
        if (cancelled) return;
        setErr(e.message || "Espèce introuvable");
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <div className="container main">
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <button className="btn outline" type="button" onClick={() => navigate(-1)}>
          ← Retour
        </button>

        <button className="btn" type="button" onClick={() => navigate(`/especes/${id}/edit`)}>
          Modifier
        </button>

        <button
          className="btn danger"
          type="button"
          disabled={deleting}
          onClick={async () => {
            const ok = window.confirm("Supprimer cette espèce ? Cette action est irréversible.");
            if (!ok) return;

            try {
              setDeleting(true);
              await deleteEspece(id);
              navigate("/", { replace: true });
            } catch (e) {
              alert(e.message || "Erreur suppression");
            } finally {
              setDeleting(false);
            }
          }}
        >
          {deleting ? "Suppression..." : "Supprimer"}
        </button>

        <Link className="btn outline" to="/table">
          Voir le tableau
        </Link>
      </div>

      {err && <p style={{ color: "crimson" }}>{err}</p>}
      {!bird && !err && <p>Chargement...</p>}

      {bird && (
        <>
          <h1 style={{ marginBottom: 6 }}>{bird.nom_commun}</h1>
          <p className="muted" style={{ marginTop: 0 }}>
            <em>{bird.nom_scientifique}</em>
          </p>

          {/* Image */}
          <img
            src={bird.image_principale || "/no-bird.jpg"}
            alt={bird.nom_commun}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/no-bird.jpg";
            }}
            style={{
              width: "100%",
              maxWidth: 950,
              borderRadius: 16,
              display: "block",
              marginTop: 12,
            }}
          />

          {/* Infos principales */}
          <div
            style={{
              marginTop: 16,
              padding: 14,
              border: "1px solid rgba(0,0,0,0.08)",
              borderRadius: 14,
              background: "white",
              maxWidth: 950,
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: 10 }}>Caractéristiques</h3>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
              <div>
                <div className="muted">Taille</div>
                <div>{rangeTxt(bird.taille_min, bird.taille_max, "cm")}</div>
              </div>

              <div>
                <div className="muted">Poids</div>
                <div>{rangeTxt(bird.poids_min, bird.poids_max, "g")}</div>
              </div>

              <div>
                <div className="muted">Envergure</div>
                <div>{rangeTxt(bird.envergure_min, bird.envergure_max, "cm")}</div>
              </div>

              <div>
                <div className="muted">Longévité</div>
                <div>{bird.longevite != null ? `${bird.longevite} ans` : "—"}</div>
              </div>

              <div>
                <div className="muted">Population (individus)</div>
                <div>{bird.nombre_individus != null ? bird.nombre_individus : "—"}</div>
              </div>

              <div>
                <div className="muted">Présence</div>
                <div>
                  {bird.presence && bird.presence.length > 0
                    ? Object.entries(
                        bird.presence.reduce((acc, p) => {
                          const continent = p.continent?.nom_continent || "Autre";
                        
                          if (!acc[continent]) acc[continent] = [];
                          acc[continent].push(p.nom_pays);
                        
                          return acc;
                        }, {})
                      ).map(([continent, pays]) => (
                        <div key={continent}>
                          {continent} : {pays.join(", ")}
                        </div>
                      ))
                    : "—"}
                </div>
              </div>

              {/* Taxonomie si il existe */}
              <div>
                <div className="muted">Taxonomie</div>
                <div>
                  {bird.taxonomie
                    ? `${bird.taxonomie.ordre} / ${bird.taxonomie.famille} / ${bird.taxonomie.genre}`
                    : (bird.id_taxonomie != null ? `id_taxonomie = ${bird.id_taxonomie}` : "—")}
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div style={{ maxWidth: 950 }}>
            <h3 style={{ marginTop: 18, marginBottom: 8 }}>Description</h3>
            <p style={{ marginTop: 0 }}>
              {bird.description || "Pas de description disponible."}
            </p>
          </div>
        </>
      )}
    </div>
  );
}