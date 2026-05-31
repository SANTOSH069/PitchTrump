/**
 * Match engine module
 */

import { Module } from '@nestjs/common';
import { MatchEngineService } from './match-engine.service';
import { MatchEngineController } from './match-engine.controller';
import { CardsModule } from '../cards/cards.module';

@Module({
  imports: [CardsModule],
  providers: [MatchEngineService],
  controllers: [MatchEngineController],
})
export class MatchEngineModule {}
