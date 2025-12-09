<<<<<<< HEAD
import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';
import { UsersService } from '../users/users.service';
import { EmailService } from '../email/email.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { PrismaService } from '../../prisma/prisma.service';
=======
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
>>>>>>> update2

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
<<<<<<< HEAD
    private readonly prisma: PrismaService,
    private readonly emailService: EmailService,
    private readonly configService: ConfigService,
=======
>>>>>>> update2
  ) {}

  async validateUser(username: string, password: string): Promise<any> {
    const user = await this.usersService.findByUsername(username);
    if (user && (await bcrypt.compare(password, user.password))) {
      const { password: _, ...result } = user;
      return result;
    }
    return null;
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.username, loginDto.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
<<<<<<< HEAD
    const payload = { username: user.username, sub: user.id, role: user.role };
=======
    const payload = { username: user.username, sub: user.id, role: user.role, addedBy: user.addedBy };
>>>>>>> update2
    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }

  async register(registerDto: RegisterDto) {
<<<<<<< HEAD
  // Générer un mot de passe temporaire si aucun n'est fourni
  const tempPassword = registerDto.password
    ? registerDto.password
    : crypto.randomBytes(6).toString('hex'); // ex: "a3f4c9d1e2"

  // Hasher le mot de passe
  const hashedPassword = await bcrypt.hash(tempPassword, 10);

  // Créer l'utilisateur dans la base
  const user = await this.usersService.create({
    ...registerDto,
    password: hashedPassword,
  });

  // Générer le token JWT
  const payload = { username: user.username, sub: user.id, role: user.role };

  // Envoyer l'email de bienvenue comme reset password
  try {
    await this.emailService.sendWelcomeEmail(
      user.email!,
      user.username,
      tempPassword,
  user.firstName || undefined,
  user.lastName || undefined,
      user.role,
    );
    console.log(`Welcome email sent to: ${user.email}`);
  } catch (error) {
    console.error('Error sending welcome email:', error);
  }

  return {
    access_token: this.jwtService.sign(payload),
    user,
  };
}

=======
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });
    const payload = { username: user.username, sub: user.id, role: user.role, addedBy: user.addedBy, };
    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }

>>>>>>> update2
  async getProfile(userId: string) {
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return user;
  }
<<<<<<< HEAD

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: forgotPasswordDto.email },
    });

    // Pour la sécurité, on ne révèle pas si l'email existe ou non
    if (!user) {
      return {
        message: 'If an account with that email exists, a password reset link has been sent.',
      };
    }

    // Générer un token sécurisé
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetPasswordExpires = new Date();
    resetPasswordExpires.setHours(resetPasswordExpires.getHours() + 1); // Expire dans 1 heure

    // Sauvegarder le token dans la base de données
    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        resetPasswordToken: resetToken,
        resetPasswordExpires,
      },
    });

    // Générer l'URL de reset
    const frontendUrl = this.configService.get<string>('frontend.url') || 'http://localhost:5173';
    const resetUrl = `${frontendUrl}/reset-password/${resetToken}`;

    // Envoyer l'email avec l'URL de reset
    try {
      await this.emailService.sendPasswordResetEmail(user.email!, resetUrl);
      console.log(`Password reset email sent to: ${user.email}`);
    } catch (error) {
      console.error('Error sending password reset email:', error);
      // On continue même si l'email échoue pour ne pas révéler si l'email existe
    }

    return {
      message: 'If an account with that email exists, a password reset link has been sent.',
    };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const user = await this.prisma.user.findFirst({
      where: {
        resetPasswordToken: resetPasswordDto.token,
        resetPasswordExpires: {
          gt: new Date(), // Le token n'a pas expiré
        },
      },
    });

    if (!user) {
      throw new BadRequestException('Invalid or expired reset token');
    }

    // Hasher le nouveau mot de passe
    const hashedPassword = await bcrypt.hash(resetPasswordDto.password, 10);

    // Mettre à jour le mot de passe et supprimer le token
    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        resetPasswordToken: null,
        resetPasswordExpires: null,
      },
    });

    return {
      message: 'Password has been reset successfully',
    };
  }
=======
>>>>>>> update2
}
