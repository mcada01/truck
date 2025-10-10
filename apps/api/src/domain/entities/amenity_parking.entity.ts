import {
    BaseEntity,
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { Amenity } from './amenity.entity';
import { Parking } from './parking.entity';

@Entity({
name: 'tbl_amenityParking',
})
export class AmenityParking extends BaseEntity {
@PrimaryGeneratedColumn()
idAmenityParking: number;

@Column({ name: 'idParking' })
idParking: number;

@Column({ name: 'idAmenity' })
idAmenity: number;

@ManyToOne(() => Parking, (parking) => parking.amenitiesParkings)
@JoinColumn({ name: 'idParking' })
parking: Parking;

@ManyToOne(() => Amenity, (amenity) => amenity.amenitiesParkings)
@JoinColumn({ name: 'idAmenity' })
amenity: Amenity;
}
