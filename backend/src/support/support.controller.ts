import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  UseGuards,
  Query,
} from '@nestjs/common';
import { SupportService } from './support.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('support')
@UseGuards(JwtAuthGuard)
export class SupportController {
  constructor(private supportService: SupportService) {}

  @Post('tickets')
  createTicket(@Body() createTicketDto: any) {
    return this.supportService.createTicket(createTicketDto);
  }

  @Get('tickets')
  findAll(@Query() filters: any) {
    return this.supportService.findAll(filters);
  }

  @Get('tickets/:id')
  findOne(@Param('id') id: string) {
    return this.supportService.findOne(id);
  }

  @Patch('tickets/:id')
  updateTicket(@Param('id') id: string, @Body() updateTicketDto: any) {
    return this.supportService.updateTicket(id, updateTicketDto);
  }

  @Post('tickets/:id/conversations')
  addConversation(
    @Param('id') ticketId: string,
    @Body() body: { message: string; isInternal?: boolean },
  ) {
    return this.supportService.addConversation(
      ticketId,
      body.message,
      body.isInternal || false,
    );
  }

  @Post('tickets/:id/notes')
  addNote(@Param('id') ticketId: string, @Body() body: { note: string }) {
    return this.supportService.addNote(ticketId, body.note);
  }

  @Post('knowledge-base')
  createArticle(@Body() createArticleDto: any) {
    return this.supportService.createArticle(createArticleDto);
  }

  @Get('knowledge-base')
  getArticles() {
    return this.supportService.getArticles();
  }
}




