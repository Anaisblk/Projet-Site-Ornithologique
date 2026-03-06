const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:5000/api";

async function handle(res) {
  if (!res.ok) {
    let msg = "Request failed";
    try {
      const data = await res.json();
      msg = data.error || JSON.stringify(data);
    } catch { /* empty */ }
    throw new Error(msg);
  }
  return res.json();
}

export async function getEspeces(params = {}) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") qs.append(k, String(v));
  }
  return handle(await fetch(`${API_BASE}/especes?${qs.toString()}`));
}

export async function getImages(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const url = qs ? `${API_BASE}/images?${qs}` : `${API_BASE}/images`;
  return handle(await fetch(url));
}

export async function createEspece(payload) {
  return handle(
    await fetch(`${API_BASE}/especes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  );
}

export async function uploadImage(file) {
  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${API_BASE}/uploads`, {
    method: "POST",
    body: form,
  });
  return handle(res);
}

export async function createImage(payload) {
  return handle(
    await fetch(`${API_BASE}/images`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  );
}

export async function getTaxonomies() {
  return handle(await fetch(`${API_BASE}/taxonomies`));
}

export async function createTaxonomy(payload) {
  return handle(
    await fetch(`${API_BASE}/taxonomies`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  );
}

export async function searchEspeces(q) {
  const qs = new URLSearchParams({ q, page: 1, limit: 8 }).toString();
  return handle(await fetch(`${API_BASE}/especes?${qs}`));
}

export async function getEspece(id) {
  return handle(await fetch(`${API_BASE}/especes/${id}`));
} 


export async function updateEspece(id, payload) {
  return handle(
    await fetch(`${API_BASE}/especes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  );
}

export async function deleteEspece(id) {
  return handle(
    await fetch(`${API_BASE}/especes/${id}`, { method: "DELETE" })
  );
}

export async function getImagesByEspece(id_espece) {
  const qs = new URLSearchParams({ id_espece: String(id_espece) }).toString();
  return handle(await fetch(`${API_BASE}/images?${qs}`));
}

export async function updateImage(id_image, payload) {
  return handle(
    await fetch(`${API_BASE}/images/${id_image}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  );
}

export async function getPays() {
  const r = await fetch(`${API_BASE}/pays`);
  if (!r.ok) throw new Error("Erreur chargement pays");
  return r.json();
}

export async function createPresenceBulk({ id_espece, ids_pays }) {
  const r = await fetch(`${API_BASE}/presences/bulk`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id_espece, ids_pays }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "Erreur ajout présence");
  return data;
}

export async function setPresenceForEspece({ id_espece, ids_pays }) {
  const r = await fetch(`${API_BASE}/presences/set`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id_espece, ids_pays }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "Erreur mise à jour présence");
  return data;
}

export async function detectBird(file) {
  const fd = new FormData();
  fd.append("image", file);

  const r = await fetch(`${API_BASE}/detect`, {
    method: "POST",
    body: fd,
  });

  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "Erreur IA");
  return data;
}