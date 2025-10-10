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
import { AmenityService } from '../../domain/services/amenity.service';
import { AmenityDto } from '../../domain/dto/amenity.dto';
import { PaginateOptions } from 'src/domain/services/crud.service';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaginateResponseDto } from 'src/domain/dto/paginated-response.dto';
import { Amenity } from 'src/domain/entities/amenity.entity';
import { ILike } from 'typeorm';
import { RequirePermission } from '../decorators/require-permission.decorator';
import { AppPermissions } from '../enums/permission.enum';

@ApiTags('amenities')
@Controller('amenities')
export class AmenityController {
constructor(
    private readonly _service: AmenityService,
  ) {}

  /**
   *
   * @returns {PaginateResponseDto{}} Returns all amenities with theirs pagination
   * @param res
   * @param options
   */
  @ApiOperation({ summary: 'Read all amenities' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Amenities has been successfully finded.',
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
  // @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.ReadAmenity)
  @Get()
  public async findAll(@Response() res, @Query() options: PaginateOptions) {
    const { page, offset, search } = options;

    const amenities = await this._service.paginate({
      page,
      offset,
      order: { idAmenity: 'DESC' },
      where: [
        ...(search !== null && search !== undefined && search != ''
          ? [
              {
                icon: ILike(`%${search}%`),
              },
              {
                name: ILike(`%${search}%`),
              },
            ]
          : []),
      ],
    });
    return res.status(HttpStatus.OK).json(amenities);
  }

  /**
   *
   * @returns {Amenity{}} Returns a amenity by id
   * @param res
   * @param param
   */
  @ApiOperation({ summary: 'Search a amenity' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The id has been successfully finded.',
    type: Amenity,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Amenity doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.ReadAmenity)
  @Get('/:id')
  public async findOne(@Response() res, @Param() param) {
    const amenity = await this._service.findOne({
      where: { idAmenity: param.id },
    });

    if (amenity) return res.status(HttpStatus.OK).json(amenity);

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Amenity doesn't exist" });
  }

  /**
   *
   * @returns {Amenity{}} Returns a new amenity
   * @param res
   * @param amenityDto
   */
  @ApiOperation({ summary: 'Create amenity' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully created.',
    type: Amenity,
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
    description: 'Amenity already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.CreateAmenity)
  @Post()
  public async create(@Response() res, @Body() amenityDto: AmenityDto) {
    const amenityExists = await this._service.findOne({
      where: { name: amenityDto.name },
    });
    if (amenityExists) {
      return res
        .status(HttpStatus.FOUND)
        .json({ message: 'Amenity already exists' });
    }
    const amenity = await this._service.create(amenityDto);
    return res.status(HttpStatus.OK).json(amenity);
  }

  /**
   *
   * @returns {Amenity{}} Returns a updated amenity
   * @param param
   * @param res
   * @param body
   */
  @ApiOperation({ summary: 'Update amenity' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully updated.',
    type: Amenity,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Amenity doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiResponse({
    status: HttpStatus.FOUND,
    description: 'Amenity already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.UpdateAmenity)
  @Patch('/:id')
  public async update(@Param() param, @Response() res, @Body() body) {
    const amenityExists = await this._service.findOne({
      where: { name: body.name },
    });
    if (amenityExists && param.id != amenityExists.idAmenity) {
      return res
        .status(HttpStatus.FOUND)
        .json({ message: 'Amenity already exists' });
    }

    const options = { where: { idAmenity: param.id } };
    const amenityUpdated = await this._service.update(body, options);

    if (amenityUpdated) return res.status(HttpStatus.OK).json(amenityUpdated);

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Amenity doesn't exist" });
  }

  @ApiOperation({ summary: 'Delete amenity' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully Delete.',
    type: Amenity,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Amenity doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.DeleteAmenity)
  @Delete('/:id')
  public async delete(@Param() param, @Response() res) {
    const amenity = await this._service.softDelete({
      where: { idAmenity: param.id },
    });
    if (amenity) {
      return res.status(HttpStatus.OK).json(amenity);
    }
    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: 'Amenity does not exist' });
  }
}
