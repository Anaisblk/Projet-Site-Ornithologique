import { useEffect, useMemo, useState } from "react";
import { getEspeces } from "../services/api";

const PAGE_SIZE = 20;
const FETCH_LIMIT = 200;

function containsText(hay, needle) {
  const n = String(needle ?? "").trim().toLowerCase();
  if (!n) return true;
  const h = String(hay ?? "").toLowerCase();
  return h.includes(n);
}

function startsWithNumber(value, filter) {
  const f = String(filter ?? "").trim();
  if (!f) return true;

  // si le filtre n’est pas un nombre, on ignore (ne filtre pas)
  if (!/^\d+(\.\d+)?$/.test(f)) return true;

  const v = value === null || value === undefined ? "" : String(value);
  return v.startsWith(f);
}

function safeStr(v) {
  return v === null || v === undefined ? "" : String(v);
}

export default function TableSpecies() {
  // dataset complet
  const [allRows, setAllRows] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [fetchErr, setFetchErr] = useState("");

  // tri local
  const [sortKey, setSortKey] = useState("nom_commun");
  const [sortDir, setSortDir] = useState("asc");

  // filtres "contient" (inputs en header)
  const [fNom, setFNom] = useState("");
  const [fPop, setFPop] = useState("");
  const [fLon, setFLon] = useState("");
  const [fTMin, setFTMin] = useState("");
  const [fTMax, setFTMax] = useState("");
  const [fPMin, setFPMin] = useState("");
  const [fPMax, setFPMax] = useState("");

  // pagination front
  const [uiPage, setUiPage] = useState(1);

  // --------- 1) Charger TOUTES les espèces depuis l'API (pagination auto) ---------
  useEffect(() => {
    let cancelled = false;

    async function loadAll() {
      setFetching(true);
      setFetchErr("");
      setAllRows([]);
      setUiPage(1);

      try {
        let page = 1;
        let total = Infinity;
        const acc = [];

        // boucle jusqu'à récupérer tout "total"
        while (acc.length < total) {
          const res = await getEspeces({
            page,
            limit: FETCH_LIMIT,
            sort: "nom",
            dir: "asc",
          });

          if (cancelled) return;

          const items = Array.isArray(res.items) ? res.items : [];
          acc.push(...items);

          total = typeof res.total === "number" ? res.total : acc.length;
          if (items.length === 0) break;
          page += 1;

          // sécurité anti-boucle infinie
          if (page > 10000) break;
        }

        if (cancelled) return;
        setAllRows(acc);
      } catch (e) {
        if (cancelled) return;
        setFetchErr(e.message || "Erreur chargement des espèces");
      } finally {
        if (!cancelled) setFetching(false);
      }
    }

    loadAll();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setUiPage(1);
  }, [fNom, fPop, fLon, fTMin, fTMax, fPMin, fPMax]);

  // --------- 2) Filtrage local "contient" ---------
  const filteredRows = useMemo(() => {
    return allRows.filter((b) => {
      if (!containsText(b.nom_commun, fNom)) return false;

      if (!startsWithNumber(b.nombre_individus, fPop)) return false;
      if (!startsWithNumber(b.longevite, fLon)) return false;

      if (!startsWithNumber(b.taille_min, fTMin)) return false;
      if (!startsWithNumber(b.taille_max, fTMax)) return false;

      if (!startsWithNumber(b.poids_min, fPMin)) return false;
      if (!startsWithNumber(b.poids_max, fPMax)) return false;

      return true;
    });
  }, [allRows, fNom, fPop, fLon, fTMin, fTMax, fPMin, fPMax]);

  // --------- 3) Tri local ---------
  const sortedRows = useMemo(() => {
    const copy = [...filteredRows];

    const getVal = (b) => {
      const v = b?.[sortKey];
      // tri "smart": chiffres si possible, sinon string
      const n = Number(v);
      if (v !== null && v !== undefined && String(v).trim() !== "" && Number.isFinite(n)) return n;
      return safeStr(v).toLowerCase();
    };

    copy.sort((a, b) => {
      const va = getVal(a);
      const vb = getVal(b);

      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return copy;
  }, [filteredRows, sortKey, sortDir]);

  // --------- 4) Pagination front sur résultats filtrés/triés ---------
  const totalFiltered = sortedRows.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / PAGE_SIZE));
  const pageSafe = Math.min(uiPage, totalPages);

  const pageRows = useMemo(() => {
    const start = (pageSafe - 1) * PAGE_SIZE;
    return sortedRows.slice(start, start + PAGE_SIZE);
  }, [sortedRows, pageSafe]);

  function toggleSort(nextKey) {
    if (sortKey === nextKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(nextKey);
      setSortDir("asc");
    }
  }

  function indicator(key) {
    if (sortKey !== key) return "";
    return sortDir === "asc" ? " ▲" : " ▼";
  }

  return (
    <div className="container main">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
        <h1 style={{ marginBottom: 0 }}>Tableau des espèces</h1>

        <div className="muted">
          {fetching
            ? "Chargement de toute la base…"
            : `${totalFiltered} résultat${totalFiltered > 1 ? "s" : ""} (sur ${allRows.length})`}
        </div>
      </div>

      {fetchErr && <p style={{ color: "crimson" }}>{fetchErr}</p>}

      <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button
          className="btn outline"
          type="button"
          onClick={() => {
            setFNom("");
            setFPop("");
            setFLon("");
            setFTMin(""); setFTMax("");
            setFPMin(""); setFPMax("");
          }}
          disabled={fetching}
        >
          Réinitialiser filtres
        </button>

        <button
          className="btn outline"
          type="button"
          onClick={() => {
            setSortKey("nom_commun");
            setSortDir("asc");
          }}
          disabled={fetching}
        >
          Réinitialiser tri
        </button>
      </div>

      <div className="tableWrap" style={{ marginTop: 12 }}>
        <table className="table">
          <thead>
            {/* Row 1: headers clickable */}
            <tr>
              <th
                role="button"
                tabIndex={0}
                onClick={() => toggleSort("nom_commun")}
                onKeyDown={(e) => e.key === "Enter" && toggleSort("nom_commun")}
                style={{ cursor: "pointer", userSelect: "none" }}
                title="Trier"
              >
                Espèce{indicator("nom_commun")}
              </th>

              <th
                role="button"
                tabIndex={0}
                onClick={() => toggleSort("nombre_individus")}
                onKeyDown={(e) => e.key === "Enter" && toggleSort("nombre_individus")}
                style={{ cursor: "pointer", userSelect: "none", whiteSpace: "nowrap" }}
                title="Trier"
              >
                Individus{indicator("nombre_individus")}
              </th>

              <th
                role="button"
                tabIndex={0}
                onClick={() => toggleSort("longevite")}
                onKeyDown={(e) => e.key === "Enter" && toggleSort("longevite")}
                style={{ cursor: "pointer", userSelect: "none" }}
                title="Trier"
              >
                Longévité{indicator("longevite")}
              </th>

              <th role="button" tabIndex={0} onClick={() => toggleSort("taille_min")} onKeyDown={(e) => e.key === "Enter" && toggleSort("taille_min")} style={{ cursor: "pointer", userSelect: "none" }}>
                Taille min{indicator("taille_min")}
              </th>

              <th role="button" tabIndex={0} onClick={() => toggleSort("taille_max")} onKeyDown={(e) => e.key === "Enter" && toggleSort("taille_max")} style={{ cursor: "pointer", userSelect: "none" }}>
                Taille max{indicator("taille_max")}
              </th>

              <th role="button" tabIndex={0} onClick={() => toggleSort("poids_min")} onKeyDown={(e) => e.key === "Enter" && toggleSort("poids_min")} style={{ cursor: "pointer", userSelect: "none" }}>
                Poids min{indicator("poids_min")}
              </th>

              <th role="button" tabIndex={0} onClick={() => toggleSort("poids_max")} onKeyDown={(e) => e.key === "Enter" && toggleSort("poids_max")} style={{ cursor: "pointer", userSelect: "none" }}>
                Poids max{indicator("poids_max")}
              </th>
            </tr>

            {/* Row 2: filter inputs */}
            <tr>
              <th>
                <input
                  value={fNom}
                  onChange={(e) => setFNom(e.target.value)}
                  placeholder="(ex: aigle)"
                  style={{ width: "100%" }}
                  disabled={fetching}
                />
              </th>

              <th>
                <input
                  value={fPop}
                  onChange={(e) => setFPop(e.target.value)}
                  style={{ width: "100%" }}
                  disabled={fetching}
                />
              </th>

              <th>
                <input
                  value={fLon}
                  onChange={(e) => setFLon(e.target.value)}
                  style={{ width: "100%" }}
                  disabled={fetching}
                />
              </th>

              <th>
                <input
                  value={fTMin}
                  onChange={(e) => setFTMin(e.target.value)}
                  style={{ width: "100%" }}
                  disabled={fetching}
                />
              </th>

              <th>
                <input
                  value={fTMax}
                  onChange={(e) => setFTMax(e.target.value)}
                  style={{ width: "100%" }}
                  disabled={fetching}
                />
              </th>

              <th>
                <input
                  value={fPMin}
                  onChange={(e) => setFPMin(e.target.value)}
                  style={{ width: "100%" }}
                  disabled={fetching}
                />
              </th>

              <th>
                <input
                  value={fPMax}
                  onChange={(e) => setFPMax(e.target.value)}
                  style={{ width: "100%" }}
                  disabled={fetching}
                />
              </th>
            </tr>
          </thead>

          <tbody>
            {fetching && (
              <tr>
                <td colSpan={7} className="muted" style={{ textAlign: "center", padding: 18 }}>
                  Chargement de toute la base…
                </td>
              </tr>
            )}

            {!fetching && pageRows.map((b) => (
              <tr key={b.id_espece}>
                <td>{b.nom_commun}</td>
                <td>{b.nombre_individus ?? "—"}</td>
                <td>{b.longevite ?? "—"}</td>
                <td>{b.taille_min ?? "—"}</td>
                <td>{b.taille_max ?? "—"}</td>
                <td>{b.poids_min ?? "—"}</td>
                <td>{b.poids_max ?? "—"}</td>
              </tr>
            ))}

            {!fetching && pageRows.length === 0 && (
              <tr>
                <td colSpan={7} className="muted" style={{ textAlign: "center", padding: 18 }}>
                  Aucun résultat
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination UI */}
      <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div className="muted">
          Page <b>{pageSafe}</b> / <b>{totalPages}</b>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn outline" disabled={pageSafe <= 1} onClick={() => setUiPage((p) => Math.max(1, p - 1))}>
            ← Précédent
          </button>
          <button className="btn outline" disabled={pageSafe >= totalPages} onClick={() => setUiPage((p) => Math.min(totalPages, p + 1))}>
            Suivant →
          </button>
        </div>
      </div>
    </div>
  );
}