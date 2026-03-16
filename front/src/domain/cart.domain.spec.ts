import {
  addToCart,
  removeFromCart,
  decrementInCart,
  clearCart,
  cartToApiPayload,
  getTotalItems,
} from "./cart.domain";
import { Movie, CartEntry } from "../types/index";

const bttfSaga = { id: 1, name: "Back to the Future" };
const movie1: Movie = { id: 1, title: "BTTF 1", price: 15, saga: bttfSaga };
const movie2: Movie = { id: 2, title: "BTTF 2", price: 15, saga: bttfSaga };
const movie3: Movie = { id: 3, title: "La Chèvre", price: 20, saga: null };

describe("cart.domain", () => {
  describe("addToCart", () => {
    it("adds a new movie to an empty cart", () => {
      const result = addToCart([], movie1);
      expect(result).toHaveLength(1);
      expect(result[0].quantity).toBe(1);
    });

    it("increments quantity for an existing movie", () => {
      const cart: CartEntry[] = [{ movie: movie1, quantity: 1 }];
      const result = addToCart(cart, movie1);
      expect(result).toHaveLength(1);
      expect(result[0].quantity).toBe(2);
    });

    it("adds different movies as separate entries", () => {
      const cart = addToCart([], movie1);
      const result = addToCart(cart, movie2);
      expect(result).toHaveLength(2);
    });
  });

  describe("removeFromCart", () => {
    it("removes a movie regardless of quantity", () => {
      const cart: CartEntry[] = [
        { movie: movie1, quantity: 3 },
        { movie: movie2, quantity: 1 },
      ];
      expect(removeFromCart(cart, movie1.id)).toHaveLength(1);
    });
  });

  describe("decrementInCart", () => {
    it("decrements quantity by 1", () => {
      const cart: CartEntry[] = [{ movie: movie1, quantity: 3 }];
      expect(decrementInCart(cart, movie1.id)[0].quantity).toBe(2);
    });

    it("removes the entry when quantity reaches 0", () => {
      const cart: CartEntry[] = [{ movie: movie1, quantity: 1 }];
      expect(decrementInCart(cart, movie1.id)).toHaveLength(0);
    });
  });

  describe("clearCart", () => {
    it("returns an empty array", () => {
      expect(clearCart()).toEqual([]);
    });
  });

  describe("cartToApiPayload", () => {
    it("maps cart entries to API shape", () => {
      const cart: CartEntry[] = [
        { movie: movie1, quantity: 2 },
        { movie: movie3, quantity: 1 },
      ];
      expect(cartToApiPayload(cart)).toEqual([
        { movieId: 1, quantity: 2 },
        { movieId: 3, quantity: 1 },
      ]);
    });
  });

  describe("getTotalItems", () => {
    it("sums all quantities", () => {
      const cart: CartEntry[] = [
        { movie: movie1, quantity: 3 },
        { movie: movie2, quantity: 2 },
      ];
      expect(getTotalItems(cart)).toBe(5);
    });
  });
});
