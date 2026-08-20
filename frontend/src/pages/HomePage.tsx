import PredictionForm from "../components/PredictionForm";

export default function HomePage() {
  return (
    <div className="home">
      <section className="hero">
        <p className="hero__eyebrow">Trained on 130,000+ Indian property listings</p>
        <h1 className="hero__title">
          What is your property
          <br />
          actually <em>worth?</em>
        </h1>
        <p className="hero__lede">
          Enter the details below and a random-forest regression model —
          trained on real listings from 30+ Indian cities — returns an
          instant estimate, the way an appraiser reads a floor plan.
        </p>
      </section>

      <section className="form-panel" aria-label="Property details">
        <div className="form-panel__label">
          <span className="form-panel__index">Property details</span>
        </div>
        <PredictionForm />
      </section>
    </div>
  );
}
