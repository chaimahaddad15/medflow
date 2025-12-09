import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService) {}

  private generatePatientId(): string {
    const num = Math.floor(Math.random() * 999) + 1;
    return `P-${num.toString().padStart(3, '0')}`;
  }

async create(createPatientDto: CreatePatientDto) {
  const patientId = this.generatePatientId();
  return this.prisma.patient.create({
    data: {
      patientId,
      ...createPatientDto,
      dateOfBirth: createPatientDto.dateOfBirth
        ? new Date(createPatientDto.dateOfBirth)
        : null,
    },
  });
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

async findByAddedBy(userId: string) {
  return this.prisma.patient.findMany({
    where: { createdById: userId },
    orderBy: { createdAt: 'desc' },
  });
}
}
