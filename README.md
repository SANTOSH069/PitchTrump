# IPL Top Trumps 2026 — Phase 1 MVP

**AI-powered cricket strategy card game with 8 starter cards, Vizag stadium, Quick Battle vs AI, dynamic pitch/weather generation, deterministic match simulation, trophy progression, and guest/email authentication.**

## Project Structure

```
PitchTrumps-main/
├── mobile/          # Expo React Native app (SDK 56)
├── backend/         # NestJS API server (v11)
├── shared/          # Shared TypeScript types & constants
├── package.json     # Root monorepo workspace
└── README.md        # This file
```

## Tech Stack

| Technology | Version | Notes |
|---|---|---|
| **Expo SDK** | 56 | React Native 0.85.x, React 19.2.x |
| **TypeScript** | 6.0.3 | Strict mode enabled |
| **Expo Router** | ~56.2.8 | Decoupled from React Navigation |
| **NestJS** | v11.1.24+ | Express v5, Node.js v20+ required |
| **Node.js** | v20.19.4+ | Required by both frontend & backend |
| **Zustand** | 5.x | AsyncStorage persist middleware |
| **TanStack Query** | 5.x | Server state management |
| **React Native Reanimated** | v3 | Animations (v4 for Fabric deferred) |
| **Supabase** | Latest | PostgreSQL, Auth, RLS |

## Quick Start

### Prerequisites

- Node.js v20.19.4+ ([download](https://nodejs.org))
- npm v10.0.0+
- Supabase account (free tier) ([create project](https://supabase.com))

### Installation

```bash
# 1. Clone and navigate
cd PitchTrumps-main

# 2. Install monorepo dependencies
npm install

# 3. Create Supabase project and get credentials
# You'll need: URL, anon key, service role key, JWT secret

# 4. Configure environment variables
cp mobile/.env.example mobile/.env.local
cp backend/.env.example backend/.env

# Edit both .env files with your Supabase credentials

# 5. Run database migrations in Supabase Dashboard
# Go to SQL Editor > paste backend/database/migrations/001-init.sql > Run
```

### Development

**Start mobile app** (Expo Go):
```bash
npm run mobile:start
# Scan QR code with Expo Go app (iOS) or press 'a' for Android emulator
```

**Start backend API**:
```bash
npm run backend:dev
# API running on http://localhost:3000
```

**Type checking**:
```bash
npm run lint
```

## Architecture Overview

### Mobile App (`mobile/`)

- **Framework**: Expo (SDK 56) + React Native
- **Routing**: Expo Router (file-based)
- **State**: Zustand stores (persisted via AsyncStorage)
- **Styling**: Theme constants + React Native StyleSheet
- **Build**: Expo Go for MVP, development builds (Fabric) in Phase 2

**Key Screens**:
- Splash: Auto-redirect based on auth state
- Home: Trophy counter, Quick Battle CTA, league progress
- Battle Setup: Deck selection, conditions display
- Match Simulation: Real-time card-by-card scoring
- Battle Result: Winner announcement, trophy delta, rewards

### Backend API (`backend/`)

- **Framework**: NestJS v11 (Express.js v5)
- **Database**: Supabase (PostgreSQL)
- **Auth**: JWT (Supabase Auth)
- **Features**: Guest login, card management, match persistence, trophy sync

**Modules**:
- `auth` — Guest/email authentication, account merging
- `cards` — Card archetypes, user collection, starter pack
- `match-engine` — Match simulation, result validation, persistence
- `stadiums` — Stadium metadata
- `trophies` — Trophy tracking, league tier calculation
- `rewards` — Rewards ledger (coins, cards)

### Shared Layer (`shared/`)

**Types**:
- `card.ts` — Card, Deck, Rarity, Role
- `match.ts` — Match conditions, results, simulation state
- `stadium.ts` — Stadium data
- `user.ts` — User, League tier
- `ability.ts` — Card abilities & weaknesses

**Constants**:
- `starterCards.ts` — 8 fictional archetypes with full stats
- `stadiums.ts` — Vizag (unlocked), other stadiums (locked)
- `leagues.ts` — Tier configs, trophy multipliers, demotion protection
- `weather.ts` — Weather effects, pitch compatibility

**Engine** (pure TypeScript):
- `matchEngine.ts` — Match orchestrator, final score calculation
- `scoreCalculator.ts` — Card scoring formula
- `abilityResolver.ts` — Ability/weakness trigger evaluation
- `pitchGenerator.ts` — Deterministic pitch selection
- `weatherGenerator.ts` — Deterministic weather selection
- `seededRandom.ts` — Reproducible PRNG (Xorshift32)

## Game Mechanics

### Match Simulation

**Score Formula** (per card):
```
Final Score = BasePower + PitchMod + WeatherMod + VenueMod 
            + AbilityBonus - WeaknessPenalty + SeededVariance(±5)
Minimum: 0 (scores cannot be negative)
```

**Win Condition**:
- Higher total score wins
- Tie-breaker: Higher combined Boundary %

**Trophy Rewards**:
- Win: +30 trophies
- Loss: -10 trophies
- MVP bonus: +5 trophies
- Floor: 0 (never negative)

**League Tiers**:
- Silver: 0–499
- Gold: 500–1499
- Platinum: 1500–2999
- Diamond: 3000–4999
- Legend: 5000+

### 8 Starter Cards

| # | Name | Role | Ability | Weakness |
|---|---|---|---|---|
| 1 | Power Hitter | Bat | +15% SR on flat | -20% SR on green |
| 2 | Anchor Pro | Bat | +10 Avg mid-overs | +2 economy vs pace |
| 3 | Spin Dasher | Bat | +12% SR vs spin | -15% SR cloudy |
| 4 | Opening Ace | Bat | +18% SR powerplay | -10 power death |
| 5 | Sweep Master | Bat | +10% SR turning | -12% SR flat |
| 6 | Finisher King | Bat | +15% SR death | -8 avg powerplay |
| 7 | Pace Fury | Bow | +20% WP humid | +3 economy dew |
| 8 | Spin Wizard | Bow | -2 economy turning | +3 economy flat |

## API Endpoints (Phase 1)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/auth/guest` | Public | Create guest user |
| POST | `/auth/merge` | JWT | Merge guest into account |
| GET | `/cards/archetypes` | JWT | Get card data |
| GET | `/cards/collection` | JWT | User's cards |
| POST | `/cards/claim-starter` | JWT | Claim 8 starter cards |
| POST | `/match/start` | JWT | Run match simulation |
| GET | `/stadiums` | JWT | Available stadiums |
| GET | `/trophies` | JWT | Trophy count & tier |
| GET | `/rewards/history` | JWT | Reward ledger |

## Environment Setup

### Mobile (`.env.local`)

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
EXPO_PUBLIC_API_URL=http://localhost:3000
```

### Backend (`.env`)

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
SUPABASE_JWT_SECRET=your_jwt_secret
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:8081
```

## Testing

### Unit Tests (Match Engine)

```bash
# Run match engine tests
npm run backend:test

# Expected: 20+ test cases for score calculation, abilities, tie-breaking
```

### Type Checking

```bash
npm run lint
# Verify TypeScript strict mode passes
```

### Manual Verification

1. **Guest Login**: Play as guest → Home → Quick Battle → See result
2. **Offline Mode**: Disable network → Quick Battle → Verify completes
3. **Trophy Floor**: Lose matches → Trophy count stays ≥ 0
4. **Deterministic**: Same match seed → Same result every time

## Deployment

### Mobile

```bash
# Create Expo Application Services account
eas build --platform android --profile preview
# Generates APK for testing on Redmi Note 11
```

### Backend (Railway)

```bash
# Connect Railway project
railway link

# Deploy
railway up

# API accessible at: https://your-app.up.railway.app
```

## Roadmap

- **Phase 1 (6 weeks)**: MVP complete ✓ (current)
- **Phase 2**: Legendary card Skia effects, Gemini AI, deck builder UI
- **Phase 3**: Daily events, seasonal passes, leaderboard
- **Phase 4**: Multiplayer battles, BCCI licensing

## Legal

- All player names are **fictional archetypes** (no real IPL players)
- No trademarked team names or logos used in Phase 1
- BCCI licensing required for Phase 2+ expansion

## Support

For issues, see the implementation plan doc or create a GitHub issue.

---

**Built with ❤️ for cricket fans in India. Let's make Top Trumps legendary!** 🏏
