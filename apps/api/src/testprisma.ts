import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // 👇 Asegúrate de tener un Tenant creado en la DB
  const tenant = await prisma.tenant.create({
    data: {
      name: 'Tenant Prueba',
    },
  });

  // Crear un usuario asociado al tenant
  const user = await prisma.user.create({
    data: {
      email: 'prueba@soca.com',
      password: '123456',
      tenantId: tenant.id, // usamos el tenant recién creado
    },
  });
  console.log('Usuario creado:', user);

  // Leer los registros
  const allUsers = await prisma.user.findMany();
  console.log('Todos los usuarios:', allUsers);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
