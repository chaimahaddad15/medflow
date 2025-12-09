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

  async getCalendarEvents(startDate?: string, endDate?: string, doctorId?: string) {
    const where: any = {};
    
    if (startDate || endDate) {
      where.date = {};
      if (startDate) {
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        where.date.gte = start;
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        where.date.lte = end;
      }
    }
    
    if (doctorId) {
      where.doctorId = doctorId;
    }

    const appointments = await this.prisma.appointment.findMany({
      where,
      include: {
        patient: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
        doctor: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
      orderBy: [{ date: 'asc' }, { time: 'asc' }],
    });

    // Formater pour un calendrier (format compatible avec FullCalendar, etc.)
    return appointments.map(appointment => {
      // Build start/end from stored date + time (time stored as e.g. "09:00 AM")
      const dateObj = appointment.date;
      let start: Date;
      if (appointment.time) {
        const timeStr = appointment.time.trim(); // e.g. "09:00 AM"
        const parts = timeStr.split(' ');
        const hm = parts[0] || '00:00';
        const ampm = (parts[1] || '').toLowerCase();
        const [hStr, mStr] = hm.split(':');
        let hour = parseInt(hStr || '0', 10);
        const minute = parseInt(mStr || '0', 10);
        if (ampm === 'pm' && hour < 12) hour += 12;
        if (ampm === 'am' && hour === 12) hour = 0;
        start = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), hour, minute);
      } else {
        start = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 0, 0);
      }
      const end = new Date(start.getTime() + (appointment.duration * 60000));

      const status = appointment.status;
      const backgroundColor = status === 'CONFIRMED' ? '#10b981' : status === 'CANCELLED' ? '#ef4444' : status === 'COMPLETED' ? '#6366f1' : '#f59e0b';
      const borderColor = backgroundColor;

      return {
        id: appointment.id,
        title: `${appointment.patient.firstName} ${appointment.patient.lastName}`,
        start,
        end,
        allDay: false,
        extendedProps: {
          patientId: appointment.patientId,
          doctorId: appointment.doctorId,
          patientName: `${appointment.patient.firstName} ${appointment.patient.lastName}`,
          doctorName: `${appointment.doctor.firstName} ${appointment.doctor.lastName}`,
          type: appointment.type,
          status: appointment.status,
          reason: appointment.reason,
          notes: appointment.notes,
          patientEmail: appointment.patient.email,
          patientPhone: appointment.patient.phone,
        },
        backgroundColor,
        borderColor,
      };
    });
  }
}
