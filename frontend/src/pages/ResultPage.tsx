import { Link, useLocation, Navigate } from "react-router-dom";
import type { PredictionRequest, PredictionResponse } from "../types/prediction";

interface ResultLocationState {
  prediction: PredictionResponse;
  inputs: PredictionRequest;
}

function formatInr(value: number): string {
  if (value >= 1e7) {
    return `₹ ${(value / 1e7).toFixed(2)} Cr`;
  }
  if (value >= 1e5) {
    return `₹ ${(value / 1e5).toFixed(2)} Lac`;
  }
  return `₹ ${value.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

function labelForLocation(loc: string): string {
  if (loc === "other") return "Other / not listed";
  return loc
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function ResultPage() {
  const location = useLocation();
  const state = location.state as ResultLocationState | null;

  if (!state?.prediction) {
    return <Navigate to="/" replace />;
  }

  const { prediction, inputs } = state;

  return (
    <div className="result">
      <p className="result__eyebrow">Valuation complete</p>

      <div className="stamp" role="status">
        <div className="stamp__ring">
          <span className="stamp__label">Estimated value</span>
          <span className="stamp__amount">{formatInr(prediction.predicted_price)}</span>
          <span className="stamp__exact">
            ₹{Math.round(prediction.predicted_price).toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      <dl className="result__summary">
        <div className="result__summary-row">
          <dt>City</dt>
          <dd>{labelForLocation(inputs.location)}</dd>
        </div>
        <div className="result__summary-row">
          <dt>Carpet area</dt>
          <dd>{inputs.carpet_area_sqft.toLocaleString("en-IN")} sqft</dd>
        </div>
        <div className="result__summary-row">
          <dt>Floor</dt>
          <dd>{inputs.floor_num === 0 ? "Ground" : inputs.floor_num === -1 ? "Basement" : inputs.floor_num}</dd>
        </div>
        <div className="result__summary-row">
          <dt>Bathrooms / balconies</dt>
          <dd>
            {inputs.bathroom} / {inputs.balcony}
          </dd>
        </div>
        <div className="result__summary-row">
          <dt>Furnishing</dt>
          <dd>{inputs.furnishing}</dd>
        </div>
        <div className="result__summary-row">
          <dt>Transaction</dt>
          <dd>{inputs.transaction}</dd>
        </div>
        <div className="result__summary-row">
          <dt>Ownership</dt>
          <dd>{inputs.ownership}</dd>
        </div>
        <div className="result__summary-row">
          <dt>Facing</dt>
          <dd>{inputs.facing}</dd>
        </div>
      </dl>

      <p className="result__disclaimer">
        This is a statistical estimate from a machine-learning model, not a
        certified appraisal. Actual market value can differ.
      </p>

      <Link to="/" className="result__back">
        ← Value another property
      </Link>
    </div>
  );
}
