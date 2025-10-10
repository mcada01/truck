import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { User } from 'src/domain/entities/user.entity';
import { Reflector } from '@nestjs/core';
import { AppPermissions } from '../enums/permission.enum';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    @Inject('UserRepository')
    private readonly userRepository: typeof User,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      const request = context.switchToHttp().getRequest();
      const authorization = request.headers.authorization;
      const token = authorization?.split(' ')[1];
      console.log('🔐 Token recibido:', token);

      const secretOrKey = process.env.JWT_SECRETORKEY;
      console.log('🧩 Clave usada:', secretOrKey);

      const payload: any = jwt.verify(token, secretOrKey);
      console.log('✅ Payload decodificado:', payload);

      if (token) {
        const secretOrKey = process.env.JWT_SECRETORKEY;
        const payload: any = jwt.verify(token, secretOrKey);
        const requiredPermission =
        this.reflector.get<string>('permission', context.getHandler()) ||
        this.reflector.get<string>('permission', context.getClass());
        console.log('🔑 Permiso requerido:', requiredPermission);

        if (requiredPermission) {
          if (payload.accessLevel) {
            if (payload.accessLevel === 'private') {
              const checkUser = await this.userRepository.findOne({
                relations: [
                  'role',
                  'role.permissionsRoles',
                  'role.permissionsRoles.permission',
                ],
                where: {
                  idUser: Number(payload.subject),
                },
              });

              if (!checkUser) {
                throw new UnauthorizedException();
              }

              if (!this.hasPermission(checkUser, requiredPermission)) {
                throw new UnauthorizedException('Insufficient permissions');
              }

              request.user = this.removePassword(checkUser);
            }
            if (payload.accessLevel === 'customer') {
              if (
                request.params.documentNumber &&
                request.params.documentNumber != payload.subject
              ) {
                throw new UnauthorizedException('Insufficient permissions');
              }
            }
          } else {
            throw new UnauthorizedException('Insufficient permissions');
          }
        }

        if (payload.accessLevel) {
          if (payload.accessLevel === 'private') {
            const user = await this.userRepository.findOne({
              relations: [
                'role',
                'role.permissionsRoles',
                'role.permissionsRoles.permission',
              ],
              where: {
                idUser: Number(payload.subject),
              },
            });

            if (!user) {
              throw new UnauthorizedException();
            }

            request.user = this.removePassword(user);
          }

          if (payload.accessLevel === 'customer') {
            request.user = payload.subject;
          }
        } else {
          throw new UnauthorizedException();
        }
      } else {
        throw new UnauthorizedException();
      }
    } catch (e) {
      throw new UnauthorizedException();
    }

    return true;
  }

  private hasPermission(user: User, requiredPermission: string): boolean {
    return user.role.permissionsRoles.some(
      (permission) => permission.permission.key === requiredPermission,
    );
  }

  private removePassword(user: User) {
    const { ['password']: remove, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
