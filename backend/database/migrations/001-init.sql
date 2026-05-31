/**
 * IPL Top Trumps 2026 - Supabase Database Schema
 * 
 * Run these migrations in Supabase SQL Editor
 * or apply via: supabase migrations up
 */

-- ========================================
-- 001: Core Tables
-- ========================================

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE,
  username VARCHAR(255) NOT NULL,
  guest_uuid UUID UNIQUE,
  is_guest BOOLEAN DEFAULT FALSE,
  is_authenticated BOOLEAN DEFAULT FALSE,
  profile_image_url VARCHAR(500),
  trophy_count INTEGER DEFAULT 0,
  league_tier VARCHAR(50) DEFAULT 'SILVER',
  coins INTEGER DEFAULT 0,
  season_id VARCHAR(50),
  peak_trophies INTEGER DEFAULT 0,
  starter_pack_claimed BOOLEAN DEFAULT FALSE,
  demotion_protection_expiry TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Card archetypes (game data)
CREATE TABLE card_archetypes (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  team VARCHAR(50),
  description TEXT,
  base_stats JSONB NOT NULL,
  rarity VARCHAR(50) NOT NULL,
  ability_json JSONB NOT NULL,
  weakness_json JSONB NOT NULL,
  venue_compatibilities JSONB,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- User cards (collection)
CREATE TABLE cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  archetype_id VARCHAR(255) NOT NULL REFERENCES card_archetypes(id),
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rarity VARCHAR(50) NOT NULL,
  acquired_at TIMESTAMP DEFAULT NOW(),
  is_starcard BOOLEAN DEFAULT FALSE
);

-- Decks
CREATE TABLE decks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  card_ids UUID[] NOT NULL,
  is_active BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Match history
CREATE TABLE match_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  opponent_type VARCHAR(50) NOT NULL,
  stadium_id VARCHAR(255),
  pitch_type VARCHAR(50),
  weather VARCHAR(50),
  result_json JSONB NOT NULL,
  trophy_delta INTEGER,
  mvp_card_id VARCHAR(255),
  played_at TIMESTAMP DEFAULT NOW(),
  is_offline_sync BOOLEAN DEFAULT FALSE,
  synced_at TIMESTAMP
);

-- Trophies (season tracking)
CREATE TABLE trophies (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  count INTEGER DEFAULT 0,
  season_id VARCHAR(50),
  peak_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Rewards ledger
CREATE TABLE rewards_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL,
  amount INTEGER NOT NULL,
  source VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Stadium unlocks
CREATE TABLE stadium_unlocks (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stadium_id VARCHAR(255) NOT NULL,
  unlocked_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (user_id, stadium_id)
);

-- ========================================
-- 002: Indexes
-- ========================================

CREATE INDEX idx_users_trophy_count ON users(trophy_count);
CREATE INDEX idx_users_league_tier ON users(league_tier);
CREATE INDEX idx_cards_owner_id ON cards(owner_id);
CREATE INDEX idx_cards_archetype_id ON cards(archetype_id);
CREATE INDEX idx_decks_user_id ON decks(user_id);
CREATE INDEX idx_match_history_user_id ON match_history(user_id);
CREATE INDEX idx_match_history_played_at ON match_history(played_at);
CREATE INDEX idx_rewards_user_id ON rewards_ledger(user_id);
CREATE INDEX idx_rewards_created_at ON rewards_ledger(created_at);

-- ========================================
-- 003: Row-Level Security (RLS)
-- ========================================

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE trophies ENABLE ROW LEVEL SECURITY;
ALTER TABLE rewards_ledger ENABLE ROW LEVEL SECURITY;

-- Users can read their own data
CREATE POLICY "users_self_read" ON users
  FOR SELECT USING (auth.uid()::text = id::text);

-- Users can update their own data
CREATE POLICY "users_self_update" ON users
  FOR UPDATE USING (auth.uid()::text = id::text);

-- Users can read their own cards
CREATE POLICY "cards_user_read" ON cards
  FOR SELECT USING (auth.uid()::text = owner_id::text);

-- Users can read their own decks
CREATE POLICY "decks_user_read" ON decks
  FOR SELECT USING (auth.uid()::text = user_id::text);

-- Users can update their own decks
CREATE POLICY "decks_user_update" ON decks
  FOR UPDATE USING (auth.uid()::text = user_id::text);

-- Users can read their own match history
CREATE POLICY "match_history_user_read" ON match_history
  FOR SELECT USING (auth.uid()::text = user_id::text);

-- Public can read card archetypes
CREATE POLICY "archetypes_public_read" ON card_archetypes
  FOR SELECT USING (TRUE);

-- ========================================
-- 004: Initial Data (Card Archetypes)
-- ========================================

-- (Seed data will be inserted via backend migration script)
