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
import { ParkingService } from '../../domain/services/parking.service';
import { AmenityParkingService } from '../../domain/services/amenity_parking.service';
import { ParkingDto } from '../../domain/dto/parking.dto';
import { PaginateOptions } from 'src/domain/services/crud.service';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaginateResponseDto } from 'src/domain/dto/paginated-response.dto';
import { Parking } from 'src/domain/entities/parking.entity';
import { ILike } from 'typeorm';
import { RequirePermission } from '../decorators/require-permission.decorator';
import { AppPermissions } from '../enums/permission.enum';

@ApiTags('parkings')
@Controller('parkings')
export class ParkingController {
constructor(
    private readonly _service: ParkingService,
    private readonly _serviceAmenityParking: AmenityParkingService,
  ) {}

  /**
   *
   * @returns {PaginateResponseDto{}} Returns all parkings with theirs pagination
   * @param res
   * @param options
   */
  @ApiOperation({ summary: 'Read all parkings' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Parkings has been successfully finded.',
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
  @RequirePermission(AppPermissions.ReadParking)
  @Get()
  public async findAll(@Response() res, @Query() options: PaginateOptions) {
    const { page, offset, search } = options;

    const parkings = await this._service.paginate({
      page,
      offset,
      order: { idParking: 'DESC' },
      relations: ['amenitiesParkings'],
      where: [
        ...(search !== null && search !== undefined && search != ''
          ? [
              {
                location: ILike(`%${search}%`),
              },
              {
                name: ILike(`%${search}%`),
              },
            ]
          : []),
      ],
    });
    return res.status(HttpStatus.OK).json(parkings);
  }

  /**
   *
   * @returns {Parking{}} Returns a parking by id
   * @param res
   * @param param
   */
  @ApiOperation({ summary: 'Search a parking' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The id has been successfully finded.',
    type: Parking,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Parking doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.ReadParking)
  @Get('/:id')
  public async findOne(@Response() res, @Param() param) {
    const parking = await this._service.findOne({
      where: { idParking: param.id },
      relations: ['amenitiesParkings'],
    });

    if (parking) return res.status(HttpStatus.OK).json(parking);

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Parking doesn't exist" });
  }

  /**
   *
   * @returns {Parking{}} Returns a new parking
   * @param res
   * @param parkingDto
   */
  @ApiOperation({ summary: 'Create parking' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully created.',
    type: Parking,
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
    description: 'Parking already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.CreateParking)
  @Post()
  public async create(@Response() res, @Body() parkingDto: ParkingDto) {
    const parkingExists = await this._service.findOne({
      where: { name: parkingDto.name },
    });
    if (parkingExists) {
      return res
        .status(HttpStatus.FOUND)
        .json({ message: 'Parking already exists' });
    }
    const parking = await this._service.create(parkingDto);
    const parkingCreated = await this._service.findOne({
      where: { idParking: parking.idParking },
    });

    if (parkingDto?.amenitiesParkings?.length > 0) {
        parkingDto.amenitiesParkings.map(async (item) => {
            const amenityParkingExists = await this._serviceAmenityParking.findAll({
              where: {
                idParking: parkingCreated.idParking,
                idAmenity: Number(item),
              },
            });
            if (amenityParkingExists.length == 0) {
              const objDto = {
                idParking: parkingCreated.idParking,
                idAmenity: Number(item),
              };
              await this._serviceAmenityParking.create(objDto);
            }
        })
    }
    return res.status(HttpStatus.OK).json(parking);
  }

  /**
   *
   * @returns {Parking{}} Returns a updated parking
   * @param param
   * @param res
   * @param body
   */
  @ApiOperation({ summary: 'Update parking' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully updated.',
    type: Parking,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Parking doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiResponse({
    status: HttpStatus.FOUND,
    description: 'Parking already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.UpdateParking)
  @Patch('/:id')
  public async update(@Param() param, @Response() res, @Body() body) {
    const parkingExists = await this._service.findOne({
      where: { name: body.name },
    });
    if (parkingExists && param.id != parkingExists.idParking) {
      return res
        .status(HttpStatus.FOUND)
        .json({ message: 'Parking already exists' });
    }

    const options = { where: { idParking: param.id } };
    const { amenitiesParkings, ...rest } = body;
    const parkingUpdated = await this._service.update(rest, options);

    if (parkingUpdated) {
        if (body?.amenitiesParkings?.length > 0) {
            const amenityParkings = await this._serviceAmenityParking.findAll({
              where: { idParking: body.idParking },
            });

            const currentAmenities = amenityParkings.map(
              (amenityparking) => amenityparking.idAmenity,
            );

            const newAmenitiesParkings = body.amenitiesParkings;

            const missingAmenities = currentAmenities.filter(
              (amenity) => !newAmenitiesParkings.includes(amenity),
            );

            const addedAmenities = newAmenitiesParkings.filter(
              (amenity) => !currentAmenities.includes(amenity),
            );

            if (missingAmenities.length > 0) {
              for (const element of missingAmenities) {
                await this._serviceAmenityParking.delete({
                  where: { idParking: body.idParking, idAmenity: Number(element) },
                });
              }
            }

            if (addedAmenities.length > 0) {
              for (const element of addedAmenities) {
                await this._serviceAmenityParking.create({
                  idParking: body.idParking,
                  idAmenity: Number(element),
                });
              }
            }
        }
        return res.status(HttpStatus.OK).json(parkingUpdated);

    }
    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Parking doesn't exist" });
  }

  @ApiOperation({ summary: 'Delete parking' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully Delete.',
    type: Parking,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Parking doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.DeleteParking)
  @Delete('/:id')
  public async delete(@Param() param, @Response() res) {
    const parking = await this._service.softDelete({
      where: { idParking: param.id },
    });
    if (parking) {
      return res.status(HttpStatus.OK).json(parking);
    }
    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: 'Parking does not exist' });
  }
}
