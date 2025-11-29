import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('analytics')
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsService) {}

  @Post('dashboards')
  createDashboard(@Request() req, @Body() createDashboardDto: any) {
    return this.analyticsService.createDashboard(req.user.id, createDashboardDto);
  }

  @Get('dashboards')
  getUserDashboards(@Request() req) {
    return this.analyticsService.getUserDashboards(req.user.id);
  }

  @Post('reports')
  createReport(@Body() createReportDto: any) {
    return this.analyticsService.createReport(createReportDto);
  }

  @Get('reports')
  getReports() {
    return this.analyticsService.getReports();
  }
}




