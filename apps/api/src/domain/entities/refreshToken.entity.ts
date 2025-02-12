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
  name: 'tbl_refresh_token',
})
export class RefreshToken extends BaseEntity {
  @PrimaryGeneratedColumn()
  idRefreshToken: number;
  @Column({ name: 'idUser', nullable: true })
  idUser: number;
  @Column({ type: 'boolean', nullable: false })
  isRevoked: boolean;
  @Column({ type: 'date', nullable: false })
  expires: Date;
  @ManyToOne(() => User)
  @JoinColumn({ name: 'idUser' })
  user: User;
  @DeleteDateColumn()
  deletedAt?: Date;
}
