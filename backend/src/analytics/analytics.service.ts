import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/services/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async createDashboard(userId: string, data: any) {
    return this.prisma.analyticsDashboard.create({
      data: {
        ...data,
        userId,
      },
    });
  }

  async getUserDashboards(userId: string) {
    return this.prisma.analyticsDashboard.findMany({
      where: { userId },
    });
  }

  async createReport(data: any) {
    return this.prisma.analyticsReport.create({
      data,
    });
  }

  async getReports() {
    return this.prisma.analyticsReport.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}




