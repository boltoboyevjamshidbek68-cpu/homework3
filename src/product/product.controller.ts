import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { StudentService } from './product.service';
import { CreateProductDto } from '../dto/create-product.dto';
import { UpdateProductDto } from '../dto/update-product.dto';
import { Product } from 'src/entities/product.entity';
Product
@Controller('product')  
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post('add_product')
  create(@Body() createStudentDto: CreateProductDto) {
  return this.productService.create(CreateProductDto);
  }

  @Get('get_all_product')
  findAll() {
    return this.productService.findAll();Product
  }

  @Get('get_one_product/:id')
  findOne(@Param('id') id: string) {
    return this.productService.findOne(+id);
  }

  @Patch('update_product/:id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productService.update(+id, updateProductDto);
  }

  @Delete('delete_product/:id')
  async remove(@Param('id') id: string) {

    return this.productService.remove(+id);
  }

  
    @Get("get_statistics")
  getStatistics() {
    return this.productService.getStatistics();
  }

  @Patch("left_product/:id")
  leftProduct(@Param('id') id: string) {
    return this.productService.leftProduct(+id);
  }

}
