import type { PredictionRequest, PredictionResponse } from "../types/prediction";

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

export async function predictPrice(
  payload: PredictionRequest
): Promise<PredictionResponse> {
  const response = await fetch(`${BASE_URL}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.detail || "حصل خطأ أثناء التواصل مع السيرفر.");
  }

  return response.json();
}

export async function fetchLocations(): Promise<string[]> {
  const response = await fetch("/data/locations.json");
  if (!response.ok) return [];
  return response.json();
}
