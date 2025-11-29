import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ClientPortalService } from './client-portal.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('client-portal')
@UseGuards(JwtAuthGuard)
export class ClientPortalController {
  constructor(private clientPortalService: ClientPortalService) {}

  @Post('clients')
  createClient(@Body() createClientDto: any) {
    return this.clientPortalService.createClient(createClientDto);
  }

  @Get('clients')
  findAll() {
    return this.clientPortalService.findAll();
  }

  @Get('clients/:id')
  findOne(@Param('id') id: string) {
    return this.clientPortalService.findOne(id);
  }

  @Post('clients/:id/documents')
  addDocument(
    @Param('id') clientId: string,
    @Body() body: { name: string; fileUrl: string; category?: string },
  ) {
    return this.clientPortalService.addDocument(
      clientId,
      body.name,
      body.fileUrl,
      body.category,
    );
  }

  @Post('clients/:id/requests')
  createRequest(@Param('id') clientId: string, @Body() createRequestDto: any) {
    return this.clientPortalService.createRequest(clientId, createRequestDto);
  }

  @Post('clients/:id/invoices')
  createInvoice(@Param('id') clientId: string, @Body() createInvoiceDto: any) {
    return this.clientPortalService.createInvoice(clientId, createInvoiceDto);
  }
}




