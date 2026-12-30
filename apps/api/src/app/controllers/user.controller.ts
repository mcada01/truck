import { Body,Controller,Delete,Get,HttpStatus,Param,Patch,Post,Query,Request,Response,UseGuards } from '@nestjs/common';
import { UserDto } from '../../domain/dto/user.dto';
import { UserService } from '../../domain/services/user.service';
import { PaginateOptions } from 'src/domain/services/crud.service';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaginateResponseDto } from 'src/domain/dto/paginated-response.dto';
import { User } from 'src/domain/entities/user.entity';
import { RequirePermission } from '../decorators/require-permission.decorator';
import { AppPermissions } from '../enums/permission.enum';
import { RoleService } from 'src/domain/services/role.service';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(
    private readonly _service: UserService,
    private readonly roleService: RoleService,
  ) {}

  /**
   *
   * @returns {PaginateResponseDto{}} Returns all users with theirs pagination
   * @param res
   * @param options
   * @param req
   */
  @ApiOperation({ summary: 'Read all users' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Users has been successfully finded.',
    type: PaginateResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiQuery({
    name: 'page',
    type: Number,
    required: false,
  })
  @ApiQuery({
    name: 'offset',
    type: Number,
    required: false,
  })
  @ApiQuery({
    name: 'search',
    type: String,
    required: false,
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.ReadUser)
  @Get()
  public async findAll(
    @Response() res,
    @Query() options: PaginateOptions,
    @Request() req,
  ) {
    const users = await this._service.getUsers(req, options);
    return res.status(HttpStatus.OK).json(users);
  }

  /**
   *
   * @returns {User{}} Returns an user by id
   * @param res
   * @param param
   */
  @ApiOperation({ summary: 'Search an user' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The id has been successfully finded.',
    type: User,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "User doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.ReadUser)
  @Get('/:id')
  public async findOne(@Response() res, @Param() param) {
    const user = await this._service.findOne({
      relations: ['role', 'vehicle'],
      where: { idUser: param.id },
    });

    if (user) return res.status(HttpStatus.OK).json(user);
    return res.status(HttpStatus.NOT_FOUND).json({ message: 'User does not exist' });
  }



  /**
   *
   * @returns {User{}} Returns a new user
   * @param res
   * @param createUserDto
   */
  @ApiOperation({ summary: 'Create user' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully created.',
    type: User,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiResponse({
    status: HttpStatus.FOUND,
    description: 'User already exists.',
  })
  // @UseGuards(JwtAuthGuard)
  // @RequirePermission(AppPermissions.CreateUser)
  @Post()
  public async create(@Response() res, @Body() createUserDto: UserDto) {
    try {
      const user = await this._service.createUser(createUserDto);
      return res.status(HttpStatus.OK).json(user);
    } catch (error) {return res.status(error.status || HttpStatus.CONFLICT).json({ message: error.message });}
  }

  /* @Post('/sendMail')
  public async postMail(@Response() res) {
    try {
      const response = await this._service.sendMailExample({});
      console.log('result:', response)
      return res.status(HttpStatus.OK).json({
        success: true,
        message: 'Correo enviado correctamente',
        data: response,
      });
    } catch (error) {
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: 'Error enviando el correo',
        error: error.message,
      });
    }
  } */

  /**
   *
   * @returns {User{}} Returns a updated user
   * @param param
   * @param res
   * @param body
   */
  @ApiOperation({ summary: 'Update user' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully updated.',
    type: User,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "User doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiResponse({
    status: HttpStatus.FOUND,
    description: 'User already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.UpdateUser)
  @Patch('/:id')
  public async update(@Param() param, @Response() res, @Body() body) {
    try {
      const user = await this._service.updateUser(param, body);

      if (user) return res.status(HttpStatus.OK).json(user);
    } catch (error) {return res.status(error.status || HttpStatus.CONFLICT).json({ message: error.message });}
  }

  @ApiOperation({ summary: 'Delete user' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully Delete.',
    type: User,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "User doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.DeleteUser)
  @Delete('/:id')
  public async delete(@Param() param, @Response() res) {
    const user = await this._service.softDelete({ where: { idUser: param.id } });
    if (user) return res.status(HttpStatus.OK).json(user);
    return res.status(HttpStatus.NOT_FOUND).json({ message: 'User does not exist' });
  }


}
