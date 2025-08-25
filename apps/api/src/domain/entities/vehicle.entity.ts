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

@Entity({
name: 'tbl_vehicle',
})
export class Vehicle extends BaseEntity {
    @PrimaryGeneratedColumn()
    idVehicle: number;
    @Column({ type: 'varchar', nullable: false })
    brand: string;
    @Column({ type: 'varchar', nullable: false })
    model: string;
    @Column({ type: 'bigint', nullable: false })
    year: number;
    @Column({ type: 'varchar', nullable: false })
    licensePlate: string;
    @Column({ name: 'idUser' })
    idUser: number;
    @Column({ type: 'timestamptz', nullable: true, default: () => 'now()' })
    createdAt: Date;
    @UpdateDateColumn()
    updatedAt: Date;
    @DeleteDateColumn()
    deletedAt?: Date;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'idUser' })
    user: User;
}
