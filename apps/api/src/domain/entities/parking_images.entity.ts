import { BaseEntity, Column, Entity, ManyToOne, PrimaryGeneratedColumn, JoinColumn } from 'typeorm';
import { Parking } from './parking.entity';

@Entity('tbl_parking_images')
export class ParkingImages extends BaseEntity {
@PrimaryGeneratedColumn()
idParkingImages: number;

@Column()
idParking: number;

@Column()
fileName: string;

@Column({ type: 'timestamptz', default: () => 'now()' })
createdAt: Date;

@ManyToOne(() => Parking, parking => parking.images)
@JoinColumn({ name: 'idParking' })
parking: Parking;
}
