import { Body, Controller, Get, HttpStatus, Inject, Param, Patch, Post, Query, Request, Response, UseGuards } from '@nestjs/common';
import { AuthService } from 'src/domain/services/auth.service';
import { RecoverPasswordDto } from 'src/domain/dto/recover-password.dto';
import { LoginDto } from 'src/domain/dto/login.dto';
import { ValidateCodeDto } from 'src/domain/dto/validate-code.dto';
import { ForgottenPasswordDto } from 'src/domain/dto/forgottenpassword.dto';
import { RefreshTokenDto } from '../../domain/dto/refresh-token.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { LoginResponseDto } from 'src/domain/dto/login-response.dto';
import { UserDto } from 'src/domain/dto/user.dto';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { PaginateOptions } from 'src/domain/services/crud.service';
import { User } from '../../domain/entities/user.entity';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    @Inject('UserRepository')
    private readonly userRepository: typeof User,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('/validate-token')
  @ApiOperation({ summary: 'Validate token' })
  @ApiResponse({ status: 200, description: 'Valid token' })
  @ApiResponse({ status: 401, description: 'Invalid or expired token' })
  public async validateToken(@Request() req) {
    try {
      const user = await this.userRepository.findOne({
        where: { idUser: req.user.idUser, username: req.user.username },
      });

      if (!user) {
        return { statusCode: HttpStatus.UNAUTHORIZED, message: 'Token inválido' };
      }

      return { statusCode: HttpStatus.OK, user };
    } catch (error) {
        console.log(error.message)
      return { statusCode: HttpStatus.INTERNAL_SERVER_ERROR, message: 'Error interno del servidor' };
    }
  }

  /**
   *
   * @returns {LoginResponseDto{}} Returns user authentication variables
   * @param res
   * @param loginDto
   */
  @ApiOperation({ summary: 'User authentication' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns user authentication variables',
    type: LoginResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Invalid username or password',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @Post()
  public async validateLogin(@Response() res, @Body() loginDto: LoginDto) {
    const user = await this.authService.validateLogin(loginDto);
    return res.status(HttpStatus.OK).json(user);
  }

  @Post('/anonymous')
  public async createAnonymousToken(@Response() res, @Request() req) {
    const user = await this.authService.generateAnonymousToken();
    return res.status(HttpStatus.OK).json(user);
  }

  /**
   *
   * @returns {{}} ending successful email forgot password
   * @param res
   * @param forgottenPasswordDto
   */
  @ApiOperation({ summary: 'Forgot Password' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Sending successful email forgot password',
    type: ForgottenPasswordDto,
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'User not registered',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @Post('/forgot-password')
  public async forgotPassword(
    @Response() res,
    @Body() forgottenPasswordDto: ForgottenPasswordDto,
  ) {
    const user = await this.authService.forgotPassword(forgottenPasswordDto);
    return res.status(HttpStatus.OK).json(user);
  }

  /**
   *
   * @returns {{}} Returns forgotten password
   * @param res
   * @param validateCode
   */
  @ApiOperation({ summary: 'Validate Forgot Password' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns forgotten password',
    type: ForgottenPasswordDto,
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Token not exist',
  })
  @Post('/validate-code')
  public async validateCodeForgotPassword(
    @Response() res,
    @Body() validateCode: ValidateCodeDto,
  ) {
    const user = await this.authService.validateCodeForgotPassword(
      validateCode,
    );
    return res.status(HttpStatus.OK).json(user);
  }

  /**
   *
   * @returns {{}} Returns reset password
   * @param res
   * @param recoverPasswordDto
   */
  @ApiOperation({ summary: 'Recover Password' })
  @ApiResponse({
    status: HttpStatus.OK,
    description:
      'Returns recover password and Sending successful email reset password',
    type: RecoverPasswordDto,
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'User not registered',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Token not exist',
  })
  @Post('/recover-password')
  public async recoverPassword(
    @Response() res,
    @Body() recoverPasswordDto: RecoverPasswordDto,
  ) {
    const user = await this.authService.recoverPassword(recoverPasswordDto);
    return res.status(HttpStatus.OK).json(user);
  }

  /**
   *
   * @returns {{}} Returns user by change password
   * @param param
   * @param res
   * @param body
   */
  @ApiOperation({ summary: 'Change Password' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns user by change password',
    type: UserDto,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'User not registered',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @Patch('/change-password/:id')
  public async changePassword(@Param() param, @Response() res, @Body() body) {
    const user = await this.authService.changePassword(param.id, body);
    return res.status(HttpStatus.OK).json(user);
  }

  /**
   *
   * @returns {{}} Returns user by change password
   * @param param
   * @param res
   * @param body
   * @param req
   */
  @ApiOperation({ summary: 'Change Password' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns user by change password',
    type: UserDto,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'User not registered',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @Post('/change-password')
  public async changePasswordFromOldPassword(
    @Param() param,
    @Response() res,
    @Body() body,
    @Request() req,
  ) {
    const user = await this.authService.changeOldPassword(
      req.user.idUser,
      body,
    );
    return res.status(HttpStatus.OK).json(user);
  }

  /**
   *
   * @returns {{}} Returns user authentication variables
   * @param res
   * @param refreshTokenDto
   */
  @ApiOperation({ summary: 'Refresh Token' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns user authentication variables',
    type: LoginResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    description: 'Refresh token expired or Refresh token malformed',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @Post('/refresh')
  public async refreshToken(
    @Response() res,
    @Body() refreshTokenDto: RefreshTokenDto,
  ) {
    const user = await this.authService.refreshToken(refreshTokenDto);
    return res.status(HttpStatus.OK).json(user);
  }

}
