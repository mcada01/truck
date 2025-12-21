import { Injectable, HttpException, HttpStatus, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository } from 'typeorm';
import { Booking } from '../entities/booking.entity';
import { UserService } from './user.service';
import { BookingStatus } from '../../app/enums/status.enum';

@Injectable()
export class BookingService extends CrudService<Booking> {
constructor(
    @InjectRepository(Booking)
    private readonly repository: Repository<Booking>,
    private _serviceUser: UserService,
  ) {
    super(repository);
  }

  async confirmBooking(idBooking: number) {
      const booking = await this.findOne({where: { idBooking: idBooking }});
      if (!booking) throw new HttpException('This email already exists to other user.', HttpStatus.CONFLICT);

      booking.status = BookingStatus.RESERVED;

      await this.update(booking, { where: { idBooking: idBooking } });

      const objMail = {
          mailTo: 'mcada0183@gmail.com', //driver
          title: 'Confirmed reservation',
          message: '🔔 Your reserve has been confirmed!'
      }
      const response = await this._serviceUser.sendMailExample(objMail);

      return booking;
  }

}
