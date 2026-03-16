export interface Saga {
  id: number;
  name: string;
  movies?: Movie[];
}

export interface Movie {
  id: number;
  title: string;
  price: number;
  saga: Saga | null;
}

export interface DiscountRule {
  id: number;
  saga: Saga;
  minDistinctItems: number;
  discountPercent: number;
}

export interface CartEntry {
  movie: Movie;
  quantity: number;
}

export interface LineBreakdown {
  label: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  discountPercent: number;
  discountedSubtotal: number;
}

export interface PricingBreakdown {
  lines: LineBreakdown[];
  totalBeforeDiscount: number;
  totalAfterDiscount: number;
  savings: number;
}
