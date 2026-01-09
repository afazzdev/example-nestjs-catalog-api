import { Test, TestingModule } from '@nestjs/testing';
import { ItemService } from './item.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Item } from './entities/item.entity';
import { CategoryService } from '../category/category.service';
import { Repository } from 'typeorm';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

describe('ItemService', () => {
  let service: ItemService;
  let itemRepository: Repository<Item>;
  let categoryService: CategoryService;

  const mockItemRepository = {
    findOne: jest.fn(),
    find: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    remove: jest.fn(),
  };

  const mockCategoryService = {
    findByName: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ItemService,
        {
          provide: getRepositoryToken(Item),
          useValue: mockItemRepository,
        },
        {
          provide: CategoryService,
          useValue: mockCategoryService,
        },
      ],
    }).compile();

    service = module.get<ItemService>(ItemService);
    itemRepository = module.get<Repository<Item>>(getRepositoryToken(Item));
    categoryService = module.get<CategoryService>(CategoryService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new item successfully', async () => {
      const createItemDto: CreateItemDto = {
        title: 'Test Item',
        price: 100,
        isAvailable: true,
        category: 'ELECTRONICS',
      };

      const mockCategory = { id: 1, name: 'ELECTRONICS' };
      const mockItem = { id: 1, ...createItemDto, categoryId: 1 };

      mockItemRepository.findOne.mockResolvedValue(null);
      mockCategoryService.findByName.mockResolvedValue(mockCategory);
      mockItemRepository.create.mockReturnValue(mockItem);
      mockItemRepository.save.mockResolvedValue(mockItem);

      const result = await service.create(createItemDto);

      expect(mockItemRepository.findOne).toHaveBeenCalledWith({ where: { title: createItemDto.title } });
      expect(mockCategoryService.findByName).toHaveBeenCalledWith(createItemDto.category);
      expect(mockItemRepository.save).toHaveBeenCalled();
      expect(result).toEqual(mockItem);
    });

    it('should throw ConflictException if item already exists', async () => {
      const createItemDto: CreateItemDto = {
        title: 'Existing Item',
        price: 100,
        isAvailable: true,
        category: 'ELECTRONICS',
      };

      const existingItem = { id: 1, title: 'Existing Item' };
      mockItemRepository.findOne.mockResolvedValue(existingItem);

      await expect(service.create(createItemDto)).rejects.toThrow(ConflictException);
      expect(mockItemRepository.findOne).toHaveBeenCalledWith({ where: { title: createItemDto.title } });
      expect(mockItemRepository.save).not.toHaveBeenCalled();
    });

    it('should create item with category', async () => {
      const createItemDto: CreateItemDto = {
        title: 'Test Item',
        price: 100,
        isAvailable: true,
        category: 'FOOD',
      };

      const mockCategory = { id: 3, name: 'FOOD' };
      const mockItem = { id: 1, ...createItemDto };

      mockItemRepository.findOne.mockResolvedValue(null);
      mockCategoryService.findByName.mockResolvedValue(mockCategory);
      mockItemRepository.create.mockReturnValue(mockItem);
      mockItemRepository.save.mockResolvedValue(mockItem);

      const result = await service.create(createItemDto);

      expect(mockCategoryService.findByName).toHaveBeenCalledWith('FOOD');
      expect(mockItemRepository.save).toHaveBeenCalled();
      expect(result).toEqual(mockItem);
    });
  });

  describe('findAll', () => {
    it('should return all available items by default', async () => {
      const mockItems = [
        { id: 1, title: 'Item 1', isAvailable: true },
        { id: 2, title: 'Item 2', isAvailable: true },
      ];

      mockItemRepository.find.mockResolvedValue(mockItems);

      const result = await service.findAll();

      expect(mockItemRepository.find).toHaveBeenCalledWith({ where: { isAvailable: true } });
      expect(result).toEqual(mockItems);
    });

    it('should filter by isAvailable when truthy value is provided', async () => {
      const mockItems = [
        { id: 1, title: 'Item 1', isAvailable: true },
        { id: 2, title: 'Item 2', isAvailable: true },
      ];

      mockItemRepository.find.mockResolvedValue(mockItems);

      const result = await service.findAll({ isAvailable: true });

      expect(mockItemRepository.find).toHaveBeenCalledWith({ where: { isAvailable: true } });
      expect(result).toEqual(mockItems);
    });
  });

  describe('findOne', () => {
    it('should return an item by id', async () => {
      const mockItem = { id: 1, title: 'Test Item' };
      mockItemRepository.findOne.mockResolvedValue(mockItem);

      const result = await service.findOne(1);

      expect(mockItemRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
      expect(result).toEqual(mockItem);
    });

    it('should throw NotFoundException if item not found', async () => {
      mockItemRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
      expect(mockItemRepository.findOne).toHaveBeenCalledWith({ where: { id: 999 } });
    });
  });

  describe('update', () => {
    it('should update an item successfully', async () => {
      const updateItemDto: UpdateItemDto = {
        title: 'Updated Item',
        price: 200,
      };

      const existingItem = { id: 1, title: 'Old Item', price: 100, isAvailable: true };
      const updatedItem = { ...existingItem, ...updateItemDto };

      mockItemRepository.findOne.mockResolvedValueOnce(existingItem); // for findOne
      mockItemRepository.findOne.mockResolvedValueOnce(null); // for duplicate check
      mockItemRepository.save.mockResolvedValue(updatedItem);

      const result = await service.update(1, updateItemDto);

      expect(mockItemRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
      expect(mockItemRepository.findOne).toHaveBeenCalledWith({ where: { title: updateItemDto.title } });
      expect(mockItemRepository.save).toHaveBeenCalled();
      expect(result).toEqual(updatedItem);
    });

    it('should throw NotFoundException if item to update not found', async () => {
      mockItemRepository.findOne.mockResolvedValue(null);

      await expect(service.update(999, { title: 'New Title' })).rejects.toThrow(NotFoundException);
    });

    it('should throw ConflictException if updating to existing title', async () => {
      const updateItemDto: UpdateItemDto = {
        title: 'Existing Title',
      };

      const existingItem = { id: 1, title: 'Old Item' };
      const duplicateItem = { id: 2, title: 'Existing Title' };

      mockItemRepository.findOne.mockResolvedValueOnce(existingItem); // for findOne
      mockItemRepository.findOne.mockResolvedValueOnce(duplicateItem); // for duplicate check

      await expect(service.update(1, updateItemDto)).rejects.toThrow(ConflictException);
    });

    it('should update item with category', async () => {
      const updateItemDto: UpdateItemDto = {
        category: 'CLOTHING',
      };

      const existingItem = { id: 1, title: 'Item', categoryId: 1 };
      const mockCategory = { id: 2, name: 'CLOTHING' };
      const updatedItem = { ...existingItem, categoryId: 2 };

      mockItemRepository.findOne.mockResolvedValue(existingItem);
      mockCategoryService.findByName.mockResolvedValue(mockCategory);
      mockItemRepository.save.mockResolvedValue(updatedItem);

      const result = await service.update(1, updateItemDto);

      expect(mockCategoryService.findByName).toHaveBeenCalledWith(updateItemDto.category);
      expect(mockItemRepository.save).toHaveBeenCalled();
      expect(result.categoryId).toBe(2);
    });
  });

  describe('remove', () => {
    it('should remove an item successfully', async () => {
      const mockItem = { id: 1, title: 'Item to Remove' };
      mockItemRepository.findOne.mockResolvedValue(mockItem);
      mockItemRepository.remove.mockResolvedValue(mockItem);

      const result = await service.remove(1);

      expect(mockItemRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
      expect(mockItemRepository.remove).toHaveBeenCalledWith(mockItem);
      expect(result).toEqual(mockItem);
    });

    it('should throw NotFoundException if item to remove not found', async () => {
      mockItemRepository.findOne.mockResolvedValue(null);

      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
      expect(mockItemRepository.remove).not.toHaveBeenCalled();
    });
  });
});
