import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe } from '@nestjs/common';
import { ItemService } from './item.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { ApiBadRequestResponse, ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Item } from './entities/item.entity';

@ApiTags('Item')
@Controller('item')
export class ItemController {
  constructor(private readonly itemService: ItemService) { }

  @Post()
  @ApiCreatedResponse({ type: Item, description: 'Item created' })
  @ApiConflictResponse({ type: Item, description: 'Item already exists' })
  @ApiBadRequestResponse({ type: Item, description: 'Bad request' })
  create(@Body() createItemDto: CreateItemDto) {
    return this.itemService.create(createItemDto);
  }

  @Get()
  @ApiOkResponse({ type: [Item], description: 'Items found' })
  @ApiNotFoundResponse({ description: 'Items not found' })
  @ApiQuery({ name: 'isAvailable', required: false, type: "boolean" })
  findAll(
    @Query() query?: any
  ) {
    return this.itemService.findAll(query);
  }

  @Get(':id')
  @ApiOkResponse({ type: Item, description: 'Item found' })
  @ApiNotFoundResponse({ type: Item, description: 'Item not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.itemService.findOne(id);
  }

  @Patch(':id')
  @ApiOkResponse({ type: Item, description: 'Item updated' })
  @ApiNotFoundResponse({ type: Item, description: 'Item not found' })
  @ApiConflictResponse({ type: Item, description: 'Item already exists' })
  @ApiBadRequestResponse({ type: Item, description: 'Bad request' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateItemDto: UpdateItemDto) {
    return this.itemService.update(id, updateItemDto);
  }

  @Delete(':id')
  @ApiOkResponse({ type: Item, description: 'Item deleted' })
  @ApiNotFoundResponse({ type: Item, description: 'Item not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.itemService.remove(id);
  }
}
