import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository } from 'typeorm';
import { AmenityParking } from '../entities/amenity_parking.entity';

@Injectable()
export class AmenityParkingService extends CrudService<AmenityParking> {
constructor(
    @InjectRepository(AmenityParking)
    private readonly repository: Repository<AmenityParking>,
  ) {
    super(repository);
  }
}
