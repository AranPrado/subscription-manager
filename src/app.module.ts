import { TestPusherModule } from './test-pusher/testpusher.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './database/prisma.module';

import { ConfigModule } from '@nestjs/config';

import { Module } from '@nestjs/common';
import { UsersModule } from './users-prisma/users.module';

@Module({
  imports: [
    TestPusherModule,
    AuthModule,
    PrismaModule,
    ConfigModule.forRoot({ isGlobal: true }),
    UsersModule,
  ],
})
export class AppModule {}
