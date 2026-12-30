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
    Request,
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
import { BookingStatus } from '../enums/status.enum';

@ApiTags('bookings')
@Controller('bookings')
export class BookingController {
constructor(
    private readonly _service: BookingService,
    private readonly _serviceParking: ParkingService,
    private readonly _serviceUser: UserService,
  ) {}

  // Super Admin sees every booking, a parking admin the ones on their parkings
  // and everyone else only their own
  private scope(user: any, extra: object = {}): any {
    if (user.role?.name === 'Super Admin') return extra;
    const own = { ...extra, idUser: user.idUser };
    if (user.role?.name === 'Admin parking') {
      return [own, { ...extra, parking: { idUser: user.idUser } }];
    }
    return own;
  }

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
  public async findAll(@Response() res, @Query() options: PaginateOptions, @Request() req) {
    const { page, offset, search } = options;

    const bookings = await this._service.paginate({
      page,
      offset,
      order: { idBooking: 'DESC' },
      where: this.scope(req.user),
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
  public async findOne(@Response() res, @Param() param, @Request() req) {
    const booking = await this._service.findOne({
      relations: ['user', 'parking'],
      where: this.scope(req.user, { idBooking: Number(param.id) }),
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
    status: HttpStatus.CONFLICT,
    description: 'No availability for selected date and time',
  })
  @ApiResponse({
    status: HttpStatus.FOUND,
    description: 'Booking already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.CreateBooking)
  @Post()
  public async create(@Response() res, @Body() bookingDto: BookingDto, @Request() req) {
    const isAvailable = await this._service.checkAvailability(
        bookingDto.idParking,
        bookingDto.startDate,
        bookingDto.endDate,
    );

    if (!isAvailable) {
        return res
          .status(HttpStatus.CONFLICT)
          .json({ message: "The parking lot is not available at that time." });
    }

    // The owner and the status are set here, never taken from the request
    const booking = await this._service.create({
      startDate: bookingDto.startDate,
      endDate: bookingDto.endDate,
      totalHours: bookingDto.totalHours,
      idParking: bookingDto.idParking,
      idUser: req.user.idUser,
      status: BookingStatus.PENDING_PAYMENT,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
    });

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
  public async cancel(@Param() param, @Response() res, @Request() req) {
    const booking = await this._service.findOne({
      where: this.scope(req.user, { idBooking: Number(param.id) }),
    });

    if (!booking) {
      return res
        .status(HttpStatus.NOT_FOUND)
        .json({ message: "Booking doesn't exist" });
    }

    const options = { where: { idBooking: booking.idBooking } };
    const bookingUpdated = await this._service.update({ isCancel: true }, options);

    // Free the spot only once
    if (!booking.isCancel) {
      const parking = await this._serviceParking.findOne({
        where: { idParking: booking.idParking },
      });
      await this._serviceParking.update(
        { ...parking, availability: Number(parking.availability) + 1 },
        { where: { idParking: booking.idParking } },
      );
    }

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
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.UpdateBooking)
  @Patch('/:id/confirm')
  public async confirmBooking(@Param('id') id: number, @Response() res, @Request() req) {
    // Only the parking admin (or Super Admin) can confirm a reservation
    const booking = await this._service.findOne({
      where: this.scope(req.user, { idBooking: Number(id) }),
      relations: ['parking'],
    });
    const canConfirm = booking && (req.user.role?.name === 'Super Admin' || booking.parking?.idUser === req.user.idUser);
    if (!canConfirm) {
      return res
        .status(HttpStatus.NOT_FOUND)
        .json({ message: "Booking doesn't exist" });
    }
    const bookingConfirmed = await this._service.confirmBooking(booking.idBooking);
    return res.status(HttpStatus.OK).json(bookingConfirmed);
  }

}
