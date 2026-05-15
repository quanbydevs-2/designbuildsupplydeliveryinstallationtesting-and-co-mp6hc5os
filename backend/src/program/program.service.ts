import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProgramService {
  constructor(private prisma: PrismaService) {}

  async findAll({ search, status, page, limit }: { search?: string; status?: string; page: number; limit: number }) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.program.findMany({
        where: {
          ...(status ? { status } : {}),
          ...(search ? { OR: [{ programName: { contains: search, mode: 'insensitive' } }, { description: { contains: search, mode: 'insensitive' } }, { status: { contains: search, mode: 'insensitive' } }] } : {}),
        },
        skip, take: limit, orderBy: { createdAt: 'desc' },
      }),
      this.prisma.program.count({
        where: {
          ...(status ? { status } : {}),
          ...(search ? { OR: [{ programName: { contains: search, mode: 'insensitive' } }, { description: { contains: search, mode: 'insensitive' } }, { status: { contains: search, mode: 'insensitive' } }] } : {}),
        },}),
    ]);
    return { data, total, page, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const item = await this.prisma.program.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Not found');
    return item;
  }

  async create(data: any) {
    return this.prisma.program.create({ data });
  }

  async update(id: string, data: any) {
    return this.prisma.program.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.program.delete({ where: { id } });
  }
}