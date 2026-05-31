/**
 * Rewards service
 */

import { Injectable, Inject } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_ADMIN } from '../supabase/supabase.module';

@Injectable()
export class RewardsService {
  constructor(
    @Inject(SUPABASE_ADMIN) private supabaseAdmin: SupabaseClient
  ) {}

  async getRewardHistory(userId: string, limit = 20) {
    const { data, error } = await this.supabaseAdmin
      .from('rewards_ledger')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  }

  async recordReward(
    userId: string,
    type: 'coins' | 'card' | 'trophy',
    amount: number,
    source: string
  ) {
    const { error } = await this.supabaseAdmin
      .from('rewards_ledger')
      .insert({
        user_id: userId,
        type,
        amount,
        source,
        created_at: new Date(),
      });

    if (error) throw error;
  }
}
