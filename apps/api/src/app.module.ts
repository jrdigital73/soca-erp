import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ClientsModule } from './clients/clients.module';
import { PrismaModule } from './prisma/prisma.module'; 
import { ProductsModule } from './products/products.module';
import { BillingModule } from './billing/billing.module';   // 👈 nuevo
import { AutomationModule } from './automation/automation.module'; // 👈 nuevo

@Module({
  imports: [
    AuthModule,
    UsersModule,
    ClientsModule,
    PrismaModule,
    ProductsModule,
    BillingModule,       // 👈 agregado
    AutomationModule,    // 👈 agregado
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
