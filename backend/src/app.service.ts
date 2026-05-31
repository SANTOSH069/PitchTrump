import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'IPL Top Trumps API',
    };
  }

  getInfo() {
    return {
      name: 'IPL Top Trumps 2026',
      version: '0.1.0',
      description: 'AI-powered cricket strategy card game',
      endpoints: {
        health: '/health',
        auth: '/auth',
        cards: '/cards',
        match: '/match',
        stadiums: '/stadiums',
        trophies: '/trophies',
      },
    };
  }
}
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  getHealth() {
    return this.appService.getHealth();
  }

  @Get()
  getInfo() {
    return this.appService.getInfo();
  }
}
