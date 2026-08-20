import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import locations from "../locations.json";
import { predictPrice, ApiError } from "../api/predictionClient";
import type {
  Facing,
  Furnishing,
  Ownership,
  PredictionRequest,
  Transaction,
} from "../types/prediction";

const FURNISHING_OPTIONS: Furnishing[] = [
  "Unfurnished",
  "Semi-Furnished",
  "Furnished",
];

const TRANSACTION_OPTIONS: Transaction[] = [
  "Resale",
  "New Property",
  "Rent/Lease",
  "Other",
];

const OWNERSHIP_OPTIONS: Ownership[] = [
  "Freehold",
  "Co-operative Society",
  "Power Of Attorney",
  "Leasehold",
];

const FACING_OPTIONS: Facing[] = [
  "East",
  "West",
  "North",
  "South",
  "North - East",
  "North - West",
  "South - East",
  "South -West",
];

const LOCATION_LABELS: Record<string, string> = {
  "new-delhi": "New Delhi",
  "greater-noida": "Greater Noida",
  other: "Other / not listed",
};

function labelForLocation(loc: string): string {
  if (LOCATION_LABELS[loc]) return LOCATION_LABELS[loc];
  return loc
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

type FormState = {
  location: string;
  carpetArea: string;
  floorNum: string;
  bathroom: string;
  balcony: string;
  furnishing: Furnishing;
  transaction: Transaction;
  ownership: Ownership;
  facing: Facing;
};

const initialState: FormState = {
  location: "bangalore",
  carpetArea: "",
  floorNum: "",
  bathroom: "1",
  balcony: "0",
  furnishing: "Unfurnished",
  transaction: "Resale",
  ownership: "Freehold",
  facing: "East",
};

export default function PredictionForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const sortedLocations = (locations as string[])
    .filter((l) => l !== "other")
    .sort((a, b) => labelForLocation(a).localeCompare(labelForLocation(b)));

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};

    const area = Number(form.carpetArea);
    if (!form.carpetArea || Number.isNaN(area) || area <= 0) {
      next.carpetArea = "Enter the carpet area in square feet (greater than 0).";
    }

    const floor = Number(form.floorNum);
    if (form.floorNum === "" || Number.isNaN(floor) || !Number.isInteger(floor) || floor < -1) {
      next.floorNum = "Enter a floor number. Use 0 for ground floor, -1 for basement.";
    }

    const bathroom = Number(form.bathroom);
    if (form.bathroom === "" || Number.isNaN(bathroom) || bathroom < 0) {
      next.bathroom = "Enter the number of bathrooms.";
    }

    const balcony = Number(form.balcony);
    if (form.balcony === "" || Number.isNaN(balcony) || balcony < 0) {
      next.balcony = "Enter the number of balconies (0 if none).";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) return;

    const payload: PredictionRequest = {
      location: form.location,
      carpet_area_sqft: Number(form.carpetArea),
      floor_num: Number(form.floorNum),
      bathroom: Number(form.bathroom),
      balcony: Number(form.balcony),
      furnishing: form.furnishing,
      transaction: form.transaction,
      ownership: form.ownership,
      facing: form.facing,
    };

    setLoading(true);
    try {
      const result = await predictPrice(payload);
      navigate("/result", { state: { prediction: result, inputs: payload } });
    } catch (err) {
      setSubmitError(
        err instanceof ApiError
          ? err.message
          : "Something went wrong while estimating the price. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="valuation-form" onSubmit={handleSubmit} noValidate>
      <div className="field-grid">
        <label className="field field--wide">
          <span className="field__label">City</span>
          <select
            className="field__control"
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
          >
            {sortedLocations.map((loc) => (
              <option key={loc} value={loc}>
                {labelForLocation(loc)}
              </option>
            ))}
            <option value="other">{labelForLocation("other")}</option>
          </select>
        </label>

        <label className="field">
          <span className="field__label">Carpet area (sqft)</span>
          <input
            className="field__control"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            placeholder="e.g. 1200"
            value={form.carpetArea}
            onChange={(e) => update("carpetArea", e.target.value)}
            aria-invalid={Boolean(errors.carpetArea)}
          />
          {errors.carpetArea && <span className="field__error">{errors.carpetArea}</span>}
        </label>

        <label className="field">
          <span className="field__label">Floor number</span>
          <input
            className="field__control"
            type="number"
            step="1"
            placeholder="e.g. 3 (0 = ground)"
            value={form.floorNum}
            onChange={(e) => update("floorNum", e.target.value)}
            aria-invalid={Boolean(errors.floorNum)}
          />
          {errors.floorNum && <span className="field__error">{errors.floorNum}</span>}
        </label>

        <label className="field">
          <span className="field__label">Bathrooms</span>
          <input
            className="field__control"
            type="number"
            min="0"
            step="1"
            value={form.bathroom}
            onChange={(e) => update("bathroom", e.target.value)}
            aria-invalid={Boolean(errors.bathroom)}
          />
          {errors.bathroom && <span className="field__error">{errors.bathroom}</span>}
        </label>

        <label className="field">
          <span className="field__label">Balconies</span>
          <input
            className="field__control"
            type="number"
            min="0"
            step="1"
            value={form.balcony}
            onChange={(e) => update("balcony", e.target.value)}
            aria-invalid={Boolean(errors.balcony)}
          />
          {errors.balcony && <span className="field__error">{errors.balcony}</span>}
        </label>

        <label className="field">
          <span className="field__label">Furnishing</span>
          <select
            className="field__control"
            value={form.furnishing}
            onChange={(e) => update("furnishing", e.target.value as Furnishing)}
          >
            {FURNISHING_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Transaction type</span>
          <select
            className="field__control"
            value={form.transaction}
            onChange={(e) => update("transaction", e.target.value as Transaction)}
          >
            {TRANSACTION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Ownership</span>
          <select
            className="field__control"
            value={form.ownership}
            onChange={(e) => update("ownership", e.target.value as Ownership)}
          >
            {OWNERSHIP_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Facing</span>
          <select
            className="field__control"
            value={form.facing}
            onChange={(e) => update("facing", e.target.value as Facing)}
          >
            {FACING_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      {submitError && (
        <p className="form-banner form-banner--error" role="alert">
          {submitError}
        </p>
      )}

      <button className="submit-button" type="submit" disabled={loading}>
        {loading ? "Valuing your property…" : "Estimate value"}
      </button>
    </form>
  );
}
