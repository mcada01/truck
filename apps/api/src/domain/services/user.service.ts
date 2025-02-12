import * as bcrypt from 'bcryptjs';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CrudService, PaginateOptions } from './crud.service';
import { User } from '../entities/user.entity';
import { UserDto } from '../dto/user.dto';
import { MailService } from './mail.service';
import { PermissionRoleService } from './permission_role.service';
import { ILike, Repository, getManager } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
const crypto = require('crypto');
const axios = require('axios');

@Injectable()
export class UserService extends CrudService<User> {

  constructor(
    @InjectRepository(User) private readonly repository: Repository<User>,
    private readonly mailService: MailService,
    private readonly permissionRoleService: PermissionRoleService,
  ) {
    super(repository);
  }

  async getUsers(req, options: PaginateOptions) {
    const { page, offset, search } = options;

    return await this.paginate({
      page,
      offset,
      relations: ['role'],
      order: {
        idUser: 'DESC',
      },
      where: [
        ...(search !== null && search !== undefined && search != ''
          ? [
              {
                first_name: ILike(`%${options.search}%`),
              },
              {
                email_address: ILike(`%${options.search}%`),
              },
              {
                last_name: ILike(`%${options.search}%`),
              },
              {
                username: ILike(`%${options.search}%`),
              },
            ]
          : []),
      ],
    });
  }

  async updateUser(param, body) {
    const checkUniqueEmail = await this.findOne({
      where: { email_address: body.email_address },
    });

    const checkUniqueUserName = await this.findOne({
      where: { username: body.username },
    });

    const checkUniquePhone = await this.findOne({
      where: { phone_number: body.phone_number },
    });

    if (checkUniqueEmail && checkUniqueEmail.idUser !== Number(param.id)) {
      throw new HttpException(
        'This email already exists to other user.',
        HttpStatus.CONFLICT,
      );
    }
    if (
      checkUniqueUserName &&
      checkUniqueUserName.idUser !== Number(param.id)
    ) {
      throw new HttpException(
        'This name already exists to other user.',
        HttpStatus.CONFLICT,
      );
    }
    if (
      checkUniquePhone &&
      checkUniquePhone.idUser !== Number(param.id)
    ) {
      throw new HttpException(
        'This phone number already exists to other user.',
        HttpStatus.CONFLICT,
      );
    }
    if (
      (!checkUniqueEmail ||
        (checkUniqueEmail && checkUniqueEmail.idUser === Number(param.id))) &&
      (!checkUniqueUserName ||
        (checkUniqueUserName &&
          checkUniqueUserName.idUser === Number(param.id))) &&
      (!checkUniquePhone ||
        (checkUniquePhone &&
          checkUniquePhone.idUser === Number(param.id)))
    ) {
      try {
        const userExists = await this.findOne({
          where: { idUser: Number(param.id) },
        });
        body.password =
          body.password == '' || body.password == undefined
            ? userExists.password
            : await bcrypt.hash(body.password, 10);
        const options = { where: { idUser: Number(param.id) } };
        return await this.update(body, options);
      } catch (error) {
        console.log(error.message);
      }
    }
  }

  async createUser(createUserDto: UserDto) {
    const { username, email_address, password, phone_number } = createUserDto;
    let checkUniqueEmail;

    if (email_address) {
      checkUniqueEmail = await this.findOne({
        where: { email_address: email_address },
      });
    }
    const checkUniqueUserName = await this.findOne({
      where: { username: username},
    });

    const checkUniquePhone = await this.findOne({
      where: { phone_number: phone_number },
    });

    if (checkUniquePhone) {
      throw new HttpException(
        'This phone number already exists to other user.',
        HttpStatus.CONFLICT,
      );
    }
    if (checkUniqueEmail) {
      throw new HttpException(
        'This email already exists to other user.',
        HttpStatus.CONFLICT,
      );
    }
    if (checkUniqueUserName) {
      throw new HttpException(
        'This username already exists to other user.',
        HttpStatus.CONFLICT,
      );
    }

    if (!checkUniqueEmail && !checkUniqueUserName && !checkUniquePhone) {
      let user = createUserDto;
      const newPassword = await bcrypt.hash(password, 10);
      user = { ...user, password: newPassword };

      try {
        email_address &&
          email_address != '' &&
          (await this.mailService.sendMail({
            to: email_address,
            subject: 'Bienvenido',
            template: 'template-mail',
            context: {
              content: `<p>Hola, ${username}</p>
                    <p>Se ha creado un usuario..</p>
                    <p>Email: ${email_address}</p>
                    <p>Contraseña: ${password}</p>`,
            },
          }));
      } catch (error) {
        console.log('Error envío de correos:', error.message);
      }

      return await this.create(user);
    }
  }

}
