import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';
import { Category } from './entities/category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Category])],
  controllers: [CategoryController],
  providers: [CategoryService],
  exports: [CategoryService]
})
export class CategoryModule implements OnModuleInit {
  constructor(private readonly categoryService: CategoryService) { }
  async onModuleInit() {
    // CREATE SEED DATA WITH VALUE  ['ELECTRONICS', 'CLOTHING', 'FOOD']
    // THIS IS NOT A PRODUCTION CODE
    const categories = ['ELECTRONICS', 'CLOTHING', 'FOOD'];
    for (const category of categories) {
      try {
        const existingCategory = await this.categoryService.findByName(category)
        if (existingCategory) {
          console.log(`Category ${category} already exists`);
          continue;
        }
        await this.categoryService.create({ name: category });
        console.log(`Category ${category} created`);
      } catch (error) {
        console.log(error);
      }
    }
  }
}
