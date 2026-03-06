import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createTaxonomy } from "../services/api";
import "./AddSpecies.css";

const initial = { ordre: "", famille: "", genre: "" };

export default function AddTaxonomy() {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const [okMsg, setOkMsg] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/especes/add";
  const draft = location.state?.draft || null;

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setErrMsg("");
    setOkMsg("");

    const ordre = form.ordre.trim();
    const famille = form.famille.trim();
    const genre = form.genre.trim();

    if (!ordre || !famille || !genre) {
      return setErrMsg("Ordre, famille et genre sont obligatoires.");
    }

    setLoading(true);
    try {
      const created = await createTaxonomy({ ordre, famille, genre });
      setOkMsg(`Taxonomie ajoutée (id=${created.id_taxonomie})`);

      navigate(from, {
        replace: true,
        state: {
          draft,
          selectedTaxoId: created.id_taxonomie,
        },
      });
    } catch (err) {
      setErrMsg(err.message || "Erreur lors de l'ajout.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container main">
      <h1>Ajouter une taxonomie</h1>
      <p className="muted">Crée une taxonomie (ordre → famille → genre).</p>

      <form className="formCard" onSubmit={onSubmit}>
        <div className="formGrid">
          <div className="field">
            <label>Ordre *</label>
            <input name="ordre" value={form.ordre} onChange={onChange} required />
          </div>

          <div className="field">
            <label>Famille *</label>
            <input name="famille" value={form.famille} onChange={onChange} required />
          </div>

          <div className="field">
            <label>Genre *</label>
            <input name="genre" value={form.genre} onChange={onChange} required />
          </div>
        </div>

        <div className="formActions">
          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Enregistrement..." : "Ajouter la taxonomie"}
          </button>

          <button
            className="btn outline"
            type="button"
            onClick={() => navigate(from, { state: { draft } })}
            disabled={loading}
          >
            Retour
          </button>
        </div>

        {okMsg && <p className="msg ok">{okMsg}</p>}
        {errMsg && <p className="msg err">{errMsg}</p>}
      </form>
    </div>
  );
}