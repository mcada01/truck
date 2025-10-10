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
import { User } from './user.entity';

@Entity({
name: 'tbl_rating',
})
export class Rating extends BaseEntity {
@PrimaryGeneratedColumn()
idRating: number;
@Column({ name: 'idUser' })
idUser: number;
@Column({ name: 'idBooking' })
idBooking: number;
@Column({ type: 'bigint', nullable: false })
points: number;
@Column({ type: 'varchar', nullable: true })
comments: string;
@Column({ type: 'boolean', nullable: true, default: false })
isApproved: boolean;
@Column({ name: 'idApprovedBy', nullable: true, default: null })
idApprovedBy: number;
@Column({ type: 'timestamptz', nullable: true, default: () => 'now()' })
createdAt: Date;
@UpdateDateColumn()
updatedAt: Date;
@DeleteDateColumn()
deletedAt?: Date;

@ManyToOne(() => Booking)
@JoinColumn({ name: 'idBooking' })
booking: Booking;
@ManyToOne(() => User)
@JoinColumn({ name: 'idUser' })
user: User;
@ManyToOne(() => User)
@JoinColumn({ name: 'idApprovedBy' })
approver: User;
}
