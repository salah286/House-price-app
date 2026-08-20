export type Furnishing = "Furnished" | "Semi-Furnished" | "Unfurnished";

export type Transaction = "New Property" | "Resale" | "Other" | "Rent/Lease";

export type Ownership =
  | "Freehold"
  | "Co-operative Society"
  | "Power Of Attorney"
  | "Leasehold";

export type Facing =
  | "East"
  | "West"
  | "North"
  | "South"
  | "North - East"
  | "North - West"
  | "South - East"
  | "South -West";

/** Mirrors backend/app/schemas/prediction.py: PredictionRequest */
export interface PredictionRequest {
  location: string;
  carpet_area_sqft: number;
  floor_num: number;
  bathroom: number;
  balcony: number;
  furnishing: Furnishing;
  transaction: Transaction;
  ownership: Ownership;
  facing: Facing;
}

/** Mirrors backend/app/schemas/prediction.py: PredictionResponse */
export interface PredictionResponse {
  predicted_price: number;
}
