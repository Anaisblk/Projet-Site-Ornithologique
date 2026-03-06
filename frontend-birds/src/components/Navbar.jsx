import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { searchEspeces } from "../services/api";

export default function Navbar() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState("");
  const tRef = useRef(null);

  useEffect(() => {
    const q = query.trim();

    if (tRef.current) clearTimeout(tRef.current);

    // si < 2 chars : on ne fetch pas, mais on NE fait pas setState ici
    if (q.length < 2) return;

    tRef.current = setTimeout(async () => {
      try {
        setErr("");
        const data = await searchEspeces(q);
        setSuggestions(data.items || []);
        setOpen(true);
      } catch (e) {
        setErr(e.message || "Erreur recherche");
        setSuggestions([]);
        setOpen(true);
      }
    }, 250);

    return () => {
      if (tRef.current) clearTimeout(tRef.current);
    };
  }, [query]);

  function goSearch(qOverride) {
    const s = (qOverride ?? query).trim();
    if (!s) return;
    setOpen(false);

    // Naviguer vers le catalogue avec query dans l'URL
    navigate(`/?q=${encodeURIComponent(s)}&page=1`);
  }

  return (
    <div className="container">
      <div className="navbar">
        <div style={{ fontWeight: 800, cursor: "pointer" }} onClick={() => navigate("/")}>
          🪶 World Birds
        </div>

        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => `btn outline ${isActive ? "activeBtn" : ""}`}>
            Catalogue
          </NavLink>

          <NavLink to="/table" className={({ isActive }) => `btn outline ${isActive ? "activeBtn" : ""}`}>
            Tableau
          </NavLink>

          <NavLink to="/especes/add" className={({ isActive }) => `btn ${isActive ? "activeBtn" : ""}`}>
            Ajouter une espèce
          </NavLink>

          <NavLink to="/taxonomies/add" className={({ isActive }) => `btn ${isActive ? "activeBtn" : ""}`}>
            Ajouter une taxonomie
          </NavLink>
          <NavLink to="/detect" className={({ isActive }) => `btn outline aiBtn ${isActive ? "activeBtn" : ""}`}>
            Détecter un oiseau (AI)
          </NavLink>
        </div>

        <div className="searchBox">
          <div className="search">
            <input
              value={query}
              onChange={(e) => {
                const v = e.target.value;
                setQuery(v);
                setErr("");

                const q = v.trim();
                if (q.length < 2) {
                  setSuggestions([]);
                  setOpen(false);
                }
              }}
              placeholder="Rechercher (espèce, genre, famille...)"
              onFocus={() => suggestions.length && setOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") goSearch();
                if (e.key === "Escape") setOpen(false);
              }}
            />
            <button className="btn outline" type="button" onClick={() => goSearch()}>
              Recherche
            </button>
          </div>
          {open && (err || suggestions.length > 0) && (
            <div className="suggestions">
              {err && <div className="suggestionItem muted">Erreur: {err}</div>}

              {!err &&
                suggestions.map((s) => (
                  <button
                    key={s.id_espece}
                    className="suggestionItem"
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      // clic suggestion => va à la page de l'espèce
                      navigate(`/especes/${s.id_espece}`);
                    }}
                  >
                    <div className="suggestTitle">{s.nom_commun}</div>
                    <div className="suggestSub muted">
                      <em>{s.nom_scientifique}</em>
                      {s.taxonomie ? ` — ${s.taxonomie.genre} / ${s.taxonomie.famille} / ${s.taxonomie.ordre}` : ""}
                    </div>
                  </button>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}