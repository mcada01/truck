import {
  BaseEntity,
  Column,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity({
  name: 'tbl_forgotten_password',
})
export class ForgottenPassword extends BaseEntity {
  @PrimaryGeneratedColumn()
  idForgottenPassword: number;
  @Column({ name: 'idUser' })
  idUser: number;
  @Column({ type: 'varchar', nullable: false })
  email_address: string;
  @Column({ type: 'varchar', nullable: false })
  newPasswordToken: string;
  @Column({ type: 'timestamptz', nullable: true, default: () => 'now()' })
  timestamp: Date;
  @ManyToOne(() => User)
  @JoinColumn({ name: 'idUser' })
  user: User;
  @DeleteDateColumn()
  deletedAt?: Date;
}
