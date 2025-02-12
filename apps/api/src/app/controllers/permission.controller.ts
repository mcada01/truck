import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Response,
  UseGuards,
} from '@nestjs/common';
import { PermissionService } from '../../domain/services/permission.service';
import { PermissionDto } from '../../domain/dto/permission.dto';
import { PaginateOptions } from 'src/domain/services/crud.service';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaginateResponseDto } from 'src/domain/dto/paginated-response.dto';
import { Permission } from 'src/domain/entities/permission.entity';
import { ILike } from 'typeorm';
import { RequirePermission } from '../decorators/require-permission.decorator';
import { AppPermissions } from '../enums/permission.enum';

@ApiTags('permissions')
@Controller('permissions')
export class PermissionController {
  constructor(private readonly _service: PermissionService) {}

  /**
   *
   * @returns {PaginateResponseDto{}} Returns all permissions with theirs pagination
   * @param res
   * @param options
   */
  @ApiOperation({ summary: 'Read all permissions' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Permissions has been successfully finded.',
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
  @RequirePermission(AppPermissions.ReadPermission)
  @Get()
  public async findAll(@Response() res, @Query() options: PaginateOptions) {
    const { page, offset, search } = options;
    const permissions = await this._service.paginate({
      page,
      offset,
      order: {
        idPermission: 'ASC',
      },
      where: [
        ...(search !== null && search !== undefined && search != ''
          ? [
              {
                name: ILike(`%${search}%`),
              },
              {
                description: ILike(`%${search}%`),
              },
            ]
          : []),
      ],
    });
    return res.status(HttpStatus.OK).json(permissions);
  }

  /**
   *
   * @returns {Permission{}} Returns a permission by id
   * @param res
   * @param param
   */
  @ApiOperation({ summary: 'Search a permission' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The id has been successfully finded.',
    type: Permission,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Permission doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.ReadPermission)
  @Get('/:id')
  public async findOne(@Response() res, @Param() param) {
    const permission = await this._service.findOne({
      where: { idPermission: param.id },
    });

    if (permission) {
      return res.status(HttpStatus.OK).json(permission);
    }

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Permission doesn't exist" });
  }

  /**
   *
   * @returns {Permission{}} Returns a new permission
   * @param res
   * @param permissionDto
   */
  @ApiOperation({ summary: 'Create permission' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully created.',
    type: Permission,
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
    description: 'Permission already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.CreatePermission)
  @Post()
  public async create(@Response() res, @Body() permissionDto: PermissionDto) {
    const permissionExists = await this._service.findOne({
      where: { name: permissionDto.name },
    });
    if (permissionExists) {
      return res
        .status(HttpStatus.FOUND)
        .json({ message: 'Permission already exists' });
    }
    const permission = await this._service.create(permissionDto);
    return res.status(HttpStatus.OK).json(permission);
  }

  /**
   *
   * @returns {Permission{}} Returns a updated permission
   * @param param
   * @param res
   * @param body
   */
  @ApiOperation({ summary: 'Update permission' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully updated.',
    type: Permission,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Permission doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @ApiResponse({
    status: HttpStatus.FOUND,
    description: 'Permission already exists.',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.UpdatePermission)
  @Patch('/:id')
  public async update(@Param() param, @Response() res, @Body() body) {
    const permissionExists = await this._service.findOne({
      where: { name: body.name },
    });
    if (permissionExists && param.id != permissionExists.idPermission) {
      return res
        .status(HttpStatus.FOUND)
        .json({ message: 'Permission already exists' });
    }

    const options = { where: { idPermission: param.id } };
    const permission = await this._service.update(body, options);

    if (permission) {
      return res.status(HttpStatus.OK).json(permission);
    }

    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: "Permission doesn't exist" });
  }

  @ApiOperation({ summary: 'Delete Permission' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'The record has been successfully Delete.',
    type: Permission,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: "Permission doesn't exist",
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
  })
  @UseGuards(JwtAuthGuard)
  @RequirePermission(AppPermissions.DeletePermission)
  @Delete('/:id')
  public async delete(@Param() param, @Response() res) {
    const permission = await this._service.softDelete({
      where: { idPermission: param.id },
    });
    if (permission) {
      return res.status(HttpStatus.OK).json(permission);
    }
    return res
      .status(HttpStatus.NOT_FOUND)
      .json({ message: 'Permission does not exist' });
  }
}
