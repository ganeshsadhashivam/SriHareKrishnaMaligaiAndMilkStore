import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../app/prisma/prisma.service';

@Controller('db')
export class DbPingController {
  constructor(private prisma: PrismaService) {}

  @Get('ping')
  async ping() {
    const [{ now }] = await this.prisma.$queryRawUnsafe<{ now: string }[]>(
      'SELECT NOW() as now'
    );
    return { ok: true, now };
  }
}
