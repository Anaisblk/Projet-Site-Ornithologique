import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getEspece,
  getTaxonomies,
  updateEspece,
  getImagesByEspece,
  uploadImage,
  createImage,
  updateImage,
  getPays,
  setPresenceForEspece,
} from "../services/api";
import "./AddSpecies.css";

function toIntOrNull(v) {
  const s = String(v ?? "").trim();
  if (s === "") return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export default function EditSpecies() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [taxonomies, setTaxonomies] = useState([]);

  // images
  const [images, setImages] = useState([]);
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imgAuteurNom, setImgAuteurNom] = useState("");
  const [imgAuteurPrenom, setImgAuteurPrenom] = useState("");
  const [imgSiteSource, setImgSiteSource] = useState("");
  // pays
  const [pays, setPays] = useState([]);
  const [paysLoading, setPaysLoading] = useState(true);
  const [paysErr, setPaysErr] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const [imgErr, setImgErr] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setErr("");
        setImgErr("");

        const [bird, taxos, imgs, paysData] = await Promise.all([
          getEspece(id),
          getTaxonomies(),
          getImagesByEspece(id),
          getPays(),
        ]);
        if (cancelled) return;

        setTaxonomies(taxos);
        setPays(paysData);
        setPaysErr("");
        setPaysLoading(false);

        setForm({
          nom_commun: bird.nom_commun ?? "",
          nom_scientifique: bird.nom_scientifique ?? "",
          id_taxonomie: bird.taxonomie.id_taxonomie ? String(bird.taxonomie.id_taxonomie) : "",

          taille_min: bird.taille_min ?? "",
          taille_max: bird.taille_max ?? "",
          poids_min: bird.poids_min ?? "",
          poids_max: bird.poids_max ?? "",
          envergure_min: bird.envergure_min ?? "",
          envergure_max: bird.envergure_max ?? "",

          longevite: bird.longevite ?? "",
          nombre_individus: bird.nombre_individus ?? "",
          description: bird.description ?? "",
          presence_ids: Array.isArray(bird.presence) ? 
          bird.presence.map((x) => x.id_pays).filter((v) => v != null) : [],
        });

        const list = Array.isArray(imgs) ? imgs : [];
        setImages(list);

        // pré-remplir image si on en a une
        const first = list.length > 0 ? list[0] : null;
        if (first) {
          setImageUrl(first.url || "");
          setImgAuteurNom(first.nom_auteur || "");
          setImgAuteurPrenom(first.prenom_auteur || "");
          setImgSiteSource(first.site_source || "");
        } else {
          setImageUrl("");
          setImgAuteurNom("");
          setImgAuteurPrenom("");
          setImgSiteSource("");
        }

        setImageFile(null);
      } catch (e) {
        if (!cancelled) setErr(e.message || "Erreur chargement");
        setPaysErr(e.message || "Erreur pays");
        setPays([]);
        setPaysLoading(false);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!form) return;

    setSaving(true);
    setErr("");
    setImgErr("");

    try {
      // 1) update espèce
      const payload = {
        nom_commun: form.nom_commun.trim(),
        nom_scientifique: form.nom_scientifique.trim(),
        description: form.description.trim() || null,

        longevite: toIntOrNull(form.longevite),
        nombre_individus: toIntOrNull(form.nombre_individus),

        taille_min: toIntOrNull(form.taille_min),
        taille_max: toIntOrNull(form.taille_max),
        poids_min: toIntOrNull(form.poids_min),
        poids_max: toIntOrNull(form.poids_max),
        envergure_min: toIntOrNull(form.envergure_min),
        envergure_max: toIntOrNull(form.envergure_max),

        id_taxonomie: Number(form.id_taxonomie),
      };

      await updateEspece(id, payload);
      await setPresenceForEspece({
        id_espece: Number(id),
        ids_pays: form.presence_ids || [],
      });

      // 2) inserer image si l'utilisateur en a fourni une (URL ou upload)
      // si rien => on ne touche pas aux images
      const hasProvidedSomething =
        Boolean(imageFile) ||
        Boolean(imageUrl.trim()) ||
        Boolean(imgAuteurNom.trim()) ||
        Boolean(imgAuteurPrenom.trim()) ||
        Boolean(imgSiteSource.trim());

      if (hasProvidedSomething) {
        let finalUrl = imageUrl.trim() || null;

        // priorité upload
        if (imageFile) {
          const up = await uploadImage(imageFile);
          finalUrl = up.url;
        }

        // si l'utilisateur a rempli des infos image mais pas d'url/upload => erreur
        if (!finalUrl) {
          setImgErr("Pour enregistrer l'image, ajoute une URL ou upload un fichier.");
          setSaving(false);
          return;
        }

        const payloadImg = {
          url: finalUrl,
          id_espece: Number(id),
          description: null,
          date_prise: null,
          nom_auteur: imgAuteurNom.trim() || null,
          prenom_auteur: imgAuteurPrenom.trim() || null,
          site_source: imgSiteSource.trim() || (imageFile ? "upload" : null),
        };

        const first = images?.[0] || null;

        if (first?.id_image) {
          await updateImage(first.id_image, payloadImg);
        } else {
          await createImage(payloadImg);
        }
      }

      // 3) retour page détails
      navigate(`/especes/${id}`, { replace: true });
    } catch (e2) {
      setErr(e2.message || "Erreur modification");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="container main"><p>Chargement...</p></div>;
  if (err && !form) return <div className="container main"><p style={{ color: "crimson" }}>{err}</p></div>;

  return (
    <div className="container main">
      <h1>Modifier l’espèce</h1>

      <form className="formCard" onSubmit={onSubmit}>
        <div className="formGrid">
          <div className="field">
            <label>Nom commun *</label>
            <input name="nom_commun" value={form.nom_commun} onChange={onChange} required />
          </div>

          <div className="field">
            <label>Nom scientifique *</label>
            <input name="nom_scientifique" value={form.nom_scientifique} onChange={onChange} required />
          </div>

          <div className="field">
            <label>Taxonomie *</label>
            <select name="id_taxonomie" value={form.id_taxonomie} onChange={onChange} required>
              <option value="">-- Choisir une taxonomie --</option>
              {taxonomies.map((t) => (
                <option key={t.id_taxonomie} value={String(t.id_taxonomie)}>
                  {t.ordre} / {t.famille} / {t.genre}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Présence (pays)</label>

            {paysLoading ? (
              <p className="muted">Chargement des pays...</p>
            ) : paysErr ? (
              <p className="msg err">Erreur : {paysErr}</p>
            ) : (
              <>
                <select
                  value=""
                  onChange={(e) => {
                    const pid = Number(e.target.value);
                    if (!pid) return;
                  
                    setForm((f) => {
                      if (f.presence_ids.includes(pid)) return f;
                      return { ...f, presence_ids: [...f.presence_ids, pid] };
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
                
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                  {form.presence_ids.length === 0 ? (
                    <span className="muted">Aucun pays sélectionné</span>
                  ) : (
                    form.presence_ids.map((pid) => {
                      const p = pays.find((x) => x.id_pays === pid);
                      const label = p
                        ? `${p.nom_pays}${p.continent?.nom_continent ? ` (${p.continent.nom_continent})` : ""}`
                        : `id=${pid}`;
                    
                      return (
                        <button
                          key={pid}
                          type="button"
                          className="btn outline"
                          onClick={() => {
                            setForm((f) => ({
                              ...f,
                              presence_ids: f.presence_ids.filter((x) => x !== pid),
                            }));
                          }}
                        >
                          {label} ✕
                        </button>
                      );
                    })
                  )}
                </div>
              </>
            )}
          </div>

          <div className="field">
            <label>Longévité</label>
            <input name="longevite" type="number" value={form.longevite} onChange={onChange} />
          </div>

          <div className="field">
            <label>Population</label>
            <input name="nombre_individus" type="number" value={form.nombre_individus} onChange={onChange} />
          </div>

          <div className="field">
            <label>Taille min</label>
            <input name="taille_min" type="number" value={form.taille_min} onChange={onChange} />
          </div>

          <div className="field">
            <label>Taille max</label>
            <input name="taille_max" type="number" value={form.taille_max} onChange={onChange} />
          </div>

          <div className="field">
            <label>Poids min</label>
            <input name="poids_min" type="number" value={form.poids_min} onChange={onChange} />
          </div>

          <div className="field">
            <label>Poids max</label>
            <input name="poids_max" type="number" value={form.poids_max} onChange={onChange} />
          </div>

          <div className="field">
            <label>Envergure min</label>
            <input name="envergure_min" type="number" value={form.envergure_min} onChange={onChange} />
          </div>

          <div className="field">
            <label>Envergure max</label>
            <input name="envergure_max" type="number" value={form.envergure_max} onChange={onChange} />
          </div>
        </div>

        <div className="field">
          <label>Description</label>
          <textarea name="description" value={form.description} onChange={onChange} rows={5} />
        </div>

        <hr style={{ opacity: 0.15, margin: "18px 0" }} />
        <h3 style={{ marginTop: 0 }}>Image</h3>

        <div className="formGrid">
          <div className="field">
            <label>Image (URL)</label>
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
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
            <input value={imgAuteurNom} onChange={(e) => setImgAuteurNom(e.target.value)} placeholder="Ex : Durand" />
          </div>

          <div className="field">
            <label>Prénom auteur (optionnel)</label>
            <input value={imgAuteurPrenom} onChange={(e) => setImgAuteurPrenom(e.target.value)} placeholder="Ex : Lucas" />
          </div>

          <div className="field" style={{ gridColumn: "1 / -1" }}>
            <label>Site source (optionnel)</label>
            <input value={imgSiteSource} onChange={(e) => setImgSiteSource(e.target.value)} placeholder="https://..." />
          </div>
        </div>

        {imgErr && <p className="msg err">{imgErr}</p>}

        <div className="formActions">
          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Enregistrement..." : "Enregistrer"}
          </button>
          <button className="btn outline" type="button" onClick={() => navigate(-1)} disabled={saving}>
            Annuler
          </button>
        </div>

        {err && <p className="msg err">{err}</p>}
      </form>
    </div>
  );
}