import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AutomationService {
  constructor(private prisma: PrismaService) {}

  async getAutomations() {
    return this.prisma.automation.findMany();
  }

  async createAutomation(data: any) {
    return this.prisma.automation.create({
      data: {
        name: data.name,
        action: data.action,
        trigger: data.trigger || 'ON_CREATE',   // 👈 valor por defecto
        tenantId: data.tenantId,               // 👈 relación por id directo
      },
    });
  }
}
