import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/services/prisma.service';

@Injectable()
export class SupportService {
  constructor(private prisma: PrismaService) {}

  async createTicket(data: any) {
    return this.prisma.supportTicket.create({
      data,
      include: {
        assignee: true,
      },
    });
  }

  async findAll(filters?: any) {
    return this.prisma.supportTicket.findMany({
      where: filters,
      include: {
        assignee: true,
        conversations: true,
        notes: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const ticket = await this.prisma.supportTicket.findUnique({
      where: { id },
      include: {
        assignee: true,
        conversations: {
          orderBy: {
            createdAt: 'asc',
          },
        },
        notes: true,
      },
    });

    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    return ticket;
  }

  async updateTicket(id: string, data: any) {
    return this.prisma.supportTicket.update({
      where: { id },
      data,
    });
  }

  async addConversation(ticketId: string, message: string, isInternal: boolean) {
    return this.prisma.ticketConversation.create({
      data: {
        ticketId,
        message,
        isInternal,
      },
    });
  }

  async addNote(ticketId: string, note: string) {
    return this.prisma.ticketNote.create({
      data: {
        ticketId,
        note,
      },
    });
  }

  async createArticle(data: any) {
    return this.prisma.knowledgeBaseArticle.create({
      data,
    });
  }

  async getArticles() {
    return this.prisma.knowledgeBaseArticle.findMany({
      where: {
        published: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}




