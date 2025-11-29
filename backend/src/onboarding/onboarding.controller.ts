import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
  Patch,
} from '@nestjs/common';
import { OnboardingService } from './onboarding.service';
import { CreateWorkflowDto } from './dto/create-workflow.dto';
import { CreateTaskDto } from './dto/create-task.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('onboarding')
@UseGuards(JwtAuthGuard)
export class OnboardingController {
  constructor(private onboardingService: OnboardingService) {}

  @Post('workflows')
  async createWorkflow(@Body() dto: CreateWorkflowDto) {
    return this.onboardingService.createWorkflow(dto);
  }

  @Get('workflows')
  async getWorkflows(@Request() req) {
    return this.onboardingService.getWorkflows();
  }

  @Get('workflows/:id')
  async getWorkflow(@Param('id') id: string) {
    return this.onboardingService.getWorkflow(id);
  }

  @Post('tasks')
  async addTask(@Body() dto: CreateTaskDto) {
    return this.onboardingService.addTask(dto);
  }

  @Post('workflows/:workflowId/start')
  async startOnboarding(
    @Param('workflowId') workflowId: string,
    @Request() req,
  ) {
    return this.onboardingService.startOnboarding(workflowId, req.user.id);
  }

  @Get('employees/:id')
  async getEmployeeOnboarding(@Param('id') id: string) {
    return this.onboardingService.getEmployeeOnboarding(id);
  }

  @Patch('progress/:employeeId/tasks/:taskId')
  async updateTaskProgress(
    @Param('employeeId') employeeId: string,
    @Param('taskId') taskId: string,
    @Body() body: { completed: boolean },
  ) {
    return this.onboardingService.updateTaskProgress(
      employeeId,
      taskId,
      body.completed,
    );
  }

  @Post('employees/:employeeId/documents')
  async uploadDocument(
    @Param('employeeId') employeeId: string,
    @Body() body: { name: string; fileUrl: string },
  ) {
    return this.onboardingService.uploadDocument(
      employeeId,
      body.name,
      body.fileUrl,
    );
  }
}




