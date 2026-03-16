import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Saga } from './saga.entity';
import { SagasService } from './sagas.service';
import { SagasController } from './sagas.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Saga])],
  providers: [SagasService],
  controllers: [SagasController],
  exports: [SagasService],
})
export class SagasModule {}
