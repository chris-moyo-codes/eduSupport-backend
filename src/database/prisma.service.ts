import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    try {
      await this.$connect();
    } catch (error) {
      console.warn('Prisma failed to connect on initialization. Health checks will report database down.', error);
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
