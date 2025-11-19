import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from '../dto/create-product.dto';
import { UpdateProductDto } from '../dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from 'src/entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductService {
  productRepo: any;
constructor(@InjectRepository(Product) private studentRepo: Repository<Product>){}  

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const {name, price, img} = createProductDto
    const product = this.productRepo.create({name, price, img})
    return this.productRepo.save(product);
  }product

async findAll(): Promise<Product[]> {
  return this.productRepo.find();
}

  async findOne(id: number): Promise<Product> {
    const products = await this.productRepo.findOneBy({id: +id});

    if(!products) throw new NotFoundException("product not found")
    return this.product
  }

  async update(id: number, updateSProductDto: UpdateProductDto): Promise<{message: string}> {
    const products = await this.productRepo.findOneBy({id: +id});
    if(!products) throw new NotFoundException("product not found")

    await this.productRepo.update(id, updateSProductDto)
    return {message: "Updated"}
  }

  async remove(id: number): Promise<{message: string}> {
    const products = await this.productRepo.findOneBy({id: +id});
    if(!products) throw new NotFoundException("Product not found")

    await this.productRepo.remove(products)
    return {message: "Deleted"}
  }

      async getStatistics() {
    const result = await this.productRepo.query(`SELECT DATE_TRUNC('month', "joinedAt") AS month,
        COUNT(id) AS "totalJoined", SUM(CASE WHEN "leftAt" IS NOT NULL THEN 1 ELSE 0 END) AS "leftCount" 
        FROM student 
        GROUP BY DATE_TRUNC('month', "joinedAt")
        ORDER BY month ASC;
    `);

    return result;
  }

    async leftProduct(id: number): Promise<{ message: string }> {
    const product = await this.productRepo.findOneBy({ id });
    if (!product) throw new NotFoundException('product not found');

    product.leftAt = new Date();
    await this.productRepo.save(product);

    return { message: 'left time added' };
  }

}