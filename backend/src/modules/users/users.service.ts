import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
<<<<<<< HEAD
import { EmailService } from '../email/email.service';
import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly emailService?: EmailService,
  ) {}
=======

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
>>>>>>> update2

  private excludePassword<T extends { password?: string }>(user: T): Omit<T, 'password'> {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

<<<<<<< HEAD
  private generateTemporaryPassword(): string {
    // Générer un mot de passe temporaire sécurisé
    const length = 12;
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    const randomBytes = crypto.randomBytes(length);
    let password = '';
    for (let i = 0; i < length; i++) {
      password += charset[randomBytes[i] % charset.length];
    }
    return password;
  }

  async create(createUserDto: CreateUserDto, sendEmail: boolean = true) {
=======
  async create(createUserDto: CreateUserDto) {
>>>>>>> update2
  const existingUser = await this.prisma.user.findUnique({
    where: { username: createUserDto.username },
  });

  if (existingUser) {
    throw new ConflictException('Username already exists');
  }

  if (createUserDto.email) {
    const existingEmail = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });
    if (existingEmail) {
      throw new ConflictException('Email already exists');
    }
  }

<<<<<<< HEAD
  // Générer automatiquement tenantId si non fourni
  const tenantId = createUserDto.tenantId || crypto.randomUUID();

  // Gérer le mot de passe : si fourni, il est déjà hashé, sinon générer un temporaire
  let hashedPassword: string;
  let temporaryPassword: string | undefined;
  
  if (createUserDto.password) {
    // Le mot de passe est déjà hashé (venant de register)
    hashedPassword = createUserDto.password;
  } else {
    // Générer un mot de passe temporaire
    temporaryPassword = this.generateTemporaryPassword();
    hashedPassword = await bcrypt.hash(temporaryPassword, 10);
  }

  const user = await this.prisma.user.create({
    data: {
      username: createUserDto.username,
      password: hashedPassword,
=======
  const user = await this.prisma.user.create({
    data: {
      username: createUserDto.username,
      password: createUserDto.password,
>>>>>>> update2
      email: createUserDto.email,
      firstName: createUserDto.firstName,
      lastName: createUserDto.lastName,
      role: createUserDto.role,
      department: createUserDto.department ?? null,

      addedBy: createUserDto.addedBy ?? null,
<<<<<<< HEAD
      tenantId: tenantId,
    },
  });

  // Envoyer l'email de bienvenue si l'email est configuré et disponible
  // On envoie l'email seulement si un mot de passe temporaire a été généré
  if (sendEmail && user.email && this.emailService && temporaryPassword) {
    try {
      await this.emailService.sendWelcomeEmail(
        user.email,
        user.username,
        temporaryPassword,
        user.firstName || undefined,
        user.lastName || undefined,
        user.role,
      );
      console.log(`Welcome email sent to: ${user.email}`);
    } catch (error) {
      console.error('Error sending welcome email:', error);
      // On continue même si l'email échoue
    }
  }

=======
      tenantId: createUserDto.tenantId ?? null,
    },
  });

>>>>>>> update2
  return this.excludePassword(user);
}


  async findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        username: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
        updatedAt: true,
<<<<<<< HEAD
=======
        addedBy: true,
>>>>>>> update2
      },
    });
  }

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        username: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
        updatedAt: true,
<<<<<<< HEAD
=======
        addedBy: true,
>>>>>>> update2
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findByUsername(username: string) {
    return this.prisma.user.findUnique({
      where: { username },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.findById(id);

    return this.prisma.user.update({
      where: { id },
      data: updateUserDto as any,
      select: {
        id: true,
        username: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
        updatedAt: true,
<<<<<<< HEAD
=======
        addedBy: true,
>>>>>>> update2
      },
    });
  }

  async remove(id: string) {
    await this.findById(id);

    const user = await this.prisma.user.delete({
      where: { id },
      select: {
        id: true,
        username: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
        updatedAt: true,
<<<<<<< HEAD
=======
        addedBy: true,
>>>>>>> update2
      },
    });

    return user;
  }
<<<<<<< HEAD
=======
  async findByAddedBy(addedBy: string) {
    return this.prisma.user.findMany({
      where: { addedBy },
      select: {
        id: true,
        username: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        addedBy: true,
      },
    });
  }
>>>>>>> update2
}
