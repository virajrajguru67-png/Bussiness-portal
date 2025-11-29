import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ComplianceService } from './compliance.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('compliance')
@UseGuards(JwtAuthGuard)
export class ComplianceController {
  constructor(private complianceService: ComplianceService) {}

  @Post('requirements')
  createRequirement(@Body() createRequirementDto: any) {
    return this.complianceService.createRequirement(createRequirementDto);
  }

  @Get('requirements')
  findAll() {
    return this.complianceService.findAll();
  }

  @Get('requirements/:id')
  findOne(@Param('id') id: string) {
    return this.complianceService.findOne(id);
  }

  @Post('requirements/:id/audits')
  createAudit(@Param('id') requirementId: string, @Body() createAuditDto: any) {
    return this.complianceService.createAudit(requirementId, createAuditDto);
  }

  @Post('requirements/:id/documents')
  addDocument(
    @Param('id') requirementId: string,
    @Body() body: { name: string; fileUrl: string },
  ) {
    return this.complianceService.addDocument(
      requirementId,
      body.name,
      body.fileUrl,
    );
  }
}




