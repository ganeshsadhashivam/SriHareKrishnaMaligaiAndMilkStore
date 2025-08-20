import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.product.findMany({
      include: { category: true, brand: true },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }

  create(dto: Prisma.ProductCreateInput) {
    return this.prisma.product.create({ data: dto });
  }
}
