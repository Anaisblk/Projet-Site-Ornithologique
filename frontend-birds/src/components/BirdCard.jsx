import { useNavigate } from "react-router-dom";
export default function BirdCard({ bird }) {
  const navigate = useNavigate();
  const img = bird.image_principale || "/no_image.jpg";

  return (
    <div
      className="card"
      role="button"
      tabIndex={0}
      style={{ cursor: "pointer" }}
      onClick={() => navigate(`/especes/${bird.id_espece}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter") navigate(`/especes/${bird.id_espece}`);
      }}
    >
      <img src={img} alt={bird.nom_commun} />
      <div className="card-body">
        <div style={{ fontWeight: 700 }}>{bird.nom_commun}</div>
        <div className="muted">
          <em>{bird.nom_scientifique}</em>
        </div>
        <div className="muted">
          Taille: {bird.taille_min ?? "?"}–{bird.taille_max ?? "?"} cm • Poids: {bird.poids_min ?? "?"}–{bird.poids_max ?? "?"} g
        </div>
      </div>
    </div>
  );
}