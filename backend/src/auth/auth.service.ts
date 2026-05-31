import { Injectable, Inject } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_CLIENT, SUPABASE_ADMIN } from '../supabase/supabase.module';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class AuthService {
  constructor(
    @Inject(SUPABASE_CLIENT) private supabaseClient: SupabaseClient,
    @Inject(SUPABASE_ADMIN) private supabaseAdmin: SupabaseClient
  ) {}

  async createGuestUser(username: string) {
    const guestUuid = uuidv4();

    // Insert guest user into users table
    const { data, error } = await this.supabaseAdmin
      .from('users')
      .insert({
        username,
        guest_uuid: guestUuid,
        is_guest: true,
        is_authenticated: false,
        trophy_count: 0,
        league_tier: 'SILVER',
        coins: 0,
      })
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create guest user: ${error.message}`);
    }

    return {
      userId: data.id,
      guestUuid,
      username: data.username,
    };
  }

  async mergeGuestToAccount(guestUuid: string, userId: string) {
    // Get guest user data
    const { data: guestData, error: guestError } = await this.supabaseAdmin
      .from('users')
      .select('*')
      .eq('guest_uuid', guestUuid)
      .single();

    if (guestError || !guestData) {
      throw new Error('Guest user not found');
    }

    // Merge: update all guest user's cards to the authenticated user
    await this.supabaseAdmin
      .from('cards')
      .update({ owner_id: userId })
      .eq('owner_id', guestData.id);

    // Merge decks
    await this.supabaseAdmin
      .from('decks')
      .update({ user_id: userId })
      .eq('user_id', guestData.id);

    // Merge trophies (take the higher count)
    const { data: authenticatedUser } = await this.supabaseAdmin
      .from('users')
      .select('trophy_count, coins')
      .eq('id', userId)
      .single();

    const mergedTrophies = Math.max(
      guestData.trophy_count,
      authenticatedUser?.trophy_count || 0
    );
    const mergedCoins =
      (guestData.coins || 0) + (authenticatedUser?.coins || 0);

    // Update authenticated user with merged data
    await this.supabaseAdmin
      .from('users')
      .update({
        trophy_count: mergedTrophies,
        coins: mergedCoins,
        guest_uuid: null,
      })
      .eq('id', userId);

    // Delete guest user
    await this.supabaseAdmin
      .from('users')
      .delete()
      .eq('id', guestData.id);

    return {
      userId,
      trophyCount: mergedTrophies,
      coins: mergedCoins,
    };
  }
}
