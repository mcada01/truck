import {
    BaseEntity,
    Column,
    DeleteDateColumn,
    UpdateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Parking } from './parking.entity';
import { BookingStatus } from '../../app/enums/status.enum';

@Entity({
name: 'tbl_booking',
})
export class Booking extends BaseEntity {
    @PrimaryGeneratedColumn()
    idBooking: number;
    @Column({ type: 'timestamptz', nullable: false })
    startDate: Date;
    @Column({ type: 'timestamptz', nullable: false })
    endDate: Date;
    @Column({ type: 'bigint', nullable: false })
    totalHours: number;
    @Column({ type: 'boolean', nullable: true, default: false })
    isCancel: boolean;
    @Column({ name: 'idUser' })
    idUser: number;
    @Column({ name: 'idParking' })
    idParking: number;
    @Column({ type: 'enum', enum: BookingStatus, nullable: false })
    status: BookingStatus;
    @Column({ type: 'timestamptz', nullable: true, default: null })
    expiresAt: Date;
    @Column({ type: 'varchar', nullable: true, default: null })
    stripeSessionId?: string;
    @Column({ type: 'timestamptz', nullable: true, default: () => 'now()' })
    createdAt: Date;
    @UpdateDateColumn()
    updatedAt: Date;
    @DeleteDateColumn()
    deletedAt?: Date;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'idUser' })
    user: User;
    @ManyToOne(() => Parking)
    @JoinColumn({ name: 'idParking' })
    parking: Parking;
}
