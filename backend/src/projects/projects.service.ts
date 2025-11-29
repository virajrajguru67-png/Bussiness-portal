import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/services/prisma.service';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.project.create({
      data,
      include: {
        members: {
          include: {
            user: true,
          },
        },
        tasks: true,
        milestones: true,
      },
    });
  }

  async findAll(organizationId?: string) {
    return this.prisma.project.findMany({
      where: organizationId ? { organizationId } : undefined,
      include: {
        members: {
          include: {
            user: true,
          },
        },
        tasks: true,
        milestones: true,
      },
    });
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        members: {
          include: {
            user: true,
          },
        },
        tasks: {
          include: {
            assignee: true,
          },
        },
        milestones: true,
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async update(id: string, data: any) {
    return this.prisma.project.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    return this.prisma.project.delete({
      where: { id },
    });
  }

  async createTask(data: any) {
    return this.prisma.task.create({
      data,
      include: {
        assignee: true,
        project: true,
      },
    });
  }

  async updateTask(id: string, data: any) {
    return this.prisma.task.update({
      where: { id },
      data,
    });
  }

  async createMilestone(data: any) {
    return this.prisma.milestone.create({
      data,
    });
  }
}




