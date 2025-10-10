import {
    Body,
Controller,
Delete,
Get,
HttpStatus,
Param,
Patch,
Post,
Query,
Response,
UseGuards,
} from '@nestjs/common';
import { LegalDocumentService } from '../../domain/services/legal_document.service';
import { LegalDocumentDto } from '../../domain/dto/legal_document.dto';
import { PaginateOptions } from 'src/domain/services/crud.service';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaginateResponseDto } from 'src/domain/dto/paginated-response.dto';
import { LegalDocument } from 'src/domain/entities/legal_document.entity';
import { ILike } from 'typeorm';
import { RequirePermission } from '../decorators/require-permission.decorator';
import { AppPermissions } from '../enums/permission.enum';

@ApiTags('legalDocuments')
@Controller('legalDocuments')
export class LegalDocumentController {
constructor(
    private readonly _service: LegalDocumentService,
  ) {}

  /**
   *
   * @returns {PaginateResponseDto{}} Returns all legalDocuments with theirs pagination
   * @param res
   * @param options
   */
  @ApiOperation({ summary: 'Read all legalDocuments' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'LegalDocuments has been successfully finded.',
    type: PaginateResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiQuery({
    name: 'page',
    type: Number,
    required: false,
  })
  @ApiQuery({
    name: 'offset',
    type: Number,
    required: false,
  })
  @ApiQuery({
    name: 'search',
    type: String,
    required: false,
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.ReadLegalDocument)
  @Get()
  public async findAll(@Response() res, @Query() options: PaginateOptions) {
    const { page, offset, search } = options;

    const legalDocuments = await this._service.paginate({
      page,
      offset,
      order: { idLegalDocument: 'DESC' },
      where: [
        ...(search !== null && search !== undefined && search != ''
          ? [
              {
                name: ILike(`%${search}%`),
              },
            ]
          : []),
      ],
    });
    return res.status(HttpStatus.OK).json(legalDocuments);
  }

  /**
   *
   * @returns {LegalDocument{}} Returns a legalDocument by id
   * @param res
   * @param param
   */
  @ApiOperation({ summary: 'Search a legalDocument' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The id has been successfully finded.',
    type: LegalDocument,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "LegalDocument doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.ReadLegalDocument)
  @Get('/:id')
  public async findOne(@Response() res, @Param() param) {
    const legalDocument = await this._service.findOne({
      where: { idLegalDocument: param.id },
    });

    if (legalDocument) return res.status(HttpStatus.OK).json(legalDocument);

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "LegalDocument doesn't exist" });
  }

  /**
   *
   * @returns {LegalDocument{}} Returns a new legalDocument
   * @param res
   * @param legalDocumentDto
   */
  @ApiOperation({ summary: 'Create legalDocument' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully created.',
    type: LegalDocument,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiResponse({
    status: HttpStatus.FOUND,
    description: 'LegalDocument already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.CreateLegalDocument)
  @Post()
  public async create(@Response() res, @Body() legalDocumentDto: LegalDocumentDto) {
    const legalDocumentExists = await this._service.findOne({
      where: { name: legalDocumentDto.name },
    });
    if (legalDocumentExists) {
      return res
        .status(HttpStatus.FOUND)
        .json({ message: 'LegalDocument already exists' });
    }
    const legalDocument = await this._service.create(legalDocumentDto);
    return res.status(HttpStatus.OK).json(legalDocument);
  }

  /**
   *
   * @returns {LegalDocument{}} Returns a updated legalDocument
   * @param param
   * @param res
   * @param body
   */
  @ApiOperation({ summary: 'Update legalDocument' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully updated.',
    type: LegalDocument,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "LegalDocument doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiResponse({
    status: HttpStatus.FOUND,
    description: 'LegalDocument already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.UpdateLegalDocument)
  @Patch('/:id')
  public async update(@Param() param, @Response() res, @Body() body) {
    const legalDocumentExists = await this._service.findOne({
      where: { name: body.name },
    });
    if (legalDocumentExists && param.id != legalDocumentExists.idLegalDocument) {
      return res
        .status(HttpStatus.FOUND)
        .json({ message: 'LegalDocument already exists' });
    }

    const options = { where: { idLegalDocument: param.id } };
    const legalDocumentUpdated = await this._service.update(body, options);

    if (legalDocumentUpdated) return res.status(HttpStatus.OK).json(legalDocumentUpdated);

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "LegalDocument doesn't exist" });
  }

  @ApiOperation({ summary: 'Delete legalDocument' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully Delete.',
    type: LegalDocument,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "LegalDocument doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.DeleteLegalDocument)
  @Delete('/:id')
  public async delete(@Param() param, @Response() res) {
    const legalDocument = await this._service.softDelete({
      where: { idLegalDocument: param.id },
    });
    if (legalDocument) {
      return res.status(HttpStatus.OK).json(legalDocument);
    }
    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: 'LegalDocument does not exist' });
  }
}
