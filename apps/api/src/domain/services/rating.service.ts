import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository } from 'typeorm';
import { Rating } from '../entities/rating.entity';

@Injectable()
export class RatingService extends CrudService<Rating> {
constructor(
    @InjectRepository(Rating)
    private readonly repository: Repository<Rating>,
  ) {
    super(repository);
  }
}
