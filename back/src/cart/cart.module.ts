import { Module } from '@nestjs/common';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';
import { PricingEngine } from './pricing.engine';
import { MoviesModule } from '../movies/movies.module';
import { DiscountsModule } from '../discounts/discounts.module';

@Module({
  imports: [MoviesModule, DiscountsModule],
  controllers: [CartController],
  providers: [CartService, PricingEngine],
})
export class CartModule {}
