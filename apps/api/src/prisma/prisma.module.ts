// apps/api/src/prisma/prisma.module.ts
import { Global, Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service'; // 👈 ojo a la ruta

@Global() // esto hace que no tengas que importar el módulo en cada sitio
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
