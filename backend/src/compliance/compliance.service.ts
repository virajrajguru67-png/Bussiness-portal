import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/services/prisma.service';

@Injectable()
export class ComplianceService {
  constructor(private prisma: PrismaService) {}

  async createRequirement(data: any) {
    return this.prisma.complianceRequirement.create({
      data,
      include: {
        audits: true,
        documents: true,
      },
    });
  }

  async findAll() {
    return this.prisma.complianceRequirement.findMany({
      include: {
        audits: {
          orderBy: {
            auditDate: 'desc',
          },
          take: 1,
        },
        documents: true,
      },
    });
  }

  async findOne(id: string) {
    const requirement = await this.prisma.complianceRequirement.findUnique({
      where: { id },
      include: {
        audits: true,
        documents: true,
      },
    });

    if (!requirement) {
      throw new NotFoundException('Requirement not found');
    }

    return requirement;
  }

  async createAudit(requirementId: string, data: any) {
    return this.prisma.complianceAudit.create({
      data: {
        ...data,
        requirementId,
      },
    });
  }

  async addDocument(requirementId: string, name: string, fileUrl: string) {
    return this.prisma.complianceDocument.create({
      data: {
        requirementId,
        name,
        fileUrl,
      },
    });
  }
}




