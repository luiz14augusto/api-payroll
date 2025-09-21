import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PayrollService {
  constructor(private prisma: PrismaService) {}

  async run(orgId: string, period: string) {
    const exists = await this.prisma.payrollRun.findFirst({
      where: { orgId, period },
    });

    if (exists)
      throw new BadRequestException('Payroll already exists for this period');
    const employees = await this.prisma.employee.findMany({ where: { orgId } });

    const payroll = await this.prisma.payrollRun.create({
      data: { orgId, period },
    });

    const payslips = await Promise.all(
      employees.map((e) => {
        const gross = Number(e.basePay);

        const taxes = Number((gross * 0.2).toFixed(2));

        const net = Number((gross - taxes).toFixed(2));

        return this.prisma.payslip.create({
          data: { payrollId: payroll.id, employeeId: e.id, gross, taxes, net },
        });
      }),
    );

    return { payroll, count: payslips.length };
  }

  get(orgId: string, period: string) {
    return this.prisma.payrollRun.findFirst({
      where: { orgId, period },
      include: {
        payslips: {
          include: {
            employee: { select: { id: true, fullName: true, currency: true } },
          },
        },
      },
    });
  }
}
