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
name: 'tbl_collection',
})
export class Collection extends BaseEntity {
@PrimaryGeneratedColumn()
idCollection: number;
@Column({ type: 'timestamptz', nullable: true, default: null })
startDate: Date;
@Column({ type: 'timestamptz', nullable: true, default: null })
endDate: Date;
@Column({ type: 'bigint', nullable: true })
value: number;
@Column({ type: 'boolean', nullable: true, default: false })
sendMessage: boolean;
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
