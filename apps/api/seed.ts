import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('--- Seed inicial SOCA ---');

  try {
    // Crear Tenant principal si no existe
    let tenant = await prisma.tenant.findFirst({ where: { name: 'Tenant Principal' } });
    if (!tenant) {
      tenant = await prisma.tenant.create({
        data: { name: 'Tenant Principal' },
      });
      console.log('Tenant creado:', JSON.stringify(tenant, null, 2));
    } else {
      console.log('Tenant ya existe:', JSON.stringify(tenant, null, 2));
    }

    // Usuarios necesarios para seguir pruebas
    const usersData = [
      {
        name: 'Usuario Prueba 1',
        email: 'usuario1@test.com',
        password: '123456',
        tenantId: tenant.id,
      },
      {
        name: 'Usuario Prueba 2',
        email: 'usuario2@test.com',
        password: '123456',
        tenantId: tenant.id,
      },
    ];

    for (const u of usersData) {
      const existing = await prisma.user.findUnique({ where: { email: u.email } });
      if (!existing) {
        const user = await prisma.user.create({ data: u });
        console.log('User creado:', JSON.stringify(user, null, 2));
      } else {
        console.log(`User con email ${u.email} ya existe, se omite.`);
      }
    }

    // Mostrar todos los Tenants y Users
    const allTenants = await prisma.tenant.findMany();
    const allUsers = await prisma.user.findMany();
    console.log('Todos los Tenants:', JSON.stringify(allTenants, null, 2));
    console.log('Todos los Users:', JSON.stringify(allUsers, null, 2));

  } catch (error) {
    console.error('Error en seed:', error);
  } finally {
    await prisma.$disconnect();
    console.log('Conexión a Prisma cerrada.');
  }
}

main();
