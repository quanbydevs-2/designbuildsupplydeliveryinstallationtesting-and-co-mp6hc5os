import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FarmerService {
  constructor(private prisma: PrismaService) {}

  async findAll({ search, status, page, limit }: { search?: string; status?: string; page: number; limit: number }) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.farmer.findMany({
        where: {
          ...(status ? { status } : {}),
          ...(search ? { OR: [{ firstName: { contains: search, mode: 'insensitive' } }, { lastName: { contains: search, mode: 'insensitive' } }, { middleName: { contains: search, mode: 'insensitive' } }] } : {}),
        },
        skip, take: limit, orderBy: { createdAt: 'desc' },
      }),
      this.prisma.farmer.count({
        where: {
          ...(status ? { status } : {}),
          ...(search ? { OR: [{ firstName: { contains: search, mode: 'insensitive' } }, { lastName: { contains: search, mode: 'insensitive' } }, { middleName: { contains: search, mode: 'insensitive' } }] } : {}),
        },}),
    ]);
    return { data, total, page, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const item = await this.prisma.farmer.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Not found');
    return item;
  }

  async create(data: any) {
    return this.prisma.farmer.create({ data });
  }

  async update(id: string, data: any) {
    return this.prisma.farmer.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.farmer.delete({ where: { id } });
  }
}