import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SagasService } from './sagas/sagas.service';
import { MoviesService } from './movies/movies.service';
import { DiscountsService } from './discounts/discounts.service';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const sagasService = app.get(SagasService);
  const moviesService = app.get(MoviesService);
  const discountsService = app.get(DiscountsService);

  console.log(' Seeding database...');

  // Create BTTF saga
  const bttfSaga = await sagasService.create('Back to the Future');

  // Create BTTF movies
  await moviesService.create('Back to the Future 1', 15, bttfSaga.id);
  await moviesService.create('Back to the Future 2', 15, bttfSaga.id);
  await moviesService.create('Back to the Future 3', 15, bttfSaga.id);

  // Discount rules for BTTF
  await discountsService.create(bttfSaga.id, 2, 10);
  await discountsService.create(bttfSaga.id, 3, 20);

  // Other movies at 20€
  await moviesService.create('La Chèvre', 20);

  console.log('Database seeded successfully!');
  await app.close();
}

seed().catch(console.error);
