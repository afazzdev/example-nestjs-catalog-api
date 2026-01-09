import { Test, TestingModule } from '@nestjs/testing';
import { CategoryService } from './category.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { Repository } from 'typeorm';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

describe('CategoryService', () => {
  let service: CategoryService;
  let categoryRepository: Repository<Category>;

  const mockCategoryRepository = {
    findOneBy: jest.fn(),
    find: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CategoryService,
        {
          provide: getRepositoryToken(Category),
          useValue: mockCategoryRepository,
        },
      ],
    }).compile();

    service = module.get<CategoryService>(CategoryService);
    categoryRepository = module.get<Repository<Category>>(getRepositoryToken(Category));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new category successfully', async () => {
      const createCategoryDto: CreateCategoryDto = {
        name: 'ELECTRONICS',
      };

      const mockCategory = { id: 1, ...createCategoryDto };

      mockCategoryRepository.findOneBy.mockResolvedValue(null);
      mockCategoryRepository.create.mockReturnValue(mockCategory);
      mockCategoryRepository.save.mockResolvedValue(mockCategory);

      const result = await service.create(createCategoryDto);

      expect(mockCategoryRepository.findOneBy).toHaveBeenCalledWith({ name: createCategoryDto.name });
      expect(mockCategoryRepository.create).toHaveBeenCalledWith(createCategoryDto);
      expect(mockCategoryRepository.save).toHaveBeenCalledWith(mockCategory);
      expect(result).toEqual(mockCategory);
    });

    it('should throw ConflictException if category already exists', async () => {
      const createCategoryDto: CreateCategoryDto = {
        name: 'ELECTRONICS',
      };

      const existingCategory = { id: 1, name: 'ELECTRONICS' };
      mockCategoryRepository.findOneBy.mockResolvedValue(existingCategory);

      await expect(service.create(createCategoryDto)).rejects.toThrow(ConflictException);
      expect(mockCategoryRepository.findOneBy).toHaveBeenCalledWith({ name: createCategoryDto.name });
      expect(mockCategoryRepository.save).not.toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('should return all categories', async () => {
      const mockCategories = [
        { id: 1, name: 'ELECTRONICS' },
        { id: 2, name: 'CLOTHING' },
      ];

      mockCategoryRepository.find.mockResolvedValue(mockCategories);

      const result = await service.findAll();

      expect(mockCategoryRepository.find).toHaveBeenCalledWith({ where: {} });
      expect(result).toEqual(mockCategories);
    });

    it('should return empty array if no categories found', async () => {
      mockCategoryRepository.find.mockResolvedValue([]);

      const result = await service.findAll();

      expect(result).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return a category by id', async () => {
      const mockCategory = { id: 1, name: 'ELECTRONICS' };
      mockCategoryRepository.findOneBy.mockResolvedValue(mockCategory);

      const result = await service.findOne(1);

      expect(mockCategoryRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
      expect(result).toEqual(mockCategory);
    });

    it('should throw NotFoundException if category not found', async () => {
      mockCategoryRepository.findOneBy.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
      expect(mockCategoryRepository.findOneBy).toHaveBeenCalledWith({ id: 999 });
    });
  });

  describe('findByName', () => {
    it('should return a category by name', async () => {
      const mockCategory = { id: 1, name: 'ELECTRONICS' };
      mockCategoryRepository.findOneBy.mockResolvedValue(mockCategory);

      const result = await service.findByName('ELECTRONICS');

      expect(mockCategoryRepository.findOneBy).toHaveBeenCalledWith({ name: 'ELECTRONICS' });
      expect(result).toEqual(mockCategory);
    });

    it('should throw NotFoundException if category not found by name', async () => {
      mockCategoryRepository.findOneBy.mockResolvedValue(null);

      await expect(service.findByName('NONEXISTENT')).rejects.toThrow(NotFoundException);
      expect(mockCategoryRepository.findOneBy).toHaveBeenCalledWith({ name: 'NONEXISTENT' });
    });
  });

  describe('update', () => {
    it('should update a category successfully', async () => {
      const updateCategoryDto: UpdateCategoryDto = {
        name: 'UPDATED_ELECTRONICS',
      };

      const existingCategory = { id: 1, name: 'ELECTRONICS' };
      const updatedCategory = { ...existingCategory, ...updateCategoryDto };

      mockCategoryRepository.findOneBy.mockResolvedValue(existingCategory);
      mockCategoryRepository.save.mockResolvedValue(updatedCategory);

      const result = await service.update(1, updateCategoryDto);

      expect(mockCategoryRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
      expect(mockCategoryRepository.save).toHaveBeenCalledWith(updatedCategory);
      expect(result.name).toBe('UPDATED_ELECTRONICS');
    });

    it('should throw NotFoundException if category to update not found', async () => {
      mockCategoryRepository.findOneBy.mockResolvedValue(null);

      await expect(service.update(999, { name: 'NEW_NAME' })).rejects.toThrow(NotFoundException);
      expect(mockCategoryRepository.save).not.toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('should remove a category successfully', async () => {
      const mockCategory = { id: 1, name: 'ELECTRONICS' };
      mockCategoryRepository.findOneBy.mockResolvedValue(mockCategory);
      mockCategoryRepository.delete.mockResolvedValue({ affected: 1 });

      const result = await service.remove(1);

      expect(mockCategoryRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
      expect(mockCategoryRepository.delete).toHaveBeenCalledWith(mockCategory.id);
      expect(result).toEqual({ affected: 1 });
    });

    it('should throw NotFoundException if category to remove not found', async () => {
      mockCategoryRepository.findOneBy.mockResolvedValue(null);

      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
      expect(mockCategoryRepository.delete).not.toHaveBeenCalled();
    });
  });
});
