/*
https://docs.nestjs.com/modules
*/

import { Module } from '@nestjs/common';
import { TestPusherController } from './testpusher.controller';
import { TestPusherService } from './testpusher.service';

@Module({
  imports: [],
  controllers: [TestPusherController],
  providers: [TestPusherService],
})
export class TestPusherModule {}
