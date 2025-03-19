import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';
import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { User } from '../entities/user.entity';
import { MailService } from './mail.service';
import { SendMailDto } from '../dto/send-mail.dto';
import { ForgottenPassword } from '../entities/forgottenpassword.entity';
import { RecoverPasswordDto } from '../dto/recover-password.dto';
import { LoginDto } from '../dto/login.dto';
import { JWTService } from './jwt.service';
import { ValidateCodeDto } from '../dto/validate-code.dto';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { RefreshTokenDto } from '../dto/refresh-token.dto';
import { ForgottenPasswordDto } from '../dto/forgottenpassword.dto';
import { ChangeOldPasswordDto } from '../dto/change-old-password.dto';
import { ILike } from 'typeorm';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    @Inject('ForgottenPasswordRepository')
    private readonly forgottenPasswordRepository: typeof ForgottenPassword,
    @Inject('UserRepository')
    private readonly userRepository: typeof User,
    private readonly mailService: MailService,
    private readonly jwtService: JWTService,
  ) {}

  async generateAnonymousToken(): Promise<any> {
    const payload = await this.jwtService.createAnonymousTokenAndRefreshToken();

    return {
      payload,
    };
  }

  async validateLogin(loginDto: LoginDto) {
    console.log('DTO:', loginDto);
    let checkUser = await this.userRepository.findOne<User>({
      relations: [
        'role',
        'role.permissionsRoles',
        'role.permissionsRoles.permission',
      ],
      where: [
        {
          username: loginDto.username,
        },
      ],
    });
console.log('User:', checkUser);
    if (checkUser) {
      const isValidPass = await bcrypt.compare(
        loginDto.password,
        checkUser.password,
      );

      if (isValidPass) {
        const { ['password']: remove, ...user } = checkUser;
        const payload = await this.jwtService.createAccessTokenAndRefreshToken(
          user,
        );

        return {
          user,
          payload,
        };
      } else {
        throw new HttpException(
          'Invalid username or password',
          HttpStatus.UNAUTHORIZED,
        );
      }
    } else {
      throw new HttpException(
        'Invalid username or password',
        HttpStatus.UNAUTHORIZED,
      );
    }
  }

  async forgotPassword(
    createForgottenPasswordDto: ForgottenPasswordDto,
  ): Promise<ForgottenPassword> {

    const checkUser = await this.userRepository.findOne<User>({
      where: { email_address: createForgottenPasswordDto.email_address },
    });

    if (checkUser) {
      const checkForgottenPassword =
        await this.forgottenPasswordRepository.findOne<ForgottenPassword>({
          where: { email_address: createForgottenPasswordDto.email_address },
        });

      if (checkForgottenPassword) {
        await this.sendMailForgotPassword(
          checkUser.username,
          createForgottenPasswordDto.email_address,
          checkForgottenPassword.newPasswordToken,
        );

        return checkForgottenPassword;
      } else {
        const forgottenPassword = new ForgottenPassword();
        forgottenPassword.idUser = checkUser.idUser;
        forgottenPassword.email_address = createForgottenPasswordDto.email_address;
        forgottenPassword.newPasswordToken = await this.createResetToken();

        await this.sendMailForgotPassword(
          checkUser.username,
          createForgottenPasswordDto.email_address,
          forgottenPassword.newPasswordToken,
        );

        return forgottenPassword.save();
      }
    } else {
      throw new HttpException('User not registered', HttpStatus.FORBIDDEN);
    }
  }

  async createResetToken() {
    const resetToken = crypto.randomBytes(32).toString('hex');
    return crypto.createHash('sha256').update(resetToken).digest('hex');
  }

  async sendMailForgotPassword(fullName, email_address, newPasswordToken) {
    /*await this.mailService.sendMail({
      to: email_address,
      subject: 'Recuperación de contraseña',
      template: 'template-mail',
      context: {
        content: `
        Hola ${fullName} <br> <br>
        Recientemente se solicitó cambiar la contraseña de su cuenta. <br> <br>
        Si solicitó este cambio de contraseña, haga clic en el siguiente enlace para establecer una nueva contraseña: <br>
        <a href="${process.env.APP_WEB}/recover-password/${newPasswordToken}">
          Presione aquí para cambiar su contraseña
        </a>
        `,
      },
    });*/
    await this.mailService.sendMailTests({
        to: email_address,
        subject: 'Recuperación de contraseña',
        template: 'template-mail',
        context: {
        content: `
          Hola ${fullName} <br> <br>
          Recientemente se solicitó cambiar la contraseña de su cuenta. <br> <br>
          Si solicitó este cambio de contraseña, haga clic en el siguiente enlace para establecer una nueva contraseña: <br>
          <a href="${process.env.APP_WEB}/recover-password/${newPasswordToken}">
            Presione aquí para cambiar su contraseña
          </a>
          `,
        },
      });
  }

  async validateCodeForgotPassword(
    validateCode: ValidateCodeDto,
  ): Promise<ForgottenPassword> {
    const checkForgottenPassword =
      await this.forgottenPasswordRepository.findOne<ForgottenPassword>({
        where: { newPasswordToken: validateCode.code },
      });

    if (checkForgottenPassword) {
      return checkForgottenPassword;
    } else {
      throw new HttpException(
        'Token not exist',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async recoverPassword(recoverPasswordDto: RecoverPasswordDto): Promise<User> {
    const checkForgottenPassword =
      await this.forgottenPasswordRepository.findOne<ForgottenPassword>({
        where: { newPasswordToken: recoverPasswordDto.token },
      });

    if (checkForgottenPassword) {
      const checkUser = await this.userRepository.findOne<User>({
        where: { idUser: checkForgottenPassword.idUser },
      });

      if (checkUser) {
        checkUser.password = await bcrypt.hash(recoverPasswordDto.password, 10);

        const email: SendMailDto = {
          to: checkForgottenPassword.email_address,
          subject: 'Cambio de contraseña exitoso',
          template: 'template-mail',
          context: {
            content: `Hola ${checkUser.username} <br> <br>Su cambio de contraseña fue exitoso<br><br>`,
          },
        };

        await this.mailService.sendMail(email);

        await this.forgottenPasswordRepository.delete({
          email_address: checkUser.email_address,
        });

        return checkUser.save();
      } else {
        throw new HttpException('User not registered', HttpStatus.FORBIDDEN);
      }
    } else {
      throw new HttpException('Token not exist', HttpStatus.NOT_FOUND);
    }
  }

  async changePassword(
    ID: number,
    changePassword: ChangePasswordDto,
  ): Promise<User> {
    const checkUser = await this.userRepository.findOne<User>({
      where: { idUser: Number(ID) },
    });

    if (checkUser) {
      checkUser.password = await bcrypt.hash(changePassword.newPassword, 10);
      return checkUser.save();
    } else {
      throw new HttpException('User not registered', HttpStatus.FORBIDDEN);
    }
  }

  async changeOldPassword(
    ID: number,
    changePassword: ChangeOldPasswordDto,
  ): Promise<User> {
    console.log(changePassword);
    const checkUser = await this.userRepository.findOne<User>({
      where: { idUser: ID },
    });

    if (checkUser) {
      const isValidPass = await bcrypt.compare(
        changePassword.oldPassword,
        checkUser.password,
      );

      if (isValidPass) {
        checkUser.password = await bcrypt.hash(changePassword.newPassword, 10);
        return checkUser.save();
      } else {
        throw new HttpException(
          'User password do not match',
          HttpStatus.BAD_REQUEST,
        );
      }
    } else {
      throw new HttpException('User not registered', HttpStatus.FORBIDDEN);
    }
  }

  async refreshToken(refreshTokenDto: RefreshTokenDto) {
    return this.jwtService.createAccessTokenFromRefreshToken(
      refreshTokenDto.token,
    );
  }
}
