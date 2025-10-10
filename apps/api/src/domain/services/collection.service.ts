import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository } from 'typeorm';
import { Collection } from '../entities/collection.entity';

@Injectable()
export class CollectionService extends CrudService<Collection> {
constructor(
    @InjectRepository(Collection)
    private readonly repository: Repository<Collection>,
  ) {
    super(repository);
  }
}
