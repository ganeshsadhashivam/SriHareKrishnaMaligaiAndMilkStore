import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { slugify } from './utils/slug.util';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  list() {
    return this.prisma.category.findMany({
      orderBy: { name: 'asc' },
      //   include: { children: true }, // ✅ changed from subCategories
    });
  }

  get(id: string) {
    return this.prisma.category.findUnique({
      where: { id },
      //   include: { children: true }, // ✅ changed from subCategories
    });
  }

  //   async create(dto: { name: string; slug?: string; parentId?: string }) {
  //     const slug = dto.slug?.trim() || slugify(dto.name);

  //     const data: Prisma.CategoryCreateInput = {
  //       name: dto.name,
  //       slug,
  //       // Use nested relation instead of parentId directly
  //       ...(dto.parentId ? { parent: { connect: { id: dto.parentId } } } : {}), // omit if no parent
  //     };

  //     return this.prisma.category.create({ data });
  //   }

  //   async update(
  //     id: string,
  //     dto: { name?: string; slug?: string; parentId?: string | null }
  //   ) {
  //     const data: Prisma.CategoryUpdateInput = {};

  //     if (dto.name) data.name = dto.name;
  //     if (dto.slug) data.slug = dto.slug;

  //     if (dto.parentId !== undefined) {
  //       // string -> connect, null -> disconnect, undefined -> leave unchanged
  //       data.parent =
  //         dto.parentId === null
  //           ? { disconnect: true }
  //           : { connect: { id: dto.parentId } };
  //     }

  //     return this.prisma.category.update({ where: { id }, data });
  //   }

  async create(dto: { name: string; slug?: string; parentId?: string | null }) {
    const slug = dto.slug?.trim() || slugify(dto.name);
    return this.prisma.category.create({
      data: {
        name: dto.name,
        slug,
        ...(dto.parentId ? { parent: { connect: { id: dto.parentId } } } : {}), // no parent if not provided
      },
    });
  }

  async update(
    id: string,
    dto: { name?: string; slug?: string; parentId?: string | null }
  ) {
    return this.prisma.category.update({
      where: { id },
      data: {
        ...(dto.name !== undefined && { name: dto.name }),
        ...(dto.slug !== undefined && { slug: dto.slug }),
        ...(dto.parentId !== undefined && {
          parent:
            dto.parentId === null
              ? { disconnect: true } // remove parent
              : { connect: { id: dto.parentId } }, // set/replace parent
        }),
      },
    });
  }

  //   async update(
  //     id: string,
  //     dto: { name?: string; slug?: string; parentId?: string | null }
  //   ) {
  //     // Validate dto.parentId here (exists, not same as id, etc.)
  //     const data: Prisma.CategoryUncheckedUpdateInput = {};

  //     if (dto.name !== undefined) data.name = dto.name;
  //     if (dto.slug !== undefined) data.slug = dto.slug;
  //     if (dto.parentId !== undefined) data.parentId = dto.parentId; // set or clear

  //     return this.prisma.category.update({ where: { id }, data });
  //   }

  delete(id: string) {
    return this.prisma.category.delete({ where: { id } });
  }
}
