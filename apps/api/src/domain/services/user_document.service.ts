import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository } from 'typeorm';
import { UserDocument } from '../entities/user_document.entity';

@Injectable()
export class UserDocumentService extends CrudService<UserDocument> {
constructor(
    @InjectRepository(UserDocument)
    private readonly repository: Repository<UserDocument>,
  ) {
    super(repository);
  }
}
