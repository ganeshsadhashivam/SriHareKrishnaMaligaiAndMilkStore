import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';

import { BrandController } from './brand.controller';
import { BrandService } from './brand.service';

import { VendorController } from './vendor.controller';
import { VendorService } from './vendor.service';

// Include these only if your Prisma schema has SubCategory
// import { SubCategoryController } from './subcategory.controller';
// import { SubCategoryService } from './subcategory.service';

@Module({
  controllers: [
    CategoryController,
    BrandController,
    VendorController,
    // SubCategoryController, // remove if you don't use SubCategory
  ],
  providers: [
    PrismaService,
    CategoryService,
    BrandService,
    VendorService,
    // SubCategoryService, // remove if you don't use SubCategory
  ],
  exports: [
    CategoryService,
    BrandService,
    VendorService,
    // SubCategoryService
  ],
})
export class CatalogModule {}
