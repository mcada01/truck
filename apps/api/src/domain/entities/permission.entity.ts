import {
  BaseEntity,
  Column,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { PermissionRole } from './permission_role.entity';

@Entity({
  name: 'tbl_permission',
})
export class Permission extends BaseEntity {
  @PrimaryGeneratedColumn()
  idPermission: number;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @Column({ type: 'varchar', nullable: true })
  description: string;

  @Column({ type: 'varchar', nullable: true })
  key: string;

  @OneToMany(
    () => PermissionRole,
    (permissionRole) => permissionRole.permission,
  )
  permissionsRoles: PermissionRole[];
  @DeleteDateColumn()
  deletedAt?: Date;
}
