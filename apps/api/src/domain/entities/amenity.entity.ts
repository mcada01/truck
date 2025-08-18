import { BaseEntity, Column, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn, ManyToMany, OneToMany } from 'typeorm';
import { AmenityParking } from './amenity_parking.entity';

@Entity({
name: 'tbl_amenity',
})
export class Amenity extends BaseEntity {
@PrimaryGeneratedColumn()
idAmenity: number;
@Column({ type: 'varchar', nullable: false })
name: string;
@Column({ type: 'varchar', nullable: true })
icon: string;
@Column({ type: 'timestamptz', nullable: true, default: () => 'now()' })
createdAt: Date;
@UpdateDateColumn()
updatedAt: Date;
@DeleteDateColumn()
deletedAt?: Date;

@OneToMany(() => AmenityParking, (amenityParking) => amenityParking.amenity)
amenitiesParkings: AmenityParking[];
}
