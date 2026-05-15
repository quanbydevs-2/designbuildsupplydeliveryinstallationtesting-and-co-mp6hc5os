import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private prisma: PrismaService) {}

  @Get('stats')
  async getStats() {
    const [users, farmer, landparcel, crop, livestock, program] = await Promise.all([
      this.prisma.user.count(),
      farmer: await this.prisma.farmer.count(),
      landparcel: await this.prisma.landparcel.count(),
      crop: await this.prisma.crop.count(),
      livestock: await this.prisma.livestock.count(),
      program: await this.prisma.program.count(),
    ]);
    return { users, farmer, landparcel, crop, livestock, program };
  }
}