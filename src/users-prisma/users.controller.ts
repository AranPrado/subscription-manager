/*
https://docs.nestjs.com/controllers#controllers
*/

import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user';
import {
  ApiResponseWithPagination,
  ApiResponse as CustomResponse,
} from 'interfaces/apiResponse.interface';
import {
  ApiBody,
  ApiExtraModels,
  ApiOperation,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import { User } from '@prisma/client';
import { UpdateUserDto } from './dto/update-user';
import { JwtAuthGuard } from 'src/auth/auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('create')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Cria um novo usuário' })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Erro ao criar usuário.' })
  async create(
    @Body() data: CreateUserDto,
  ): Promise<CustomResponse<CreateUserDto>> {
    return this.usersService.create(data);
  }

  @Get('find-all')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Busca todos os usuários' })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Número da página',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Quantidade de itens por página',
  })
  @ApiQuery({
    name: 'createdAfter',
    required: false,
    type: String,
    description: 'Filtrar usuários criados depois desta data (YYYY-MM-DD)',
  })
  @ApiQuery({
    name: 'createdBefore',
    required: false,
    type: String,
    description: 'Filtrar usuários criados antes desta data (YYYY-MM-DD)',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuários encontrados com sucesso.',
  })
  @ApiResponse({ status: 400, description: 'Erro ao buscar usuários.' })
  async getAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('createdAfter') createdAfter?: string,
    @Query('createdBefore') createdBefore?: string,
  ): Promise<ApiResponseWithPagination<User[]>> {
    return this.usersService.findAll(+page, +limit, {
      createdAfter,
      createdBefore,
    });
  }

  @Get('find-by-id/:id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Busca um usuário por ID' })
  @ApiQuery({
    name: 'id',
    required: true,
    type: String,
    description: 'ID do usuário',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário encontrado com sucesso.',
  })
  @ApiResponse({ status: 400, description: 'Erro ao buscar usuário.' })
  async findOne(@Query('id') id: string): Promise<CustomResponse<User>> {
    return this.usersService.findOne(id);
  }

  @ApiExtraModels(UpdateUserDto)
  @Put('update')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Atualiza um usuário' })
  @ApiQuery({
    name: 'id',
    required: true,
    type: String,
    description: 'ID do usuário',
  })
  @ApiBody({
    type: UpdateUserDto,
    description: 'Dados para atualizar o usuário',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário atualizado com sucesso.',
  })
  @ApiResponse({ status: 400, description: 'Erro ao atualizar usuário.' })
  async update(
    @Query('id') id: string,
    @Body() data: UpdateUserDto,
  ): Promise<CustomResponse<UpdateUserDto>> {
    return this.usersService.update(id, data);
  }

  @Delete('delete/:id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Deleta um usuário' })
  @ApiQuery({
    name: 'id',
    required: true,
    type: String,
    description: 'ID do usuário',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário deletado com sucesso.',
  })
  @ApiResponse({ status: 400, description: 'Erro ao deletar usuário.' })
  async delete(@Query('id') id: string): Promise<CustomResponse<User>> {
    return this.usersService.delete(id);
  }
}
