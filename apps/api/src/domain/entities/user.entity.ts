import {
  BaseEntity,
  Column,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Role } from './role.entity';
import { Vehicle } from './vehicle.entity';
import { UserDocument } from './user_document.entity';

@Entity({
  name: 'tbl_user',
})
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  idUser: number;
  @Column({ type: 'varchar', nullable: false })
  first_name: string;
  @Column({ type: 'varchar', nullable: false })
  last_name: string;
  @Column({ type: 'bigint', nullable: false })
  phone_number: number;
  @Column({ type: 'varchar', nullable: false })
  email_address: string;
  @Column({ type: 'bigint', nullable: true })
  age: number;
  @Column({ type: 'varchar', nullable: true })
  purchase_parking_pass: string;
  @Column({ type: 'varchar', nullable: false })
  gender: string;
  @Column({ type: 'varchar', nullable: false })
  password: string;
  @Column({ type: 'varchar', nullable: false })
  username: string;
  @Column({ type: 'date', nullable: true })
  birthdate: Date;
  @Column({ type: 'timestamptz', nullable: true, default: () => 'now()' })
  createdAt: Date;
  @UpdateDateColumn()
  updatedAt: Date;
  @DeleteDateColumn()
  deletedAt?: Date;
  @Column({ name: 'idRole' })
  idRole: number;
  @Column({ type: 'boolean', nullable: true, default: false })
  isBlocked: boolean;
  @Column({ name: 'idVehicle', nullable: true })
  idVehicle: number;

  @ManyToOne(() => Role)
  @JoinColumn({ name: 'idRole' })
  role: Role;

  @ManyToOne(() => Vehicle)
  @JoinColumn({ name: 'idVehicle' })
  vehicle: Vehicle;

  @OneToMany(() => UserDocument, (userDocument) => userDocument.user)
  usersDocuments: UserDocument[];

  // Keeps the password hash out of every JSON response
  toJSON() {
    const { password, ...user } = this;
    return user;
  }
}
