import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__logo">
        <h2>
          <span className="orange">Phoenix</span>Sec Lab
        </h2>

        <p>CYBERSÉCURITÉ • SYSTÈMES • RÉSEAUX</p>
      </div>

      <nav className="navbar__menu">
        <a href="/">Accueil</a>
        <a href="/about">À propos</a>
        <a href="/infrastructure">Infrastructure</a>
        <a href="/casefiles">Case Files</a>
        <a href="/projects">Projets</a>
        <a href="/blog">Blog</a>
        <a href="/contact">Contact</a>
      </nav>

      <div className="navbar__actions">
        🌙
      </div>
    </header>
  );
}

export default Navbar;