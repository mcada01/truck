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
import { Booking } from './booking.entity';

@Entity({
name: 'tbl_payment',
})
export class Payment extends BaseEntity {
@PrimaryGeneratedColumn()
idPayment: number;
@Column({ type: 'varchar', nullable: false })
cus: string;
@Column({ name: 'idBooking' })
idBooking: number;
@Column({ type: 'timestamptz', nullable: true, default: () => 'now()' })
createdAt: Date;
@UpdateDateColumn()
updatedAt: Date;
@DeleteDateColumn()
deletedAt?: Date;

@ManyToOne(() => Booking)
@JoinColumn({ name: 'idBooking' })
booking: Booking;
}
