import { Link } from "react-router-dom";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link to="/" className="site-header__mark">
        <span className="site-header__mark-glyph">घर</span>
        <span className="site-header__mark-text">
          Ghar<span className="site-header__mark-text-accent">Mulya</span>
        </span>
      </Link>
      <span className="site-header__tagline">
        an instant, model-based property valuation
      </span>
    </header>
  );
}
