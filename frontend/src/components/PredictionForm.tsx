import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchLocations, predictPrice } from "../api/predictionClient";
import type { PredictionRequest } from "../types/prediction";

type FormState = {
  location: string;
  carpet_area_sqft: string;
  floor_num: string;
  bathroom: string;
  balcony: string;
  car_parking: string;
  furnishing: string;
  transaction: string;
  ownership: string;
  facing: string;
};

const initialState: FormState = {
  location: "",
  carpet_area_sqft: "",
  floor_num: "",
  bathroom: "",
  balcony: "",
  car_parking: "",
  furnishing: "Semi-Furnished",
  transaction: "Resale",
  ownership: "Freehold",
  facing: "East",
};

export default function PredictionForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(initialState);
  const [locations, setLocations] = useState<string[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLocations().then(setLocations);
  }, []);

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};

    if (!form.location.trim()) next.location = "اختار الموقع.";
    if (!form.carpet_area_sqft || Number(form.carpet_area_sqft) <= 0)
      next.carpet_area_sqft = "المساحة لازم تكون رقم أكبر من صفر.";
    if (form.floor_num === "" || Number.isNaN(Number(form.floor_num)))
      next.floor_num = "أدخل رقم الدور.";
    if (form.bathroom === "" || Number(form.bathroom) < 0)
      next.bathroom = "أدخل عدد الحمامات.";
    if (form.balcony === "" || Number(form.balcony) < 0)
      next.balcony = "أدخل عدد البلكونات.";
    if (form.car_parking === "" || Number(form.car_parking) < 0)
      next.car_parking = "أدخل عدد أماكن الجراج.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setApiError(null);

    if (!validate()) return;

    const payload: PredictionRequest = {
      location: form.location,
      carpet_area_sqft: Number(form.carpet_area_sqft),
      floor_num: Number(form.floor_num),
      bathroom: Number(form.bathroom),
      balcony: Number(form.balcony),
      car_parking: Number(form.car_parking),
      furnishing: form.furnishing as PredictionRequest["furnishing"],
      transaction: form.transaction as PredictionRequest["transaction"],
      ownership: form.ownership,
      facing: form.facing,
      status: "Unknown",
    };

    setLoading(true);
    try {
      const result = await predictPrice(payload);
      navigate("/result", { state: { price: result.predicted_price } });
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "حصل خطأ غير متوقع.");
    } finally {
      setLoading(false);
    }
  }

  let fieldIndex = 0;
  const stagger = () => ({ "--i": fieldIndex++ } as React.CSSProperties);

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field full" style={stagger()}>
          <label htmlFor="location">الموقع</label>
          {locations.length > 0 ? (
            <select
              id="location"
              className={errors.location ? "invalid" : ""}
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
            >
              <option value="">اختار الموقع</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          ) : (
            <input
              id="location"
              className={errors.location ? "invalid" : ""}
              placeholder="اكتب اسم الموقع"
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
            />
          )}
          {errors.location && <p className="error">{errors.location}</p>}
        </div>

        <div className="field" style={stagger()}>
          <label htmlFor="area">المساحة (sqft)</label>
          <input
            id="area"
            type="number"
            min={1}
            className={errors.carpet_area_sqft ? "invalid" : ""}
            value={form.carpet_area_sqft}
            onChange={(e) => update("carpet_area_sqft", e.target.value)}
          />
          {errors.carpet_area_sqft && <p className="error">{errors.carpet_area_sqft}</p>}
        </div>

        <div className="field" style={stagger()}>
          <label htmlFor="floor">الدور</label>
          <input
            id="floor"
            type="number"
            className={errors.floor_num ? "invalid" : ""}
            value={form.floor_num}
            onChange={(e) => update("floor_num", e.target.value)}
          />
          {errors.floor_num && <p className="error">{errors.floor_num}</p>}
        </div>

        <div className="field" style={stagger()}>
          <label htmlFor="bathroom">عدد الحمامات</label>
          <input
            id="bathroom"
            type="number"
            min={0}
            className={errors.bathroom ? "invalid" : ""}
            value={form.bathroom}
            onChange={(e) => update("bathroom", e.target.value)}
          />
          {errors.bathroom && <p className="error">{errors.bathroom}</p>}
        </div>

        <div className="field" style={stagger()}>
          <label htmlFor="balcony">عدد البلكونات</label>
          <input
            id="balcony"
            type="number"
            min={0}
            className={errors.balcony ? "invalid" : ""}
            value={form.balcony}
            onChange={(e) => update("balcony", e.target.value)}
          />
          {errors.balcony && <p className="error">{errors.balcony}</p>}
        </div>

        <div className="field" style={stagger()}>
          <label htmlFor="parking">أماكن الجراج</label>
          <input
            id="parking"
            type="number"
            min={0}
            className={errors.car_parking ? "invalid" : ""}
            value={form.car_parking}
            onChange={(e) => update("car_parking", e.target.value)}
          />
          {errors.car_parking && <p className="error">{errors.car_parking}</p>}
        </div>

        <div className="field" style={stagger()}>
          <label htmlFor="furnishing">التأثيث</label>
          <select
            id="furnishing"
            value={form.furnishing}
            onChange={(e) => update("furnishing", e.target.value)}
          >
            <option value="Furnished">مفروشة</option>
            <option value="Semi-Furnished">نص تأثيث</option>
            <option value="Unfurnished">من غير تأثيث</option>
          </select>
        </div>

        <div className="field" style={stagger()}>
          <label htmlFor="transaction">نوع المعاملة</label>
          <select
            id="transaction"
            value={form.transaction}
            onChange={(e) => update("transaction", e.target.value)}
          >
            <option value="New Property">عقار جديد</option>
            <option value="Resale">إعادة بيع</option>
          </select>
        </div>

        <div className="field" style={stagger()}>
          <label htmlFor="ownership">نوع الملكية</label>
          <input
            id="ownership"
            value={form.ownership}
            onChange={(e) => update("ownership", e.target.value)}
          />
        </div>

        <div className="field" style={stagger()}>
          <label htmlFor="facing">الاتجاه</label>
          <input
            id="facing"
            value={form.facing}
            onChange={(e) => update("facing", e.target.value)}
          />
        </div>
      </div>

      <button className="submit-btn" type="submit" disabled={loading}>
        {loading && <span className="spinner" />}
        {loading ? "جاري الحساب..." : "احسب السعر المتوقع"}
      </button>

      {apiError && <div className="api-error">{apiError}</div>}
    </form>
  );
}
