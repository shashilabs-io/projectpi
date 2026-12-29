import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('db')
  async checkDatabase(): Promise<{ status: string; database: string }> {
    const result = await this.prisma.checkHealth();
    return {
      status: result.ok ? 'ok' : 'error',
      database: 'postgresql',
    };
  }
}
