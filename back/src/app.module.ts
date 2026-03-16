import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MoviesModule } from './movies/movies.module';
import { SagasModule } from './sagas/sagas.module';
import { DiscountsModule } from './discounts/discounts.module';
import { CartModule } from './cart/cart.module';
import { Movie } from './movies/movie.entity';
import { Saga } from './sagas/saga.entity';
import { DiscountRule } from './discounts/discount-rule.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'movie-shop.sqlite',
      entities: [Movie, Saga, DiscountRule],
      synchronize: true,
      logging: false,
    }),
    MoviesModule,
    SagasModule,
    DiscountsModule,
    CartModule,
  ],
})
export class AppModule {}
