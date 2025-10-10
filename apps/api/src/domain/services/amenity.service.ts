import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository } from 'typeorm';
import { Amenity } from '../entities/amenity.entity';

@Injectable()
export class AmenityService extends CrudService<Amenity> {
constructor(
    @InjectRepository(Amenity)
    private readonly repository: Repository<Amenity>,
  ) {
    super(repository);
  }
}
