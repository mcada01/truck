import {
    Injectable,
HttpException,
HttpStatus,
NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CrudService } from './crud.service';
import { Booking } from '../entities/booking.entity';
import { UserService } from './user.service';
import { ParkingService } from './parking.service';
import { BookingStatus } from '../../app/enums/status.enum';

@Injectable()
export class BookingService extends CrudService<Booking> {
constructor(
    @InjectRepository(Booking)
    private readonly repository: Repository<Booking>,
    private readonly _serviceUser: UserService,
    private readonly _serviceParking: ParkingService,
  ) {
    super(repository);
  }

  async checkAvailability(
    idParking: number,
    startDate: Date,
    endDate: Date,
  ): Promise<boolean> {
    const parking = await this._serviceParking.findOne({
      where: { idParking },
    });

    if (!parking) {
      throw new NotFoundException("Parking doesn't exist");
    }

    const activeBookings = await this.repository
      .createQueryBuilder('b')
      .where('b.idParking = :idParking', { idParking })
      .andWhere('b.status IN (:...statuses)', {
        statuses: [
          BookingStatus.PENDING_PAYMENT,
          BookingStatus.PAID,
          BookingStatus.RESERVED,
        ],
      })
      .andWhere(`
        (
          (:start < b.endDate)
          AND
          (:end > b.startDate)
)
`)
.setParameters({
        start: startDate,
        end: endDate,
      })
      .getCount();

    return activeBookings < parking.availability;
  }

  async confirmBooking(idBooking: number) {
    const booking = await this.findOne({
      where: { idBooking },
    });

    if (!booking) {
      throw new HttpException(
        'Booking not found',
        HttpStatus.NOT_FOUND,
      );
    }

    booking.status = BookingStatus.RESERVED;

    await this.update(booking, {
      where: { idBooking },
    });

    // A mail failure must not undo or hide the confirmation
    try {
      await this._serviceUser.sendMailExample({
        mailTo: 'mcada0183@gmail.com', // driver
        title: 'Confirmed reservation',
        message: '🔔 Your reservation has been confirmed!',
      });
    } catch (error) {
      console.error('Confirmation email not sent:', error.message);
    }

    return booking;
  }
}
