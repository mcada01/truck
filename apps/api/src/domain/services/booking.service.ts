import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository } from 'typeorm';
import { Booking } from '../entities/booking.entity';

@Injectable()
export class BookingService extends CrudService<Booking> {
constructor(
    @InjectRepository(Booking)
    private readonly repository: Repository<Booking>,
  ) {
    super(repository);
  }
}
