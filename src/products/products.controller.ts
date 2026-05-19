import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ProductsService } from './products.service.js';
import type { Products as ProductBody } from '../types/alltypes.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly prdtService: ProductsService) {}

  @Post('/create')
  async createProducts(@Body() body: ProductBody) {
    return await this.prdtService.CreateProduct(body);
  }

  @Get('/get')
  async gettingAllproducts() {
    return await this.prdtService.GetAllProducts();
  }

  @Patch('/update/:id')
  async UpdateProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Partial<ProductBody>,
  ) {
    return await this.prdtService.UpdateProduct(id, body);
  }

  @Delete('/del/:id')
  async DeleteProduct(@Param('id', ParseIntPipe) id: number) {
    return await this.prdtService.DeleteProduct(id);
  }
}
