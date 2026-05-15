import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common';
import { ProgramService } from './program.service';

@Controller('program')
export class ProgramController {
  constructor(private svc: ProgramService) {}

  @Get()
  findAll(@Query('search') search?: string, @Query('status') status?: string, @Query('page') page?: string, @Query('limit') limit?: string) {
    return this.svc.findAll({ search, status, page: Number(page) || 1, limit: Number(limit) || 20 });
  }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.svc.findOne(id); }

  @Post()
  create(@Body() data: any) { return this.svc.create(data); }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: any) { return this.svc.update(id, data); }

  @Delete(':id')
  remove(@Param('id') id: string) { return this.svc.remove(id); }
}