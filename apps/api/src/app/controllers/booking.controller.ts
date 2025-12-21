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
import { BookingService } from '../../domain/services/booking.service';
import { ParkingService } from '../../domain/services/parking.service';
import { UserService } from '../../domain/services/user.service';
import { BookingDto } from '../../domain/dto/booking.dto';
import { PaginateOptions } from 'src/domain/services/crud.service';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaginateResponseDto } from 'src/domain/dto/paginated-response.dto';
import { Booking } from 'src/domain/entities/booking.entity';
import { ILike } from 'typeorm';
import { RequirePermission } from '../decorators/require-permission.decorator';
import { AppPermissions } from '../enums/permission.enum';

@ApiTags('bookings')
@Controller('bookings')
export class BookingController {
constructor(
    private readonly _service: BookingService,
    private readonly _serviceParking: ParkingService,
    private readonly _serviceUser: UserService,
  ) {}

  /**
   *
   * @returns {PaginateResponseDto{}} Returns all bookings with theirs pagination
   * @param res
   * @param options
   */
  @ApiOperation({ summary: 'Read all bookings' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Bookings has been successfully finded.',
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
  @RequirePermission(AppPermissions.ReadBooking)
  @Get()
  public async findAll(@Response() res, @Query() options: PaginateOptions) {
    const { page, offset, search } = options;

    const bookings = await this._service.paginate({
      page,
      offset,
      order: { idBooking: 'DESC' },
      relations: ['user', 'parking'],
    });
    return res.status(HttpStatus.OK).json(bookings);
  }

  /**
   *
   * @returns {Booking{}} Returns a booking by id
   * @param res
   * @param param
   */
  @ApiOperation({ summary: 'Search a booking' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The id has been successfully finded.',
    type: Booking,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Booking doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.ReadBooking)
  @Get('/:id')
  public async findOne(@Response() res, @Param() param) {
    const booking = await this._service.findOne({
      relations: ['user', 'parking'],
      where: { idBooking: param.id },
    });

    if (booking) return res.status(HttpStatus.OK).json(booking);

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Booking doesn't exist" });
  }

  /**
   *
   * @returns {Booking{}} Returns a new booking
   * @param res
   * @param bookingDto
   */
  @ApiOperation({ summary: 'Create booking' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully created.',
    type: Booking,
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
    description: 'Booking already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.CreateBooking)
  @Post()
  public async create(@Response() res, @Body() bookingDto: BookingDto) {
    const booking = await this._service.create(bookingDto);
    //const parking = await this._serviceParking.findOne({
    //  where: { idParking: bookingDto.idParking },
    //});
    //const objParking = {
    //    ...parking,
    //    availability: parking.availability - 1,
    //}
    //const options = { where: { idParking: bookingDto.idParking } };
    //await this._serviceParking.update(objParking, options);
    //const objMail = {
    //    mailTo: 'mcada0183@gmail.com',
    //    title: 'Reserva',
    //    message: 'Reserva realizada'
    //}
    //const response = await this._serviceUser.sendMailExample(objMail);

    return res.status(HttpStatus.OK).json(booking);
  }

  /**
   *
   * @returns {Booking{}} Returns a updated booking
   * @param param
   * @param res
   * @param body
   */
  @ApiOperation({ summary: 'Update booking' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully canceled.',
    type: Booking,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Booking doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiResponse({
    status: HttpStatus.FOUND,
    description: 'Booking already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.UpdateBooking)
  @Patch('/:id')
  public async cancel(@Param() param, @Response() res, @Body() body) {
    const objBooking = {
        ...body,
        isCancel: true,
    }
    const options = { where: { idBooking: param.id } };
    const bookingUpdated = await this._service.update(objBooking, options);

    const parking = await this._serviceParking.findOne({
      where: { idParking: body.idParking },
    });
    const objParking = {
        ...parking,
        availability: parking.availability + 1,
    }
    const optionsParking = { where: { idParking: body.idParking } };
    await this._serviceParking.update(objParking, optionsParking);

    //const response = await this._serviceUser.sendMailExample();

    if (bookingUpdated) return res.status(HttpStatus.OK).json(bookingUpdated);

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Booking doesn't exist" });
  }

  /**
   *
   * @returns {Booking{}} Returns a confirmed booking
   * @param param
   * @param res
   */
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Booking without confirm.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Booking has been successfully confirmed.',
    type: Booking,
  })
  @ApiOperation({ summary: 'Confirm booking' })
  @Patch('/:id/confirm')
  @RequirePermission(AppPermissions.UpdateBooking)
  public async confirmBooking(@Param('id') id: number, @Response() res) {
    const bookingConfirmed = this._service.confirmBooking(id);
    return res.status(HttpStatus.OK).json(bookingConfirmed);
  }

}
