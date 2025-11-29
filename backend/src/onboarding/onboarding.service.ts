import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/services/prisma.service';
import { CreateWorkflowDto } from './dto/create-workflow.dto';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class OnboardingService {
  constructor(private prisma: PrismaService) {}

  async createWorkflow(dto: CreateWorkflowDto) {
    return this.prisma.onboardingWorkflow.create({
      data: dto,
      include: {
        tasks: true,
      },
    });
  }

  async getWorkflows(organizationId?: string) {
    return this.prisma.onboardingWorkflow.findMany({
      where: organizationId ? { organizationId } : undefined,
      include: {
        tasks: {
          orderBy: { order: 'asc' },
        },
        employees: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }

  async getWorkflow(id: string) {
    const workflow = await this.prisma.onboardingWorkflow.findUnique({
      where: { id },
      include: {
        tasks: {
          orderBy: { order: 'asc' },
        },
        employees: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
            progress: true,
            documents: true,
          },
        },
      },
    });

    if (!workflow) {
      throw new NotFoundException('Workflow not found');
    }

    return workflow;
  }

  async addTask(dto: CreateTaskDto) {
    return this.prisma.onboardingTask.create({
      data: dto,
    });
  }

  async startOnboarding(workflowId: string, userId: string) {
    const existing = await this.prisma.onboardingEmployee.findUnique({
      where: {
        userId_workflowId: {
          userId,
          workflowId,
        },
      },
    });

    if (existing) {
      return existing;
    }

    const workflow = await this.getWorkflow(workflowId);
    const employee = await this.prisma.onboardingEmployee.create({
      data: {
        userId,
        workflowId,
        status: 'IN_PROGRESS',
      },
    });

    // Create progress entries for all tasks
    const progressEntries = workflow.tasks.map((task) => ({
      employeeId: employee.id,
      taskId: task.id,
      completed: false,
    }));

    await this.prisma.onboardingProgress.createMany({
      data: progressEntries,
    });

    return this.getEmployeeOnboarding(employee.id);
  }

  async getEmployeeOnboarding(id: string) {
    return this.prisma.onboardingEmployee.findUnique({
      where: { id },
      include: {
        workflow: {
          include: {
            tasks: {
              orderBy: { order: 'asc' },
            },
          },
        },
        progress: {
          include: {
            task: true,
          },
        },
        documents: true,
      },
    });
  }

  async updateTaskProgress(employeeId: string, taskId: string, completed: boolean) {
    return this.prisma.onboardingProgress.update({
      where: {
        employeeId_taskId: {
          employeeId,
          taskId,
        },
      },
      data: {
        completed,
        completedAt: completed ? new Date() : null,
      },
    });
  }

  async uploadDocument(employeeId: string, name: string, fileUrl: string) {
    return this.prisma.onboardingDocument.create({
      data: {
        employeeId,
        name,
        fileUrl,
      },
    });
  }
}




