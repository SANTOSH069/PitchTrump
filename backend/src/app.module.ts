import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SupabaseModule } from './supabase/supabase.module';
import { AuthModule } from './auth/auth.module';
import { CardsModule } from './cards/cards.module';
import { MatchEngineModule } from './match-engine/match-engine.module';
import { StadiumsModule } from './stadiums/stadiums.module';
import { TrophiesModule } from './trophies/trophies.module';
import { RewardsModule } from './rewards/rewards.module';

@Module({
  imports: [
    // Environment configuration
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid('development', 'production', 'test')
          .default('development'),
        PORT: Joi.number().default(3000),
        SUPABASE_URL: Joi.string().required(),
        SUPABASE_ANON_KEY: Joi.string().required(),
        SUPABASE_SERVICE_ROLE_KEY: Joi.string().required(),
        SUPABASE_JWT_SECRET: Joi.string().required(),
        CORS_ORIGIN: Joi.string().default('http://localhost:8081'),
      }),
    }),

    // Core modules
    SupabaseModule.forRoot(),
    AuthModule,
    CardsModule,
    MatchEngineModule,
    StadiumsModule,
    TrophiesModule,
    RewardsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
