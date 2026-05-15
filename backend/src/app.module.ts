import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { FarmerModule } from './farmer/farmer.module';
import { LandParcelModule } from './landparcel/landparcel.module';
import { CropModule } from './crop/crop.module';
import { LivestockModule } from './livestock/livestock.module';
import { ProgramModule } from './program/program.module';

@Module({
  imports: [PrismaModule, AuthModule, DashboardModule, FarmerModule, LandParcelModule, CropModule, LivestockModule, ProgramModule],
})
export class AppModule {}