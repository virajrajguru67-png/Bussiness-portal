import { Module } from '@nestjs/common';
import { ClientPortalController } from './client-portal.controller';
import { ClientPortalService } from './client-portal.service';
import { PrismaService } from '../common/services/prisma.service';

@Module({
  controllers: [ClientPortalController],
  providers: [ClientPortalService, PrismaService],
  exports: [ClientPortalService],
})
export class ClientPortalModule {}




