import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { OnboardingModule } from './onboarding/onboarding.module';
import { ProjectsModule } from './projects/projects.module';
import { SupportModule } from './support/support.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { VendorsModule } from './vendors/vendors.module';
import { ComplianceModule } from './compliance/compliance.module';
import { SchedulingModule } from './scheduling/scheduling.module';
import { InventoryModule } from './inventory/inventory.module';
import { ClientPortalModule } from './client-portal/client-portal.module';
import { ToolsBuilderModule } from './tools-builder/tools-builder.module';
import { PrismaService } from './common/services/prisma.service';
import jwtConfig from './config/jwt.config';
import databaseConfig from './config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [jwtConfig, databaseConfig],
    }),
    AuthModule,
    OnboardingModule,
    ProjectsModule,
    SupportModule,
    AnalyticsModule,
    VendorsModule,
    ComplianceModule,
    SchedulingModule,
    InventoryModule,
    ClientPortalModule,
    ToolsBuilderModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
