/**
 * Trophies service
 */

import { Injectable, Inject } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_ADMIN } from '../supabase/supabase.module';
import { calculateLeagueTier } from '@shared/constants/leagues';

@Injectable()
export class TrophiesService {
  constructor(
    @Inject(SUPABASE_ADMIN) private supabaseAdmin: SupabaseClient
  ) {}

  async getTrophies(userId: string) {
    const { data, error } = await this.supabaseAdmin
      .from('trophies')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) throw error;

    const tier = calculateLeagueTier(data.count);

    return {
      count: data.count,
      leagueTier: tier,
      peakCount: data.peak_count,
    };
  }

  async syncTrophies(userId: string, count: number) {
    const tier = calculateLeagueTier(count);

    const { error } = await this.supabaseAdmin
      .from('trophies')
      .update({
        count,
        league_tier: tier,
      })
      .eq('user_id', userId);

    if (error) throw error;

    return { count, tier };
  }
}
