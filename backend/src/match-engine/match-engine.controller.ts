/**
 * Match engine controller
 */

import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { MatchEngineService } from './match-engine.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('match')
export class MatchEngineController {
  constructor(private matchEngineService: MatchEngineService) {}

  @UseGuards(JwtAuthGuard)
  @Post('start')
  async startMatch(
    @Req() req: any,
    @Body()
    body: {
      deckCardIds: string[];
      stadium: string;
      pitch: string;
      weather: string;
    }
  ) {
    const userId = req.user.userId;

    if (!body.deckCardIds || body.deckCardIds.length === 0) {
      throw new BadRequestException('Deck cards required');
    }

    try {
      const result = await this.matchEngineService.startMatch(
        userId,
        body
      );
      return result;
    } catch (error: any) {
      throw new BadRequestException(
        error.message || 'Match failed'
      );
    }
  }
}
