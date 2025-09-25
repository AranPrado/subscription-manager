import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateCustomerExistsDto {
  @ApiProperty({
    example: 'id do usuário',
  })
  @IsNotEmpty()
  id: string;
}
