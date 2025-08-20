import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BrandService {
  constructor(private prisma: PrismaService) {}

  list() {
    return this.prisma.brand.findMany({ orderBy: { name: 'asc' } });
  }

  get(id: string) {
    return this.prisma.brand.findUnique({ where: { id } });
  }

  create(dto: { name: string }) {
    return this.prisma.brand.create({ data: { name: dto.name } });
  }

  update(id: string, dto: { name?: string }) {
    return this.prisma.brand.update({ where: { id }, data: dto });
  }

  delete(id: string) {
    return this.prisma.brand.delete({ where: { id } });
  }
}
