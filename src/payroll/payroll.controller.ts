import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Org } from '../common/decorors';
import { JwtAuthGuard, OrgGuard } from '../common/guards';
import { RunPayrollDto } from './dto';
import { PayrollService } from './payroll.service';

@ApiTags('payroll')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, OrgGuard)
@Controller('payroll')
export class PayrollController {
  constructor(private svc: PayrollService) {}

  @Post('run') run(@Org() orgId: string, @Body() dto: RunPayrollDto) {
    return this.svc.run(orgId as string, dto.period);
  }

  @Get() get(@Org() orgId: string, @Query('period') period: string) {
    return this.svc.get(orgId as string, period);
  }
}
