import { Injectable } from '@nestjs/common';
import { MoviesService } from '../movies/movies.service';
import { DiscountsService } from '../discounts/discounts.service';
import { PricingEngine, CartItem, PricingBreakdown } from './pricing.engine';

export interface CartRequestItem {
  movieId: number;
  quantity: number;
}

@Injectable()
export class CartService {
  constructor(
    private readonly moviesService: MoviesService,
    private readonly discountsService: DiscountsService,
    private readonly pricingEngine: PricingEngine,
  ) {}

  async computeCart(
    requestItems: CartRequestItem[],
  ): Promise<PricingBreakdown> {
    const [movies, rules] = await Promise.all([
      this.moviesService.findAll(),
      this.discountsService.findAll(),
    ]);

    const movieMap = new Map(movies.map((m) => [m.id, m]));

    const cartItems: CartItem[] = requestItems.map((ri) => {
      const movie = movieMap.get(ri.movieId);
      if (!movie) throw new Error(`Movie #${ri.movieId} not found`);
      return { movie, quantity: ri.quantity };
    });

    return this.pricingEngine.compute(cartItems, rules);
  }
}
