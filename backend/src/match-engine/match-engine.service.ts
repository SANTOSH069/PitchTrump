/**
 * Match engine service
 */

import {
  Injectable,
  Inject,
  BadRequestException,
} from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import {
  SUPABASE_CLIENT,
  SUPABASE_ADMIN,
} from '../supabase/supabase.module';
import {
  simulateMatch,
  validateMatchResult,
} from '@shared/engine/matchEngine';
import { STARTER_CARDS, getStarterCardById } from '@shared/constants/starterCards';
import { v4 as uuidv4 } from 'uuid';

interface StartMatchDTO {
  deckCardIds: string[]; // Card archetype IDs in deck
  stadium: string;
  pitch: string;
  weather: string;
}

@Injectable()
export class MatchEngineService {
  constructor(
    @Inject(SUPABASE_ADMIN) private supabaseAdmin: SupabaseClient
  ) {}

  async startMatch(userId: string, dto: StartMatchDTO) {
    // Validate deck cards exist in starter pack
    const deckCards = dto.deckCardIds
      .map((id) => getStarterCardById(id))
      .filter((c) => c !== undefined);

    if (deckCards.length !== dto.deckCardIds.length) {
      throw new BadRequestException('Invalid card IDs');
    }

    // Generate random AI deck
    const aiDeck = this.generateAIDeck();

    // Simulate match
    const matchId = uuidv4();
    const conditions = {
      stadium: dto.stadium,
      pitch: dto.pitch as any,
      weather: dto.weather as any,
      date: new Date(),
    };

    const result = simulateMatch(
      matchId,
      deckCards,
      aiDeck,
      conditions,
      userId
    );

    // Validate result
    if (!validateMatchResult(result)) {
      throw new Error('Match result validation failed');
    }

    // Persist match result
    await this.supabaseAdmin.from('match_history').insert({
      id: result.id,
      user_id: userId,
      opponent_type: 'ai',
      stadium_id: result.stadium,
      pitch_type: result.pitch,
      weather: result.weather,
      result_json: result,
      trophy_delta: result.trophyDelta,
      mvp_card_id: result.mvpCardId,
      played_at: result.date,
    });

    return result;
  }

  /**
   * Generate AI deck (rule-based for Phase 1)
   */
  private generateAIDeck() {
    // Phase 1: Random selection from starter cards
    // Phase 2: Gemini-based AI deck selection

    const shuffled = [...STARTER_CARDS]
      .sort(() => Math.random() - 0.5)
      .slice(0, 9);

    return shuffled;
  }
}
