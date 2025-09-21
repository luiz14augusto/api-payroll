import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrgsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.organization.findMany();
  }

  create(name: string) {
    return this.prisma.organization.create({ data: { name } });
  }
}
