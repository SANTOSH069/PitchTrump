/**
 * Cards service
 */

import { Injectable, Inject } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import {
  SUPABASE_CLIENT,
  SUPABASE_ADMIN,
} from '../supabase/supabase.module';
import { STARTER_CARDS } from '@shared/constants/starterCards';

@Injectable()
export class CardsService {
  constructor(
    @Inject(SUPABASE_CLIENT) private supabaseClient: SupabaseClient,
    @Inject(SUPABASE_ADMIN) private supabaseAdmin: SupabaseClient
  ) {}

  async getCardArchetypes() {
    return STARTER_CARDS;
  }

  async getUserCards(userId: string) {
    const { data, error } = await this.supabaseClient
      .from('cards')
      .select('*')
      .eq('owner_id', userId);

    if (error) throw error;
    return data;
  }

  async claimStarterPack(userId: string) {
    // Check if already claimed
    const { data: existing } = await this.supabaseClient
      .from('users')
      .select('starter_pack_claimed')
      .eq('id', userId)
      .single();

    if (existing?.starter_pack_claimed) {
      throw new Error('Starter pack already claimed');
    }

    // Insert starter cards for user
    const cardsToInsert = STARTER_CARDS.map((archetype) => ({
      archetype_id: archetype.id,
      owner_id: userId,
      rarity: archetype.rarity,
      acquired_at: new Date(),
    }));

    const { error: insertError } = await this.supabaseAdmin
      .from('cards')
      .insert(cardsToInsert);

    if (insertError) throw insertError;

    // Mark as claimed
    await this.supabaseAdmin
      .from('users')
      .update({ starter_pack_claimed: true })
      .eq('id', userId);

    return cardsToInsert;
  }
}
