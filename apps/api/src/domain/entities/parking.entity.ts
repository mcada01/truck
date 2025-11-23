import { BaseEntity, Column, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn, ManyToMany, JoinTable, OneToMany } from 'typeorm';
import { AmenityParking } from './amenity_parking.entity';
import { ParkingImages } from './parking_images.entity';

@Entity({
name: 'tbl_parking',
})
export class Parking extends BaseEntity {
@PrimaryGeneratedColumn()
idParking: number;
@Column({ type: 'varchar', nullable: false })
name: string;
@Column({ type: 'varchar', nullable: false })
location: string;
@Column({ type: 'bigint', nullable: false })
availability: number;
@Column({ type: 'bigint', nullable: false })
cost: number;
@Column({ type: 'boolean', nullable: false })
terms: boolean;
@OneToMany(() => AmenityParking, (amenityParking) => amenityParking.parking)
amenitiesParkings: AmenityParking[];
@Column({ type: 'double precision', nullable: true })
latitude: number;
@Column({ type: 'double precision', nullable: true })
longitude: number;
@Column({ type: 'varchar', nullable: true })
comment: string;
@Column({ type: 'timestamptz', nullable: true, default: () => 'now()' })
createdAt: Date;
@UpdateDateColumn()
updatedAt: Date;
@DeleteDateColumn()
deletedAt?: Date;

@OneToMany(() => ParkingImages, (img) => img.parking, { cascade: true })
images: ParkingImages[];

}
