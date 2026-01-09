import { Test, TestingModule } from '@nestjs/testing';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

describe('CategoryController', () => {
  let controller: CategoryController;
  let service: CategoryService;

  const mockCategoryService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoryController],
      providers: [
        {
          provide: CategoryService,
          useValue: mockCategoryService,
        },
      ],
    }).compile();

    controller = module.get<CategoryController>(CategoryController);
    service = module.get<CategoryService>(CategoryService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new category', async () => {
      const createCategoryDto: CreateCategoryDto = {
        name: 'ELECTRONICS',
      };

      const mockCategory = { id: 1, ...createCategoryDto };
      mockCategoryService.create.mockResolvedValue(mockCategory);

      const result = await controller.create(createCategoryDto);

      expect(service.create).toHaveBeenCalledWith(createCategoryDto);
      expect(result).toEqual(mockCategory);
    });
  });

  describe('findAll', () => {
    it('should return all categories', async () => {
      const mockCategories = [
        { id: 1, name: 'ELECTRONICS' },
        { id: 2, name: 'CLOTHING' },
      ];

      mockCategoryService.findAll.mockResolvedValue(mockCategories);

      const result = await controller.findAll();

      expect(service.findAll).toHaveBeenCalled();
      expect(result).toEqual(mockCategories);
    });
  });

  describe('findOne', () => {
    it('should return a single category by id', async () => {
      const mockCategory = { id: 1, name: 'ELECTRONICS' };
      mockCategoryService.findOne.mockResolvedValue(mockCategory);

      const result = await controller.findOne('1');

      expect(service.findOne).toHaveBeenCalledWith(1);
      expect(result).toEqual(mockCategory);
    });

    it('should convert string id to number', async () => {
      const mockCategory = { id: 5, name: 'CLOTHING' };
      mockCategoryService.findOne.mockResolvedValue(mockCategory);

      await controller.findOne('5');

      expect(service.findOne).toHaveBeenCalledWith(5);
    });
  });

  describe('update', () => {
    it('should update a category', async () => {
      const updateCategoryDto: UpdateCategoryDto = {
        name: 'UPDATED_ELECTRONICS',
      };

      const mockUpdatedCategory = { id: 1, ...updateCategoryDto };
      mockCategoryService.update.mockResolvedValue(mockUpdatedCategory);

      const result = await controller.update('1', updateCategoryDto);

      expect(service.update).toHaveBeenCalledWith(1, updateCategoryDto);
      expect(result).toEqual(mockUpdatedCategory);
    });
  });

  describe('remove', () => {
    it('should remove a category', async () => {
      const mockDeleteResult = { affected: 1 };
      mockCategoryService.remove.mockResolvedValue(mockDeleteResult);

      const result = await controller.remove('1');

      expect(service.remove).toHaveBeenCalledWith(1);
      expect(result).toEqual(mockDeleteResult);
    });
  });
});
