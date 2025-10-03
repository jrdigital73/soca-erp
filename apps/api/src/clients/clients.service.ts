import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  // Listar todos los clientes
  findAll() {
    return this.prisma.client.findMany({
      include: { tenant: true }, // opcional: incluye info del tenant
    });
  }

  // Crear un cliente asociado a un tenant existente
  create(data: { name: string; email: string; tenantId: string }) {
    return this.prisma.client.create({
      data: {
        name: data.name,
        email: data.email,
        tenant: { connect: { id: data.tenantId } }, // conexión explícita
      },
    });
  }
}
