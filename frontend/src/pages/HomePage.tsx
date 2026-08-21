import PredictionForm from "../components/PredictionForm";

export default function HomePage() {
  return (
    <>
      <header className="app-header">
        <p className="eyebrow">تقدير أسعار العقارات</p>
        <h1>كام سعر بيتك المتوقع؟</h1>
        <p>ادخل تفاصيل العقار وهنطلعلك السعر التقريبي فورًا.</p>
      </header>
      <main className="app-main">
        <PredictionForm />
      </main>
    </>
  );
}
