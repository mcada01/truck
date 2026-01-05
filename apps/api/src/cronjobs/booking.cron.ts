import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { Booking } from '../domain/entities/booking.entity';
import { BookingStatus } from '../app/enums/status.enum';

@Injectable()
export class BookingCron {
    private logger = new Logger(BookingCron.name);

    constructor(
        @InjectRepository(Booking)
        private bookingRepo: Repository<Booking>,
    ) {}

    // ⏱️ Every minute
    @Cron(CronExpression.EVERY_MINUTE)
    async cancelExpiredBookings() {
        const now = new Date();
        this.logger.log(`⏳ Execute cronjob`);
        const expired = await this.bookingRepo.find({
          where: {
            status: BookingStatus.PENDING_PAYMENT,
            expiresAt: LessThan(now),
          },
        });
        this.logger.log(`Total Bookings expired: `, expired.length);
        if (!expired.length) return;

        await this.bookingRepo.update(
          expired.map(b => b.idBooking),
          { status: BookingStatus.EXPIRED },
        );

        this.logger.log(`⏳ ${expired.length} bookings expired`);
    }
}
