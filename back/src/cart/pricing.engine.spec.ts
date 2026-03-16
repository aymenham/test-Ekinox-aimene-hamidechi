import { PricingEngine, CartItem } from './pricing.engine';
import { DiscountRule } from '../discounts/discount-rule.entity';
import { Movie } from '../movies/movie.entity';
import { Saga } from '../sagas/saga.entity';

const bttfSaga: Saga = { id: 1, name: 'Back to the Future', movies: [] };

const makeMovie = (
  id: number,
  title: string,
  saga: Saga | null = null,
): Movie => ({
  id,
  title,
  price: saga ? 15 : 20,
  saga,
});

const makeRule = (
  minDistinctItems: number,
  discountPercent: number,
): DiscountRule => ({
  id: minDistinctItems,
  saga: bttfSaga,
  minDistinctItems,
  discountPercent,
});

const bttf1 = makeMovie(1, 'Back to the Future 1', bttfSaga);
const bttf2 = makeMovie(2, 'Back to the Future 2', bttfSaga);
const bttf3 = makeMovie(3, 'Back to the Future 3', bttfSaga);
const laChevreMovie = makeMovie(4, 'La Chèvre', null);

const rules = [makeRule(2, 10), makeRule(3, 20)];

const cart = (...items: CartItem[]) => items;
const item = (movie: Movie, quantity = 1): CartItem => ({ movie, quantity });

describe('PricingEngine', () => {
  let engine: PricingEngine;

  beforeEach(() => {
    engine = new PricingEngine();
  });

  // Example 1: 3 different BTTF → -20% → 15*3*0.8 = 36
  it('applies 20% discount for 3 distinct BTTF movies', () => {
    const result = engine.compute(
      cart(item(bttf1), item(bttf2), item(bttf3)),
      rules,
    );
    expect(result.totalAfterDiscount).toBe(36);
  });

  // Example 2: 2 different BTTF → -10% → 15*2*0.9 = 27
  it('applies 10% discount for 2 distinct BTTF movies', () => {
    const result = engine.compute(cart(item(bttf1), item(bttf3)), rules);
    expect(result.totalAfterDiscount).toBe(27);
  });

  // Example 3: 1 BTTF → no discount → 15
  it('applies no discount for a single BTTF movie', () => {
    const result = engine.compute(cart(item(bttf1)), rules);
    expect(result.totalAfterDiscount).toBe(15);
  });

  // Example 4: 3 distinct BTTF + 1 extra BTTF2 → 15*4*0.8 = 48
  it('discounts all saga units when 3 distinct are present (example 4)', () => {
    const result = engine.compute(
      cart(item(bttf1), item(bttf2, 2), item(bttf3)),
      rules,
    );
    expect(result.totalAfterDiscount).toBe(48);
  });

  // Example 5: 3 BTTF + La Chèvre → (15*3*0.8) + 20 = 56
  it('mixes saga discount with standalone movie (example 5)', () => {
    const result = engine.compute(
      cart(item(bttf1), item(bttf2), item(bttf3), item(laChevreMovie)),
      rules,
    );
    expect(result.totalAfterDiscount).toBe(56);
  });

  it('returns zero for empty cart', () => {
    const result = engine.compute([], rules);
    expect(result.totalAfterDiscount).toBe(0);
  });

  it('applies no discount when no rules exist', () => {
    const result = engine.compute(cart(item(bttf1), item(bttf2)), []);
    expect(result.totalAfterDiscount).toBe(30);
  });

  it('picks the best (highest) applicable discount rule', () => {
    // 3 distinct → should pick 20% not 10%
    const result = engine.compute(
      cart(item(bttf1), item(bttf2), item(bttf3)),
      rules,
    );
    const sagaLine = result.lines[0];
    expect(sagaLine.discountPercent).toBe(20);
  });
});
