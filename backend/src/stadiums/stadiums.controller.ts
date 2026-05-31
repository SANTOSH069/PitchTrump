/**
 * Stadiums controller
 */

import { Controller, Get } from '@nestjs/common';
import { StadiumsService } from './stadiums.service';

@Controller('stadiums')
export class StadiumsController {
  constructor(private stadiumsService: StadiumsService) {}

  @Get()
  getStadiums() {
    return this.stadiumsService.getUnlockedStadiums();
  }
}
