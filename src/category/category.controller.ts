import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { ApiBadRequestResponse, ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { Category } from './entities/category.entity';

@ApiTags('Category')
@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) { }

  @Post()
  @ApiCreatedResponse({ type: Category, description: 'Category created' })
  @ApiConflictResponse({ type: Category, description: 'Category already exists' })
  @ApiBadRequestResponse({ type: Category, description: 'Bad request' })
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoryService.create(createCategoryDto);
  }

  @Get()
  @ApiOkResponse({ type: [Category], description: 'Categories found' })
  @ApiNotFoundResponse({ description: 'Categories not found' })
  findAll() {
    return this.categoryService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ type: Category, description: 'Category found' })
  @ApiNotFoundResponse({ type: Category, description: 'Category not found' })
  findOne(@Param('id') id: string) {
    return this.categoryService.findOne(+id);
  }

  @Patch(':id')
  @ApiOkResponse({ type: Category, description: 'Category updated' })
  @ApiNotFoundResponse({ type: Category, description: 'Category not found' })
  @ApiConflictResponse({ type: Category, description: 'Category already exists' })
  @ApiBadRequestResponse({ type: Category, description: 'Bad request' })
  update(@Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    return this.categoryService.update(+id, updateCategoryDto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: Category, description: 'Category deleted' })
  @ApiNotFoundResponse({ type: Category, description: 'Category not found' })
  remove(@Param('id') id: string) {
    return this.categoryService.remove(+id);
  }
}
