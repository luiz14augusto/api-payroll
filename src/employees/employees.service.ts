import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEmployeeDto, UpdateEmployeeDto } from './dto';

@Injectable()
export class EmployeesService {
  constructor(private prisma: PrismaService) {}

  list(orgId: string) {
    return this.prisma.employee.findMany({ where: { orgId } });
  }

  create(orgId: string, dto: CreateEmployeeDto) {
    return this.prisma.employee.create({ data: { orgId, ...dto } });
  }

  async update(orgId: string, id: string, dto: UpdateEmployeeDto) {
    const existing = await this.prisma.employee.findFirst({
      where: { id, orgId },
    });

    if (!existing) throw new NotFoundException('Employee not found');

    return this.prisma.employee.update({ where: { id }, data: dto });
  }

  async remove(orgId: string, id: string) {
    const existing = await this.prisma.employee.findFirst({
      where: { id, orgId },
    });

    if (!existing) throw new NotFoundException('Employee not found');
    await this.prisma.payslip.deleteMany({ where: { employeeId: id } });

    return this.prisma.employee.delete({ where: { id } });
  }
}
