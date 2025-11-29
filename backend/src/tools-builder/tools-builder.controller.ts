import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ToolsBuilderService } from './tools-builder.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('tools-builder')
@UseGuards(JwtAuthGuard)
export class ToolsBuilderController {
  constructor(private toolsBuilderService: ToolsBuilderService) {}

  @Post('forms')
  createForm(@Body() createFormDto: any) {
    return this.toolsBuilderService.createForm(createFormDto);
  }

  @Get('forms')
  getForms() {
    return this.toolsBuilderService.getForms();
  }

  @Get('forms/:id')
  getForm(@Param('id') id: string) {
    return this.toolsBuilderService.getForm(id);
  }

  @Post('forms/:id/submit')
  submitForm(@Param('id') formId: string, @Body() submissionData: any) {
    return this.toolsBuilderService.submitForm(formId, submissionData);
  }

  @Post('workflows')
  createWorkflow(@Body() createWorkflowDto: any) {
    return this.toolsBuilderService.createWorkflow(createWorkflowDto);
  }

  @Get('workflows')
  getWorkflows() {
    return this.toolsBuilderService.getWorkflows();
  }
}




