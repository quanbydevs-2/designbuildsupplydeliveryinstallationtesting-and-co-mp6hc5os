import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LivestockService {
  constructor(private prisma: PrismaService) {}

  async findAll({ search, status, page, limit }: { search?: string; status?: string; page: number; limit: number }) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.livestock.findMany({
        where: {
          ...(status ? { status } : {}),
          ...(search ? { OR: [{ farmerID: { contains: search, mode: 'insensitive' } }, { species: { contains: search, mode: 'insensitive' } }, { breed: { contains: search, mode: 'insensitive' } }] } : {}),
        },
        skip, take: limit, orderBy: { createdAt: 'desc' },
      }),
      this.prisma.livestock.count({
        where: {
          ...(status ? { status } : {}),
          ...(search ? { OR: [{ farmerID: { contains: search, mode: 'insensitive' } }, { species: { contains: search, mode: 'insensitive' } }, { breed: { contains: search, mode: 'insensitive' } }] } : {}),
        },}),
    ]);
    return { data, total, page, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const item = await this.prisma.livestock.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Not found');
    return item;
  }

  async create(data: any) {
    return this.prisma.livestock.create({ data });
  }

  async update(id: string, data: any) {
    return this.prisma.livestock.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.livestock.delete({ where: { id } });
  }
}