import {
  Module,
  DynamicModule,
  Provider,
  Global,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

export const SUPABASE_CLIENT = 'SUPABASE_CLIENT';
export const SUPABASE_ADMIN = 'SUPABASE_ADMIN';

@Global()
@Module({})
export class SupabaseModule {
  static forRoot(): DynamicModule {
    const supabaseProvider: Provider = {
      provide: SUPABASE_CLIENT,
      useFactory: (configService: ConfigService): SupabaseClient => {
        const url = configService.get<string>('SUPABASE_URL');
        const anonKey = configService.get<string>('SUPABASE_ANON_KEY');

        if (!url || !anonKey) {
          throw new Error('Missing Supabase credentials');
        }

        return createClient(url, anonKey);
      },
      inject: [ConfigService],
    };

    const supabaseAdminProvider: Provider = {
      provide: SUPABASE_ADMIN,
      useFactory: (configService: ConfigService): SupabaseClient => {
        const url = configService.get<string>('SUPABASE_URL');
        const serviceRoleKey = configService.get<string>(
          'SUPABASE_SERVICE_ROLE_KEY'
        );

        if (!url || !serviceRoleKey) {
          throw new Error('Missing Supabase admin credentials');
        }

        return createClient(url, serviceRoleKey);
      },
      inject: [ConfigService],
    };

    return {
      module: SupabaseModule,
      providers: [supabaseProvider, supabaseAdminProvider],
      exports: [SUPABASE_CLIENT, SUPABASE_ADMIN],
    };
  }
}
