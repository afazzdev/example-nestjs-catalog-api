import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CategoryService } from 'src/category/category.service';
import { Repository } from 'typeorm';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { Item } from './entities/item.entity';

@Injectable()
export class ItemService {
  constructor(
    @InjectRepository(Item)
    private itemRepository: Repository<Item>,
    private categoryService: CategoryService
  ) { }
  async create(createItemDto: CreateItemDto) {
    const existingItem = await this.itemRepository.findOne({ where: { title: createItemDto.title } })
    if (existingItem) {
      throw new ConflictException('Item already exists')
    }
    const category: any = {
      title: createItemDto.title,
      price: createItemDto.price,
      isAvailable: createItemDto.isAvailable,
    }
    if (createItemDto.category) {
      const category = await this.categoryService.findByName(createItemDto.category)
      category.id = category.id
    }
    const item = this.itemRepository.create(category);
    return this.itemRepository.save(item);
  }

  async findAll(query?: any) {
    const where: any = {
      isAvailable: true
    }
    if (query?.isAvailable) {
      where.isAvailable = query.isAvailable
    }
    return this.itemRepository.find({ where })
  }

  async findOne(id: number) {
    const item = await this.itemRepository.findOne({ where: { id } })
    if (!item) {
      throw new NotFoundException('Item not found')
    }
    return item
  }

  async update(id: number, updateItemDto: UpdateItemDto) {
    const item = await this.findOne(id)
    if (updateItemDto.category) {
      const category = await this.categoryService.findByName(updateItemDto.category)
      item.categoryId = category.id
    }
    if (updateItemDto.title) {
      // check if item title already exists
      const existingItem = await this.itemRepository.findOne({ where: { title: updateItemDto.title } })
      if (existingItem) {
        throw new ConflictException('Item already exists')
      }
      item.title = updateItemDto.title
    }
    if (updateItemDto.price) {
      item.price = updateItemDto.price
    }
    if (updateItemDto.isAvailable) {
      item.isAvailable = updateItemDto.isAvailable
    }
    return this.itemRepository.save(item)
  }

  async remove(id: number) {
    const item = await this.findOne(id)
    return this.itemRepository.remove(item)
  }
}
