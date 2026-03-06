import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createEspece, uploadImage, createImage, getTaxonomies, getPays, createPresenceBulk } from "../services/api";
import "./AddSpecies.css";

const initialForm = {
  nom_commun: "",
  nom_scientifique: "",
  id_taxonomie: "",

  taille_min: "",
  taille_max: "",
  poids_min: "",
  poids_max: "",
  envergure_min: "",
  envergure_max: "",

  longevite: "",
  nombre_individus: "",
  description: "",

  // image (URL ou upload)
  image_url: "",
  nom_auteur: "",
  prenom_auteur: "",
  site_source: "",
  presence_ids: [],
};

function toIntOrNull(v) {
  const s = String(v ?? "").trim();
  if (s === "") return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export default function AddSpecies() {
  /* CONSTANTS */
  const [form, setForm] = useState(initialForm);
  const [imageFile, setImageFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [okMsg, setOkMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  const [taxonomies, setTaxonomies] = useState([]);
  const [taxoLoading, setTaxoLoading] = useState(true);
  const [taxoErr, setTaxoErr] = useState("");

  const [pays, setPays] = useState([]);
  const [paysLoading, setPaysLoading] = useState(true);
  const [paysErr, setPaysErr] = useState("");

  const mountedRef = useRef(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  async function refreshPays() {
    if (!mountedRef.current) return;
    setPaysLoading(true);
    try {
      const data = await getPays();
      if (!mountedRef.current) return;
      setPays(data);
      setPaysErr("");
    } catch (e) {
      if (!mountedRef.current) return;
      setPaysErr(e.message || "Erreur pays");
      setPays([]);
    } finally {
      if (mountedRef.current) setPaysLoading(false);
    }
  }
  // chargement pays
  useEffect(() => {
    refreshPays();
  }, []);

  async function refreshTaxonomies() {
    if (!mountedRef.current) return;

    setTaxoLoading(true);
    try {
      const data = await getTaxonomies();
      if (!mountedRef.current) return;

      setTaxonomies(data);
      setTaxoErr("");
    } catch (e) {
      if (!mountedRef.current) return;

      setTaxoErr(e.message || "Erreur taxonomies");
      setTaxonomies([]);
    } finally {
      if (mountedRef.current) setTaxoLoading(false);
    }
  }

  // chargement taxonomies
  useEffect(() => {
    refreshTaxonomies();
  }, []);

  // RESTAURATION des champs DRAFT quand on revient de /taxonomies/add
  useEffect(() => {
    const st = location.state;

    if (st?.draft) {
      setForm((prev) => ({ ...prev, ...st.draft }));
    }

    if (st?.selectedTaxoId) {
      // refresh pour être sûr que la taxonomie nouvellement créée est chargée
      (async () => {
        await refreshTaxonomies();
        if (!mountedRef.current) return;
        setForm((prev) => ({ ...prev, id_taxonomie: String(st.selectedTaxoId) }));
      })();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setOkMsg("");
    setErrMsg("");

    if (!form.nom_commun.trim()) return setErrMsg("Le nom commun est obligatoire.");
    if (!form.nom_scientifique.trim()) return setErrMsg("Le nom scientifique est obligatoire.");
    if (!String(form.id_taxonomie).trim()) return setErrMsg("La taxonomie est obligatoire.");

    const payloadEspece = {
      nom_commun: form.nom_commun.trim(),
      nom_scientifique: form.nom_scientifique.trim(),
      id_taxonomie: Number(form.id_taxonomie),

      taille_min: toIntOrNull(form.taille_min),
      taille_max: toIntOrNull(form.taille_max),
      poids_min: toIntOrNull(form.poids_min),
      poids_max: toIntOrNull(form.poids_max),
      envergure_min: toIntOrNull(form.envergure_min),
      envergure_max: toIntOrNull(form.envergure_max),

      longevite: toIntOrNull(form.longevite),
      nombre_individus: toIntOrNull(form.nombre_individus),

      description: form.description.trim() || null,
    };

    setLoading(true);

    try {
      const created = await createEspece(payloadEspece);
      if (form.presence_ids && form.presence_ids.length > 0) {
        await createPresenceBulk({
          id_espece: created.id_espece,
          ids_pays: form.presence_ids,
        });
      }
      let finalImageUrl = form.image_url.trim() || null;
      if (imageFile) {
        const up = await uploadImage(imageFile);
        finalImageUrl = up.url;
      }

      if (finalImageUrl) {
        await createImage({
          url: finalImageUrl,
          id_espece: created.id_espece,
          description: null,
          date_prise: null,
          nom_auteur: form.nom_auteur.trim() || null,
          prenom_auteur: form.prenom_auteur.trim() || null,
          site_source: form.site_source.trim() || (imageFile ? "upload" : null),
        });
      }

      setOkMsg(
        finalImageUrl
          ? `Espèce ajoutée (id=${created.id_espece}) + image enregistrée `
          : `Espèce ajoutée (id=${created.id_espece}) (sans image)`
      );

      setForm(initialForm);
      setImageFile(null);
      navigate("/", { replace: true }); 
      // ou
      // navigate(`/especes/${created.id_espece}`, { replace: true });
    } catch (err) {
      setErrMsg(err.message || "Erreur lors de l'ajout.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container main">
      <h1>Ajouter une espèce</h1>
      <p className="muted">Remplis le formulaire pour enregistrer une nouvelle espèce dans la base.</p>

      <form className="formCard" onSubmit={onSubmit}>
        <div className="formGrid">
          <div className="field">
            <label>Nom commun *</label>
            <input
              name="nom_commun"
              value={form.nom_commun}
              onChange={(e) => setForm((f) => ({ ...f, nom_commun: e.target.value }))}
              placeholder="Ex : Faucon pèlerin"
              required
            />
          </div>

          <div className="field">
            <label>Nom scientifique *</label>
            <input
              name="nom_scientifique"
              value={form.nom_scientifique}
              onChange={(e) => setForm((f) => ({ ...f, nom_scientifique: e.target.value }))}
              placeholder="Ex : Falco peregrinus"
              required
            />
          </div>

          <div className="field">
            <label>Taxonomie *</label>

            {taxoLoading ? (
              <p className="muted">Chargement des taxonomies...</p>
            ) : taxoErr ? (
              <p className="msg err">Erreur : {taxoErr}</p>
            ) : (
              <select
                name="id_taxonomie"
                value={form.id_taxonomie}
                onChange={(e) => {
                  const v = e.target.value;

                  if (v === "__add__") {
                    // Router: aller vers AddTaxonomy + garder draft
                    navigate("/taxonomies/add", {
                      state: {
                        from: "/especes/add/",
                        draft: form,
                      },
                    });
                    return;
                  }

                  setForm((f) => ({ ...f, id_taxonomie: v }));
                }}
                required
              >
                <option value="">-- Choisir une taxonomie --</option>

                {taxonomies.map((t) => (
                  <option key={t.id_taxonomie} value={t.id_taxonomie}>
                    {t.ordre} / {t.famille} / {t.genre}
                  </option>
                ))}

                <option value="__add__">➕ Ajouter une taxonomie…</option>
              </select>
            )}
          </div>
          <div className="field">
            <label>Présence (pays)</label>
                    
            {paysLoading ? (
              <p className="muted">Chargement des pays...</p>
            ) : paysErr ? (
              <p className="msg err">Erreur : {paysErr}</p>
            ) : (
              <>
                {/* Dropdown simple : 1 sélection à la fois */}
                <select
                  value=""
                  onChange={(e) => {
                    const id = Number(e.target.value);
                    if (!id) return;
                  
                    setForm((f) => {
                      if (f.presence_ids.includes(id)) return f; // éviter doublons
                      return { ...f, presence_ids: [...f.presence_ids, id] };
                    });
                  }}
                >
                  <option value="">-- Ajouter un pays --</option>
                  {pays.map((p) => (
                    <option key={p.id_pays} value={p.id_pays}>
                      {p.continent?.nom_continent ? `${p.continent.nom_continent} — ` : ""}
                      {p.nom_pays}
                    </option>
                  ))}
                </select>
                
                {/* Badges des pays sélectionnés */}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                  {form.presence_ids.length === 0 ? (
                    <span className="muted">Aucun pays sélectionné</span>
                  ) : (
                    form.presence_ids.map((id) => {
                      const p = pays.find((x) => x.id_pays === id);
                      const label = p
                        ? `${p.nom_pays}${p.continent?.nom_continent ? ` (${p.continent.nom_continent})` : ""}`
                        : `id=${id}`;
                    
                      return (
                        <button
                          key={id}
                          type="button"
                          className="btn outline"
                          onClick={() => {
                            setForm((f) => ({
                              ...f,
                              presence_ids: f.presence_ids.filter((x) => x !== id),
                            }));
                          }}
                          style={{
                            borderRadius: 999,
                            padding: "6px 10px",
                          }}
                          title="Cliquer pour retirer"
                        >
                          {label} ✕
                        </button>
                      );
                    })
                  )}
                </div>
                
                {form.presence_ids.length > 0 && (
                  <button
                    type="button"
                    className="btn outline"
                    style={{ marginTop: 10 }}
                    onClick={() => setForm((f) => ({ ...f, presence_ids: [] }))}
                  >
                    Tout retirer
                  </button>
                )}
              </>
            )}
          </div>

          <div className="field">
            <label>Longévité (années)</label>
            <input
              name="longevite"
              type="number"
              value={form.longevite}
              onChange={(e) => setForm((f) => ({ ...f, longevite: e.target.value }))}
              placeholder="Ex : 15"
            />
          </div>

          <div className="field">
            <label>Nombre d’individus (population)</label>
            <input
              name="nombre_individus"
              type="number"
              value={form.nombre_individus}
              onChange={(e) => setForm((f) => ({ ...f, nombre_individus: e.target.value }))}
              placeholder="Ex : 120000"
            />
          </div>

          <div className="field">
            <label>Taille min (cm)</label>
            <input
              name="taille_min"
              type="number"
              value={form.taille_min}
              onChange={(e) => setForm((f) => ({ ...f, taille_min: e.target.value }))}
              placeholder="Ex : 35"
            />
          </div>

          <div className="field">
            <label>Taille max (cm)</label>
            <input
              name="taille_max"
              type="number"
              value={form.taille_max}
              onChange={(e) => setForm((f) => ({ ...f, taille_max: e.target.value }))}
              placeholder="Ex : 50"
            />
          </div>

          <div className="field">
            <label>Poids min (g)</label>
            <input
              name="poids_min"
              type="number"
              value={form.poids_min}
              onChange={(e) => setForm((f) => ({ ...f, poids_min: e.target.value }))}
              placeholder="Ex : 600"
            />
          </div>

          <div className="field">
            <label>Poids max (g)</label>
            <input
              name="poids_max"
              type="number"
              value={form.poids_max}
              onChange={(e) => setForm((f) => ({ ...f, poids_max: e.target.value }))}
              placeholder="Ex : 1500"
            />
          </div>

          <div className="field">
            <label>Envergure min (cm)</label>
            <input
              name="envergure_min"
              type="number"
              value={form.envergure_min}
              onChange={(e) => setForm((f) => ({ ...f, envergure_min: e.target.value }))}
              placeholder="Ex : 80"
            />
          </div>

          <div className="field">
            <label>Envergure max (cm)</label>
            <input
              name="envergure_max"
              type="number"
              value={form.envergure_max}
              onChange={(e) => setForm((f) => ({ ...f, envergure_max: e.target.value }))}
              placeholder="Ex : 120"
            />
          </div>
        </div>

        <div className="field">
          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Quelques lignes sur l'espèce..."
            rows={5}
          />
        </div>

        {/* IMAGE */}
        <div className="formGrid">
          <div className="field">
            <label>Image (URL)</label>
            <input
              name="image_url"
              value={form.image_url}
              onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
              placeholder="https://... (ou laisse vide si upload)"
            />
            <p className="muted" style={{ marginTop: 6 }}>
              Si tu upload un fichier, l’URL est ignorée.
            </p>
          </div>

          <div className="field">
            <label>Ou uploader une image</label>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            />
            {imageFile && <p className="muted" style={{ marginTop: 6 }}>Fichier: {imageFile.name}</p>}
          </div>

          <div className="field">
            <label>Nom auteur (optionnel)</label>
            <input
              name="nom_auteur"
              value={form.nom_auteur}
              onChange={(e) => setForm((f) => ({ ...f, nom_auteur: e.target.value }))}
              placeholder="Ex : Durand"
            />
          </div>

          <div className="field">
            <label>Prénom auteur (optionnel)</label>
            <input
              name="prenom_auteur"
              value={form.prenom_auteur}
              onChange={(e) => setForm((f) => ({ ...f, prenom_auteur: e.target.value }))}
              placeholder="Ex : Lucas"
            />
          </div>

          <div className="field" style={{ gridColumn: "1 / -1" }}>
            <label>Site source (optionnel)</label>
            <input
              name="site_source"
              value={form.site_source}
              onChange={(e) => setForm((f) => ({ ...f, site_source: e.target.value }))}
              placeholder="https://..."
            />
          </div>
        </div>

        <div className="formActions">
          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Enregistrement..." : "Ajouter l’espèce"}
          </button>

          <button
            className="btn outline"
            type="button"
            onClick={() => {
              setForm(initialForm);
              setImageFile(null);
              setOkMsg("");
              setErrMsg("");
            }}
            disabled={loading}
          >
            Réinitialiser
          </button>
        </div>

        {okMsg && <p className="msg ok">{okMsg}</p>}
        {errMsg && <p className="msg err">{errMsg}</p>}
      </form>
    </div>
  );
}