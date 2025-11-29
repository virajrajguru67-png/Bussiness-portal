import { Module } from '@nestjs/common';
import { ToolsBuilderController } from './tools-builder.controller';
import { ToolsBuilderService } from './tools-builder.service';
import { PrismaService } from '../common/services/prisma.service';

@Module({
  controllers: [ToolsBuilderController],
  providers: [ToolsBuilderService, PrismaService],
  exports: [ToolsBuilderService],
})
export class ToolsBuilderModule {}




