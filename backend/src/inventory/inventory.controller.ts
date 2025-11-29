import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('inventory')
@UseGuards(JwtAuthGuard)
export class InventoryController {
  constructor(private inventoryService: InventoryService) {}

  @Post('items')
  createItem(@Body() createItemDto: any) {
    return this.inventoryService.createItem(createItemDto);
  }

  @Get('items')
  findAll() {
    return this.inventoryService.findAll();
  }

  @Get('items/:id')
  findOne(@Param('id') id: string) {
    return this.inventoryService.findOne(id);
  }

  @Post('locations')
  createLocation(@Body() createLocationDto: any) {
    return this.inventoryService.createLocation(createLocationDto);
  }

  @Get('locations')
  getLocations() {
    return this.inventoryService.getLocations();
  }

  @Post('transactions')
  createTransaction(@Body() createTransactionDto: any) {
    return this.inventoryService.createTransaction(createTransactionDto);
  }
}




