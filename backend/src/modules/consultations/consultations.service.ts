import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateConsultationDto, CreatePrescriptionDto } from './dto/create-consultation.dto';
import { UpdateConsultationDto } from './dto/update-consultation.dto';

@Injectable()
export class ConsultationsService {
  constructor(private prisma: PrismaService) {}

  async create(createConsultationDto: CreateConsultationDto) {
    return this.prisma.consultation.create({
      data: createConsultationDto,
      include: {
        patient: true,
        doctor: true,
        prescriptions: true,
      },
    });
  }

  async findAll(doctorId?: string, patientId?: string, status?: string) {
    const where: any = {};
    if (doctorId) where.doctorId = doctorId;
    if (patientId) where.patientId = patientId;
    if (status) where.status = status;

    return this.prisma.consultation.findMany({
      where,
      include: {
        patient: true,
        doctor: true,
        prescriptions: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const consultation = await this.prisma.consultation.findUnique({
      where: { id },
      include: {
        patient: true,
        doctor: true,
        prescriptions: true,
      },
    });
    if (!consultation) {
      throw new NotFoundException(`Consultation with ID ${id} not found`);
    }
    return consultation;
  }

  async update(id: string, updateConsultationDto: UpdateConsultationDto) {
    const consultation = await this.prisma.consultation.findUnique({ where: { id } });
    if (!consultation) {
      throw new NotFoundException(`Consultation with ID ${id} not found`);
    }
    return this.prisma.consultation.update({
      where: { id },
      data: updateConsultationDto,
      include: {
        patient: true,
        doctor: true,
        prescriptions: true,
      },
    });
  }

  async remove(id: string) {
    const consultation = await this.prisma.consultation.findUnique({ where: { id } });
    if (!consultation) {
      throw new NotFoundException(`Consultation with ID ${id} not found`);
    }
    return this.prisma.consultation.delete({ where: { id } });
  }

  async addPrescription(consultationId: string, createPrescriptionDto: CreatePrescriptionDto) {
    const consultation = await this.prisma.consultation.findUnique({ where: { id: consultationId } });
    if (!consultation) {
      throw new NotFoundException(`Consultation with ID ${consultationId} not found`);
    }
    return this.prisma.prescription.create({
      data: {
        ...createPrescriptionDto,
        consultationId,
      },
    });
  }

  async getWaitingRoom(doctorId: string) {
    return this.prisma.consultation.findMany({
      where: {
        doctorId,
        status: 'IN_PROGRESS',
      },
      include: {
        patient: true,
      },
      orderBy: { createdAt: 'asc' },
    });
  }
}
