import { Controller, Post, Body, Get, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('guest')
  async createGuest(@Body() body: { username: string }) {
    return this.authService.createGuestUser(body.username);
  }

  @Post('merge')
  async mergeGuestAccount(
    @Body() body: { guestUuid: string; userId: string }
  ) {
    return this.authService.mergeGuestToAccount(
      body.guestUuid,
      body.userId
    );
  }

  @Get('status')
  getAuthStatus() {
    return { status: 'Auth service operational' };
  }
}
