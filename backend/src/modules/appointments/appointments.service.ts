import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async create(createAppointmentDto: CreateAppointmentDto) {
    return this.prisma.appointment.create({
      data: {
        ...createAppointmentDto,
        date: new Date(createAppointmentDto.date),
      },
      include: {
        patient: true,
        doctor: true,
      },
    });
  }

  async findAll(date?: string, doctorId?: string, patientId?: string) {
    const where: any = {};
    
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      where.date = { gte: startDate, lte: endDate };
    }
    
    if (doctorId) where.doctorId = doctorId;
    if (patientId) where.patientId = patientId;

    return this.prisma.appointment.findMany({
      where,
      include: {
        patient: true,
        doctor: true,
      },
      orderBy: [{ date: 'asc' }, { time: 'asc' }],
    });
  }

  async findOne(id: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: {
        patient: true,
        doctor: true,
      },
    });
    if (!appointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }
    return appointment;
  }

  async update(id: string, updateAppointmentDto: UpdateAppointmentDto) {
    const appointment = await this.prisma.appointment.findUnique({ where: { id } });
    if (!appointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }
    return this.prisma.appointment.update({
      where: { id },
      data: {
        ...updateAppointmentDto,
        date: updateAppointmentDto.date ? new Date(updateAppointmentDto.date) : undefined,
      },
      include: {
        patient: true,
        doctor: true,
      },
    });
  }

  async remove(id: string) {
    const appointment = await this.prisma.appointment.findUnique({ where: { id } });
    if (!appointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }
    return this.prisma.appointment.delete({ where: { id } });
  }

  async getStats() {
    const total = await this.prisma.appointment.count();
    const pending = await this.prisma.appointment.count({ where: { status: 'PENDING' } });
    const confirmed = await this.prisma.appointment.count({ where: { status: 'CONFIRMED' } });
    const videoConsults = await this.prisma.appointment.count({ where: { type: 'VIDEO_CONSULT' } });
    const inPerson = await this.prisma.appointment.count({ where: { type: 'IN_PERSON' } });
    return { total, pending, confirmed, videoConsults, inPerson };
  }

  async getAvailableSlots(doctorId: string, date: string) {
    const allSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '11:30 AM', '02:00 PM', '03:00 PM', '03:30 PM', '04:00 PM'];
    
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const bookedAppointments = await this.prisma.appointment.findMany({
      where: {
        doctorId,
        date: { gte: startDate, lte: endDate },
        status: { in: ['PENDING', 'CONFIRMED'] },
      },
      select: { time: true },
    });

    const bookedTimes = bookedAppointments.map(a => a.time);
    return allSlots.filter(slot => !bookedTimes.includes(slot));
  }
}
