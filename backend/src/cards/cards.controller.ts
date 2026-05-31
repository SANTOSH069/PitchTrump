/**
 * Cards controller
 */

import {
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { CardsService } from './cards.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('cards')
export class CardsController {
  constructor(private cardsService: CardsService) {}

  @Get('archetypes')
  async getArchetypes() {
    return this.cardsService.getCardArchetypes();
  }

  @UseGuards(JwtAuthGuard)
  @Get('collection')
  async getCollection(@Req() req: any) {
    const userId = req.user.userId;
    return this.cardsService.getUserCards(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('claim-starter')
  async claimStarter(@Req() req: any) {
    const userId = req.user.userId;
    try {
      const cards = await this.cardsService.claimStarterPack(userId);
      return { success: true, cards };
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }
}
