import { useState } from "react";
import { CartEntry, Movie, PricingBreakdown } from "../types/index";
import { cartApi } from "../api/cart.api";
import {
  addToCart,
  removeFromCart,
  decrementInCart,
  clearCart,
  cartToApiPayload,
  getTotalItems,
} from "../domain/cart.domain";

export function useCart() {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [breakdown, setBreakdown] = useState<PricingBreakdown | null>(null);
  const [computing, setComputing] = useState(false);

  const add = (movie: Movie) => setCart((c) => addToCart(c, movie));
  const remove = (movieId: number) =>
    setCart((c) => removeFromCart(c, movieId));
  const decrement = (movieId: number) =>
    setCart((c) => decrementInCart(c, movieId));
  const clear = () => {
    setCart(clearCart());
    setBreakdown(null);
  };

  const compute = async () => {
    if (cart.length === 0) return;
    setComputing(true);
    try {
      const result = await cartApi.compute(cartToApiPayload(cart));
      setBreakdown(result);
    } finally {
      setComputing(false);
    }
  };

  return {
    cart,
    breakdown,
    computing,
    totalItems: getTotalItems(cart),
    add,
    remove,
    decrement,
    clear,
    compute,
  };
}
