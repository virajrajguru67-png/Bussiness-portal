import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('projects')
@UseGuards(JwtAuthGuard)
export class ProjectsController {
  constructor(private projectsService: ProjectsService) {}

  @Post()
  create(@Body() createProjectDto: any) {
    return this.projectsService.create(createProjectDto);
  }

  @Get()
  findAll() {
    return this.projectsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.projectsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProjectDto: any) {
    return this.projectsService.update(id, updateProjectDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.projectsService.remove(id);
  }

  @Post(':id/tasks')
  createTask(@Param('id') projectId: string, @Body() createTaskDto: any) {
    return this.projectsService.createTask({
      ...createTaskDto,
      projectId,
    });
  }

  @Patch('tasks/:id')
  updateTask(@Param('id') id: string, @Body() updateTaskDto: any) {
    return this.projectsService.updateTask(id, updateTaskDto);
  }

  @Post(':id/milestones')
  createMilestone(@Param('id') projectId: string, @Body() createMilestoneDto: any) {
    return this.projectsService.createMilestone({
      ...createMilestoneDto,
      projectId,
    });
  }
}




