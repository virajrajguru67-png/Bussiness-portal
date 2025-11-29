import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/services/prisma.service';

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService) {}

  async createItem(data: any) {
    return this.prisma.inventoryItem.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.inventoryItem.findMany({
      include: {
        locations: {
          include: {
            location: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const item = await this.prisma.inventoryItem.findUnique({
      where: { id },
      include: {
        locations: {
          include: {
            location: true,
          },
        },
        transactions: {
          orderBy: {
            createdAt: 'desc',
          },
          take: 10,
        },
      },
    });

    if (!item) {
      throw new NotFoundException('Item not found');
    }

    return item;
  }

  async createLocation(data: any) {
    return this.prisma.inventoryLocation.create({
      data,
    });
  }

  async getLocations(organizationId?: string) {
    return this.prisma.inventoryLocation.findMany({
      where: organizationId ? { organizationId } : undefined,
      include: {
        items: {
          include: {
            item: true,
          },
        },
      },
    });
  }

  async createTransaction(data: any) {
    const transaction = await this.prisma.inventoryTransaction.create({
      data,
    });

    // Update location item quantity
    if (data.locationId && data.itemId) {
      const locationItem = await this.prisma.inventoryLocationItem.findUnique({
        where: {
          itemId_locationId: {
            itemId: data.itemId,
            locationId: data.locationId,
          },
        },
      });

      if (locationItem) {
        const newQuantity =
          data.type === 'IN'
            ? locationItem.quantity + data.quantity
            : locationItem.quantity - data.quantity;

        await this.prisma.inventoryLocationItem.update({
          where: {
            itemId_locationId: {
              itemId: data.itemId,
              locationId: data.locationId,
            },
          },
          data: {
            quantity: Math.max(0, newQuantity),
          },
        });
      } else if (data.type === 'IN') {
        await this.prisma.inventoryLocationItem.create({
          data: {
            itemId: data.itemId,
            locationId: data.locationId,
            quantity: data.quantity,
          },
        });
      }
    }

    return transaction;
  }
}




