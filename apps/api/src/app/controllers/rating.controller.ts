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
import { RatingService } from '../../domain/services/rating.service';
import { RatingDto } from '../../domain/dto/rating.dto';
import { PaginateOptions } from 'src/domain/services/crud.service';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaginateResponseDto } from 'src/domain/dto/paginated-response.dto';
import { Rating } from 'src/domain/entities/rating.entity';
import { ILike } from 'typeorm';
import { RequirePermission } from '../decorators/require-permission.decorator';
import { AppPermissions } from '../enums/permission.enum';

@ApiTags('ratings')
@Controller('ratings')
export class RatingController {
constructor(
    private readonly _service: RatingService,
  ) {}

  /**
   *
   * @returns {PaginateResponseDto{}} Returns all ratings with theirs pagination
   * @param res
   * @param options
   */
  @ApiOperation({ summary: 'Read all ratings' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Ratings has been successfully finded.',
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
  @RequirePermission(AppPermissions.ReadRating)
  @Get()
  public async findAll(@Response() res, @Query() options: PaginateOptions) {
    const { page, offset, search } = options;

    const ratings = await this._service.paginate({
      page,
      offset,
      order: { idRating: 'DESC' },
      relations: ['user', 'approver', 'booking'],
      where: [
        ...(search !== null && search !== undefined && search != ''
          ? [
              {
                comments: ILike(`%${search}%`),
              },
            ]
          : []),
      ],
    });
    return res.status(HttpStatus.OK).json(ratings);
  }

  /**
   *
   * @returns {Rating{}} Returns a rating by id
   * @param res
   * @param param
   */
  @ApiOperation({ summary: 'Search a rating' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The id has been successfully finded.',
    type: Rating,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Rating doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.ReadRating)
  @Get('/:id')
  public async findOne(@Response() res, @Param() param) {
    const rating = await this._service.findOne({
      relations: ['user', 'approver', 'booking'],
      where: { idRating: param.id },
    });

    if (rating) return res.status(HttpStatus.OK).json(rating);

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Rating doesn't exist" });
  }

  /**
   *
   * @returns {Rating{}} Returns a new rating
   * @param res
   * @param ratingDto
   */
  @ApiOperation({ summary: 'Create rating' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully created.',
    type: Rating,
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
    description: 'Rating already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.CreateRating)
  @Post()
  public async create(@Response() res, @Body() ratingDto: RatingDto) {
    const rating = await this._service.create(ratingDto);
    return res.status(HttpStatus.OK).json(rating);
  }

  /**
   *
   * @returns {Rating{}} Returns a updated rating
   * @param param
   * @param res
   * @param body
   */
  @ApiOperation({ summary: 'Update rating' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully updated.',
    type: Rating,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Rating doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiResponse({
    status: HttpStatus.FOUND,
    description: 'Rating already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.UpdateRating)
  @Patch('/:id')
  public async update(@Param() param, @Response() res, @Body() body) {
    const options = { where: { idRating: param.id } };
    const ratingUpdated = await this._service.update(body, options);

    if (ratingUpdated) return res.status(HttpStatus.OK).json(ratingUpdated);

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Rating doesn't exist" });
  }

}
