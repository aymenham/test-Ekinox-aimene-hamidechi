import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { DiscountsService } from './discounts.service';
import { IsNumber, IsPositive, Min, Max } from 'class-validator';

class CreateDiscountRuleDto {
  @IsNumber()
  @IsPositive()
  sagaId: number;

  @IsNumber()
  @Min(2)
  minDistinctItems: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  discountPercent: number;
}

class UpdateDiscountRuleDto {
  @IsNumber()
  @Min(2)
  minDistinctItems?: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  discountPercent?: number;
}

@Controller('discount-rules')
export class DiscountsController {
  constructor(private readonly discountsService: DiscountsService) {}

  @Get()
  findAll(@Query('sagaId') sagaId?: string) {
    if (sagaId) return this.discountsService.findBySaga(Number(sagaId));
    return this.discountsService.findAll();
  }

  @Post()
  create(@Body() body: CreateDiscountRuleDto) {
    return this.discountsService.create(
      body.sagaId,
      body.minDistinctItems,
      body.discountPercent,
    );
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateDiscountRuleDto,
  ) {
    return this.discountsService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.discountsService.remove(id);
  }
}
