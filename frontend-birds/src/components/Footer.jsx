export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">

        <div className="footer-left">
          <div className="footer-logo">
            🪶 <span>World Birds</span>
          </div>
        </div>

        <nav className="footer-links" aria-label="Liens du footer">
          <a href="#" className="footer-link">À propos</a>
          <a href="#" className="footer-link">Mentions légales</a>
          <a href="#" className="footer-link">Conditions générales</a>
        </nav>

        <div className="footer-copy muted">
          © {year} World Birds
        </div>

      </div>
    </footer>
  );
}