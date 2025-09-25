/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/*
https://docs.nestjs.com/providers#services
*/

import { HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { CreateUserDto } from './dto/create-user';
import * as bcrypt from 'bcrypt';
import {
  ApiResponse,
  ApiResponseWithPagination,
} from 'interfaces/apiResponse.interface';
import { Prisma, User } from '@prisma/client';
import { PrismaGenericService } from 'utils/findPaginated';
import { UpdateUserDto } from './dto/update-user';

@Injectable()
export class UsersService {
  private genericService: PrismaGenericService<User, Prisma.UserWhereInput>;
  constructor(private readonly prisma: PrismaService) {
    this.genericService = new PrismaGenericService<User, Prisma.UserWhereInput>(
      prisma.user,
    );
  }

  async create(data: CreateUserDto): Promise<ApiResponse<CreateUserDto>> {
    try {
      const hashedPassword = await bcrypt.hash(data.password, 10);

      const user = await this.prisma.user.create({
        data: {
          email: data.email,
          name: data.name,
          password: hashedPassword,
        },
      });

      return {
        status: HttpStatus.CREATED,
        message: 'Usuário criado com sucesso',
        data: user,
      };
    } catch (error) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'Erro ao criar usuário',
        data: error,
      };
    }
  }

  async findAll(
    page = 1,
    limit = 10,
    filter?: {
      createdAfter?: string;
      createdBefore?: string;
    },
  ): Promise<ApiResponseWithPagination<User[]>> {
    try {
      const where: Prisma.UserWhereInput = {};
      if (filter?.createdAfter || filter?.createdBefore) {
        where.createdAt = {};
        if (filter.createdAfter) {
          where.createdAt.gte = new Date(filter.createdAfter);
        }
        if (filter.createdBefore) {
          where.createdAt.lte = new Date(filter.createdBefore);
        }
      }
      return this.genericService.findPaginated({
        page,
        limit,
        message: 'Usuários encontrados com sucesso',
        where,
      });
    } catch (error) {
      return {
        message: `Usuários nao encontrados, ${error}`,
        data: [],
        pagination: {
          total: 0,
          page: 0,
          limit: 0,
          totalPages: 0,
          hasNextPage: false,
          hasPrevPage: false,
        },
        status: HttpStatus.BAD_REQUEST,
      };
    }
  }

  async findOne(id: string): Promise<ApiResponse<User>> {
    try {
      const filter = await this.prisma.user.findUnique({
        where: {
          id: id,
        },
      });

      if (!filter) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: 'Usuário nao encontrado',
          data: [],
        };
      }

      return {
        status: HttpStatus.OK,
        message: 'Usuário encontrado com sucesso',
        data: filter,
      };
    } catch (error) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'Usuário nao encontrado',
        data: error,
      };
    }
  }

  async update(
    id: string,
    data: UpdateUserDto,
  ): Promise<ApiResponse<UpdateUserDto>> {
    try {
      const filter = await this.prisma.user.update({
        where: {
          id: id,
        },
        data,
      });

      return {
        status: HttpStatus.OK,
        message: 'Usuário atualizado com sucesso',
        data: filter,
      };
    } catch (error) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'Usuário nao encontrado',
        data: error,
      };
    }
  }

  async delete(id: string): Promise<ApiResponse<User>> {
    try {
      const filter = await this.prisma.user.delete({
        where: {
          id: id,
        },
      });

      if (!filter) {
        return {
          status: HttpStatus.BAD_REQUEST,
          message: 'Usuário nao encontrado',
          data: [],
        };
      }

      return {
        status: HttpStatus.OK,
        message: 'Usuário deletado com sucesso',
        data: filter,
      };
    } catch (error) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'Usuário nao encontrado',
        data: error,
      };
    }
  }

  async findByEmail(email: string): Promise<User> {
    const user = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (!user) {
      throw new Error('Usuário nao encontrado');
    }
    return user;
  }
}
