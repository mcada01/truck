import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository } from 'typeorm';
import { Parking } from '../entities/parking.entity';

@Injectable()
export class ParkingService extends CrudService<Parking> {
constructor(
    @InjectRepository(Parking)
    private readonly repository: Repository<Parking>,
  ) {
    super(repository);
  }
}
