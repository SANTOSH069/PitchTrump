/**
 * Trophies controller
 */

import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';
import { TrophiesService } from './trophies.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('trophies')
export class TrophiesController {
  constructor(private trophiesService: TrophiesService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async getTrophies(@Req() req: any) {
    const userId = req.user.userId;
    return this.trophiesService.getTrophies(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('sync')
  async syncTrophies(
    @Req() req: any,
    @Body() body: { count: number }
  ) {
    const userId = req.user.userId;
    return this.trophiesService.syncTrophies(userId, body.count);
  }
}
