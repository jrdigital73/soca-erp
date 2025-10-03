import { Controller, Get, Post, Body } from '@nestjs/common';
import { AutomationService } from './automation.service';

@Controller('automation')
export class AutomationController {
  constructor(private readonly automationService: AutomationService) {}

  // Listar automatizaciones
  @Get()
  getAutomations() {
    return this.automationService.getAutomations();
  }

  // Crear automatización
  @Post()
  createAutomation(@Body() data: any) {
    return this.automationService.createAutomation(data);
  }
}

