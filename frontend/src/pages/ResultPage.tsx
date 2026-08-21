import { useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";

function formatPrice(value: number): string {
  if (value >= 1e7) return `₹ ${(value / 1e7).toFixed(2)} Cr`;
  if (value >= 1e5) return `₹ ${(value / 1e5).toFixed(2)} Lac`;
  return `₹ ${value.toLocaleString("en-IN")}`;
}

function useCountUp(target: number, duration = 900) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf: number;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setValue(target * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

export default function ResultPage() {
  const location = useLocation();
  const price = (location.state as { price?: number } | null)?.price;
  const animatedPrice = useCountUp(price ?? 0);

  if (price === undefined) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <header className="app-header">
        <p className="eyebrow">النتيجة</p>
        <h1>السعر المتوقع لعقارك</h1>
      </header>
      <main className="app-main">
        <div className="card result-card">
          <div className="result-badge">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 11.5 12 4l9 7.5M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <p className="label">السعر التقديري</p>
          <p className="price">{formatPrice(animatedPrice)}</p>
          <Link className="link-btn" to="/">
            جرب تقدير تاني
          </Link>
        </div>
      </main>
    </>
  );
}
