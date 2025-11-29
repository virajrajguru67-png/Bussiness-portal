import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/services/prisma.service';

@Injectable()
export class SchedulingService {
  constructor(private prisma: PrismaService) {}

  async createSchedule(data: any) {
    return this.prisma.schedule.create({
      data,
      include: {
        shifts: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.schedule.findMany({
      include: {
        shifts: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  async createShift(scheduleId: string, data: any) {
    return this.prisma.scheduleShift.create({
      data: {
        ...data,
        scheduleId,
      },
      include: {
        user: true,
      },
    });
  }

  async createTimeOffRequest(userId: string, data: any) {
    return this.prisma.timeOffRequest.create({
      data: {
        ...data,
        userId,
      },
    });
  }

  async getTimeOffRequests(userId?: string) {
    return this.prisma.timeOffRequest.findMany({
      where: userId ? { userId } : undefined,
      include: {
        user: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async updateTimeOffRequest(id: string, status: string, approvedBy?: string) {
    return this.prisma.timeOffRequest.update({
      where: { id },
      data: {
        status: status as any,
        approvedBy,
      },
    });
  }
}


