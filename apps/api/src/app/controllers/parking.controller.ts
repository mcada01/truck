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
UploadedFiles,
UseInterceptors,
} from '@nestjs/common';
import { ParkingService } from '../../domain/services/parking.service';
import { AmenityParkingService } from '../../domain/services/amenity_parking.service';
import { ParkingDto } from '../../domain/dto/parking.dto';
import { PaginateOptions } from 'src/domain/services/crud.service';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaginateResponseDto } from 'src/domain/dto/paginated-response.dto';
import { Parking } from 'src/domain/entities/parking.entity';
import { ILike, Raw } from 'typeorm';
import { RequirePermission } from '../decorators/require-permission.decorator';
import { AppPermissions } from '../enums/permission.enum';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { join } from 'path';
import * as fs from 'fs';
import * as path from 'path';
import { ParkingImagesService } from '../../domain/services/parking_images.service';

@ApiTags('parkings')
@Controller('parkings')
export class ParkingController {
constructor(
    private readonly _service: ParkingService,
    private readonly _serviceAmenityParking: AmenityParkingService,
    private readonly _serviceParkingImages: ParkingImagesService,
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
      relations: ['amenitiesParkings', 'images'],
      where: search
          ? {
              name: Raw(alias => `${alias} ILIKE '%${search}%' OR "parking"."location" ILIKE '%${search}%'`)
            }
          : {}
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
  @UseInterceptors(
      FilesInterceptor('images', 20, {
        storage: diskStorage({
          destination: (req, file, cb) => {
              const rootPath = process.cwd();
              const uploadPath = path.resolve(rootPath, 'uploads', 'parkings');

              if (!fs.existsSync(uploadPath)) {
                fs.mkdirSync(uploadPath, { recursive: true });
              }

              cb(null, uploadPath);
          },
          filename: (req, file, cb) => {
            const ext = file.originalname.split('.').pop();
            const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}.${ext}`;
            cb(null, unique);
          },
        })
      }))
  @Post()
  public async create(@Response() res, @Body() parkingDto: ParkingDto, @UploadedFiles() images: Express.Multer.File[]) {
    parkingDto.amenitiesParkings = parkingDto.amenitiesParkings
        ? JSON.parse(parkingDto.amenitiesParkings)
        : [];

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

    if (images && images.length > 0) {
      await this._serviceParkingImages.saveImages(
        parking.idParking,
        parkingDto.name,
        images
      );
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
  @UseInterceptors(
      FilesInterceptor('images', 20, {
        storage: diskStorage({
          destination: (req, file, cb) => {
              const rootPath = process.cwd();
              const uploadPath = path.resolve(rootPath, 'uploads', 'parkings');

              if (!fs.existsSync(uploadPath)) {
                fs.mkdirSync(uploadPath, { recursive: true });
              }

              cb(null, uploadPath);
          },
          filename: (req, file, cb) => {
            const ext = file.originalname.split('.').pop();
            const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}.${ext}`;
            cb(null, unique);
          },
        })
      }))
  public async update(@Param() param, @Response() res, @Body() body, @UploadedFiles() uploadedImages: Express.Multer.File[]) {
      let { amenitiesParkings, deleteImages, newImages, images: imagesFromBody,  ...rest } = body;

      if (typeof amenitiesParkings === "string") {
        try {
          amenitiesParkings = JSON.parse(amenitiesParkings);
        } catch {
          amenitiesParkings = [];
        }
      }

      if (!Array.isArray(amenitiesParkings)) {
        amenitiesParkings = [];
      }

      if (typeof deleteImages === "string") {
        try {
          deleteImages = JSON.parse(deleteImages);
        } catch {
          deleteImages = deleteImages.split(",").map(Number);
        }
      }

      if (!Array.isArray(deleteImages)) {
        deleteImages = [];
      }

      const parkingExists = await this._service.findOne({
        where: { name: body.name },
      });

      if (parkingExists && param.id != parkingExists.idParking) {
        return res.status(HttpStatus.FOUND).json({ message: 'Parking already exists' });
      }

      const options = { where: { idParking: param.id } };

      const parkingUpdated = await this._service.update(rest, options);

      if (parkingUpdated) {

        const amenityParkingsDB = await this._serviceAmenityParking.findAll({
          where: { idParking: Number(param.id) },
        });

        const currentAmenities = amenityParkingsDB.map(a => a.idAmenity);
        const newAmenities = amenitiesParkings;

        const missingAmenities = currentAmenities.filter(a => !newAmenities.includes(a));
        const addedAmenities = newAmenities.filter(a => !currentAmenities.includes(a));

        for (const id of missingAmenities) {
          await this._serviceAmenityParking.delete({
            where: { idParking: Number(param.id), idAmenity: Number(id) },
          });
        }

        for (const id of addedAmenities) {
          await this._serviceAmenityParking.create({
            idParking: Number(param.id),
            idAmenity: Number(id),
          });
        }

    console.log("DELETE IMAGES BACKEND (tipo):", typeof deleteImages);
console.log("DELETE IMAGES BACKEND (valores):", deleteImages);

        if (deleteImages.length > 0) {
          await this._serviceParkingImages.deleteImages(deleteImages);
        }

        if (uploadedImages && uploadedImages.length > 0) {
          await this._serviceParkingImages.saveImages(
            Number(param.id),
            body.name,
            uploadedImages
          );
        }

        return res.status(HttpStatus.OK).json(parkingUpdated);
      }

      return res.status(HttpStatus.NOT_FOUND).json({ message: "Parking doesn't exist" });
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
