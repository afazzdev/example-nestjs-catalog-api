import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>
  ) { }

  async create(createCategoryDto: CreateCategoryDto) {
    const duplicate = await this.categoryRepository.findOneBy({ name: createCategoryDto.name })
    if (duplicate) {
      throw new ConflictException('Category already exists');
    }
    const category = this.categoryRepository.create(createCategoryDto);
    return this.categoryRepository.save(category);
  }

  findAll(query?: any) {
    const where: any = {}
    return this.categoryRepository.find({ where })
  }

  async findOne(id: number) {
    const category = await this.categoryRepository.findOneBy({ id })
    if (!category) {
      throw new NotFoundException(`Category with ID "${id}" not found`)
    }
    return category
  }

  async findByName(name: string) {
    const category = await this.categoryRepository.findOneBy({ name })
    if (!category) {
      throw new NotFoundException(`Category with name "${name}" not found`)
    }
    return category
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.findOne(id)
    if (updateCategoryDto.name) {
      category.name = updateCategoryDto.name
    }
    return this.categoryRepository.save(category)
  }

  async remove(id: number) {
    const category = await this.findOne(id)
    return this.categoryRepository.delete(category.id)
  }
}
