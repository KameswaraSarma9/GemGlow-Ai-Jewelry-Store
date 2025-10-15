export interface Jewelry {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  description: string;
  imageSequence?: string[];
  videoUrl?: string;
}

export interface CartItem extends Jewelry {
  quantity: number;
}

export interface FullLookAnalysis {
  outfitDescription: string;
  generatedImageUrl: string;
}

export interface StyleQuestion {
  question: string;
  options: string[];
}

// FIX: Add Recommendation interface for style suggestions.
export interface Recommendation {
  jewelry: Jewelry;
  reason: string;
}

export interface BackgroundEnvironment {
  id: string;
  name: string;
  imageUrl: string;
}