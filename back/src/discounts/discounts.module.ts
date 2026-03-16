import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DiscountRule } from './discount-rule.entity';
import { DiscountsService } from './discounts.service';
import { DiscountsController } from './discounts.controller';
import { SagasModule } from '../sagas/sagas.module';

@Module({
  imports: [TypeOrmModule.forFeature([DiscountRule]), SagasModule],
  providers: [DiscountsService],
  controllers: [DiscountsController],
  exports: [DiscountsService],
})
export class DiscountsModule {}
