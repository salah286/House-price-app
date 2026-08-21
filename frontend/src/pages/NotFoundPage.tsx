import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="app-main">
      <div className="card not-found">
        <h1
          style={{
            fontFamily: "Fraunces, serif",
            fontSize: 56,
            margin: "0 0 8px",
            background: "linear-gradient(100deg, var(--violet), var(--cyan))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          404
        </h1>
        <p style={{ color: "var(--muted)", marginBottom: 24 }}>
          الصفحة اللي بتدور عليها مش موجودة.
        </p>
        <Link className="link-btn" to="/">
          ارجع للصفحة الرئيسية
        </Link>
      </div>
    </main>
  );
}
