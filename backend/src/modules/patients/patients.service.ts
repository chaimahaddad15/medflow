import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
<<<<<<< HEAD
import { UsersService } from '../users/users.service';
import { UserRole } from '../users/dto/create-user.dto';

@Injectable()
export class PatientsService {
  constructor(
    private prisma: PrismaService,
    private usersService: UsersService,
  ) {}
=======

@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService) {}
>>>>>>> update2

  private generatePatientId(): string {
    const num = Math.floor(Math.random() * 999) + 1;
    return `P-${num.toString().padStart(3, '0')}`;
  }

<<<<<<< HEAD
async create(createPatientDto: CreatePatientDto, createdById?: string) {
  const patientId = this.generatePatientId();
  
  // Créer le patient
  const patient = await this.prisma.patient.create({
=======
async create(createPatientDto: CreatePatientDto) {
  const patientId = this.generatePatientId();
  return this.prisma.patient.create({
>>>>>>> update2
    data: {
      patientId,
      ...createPatientDto,
      dateOfBirth: createPatientDto.dateOfBirth
        ? new Date(createPatientDto.dateOfBirth)
        : null,
<<<<<<< HEAD
      createdById: createdById || createPatientDto.createdById || '',
    },
  });

  // Si l'email est fourni, créer aussi un compte utilisateur pour le patient
  if (createPatientDto.email) {
    try {
      const username = createPatientDto.email.split('@')[0];
      // Vérifier si un utilisateur avec cet email existe déjà
      const existingUser = await this.prisma.user.findUnique({
        where: { email: createPatientDto.email },
      });

      if (!existingUser) {
        await this.usersService.create({
          username: username,
          email: createPatientDto.email,
          firstName: createPatientDto.firstName,
          lastName: createPatientDto.lastName,
          role: UserRole.PATIENT,
          addedBy: createdById || undefined,
        }, true); // Envoyer l'email de bienvenue
      }
    } catch (error) {
      console.error('Error creating user account for patient:', error);
      // On continue même si la création du compte échoue
    }
  }

  return patient;
=======
    },
  });
>>>>>>> update2
}


  async findAll(search?: string) {
    const where = search
      ? {
          OR: [
            { firstName: { contains: search, mode: 'insensitive' as const } },
            { lastName: { contains: search, mode: 'insensitive' as const } },
            { patientId: { contains: search, mode: 'insensitive' as const } },
            { email: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {};

    return this.prisma.patient.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
      include: {
        appointments: true,
        consultations: true,
        documents: true,
        invoices: true,
      },
    });
    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }
    return patient;
  }

  async update(id: string, updatePatientDto: UpdatePatientDto) {
    const patient = await this.prisma.patient.findUnique({ where: { id } });
    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }
    return this.prisma.patient.update({
      where: { id },
      data: {
        ...updatePatientDto,
        dateOfBirth: updatePatientDto.dateOfBirth ? new Date(updatePatientDto.dateOfBirth) : undefined,
      },
    });
  }

  async remove(id: string) {
    const patient = await this.prisma.patient.findUnique({ where: { id } });
    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }
    return this.prisma.patient.delete({ where: { id } });
  }

  async getStats() {
    const total = await this.prisma.patient.count();
    const active = await this.prisma.patient.count({ where: { status: 'ACTIVE' } });
    const inactive = await this.prisma.patient.count({ where: { status: 'INACTIVE' } });
    return { total, active, inactive };
  }
<<<<<<< HEAD
=======

async findByAddedBy(userId: string) {
  return this.prisma.patient.findMany({
    where: { createdById: userId },
    orderBy: { createdAt: 'desc' },
  });
}
>>>>>>> update2
}
