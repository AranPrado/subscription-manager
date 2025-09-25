import { HttpStatus } from '@nestjs/common';
import { ApiResponseWithPagination } from 'interfaces/apiResponse.interface';

interface IFindPaginated<T> {
  page?: number;
  limit?: number;
  message: string;
  where?: T;
}

export class PrismaGenericService<T, WhereInput = any> {
  constructor(
    private readonly prismaModel: {
      count: (args?: { where?: WhereInput }) => Promise<number>;
      findMany: (args?: {
        skip?: number;
        take?: number;
        where?: WhereInput;
      }) => Promise<T[]>;
    },
  ) {}

  async findPaginated({
    page = 1,
    limit = 10,
    message,
    where = {} as WhereInput,
  }: IFindPaginated<WhereInput>): Promise<ApiResponseWithPagination<T[]>> {
    const total = await this.prismaModel.count({ where });
    const totalPages = Math.max(Math.ceil(total / limit), 1);
    const validPage = page < 1 ? 1 : page > totalPages ? totalPages : page;
    const skip = (validPage - 1) * limit;

    const data = await this.prismaModel.findMany({
      skip,
      take: limit,
      where,
    });

    return {
      status: HttpStatus.OK,
      message,
      data,
      pagination: {
        total,
        page: validPage,
        limit,
        totalPages,
        hasNextPage: validPage < totalPages,
        hasPrevPage: validPage > 1,
      },
    };
  }
}
