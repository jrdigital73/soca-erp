import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class BillingService {
  constructor(private prisma: PrismaService) {}

  // Crear factura
  async createInvoice(data: any) {
    return this.prisma.invoice.create({
      data: {
        number: `INV-${Date.now()}`,   // número único generado
        amount: data.amount,
        tenantId: data.tenantId,
        clientId: data.clientId,       // debe existir en la BD
      },
    });
  }

  async getInvoices() {
    return this.prisma.invoice.findMany({
      include: {
        client: true,   // opcional, para traer datos del cliente
        tenant: true,   // opcional, para ver a qué tenant pertenece
      },
    });
  }
}
