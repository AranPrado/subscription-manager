/*
https://docs.nestjs.com/controllers#controllers
*/

import { Body, Controller, Post } from '@nestjs/common';
import { TestPusherService } from './testpusher.service';
import { ApiBody, ApiOperation } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class SendEventDto {
  @IsString()
  channel: string;

  @IsString()
  event: string;

  @IsString()
  message: string;
}

@Controller('test-pusher')
export class TestPusherController {
  constructor(private readonly pusherService: TestPusherService) {}

  @Post('send')
  @ApiOperation({ summary: 'Enviar evento para o Pusher' })
  @ApiBody({ type: SendEventDto })
  async sendEvent(@Body() body: SendEventDto) {
    const { channel, event, message } = body;
    await this.pusherService.triggerEvent(channel, event, { message });
    return { message: 'Event sent successfully' };
  }
}
