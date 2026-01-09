import { Test, TestingModule } from '@nestjs/testing';
import { ItemController } from './item.controller';
import { ItemService } from './item.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

describe('ItemController', () => {
  let controller: ItemController;
  let service: ItemService;

  const mockItemService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ItemController],
      providers: [
        {
          provide: ItemService,
          useValue: mockItemService,
        },
      ],
    }).compile();

    controller = module.get<ItemController>(ItemController);
    service = module.get<ItemService>(ItemService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new item', async () => {
      const createItemDto: CreateItemDto = {
        title: 'Test Item',
        price: 100,
        isAvailable: true,
        category: 'ELECTRONICS',
      };

      const mockItem = { id: 1, ...createItemDto };
      mockItemService.create.mockResolvedValue(mockItem);

      const result = await controller.create(createItemDto);

      expect(service.create).toHaveBeenCalledWith(createItemDto);
      expect(result).toEqual(mockItem);
    });
  });

  describe('findAll', () => {
    it('should return all items', async () => {
      const mockItems = [
        { id: 1, title: 'Item 1', price: 100, isAvailable: true },
        { id: 2, title: 'Item 2', price: 200, isAvailable: true },
      ];

      mockItemService.findAll.mockResolvedValue(mockItems);

      const result = await controller.findAll();

      expect(service.findAll).toHaveBeenCalledWith(undefined);
      expect(result).toEqual(mockItems);
    });

    it('should return items filtered by query', async () => {
      const query = { isAvailable: false };
      const mockItems = [
        { id: 1, title: 'Item 1', price: 100, isAvailable: false },
      ];

      mockItemService.findAll.mockResolvedValue(mockItems);

      const result = await controller.findAll(query);

      expect(service.findAll).toHaveBeenCalledWith(query);
      expect(result).toEqual(mockItems);
    });
  });

  describe('findOne', () => {
    it('should return a single item by id', async () => {
      const mockItem = { id: 1, title: 'Item 1', price: 100, isAvailable: true };
      mockItemService.findOne.mockResolvedValue(mockItem);

      const result = await controller.findOne(1);

      expect(service.findOne).toHaveBeenCalledWith(1);
      expect(result).toEqual(mockItem);
    });
  });

  describe('update', () => {
    it('should update an item', async () => {
      const updateItemDto: UpdateItemDto = {
        title: 'Updated Item',
        price: 150,
      };

      const mockUpdatedItem = { id: 1, ...updateItemDto, isAvailable: true };
      mockItemService.update.mockResolvedValue(mockUpdatedItem);

      const result = await controller.update(1, updateItemDto);

      expect(service.update).toHaveBeenCalledWith(1, updateItemDto);
      expect(result).toEqual(mockUpdatedItem);
    });
  });

  describe('remove', () => {
    it('should remove an item', async () => {
      const mockItem = { id: 1, title: 'Item to Remove' };
      mockItemService.remove.mockResolvedValue(mockItem);

      const result = await controller.remove(1);

      expect(service.remove).toHaveBeenCalledWith(1);
      expect(result).toEqual(mockItem);
    });
  });
});
