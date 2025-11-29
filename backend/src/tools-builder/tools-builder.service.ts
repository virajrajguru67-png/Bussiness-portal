import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/services/prisma.service';

@Injectable()
export class ToolsBuilderService {
  constructor(private prisma: PrismaService) {}

  async createForm(data: any) {
    return this.prisma.customForm.create({
      data,
    });
  }

  async getForms() {
    return this.prisma.customForm.findMany({
      include: {
        submissions: {
          orderBy: {
            submittedAt: 'desc',
          },
          take: 5,
        },
      },
    });
  }

  async getForm(id: string) {
    const form = await this.prisma.customForm.findUnique({
      where: { id },
      include: {
        submissions: true,
      },
    });

    if (!form) {
      throw new NotFoundException('Form not found');
    }

    return form;
  }

  async submitForm(formId: string, data: any) {
    return this.prisma.formSubmission.create({
      data: {
        formId,
        data,
      },
    });
  }

  async createWorkflow(data: any) {
    return this.prisma.workflow.create({
      data,
    });
  }

  async getWorkflows() {
    return this.prisma.workflow.findMany({
      where: {
        active: true,
      },
    });
  }
}




