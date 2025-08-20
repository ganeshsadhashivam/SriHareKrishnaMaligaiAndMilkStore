import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VendorService {
  constructor(private prisma: PrismaService) {}

  list() {
    return this.prisma.vendor.findMany({
      orderBy: { name: 'asc' },
      include: { shop: true },
    });
  }

  get(id: string) {
    return this.prisma.vendor.findUnique({
      where: { id },
      include: { shop: true },
    });
  }

  create(dto: {
    name: string;
    phone?: string;
    email?: string;
    gstNumber?: string;
    shopId?: string;
  }) {
    return this.prisma.vendor.create({ data: dto });
  }

  update(
    id: string,
    dto: {
      name?: string;
      phone?: string;
      email?: string;
      gstNumber?: string;
      shopId?: string;
    }
  ) {
    return this.prisma.vendor.update({ where: { id }, data: dto });
  }

  delete(id: string) {
    return this.prisma.vendor.delete({ where: { id } });
  }
}
