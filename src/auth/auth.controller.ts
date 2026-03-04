import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserRole } from '../users/user.entity';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(
    @Body() body: {
      fullName: string;
      email: string;
      password: string;
      role: UserRole;
    },
  ) {
    const { fullName, email, password, role } = body;
    return this.authService.register(fullName, email, password, role);
  }

  @Post('login')
  async login(
    @Body() body: {
      email: string;
      password: string;
    },
  ) {
    const { email, password } = body;
    return this.authService.login(email, password);
  }
}