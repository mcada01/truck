import {
  BaseEntity,
  Column,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { PermissionRole } from './permission_role.entity';
import { User } from './user.entity';

@Entity({
  name: 'tbl_role',
})
export class Role extends BaseEntity {
  @PrimaryGeneratedColumn()
  idRole: number;
  @Column({ type: 'varchar', nullable: false })
  name: string;
  @Column({ type: 'varchar', nullable: true })
  description: string;

  @OneToMany(() => User, (user) => user.role)
  users: User[];
  @OneToMany(() => PermissionRole, (permissionRole) => permissionRole.role)
  permissionsRoles: PermissionRole[];
  @DeleteDateColumn()
  deletedAt?: Date;
}
