import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LandParcelService {
  constructor(private prisma: PrismaService) {}

  async findAll({ search, status, page, limit }: { search?: string; status?: string; page: number; limit: number }) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.landparcel.findMany({
        where: {
          ...(status ? { status } : {}),
          ...(search ? { OR: [{ farmerID: { contains: search, mode: 'insensitive' } }, { parcelName: { contains: search, mode: 'insensitive' } }, { soilType: { contains: search, mode: 'insensitive' } }] } : {}),
        },
        skip, take: limit, orderBy: { createdAt: 'desc' },
      }),
      this.prisma.landparcel.count({
        where: {
          ...(status ? { status } : {}),
          ...(search ? { OR: [{ farmerID: { contains: search, mode: 'insensitive' } }, { parcelName: { contains: search, mode: 'insensitive' } }, { soilType: { contains: search, mode: 'insensitive' } }] } : {}),
        },}),
    ]);
    return { data, total, page, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const item = await this.prisma.landparcel.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Not found');
    return item;
  }

  async create(data: any) {
    return this.prisma.landparcel.create({ data });
  }

  async update(id: string, data: any) {
    return this.prisma.landparcel.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.landparcel.delete({ where: { id } });
  }
}