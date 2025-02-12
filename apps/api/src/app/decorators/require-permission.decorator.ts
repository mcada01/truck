import { SetMetadata } from '@nestjs/common';
import { AppPermissions } from '../enums/permission.enum';

export const RequirePermission = (permission: AppPermissions) =>
  SetMetadata('permission', permission);
