import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/services/prisma.service';

@Injectable()
export class ClientPortalService {
  constructor(private prisma: PrismaService) {}

  async createClient(data: any) {
    return this.prisma.clientAccount.create({
      data,
      include: {
        documents: true,
        requests: true,
        invoices: true,
      },
    });
  }

  async findAll() {
    return this.prisma.clientAccount.findMany({
      include: {
        documents: true,
        requests: true,
        invoices: true,
      },
    });
  }

  async findOne(id: string) {
    const client = await this.prisma.clientAccount.findUnique({
      where: { id },
      include: {
        documents: true,
        requests: true,
        invoices: true,
      },
    });

    if (!client) {
      throw new NotFoundException('Client not found');
    }

    return client;
  }

  async addDocument(clientId: string, name: string, fileUrl: string, category?: string) {
    return this.prisma.clientDocument.create({
      data: {
        clientId,
        name,
        fileUrl,
        category,
      },
    });
  }

  async createRequest(clientId: string, data: any) {
    return this.prisma.clientRequest.create({
      data: {
        ...data,
        clientId,
      },
    });
  }

  async createInvoice(clientId: string, data: any) {
    return this.prisma.clientInvoice.create({
      data: {
        ...data,
        clientId,
      },
    });
  }
}




