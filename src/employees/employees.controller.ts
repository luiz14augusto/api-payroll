import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Org } from '../common/decorors';
import { JwtAuthGuard, OrgGuard } from '../common/guards';
import { CreateEmployeeDto, UpdateEmployeeDto } from './dto';
import { EmployeesService } from './employees.service';

@ApiTags('employees')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, OrgGuard)
@Controller('employees')
export class EmployeesController {
  constructor(private svc: EmployeesService) {}

  @Get() list(@Org() orgId: string) {
    return this.svc.list(orgId as string);
  }

  @Post() create(@Org() orgId: string, @Body() dto: CreateEmployeeDto) {
    return this.svc.create(orgId as string, dto);
  }

  @Patch(':id') update(
    @Org() orgId: string,
    @Param('id') id: string,
    @Body() dto: UpdateEmployeeDto,
  ) {
    return this.svc.update(orgId as string, id, dto);
  }

  @Delete(':id') remove(@Org() orgId: string, @Param('id') id: string) {
    return this.svc.remove(orgId as string, id);
  }
}
