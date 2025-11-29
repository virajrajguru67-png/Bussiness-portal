import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { VendorsService } from './vendors.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('vendors')
@UseGuards(JwtAuthGuard)
export class VendorsController {
  constructor(private vendorsService: VendorsService) {}

  @Post()
  create(@Body() createVendorDto: any) {
    return this.vendorsService.create(createVendorDto);
  }

  @Get()
  findAll() {
    return this.vendorsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.vendorsService.findOne(id);
  }

  @Post(':id/contracts')
  createContract(@Param('id') vendorId: string, @Body() createContractDto: any) {
    return this.vendorsService.createContract(vendorId, createContractDto);
  }

  @Post(':id/orders')
  createOrder(@Param('id') vendorId: string, @Body() createOrderDto: any) {
    return this.vendorsService.createOrder(vendorId, createOrderDto);
  }

  @Post(':id/performance')
  addPerformance(
    @Param('id') vendorId: string,
    @Body() body: { score: number; notes?: string },
  ) {
    return this.vendorsService.addPerformance(vendorId, body.score, body.notes);
  }
}




