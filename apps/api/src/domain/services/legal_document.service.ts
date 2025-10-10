import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository } from 'typeorm';
import { LegalDocument } from '../entities/legal_document.entity';

@Injectable()
export class LegalDocumentService extends CrudService<LegalDocument> {
constructor(
    @InjectRepository(LegalDocument)
    private readonly repository: Repository<LegalDocument>,
  ) {
    super(repository);
  }
}
