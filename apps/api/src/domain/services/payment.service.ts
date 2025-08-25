import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository } from 'typeorm';
import { Payment } from '../entities/payment.entity';

@Injectable()
export class PaymentService extends CrudService<Payment> {
constructor(
    @InjectRepository(Payment)
    private readonly repository: Repository<Payment>,
  ) {
    super(repository);
  }
}
