import { CartEntry, Movie } from "../types/index";

export function addToCart(cart: CartEntry[], movie: Movie): CartEntry[] {
  const existing = cart.find((e) => e.movie.id === movie.id);
  if (existing) {
    return cart.map((e) =>
      e.movie.id === movie.id ? { ...e, quantity: e.quantity + 1 } : e,
    );
  }
  return [...cart, { movie, quantity: 1 }];
}

export function removeFromCart(
  cart: CartEntry[],
  movieId: number,
): CartEntry[] {
  return cart.filter((e) => e.movie.id !== movieId);
}

export function decrementInCart(
  cart: CartEntry[],
  movieId: number,
): CartEntry[] {
  return cart
    .map((e) =>
      e.movie.id === movieId ? { ...e, quantity: e.quantity - 1 } : e,
    )
    .filter((e) => e.quantity > 0);
}

export function clearCart(): CartEntry[] {
  return [];
}

export function cartToApiPayload(
  cart: CartEntry[],
): { movieId: number; quantity: number }[] {
  return cart.map((e) => ({ movieId: e.movie.id, quantity: e.quantity }));
}

export function getTotalItems(cart: CartEntry[]): number {
  return cart.reduce((sum, e) => sum + e.quantity, 0);
}
