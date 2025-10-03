import { Controller, Get, Post, Body } from '@nestjs/common';
import { BillingService } from './billing.service';

@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Post()
  createInvoice(@Body() data: any) {
    return this.billingService.createInvoice(data);
  }

  @Get()
  getInvoices() {
    return this.billingService.getInvoices();
  }
}
