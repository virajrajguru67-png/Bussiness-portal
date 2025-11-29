import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/services/prisma.service';

@Injectable()
export class VendorsService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.vendor.create({
      data,
      include: {
        contracts: true,
        orders: true,
        performance: true,
      },
    });
  }

  async findAll(organizationId?: string) {
    return this.prisma.vendor.findMany({
      where: organizationId ? { organizationId } : undefined,
      include: {
        contracts: true,
        orders: true,
        performance: {
          orderBy: {
            evaluatedAt: 'desc',
          },
          take: 5,
        },
      },
    });
  }

  async findOne(id: string) {
    const vendor = await this.prisma.vendor.findUnique({
      where: { id },
      include: {
        contracts: true,
        orders: true,
        performance: true,
      },
    });

    if (!vendor) {
      throw new NotFoundException('Vendor not found');
    }

    return vendor;
  }

  async createContract(vendorId: string, data: any) {
    return this.prisma.vendorContract.create({
      data: {
        ...data,
        vendorId,
      },
    });
  }

  async createOrder(vendorId: string, data: any) {
    return this.prisma.purchaseOrder.create({
      data: {
        ...data,
        vendorId,
      },
    });
  }

  async addPerformance(vendorId: string, score: number, notes?: string) {
    return this.prisma.vendorPerformance.create({
      data: {
        vendorId,
        score,
        notes,
      },
    });
  }
}




