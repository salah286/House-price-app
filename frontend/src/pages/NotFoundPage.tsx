import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">This address isn't on the map.</h1>
      <p className="not-found__body">
        The page you're looking for doesn't exist. Head back and value a
        property instead.
      </p>
      <Link to="/" className="result__back">
        ← Back to the valuation form
      </Link>
    </div>
  );
}
