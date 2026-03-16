import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './movie.entity';
import { SagasService } from '../sagas/sagas.service';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private readonly movieRepository: Repository<Movie>,
    private readonly sagasService: SagasService,
  ) {}

  findAll(): Promise<Movie[]> {
    return this.movieRepository.find();
  }

  async findByIds(ids: number[]): Promise<Movie[]> {
    return this.movieRepository.findByIds(ids);
  }

  async findOne(id: number): Promise<Movie> {
    const movie = await this.movieRepository.findOne({ where: { id } });
    if (!movie) throw new NotFoundException(`Movie #${id} not found`);
    return movie;
  }

  async create(title: string, price: number, sagaId?: number): Promise<Movie> {
    const movie = this.movieRepository.create({ title, price });
    if (sagaId) {
      movie.saga = await this.sagasService.findOne(sagaId);
    }
    return this.movieRepository.save(movie);
  }

  async update(
    id: number,
    data: { title?: string; price?: number; sagaId?: number | null },
  ): Promise<Movie> {
    const movie = await this.findOne(id);
    if (data.title !== undefined) movie.title = data.title;
    if (data.price !== undefined) movie.price = data.price;
    if (data.sagaId !== undefined) {
      movie.saga = data.sagaId
        ? await this.sagasService.findOne(data.sagaId)
        : null;
    }
    return this.movieRepository.save(movie);
  }

  async remove(id: number): Promise<void> {
    const movie = await this.findOne(id);
    await this.movieRepository.remove(movie);
  }
}
