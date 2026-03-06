import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getEspeces } from "../services/api";
import BirdCard from "../components/BirdCard";

export default function Catalog() {
  const [params, setParams] = useSearchParams();

  const q = (params.get("q") || "").trim();
  const page = Math.max(1, Number(params.get("page") || "1"));
  const limit = 12;

  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    let cancelled = false;

    const especesParams = {
      page,
      limit,
      sort: "nom_commun",
      dir: "asc",
    };

    if (q) especesParams.q = q;

    getEspeces(especesParams)
      .then((res) => {
        if (cancelled) return;
        setData(res);
        setErr("");
      })
      .catch((e) => {
        if (cancelled) return;
        setErr(e.message || "Erreur chargement espèces");
      });

    return () => {
      cancelled = true;
    };
  }, [q, page]);

  function goPage(p) {
    const next = new URLSearchParams(params);

    if (q) next.set("q", q);
    else next.delete("q");

    next.set("page", String(p));
    setParams(next);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const total = data?.total ?? 0;
  const pages = data?.pages ?? Math.max(1, Math.ceil(total / limit));

  return (
    <div className="container main">
      <h1>Catalogue</h1>

      {q && (
        <p className="muted">
          Résultats pour : <b>{q}</b>
        </p>
      )}

      {err && <p style={{ color: "crimson" }}>{err}</p>}
      {!data && !err && <p>Chargement...</p>}

      {data && (
        <>
          <div className="grid">
            {data.items.map((b) => (
              <BirdCard key={b.id_espece} bird={b} />
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination" style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <button className="btn outline" disabled={page <= 1} onClick={() => goPage(page - 1)}>
              ← Précédent
            </button>

            <div className="muted">
              Page <b>{page}</b> / <b>{pages}</b> — {total} résultat{total > 1 ? "s" : ""}
            </div>

            <button className="btn outline" disabled={page >= pages} onClick={() => goPage(page + 1)}>
              Suivant →
            </button>
          </div>
        </>
      )}
    </div>
  );
}