import { Injectable, UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: { roles: true },
    });

    if (!user) throw new UnauthorizedException('Invalid credentials');
    const ok = await bcrypt.compare(password, user.password);

    if (!ok) throw new UnauthorizedException('Invalid credentials');
    const membership = user.roles[0];

    const payload = {
      sub: user.id,
      email: user.email,
      orgId: membership?.orgId,
      role: membership?.role,
    };

    const token = (jwt as any).sign(payload, process.env.JWT_SECRET as string, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    });

    return {
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        orgId: membership?.orgId,
        role: membership?.role,
      },
    };
  }
}
