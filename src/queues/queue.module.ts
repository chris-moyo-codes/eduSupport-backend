import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ConfigService, ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        connection: {
          host: String(configService.get<string>('REDIS_HOST', 'localhost')),
          port: Number(configService.get<number>('REDIS_PORT', 6379)),
        },
      }),
    }),
  ],
})
export class QueueModule {}
