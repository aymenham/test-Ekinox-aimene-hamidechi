import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { SagasService } from './sagas.service';
import { IsString, IsNotEmpty } from 'class-validator';

class CreateSagaDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}

@Controller('sagas')
export class SagasController {
  constructor(private readonly sagasService: SagasService) {}

  @Get()
  findAll() {
    return this.sagasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.sagasService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateSagaDto) {
    return this.sagasService.create(body.name);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: CreateSagaDto) {
    return this.sagasService.update(id, body.name);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.sagasService.remove(id);
  }
}
