import { Module } from '@nestjs/common';
import { PrismaService } from '../app/prisma/prisma.service';
import { ProductModule } from '../app/product/product.module'; // products
import { CatalogModule } from '../app/catalog/catalog.module'; // categories, subcategories, brands, vendors
import { DbPingController } from './db-ping.controller';
@Module({
  imports: [ProductModule, CatalogModule],
  controllers: [DbPingController],
  // PrismaService is provided in ProductModule and CatalogModule, no need to provide it here
  // providers: [PrismaService], // Uncomment if you need PrismaService in this module
  exports: [ProductModule, CatalogModule], // Export modules if needed in other parts of the application
  // If you need PrismaService in other modules, you can export it here
  // exports: [PrismaService], // Uncomment if you want to export PrismaService
  // If you want to use PrismaService in this module, you can add it to providers
  //
  providers: [PrismaService, CatalogModule],
})
export class AppModule {}
