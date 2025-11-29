import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  UseGuards,
  Request,
} from '@nestjs/common';
import { SchedulingService } from './scheduling.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('scheduling')
@UseGuards(JwtAuthGuard)
export class SchedulingController {
  constructor(private schedulingService: SchedulingService) {}

  @Post('schedules')
  createSchedule(@Body() createScheduleDto: any) {
    return this.schedulingService.createSchedule(createScheduleDto);
  }

  @Get('schedules')
  findAll() {
    return this.schedulingService.findAll();
  }

  @Post('schedules/:id/shifts')
  createShift(@Param('id') scheduleId: string, @Body() createShiftDto: any) {
    return this.schedulingService.createShift(scheduleId, createShiftDto);
  }

  @Post('time-off')
  createTimeOffRequest(@Request() req, @Body() createTimeOffDto: any) {
    return this.schedulingService.createTimeOffRequest(req.user.id, createTimeOffDto);
  }

  @Get('time-off')
  getTimeOffRequests() {
    return this.schedulingService.getTimeOffRequests();
  }

  @Patch('time-off/:id')
  updateTimeOffRequest(
    @Param('id') id: string,
    @Body() body: { status: string },
    @Request() req,
  ) {
    return this.schedulingService.updateTimeOffRequest(
      id,
      body.status,
      req.user.id,
    );
  }
}




