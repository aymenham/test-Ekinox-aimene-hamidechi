import { Controller, Post, Body } from '@nestjs/common';
import { CartService, CartRequestItem } from './cart.service';
import { IsNumber, IsPositive, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class CartItemDto implements CartRequestItem {
  @IsNumber()
  movieId: number;

  @IsNumber()
  @IsPositive()
  quantity: number;
}

class ComputeCartDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CartItemDto)
  items: CartItemDto[];
}

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post('compute')
  compute(@Body() body: ComputeCartDto) {
    return this.cartService.computeCart(body.items);
  }
}
