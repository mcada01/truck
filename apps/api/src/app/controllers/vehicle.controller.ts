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
import { VehicleService } from '../../domain/services/vehicle.service';
import { VehicleDto } from '../../domain/dto/vehicle.dto';
import { PaginateOptions } from 'src/domain/services/crud.service';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaginateResponseDto } from 'src/domain/dto/paginated-response.dto';
import { Vehicle } from 'src/domain/entities/vehicle.entity';
import { ILike } from 'typeorm';
import { RequirePermission } from '../decorators/require-permission.decorator';
import { AppPermissions } from '../enums/permission.enum';
import { UserService } from '../../domain/services/user.service';

@ApiTags('vehicles')
@Controller('vehicles')
export class VehicleController {
constructor(
    private readonly _service: VehicleService,
    private readonly _serviceUser: UserService,
  ) {}

  /**
   *
   * @returns {PaginateResponseDto{}} Returns all vehicles with theirs pagination
   * @param res
   * @param options
   */
  @ApiOperation({ summary: 'Read all vehicles' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Vehicles has been successfully finded.',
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
  @RequirePermission(AppPermissions.ReadVehicle)
  @Get()
  public async findAll(@Response() res, @Query() options: PaginateOptions) {
    const { page, offset, search } = options;

    const vehicles = await this._service.paginate({
      page,
      offset,
      order: { idVehicle: 'DESC' },
      relations: ['user'],
      where: [
        ...(search !== null && search !== undefined && search != ''
          ? [
              {
                brand: ILike(`%${search}%`),
              },
              {
                model: ILike(`%${search}%`),
              },
              {
                licensePlate: ILike(`%${search}%`),
              },
            ]
          : []),
      ],
    });
    return res.status(HttpStatus.OK).json(vehicles);
  }

  /**
   *
   * @returns {Vehicle{}} Returns a vehicle by id
   * @param res
   * @param param
   */
  @ApiOperation({ summary: 'Search a vehicle' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The id has been successfully finded.',
    type: Vehicle,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Vehicle doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.ReadVehicle)
  @Get('/:id')
  public async findOne(@Response() res, @Param() param) {
    const vehicle = await this._service.findOne({
      relations: ['user'],
      where: { idVehicle: param.id },
    });

    if (vehicle) return res.status(HttpStatus.OK).json(vehicle);

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Vehicle doesn't exist" });
  }

  /**
   *
   * @returns {Vehicle{}} Returns a new vehicle
   * @param res
   * @param vehicleDto
   */
  @ApiOperation({ summary: 'Create vehicle' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully created.',
    type: Vehicle,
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
    description: 'Vehicle already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.CreateVehicle)
  @Post()
  public async create(@Response() res, @Body() vehicleDto: VehicleDto) {
    const vehicleExists = await this._service.findOne({
      where: { idUser: vehicleDto.idUser },
    });

    if (vehicleExists) {
      return res
        .status(HttpStatus.FOUND)
        .json({ message: 'User already have a vehicle registered' });
    }

    const plateExists = await this._service.findOne({
      where: { licensePlate: vehicleDto.licensePlate },
    });

    if (plateExists) {
      return res
        .status(HttpStatus.FOUND)
        .json({ message: 'License plate already exists' });
    }

    const vehicle = await this._service.create(vehicleDto);

    const vehicleUser = await this._serviceUser.findOne({
      where: { idUser: vehicleDto.idUser },
    });

    vehicleUser.idVehicle = vehicle.idVehicle;
    await this._serviceUser.update(vehicleUser, { where: { idUser: vehicleDto.idUser } });

    return res.status(HttpStatus.OK).json(vehicle);
  }

  /**
   *
   * @returns {Vehicle{}} Returns a updated vehicle
   * @param param
   * @param res
   * @param body
   */
  @ApiOperation({ summary: 'Update vehicle' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully updated.',
    type: Vehicle,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Vehicle doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiResponse({
    status: HttpStatus.FOUND,
    description: 'Vehicle already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.UpdateVehicle)
  @Patch('/:id')
  public async update(@Param() param, @Response() res, @Body() body) {
    const vehicleExists = await this._service.findOne({
      where: { licensePlate: body.licensePlate },
    });
    if (vehicleExists && param.id != vehicleExists.idVehicle) {
      return res
        .status(HttpStatus.FOUND)
        .json({ message: 'License plate already exists' });
    }

    const options = { where: { idVehicle: param.id } };
    const vehicleUpdated = await this._service.update(body, options);

    if (vehicleUpdated) return res.status(HttpStatus.OK).json(vehicleUpdated);

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Vehicle doesn't exist" });
  }

  @ApiOperation({ summary: 'Delete vehicle' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully Delete.',
    type: Vehicle,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Vehicle doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.DeleteVehicle)
  @Delete('/:id')
  public async delete(@Param() param, @Response() res) {
    const vehicle = await this._service.softDelete({
      where: { idVehicle: param.id },
    });
    if (vehicle) {
        const vehicleUser = await this._serviceUser.findOne({
            where: { idVehicle: param.id },
        });

        vehicleUser.idVehicle = null;
        await this._serviceUser.update(vehicleUser, { where: { idUser: vehicleUser.idUser } });

        return res.status(HttpStatus.OK).json(vehicle);
    }

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: 'Vehicle does not exist' });
  }
}
