import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class StatsService {
  constructor(private readonly prisma: PrismaService) {}

  async getDashboardStats(tenantId?: string) {
    const whereClause = tenantId ? { tenantId } : {};

    // Statistiques des utilisateurs par rôle
    const totalDoctors = await this.prisma.user.count({
      where: { ...whereClause, role: 'DOCTOR' },
    });

    const totalReceptionists = await this.prisma.user.count({
      where: { ...whereClause, role: 'RECEPTIONIST' },
    });

    const totalAdmins = await this.prisma.user.count({
      where: { ...whereClause, role: 'ADMIN' },
    });

    const totalSuperAdmins = await this.prisma.user.count({
      where: { ...whereClause, role: 'SUPERADMIN' },
    });

    // Statistiques des patients
    const totalPatients = await this.prisma.patient.count();
    const activePatients = await this.prisma.patient.count({
      where: { status: 'ACTIVE' },
    });

    // Statistiques des rendez-vous
    const totalAppointments = await this.prisma.appointment.count();
    const pendingAppointments = await this.prisma.appointment.count({
      where: { status: 'PENDING' },
    });
    const confirmedAppointments = await this.prisma.appointment.count({
      where: { status: 'CONFIRMED' },
    });

    // Patients créés par mois (6 derniers mois)
    const monthlyPatients = await this.getMonthlyPatients(6);

    return {
      users: {
        totalDoctors,
        totalReceptionists,
        totalAdmins,
        totalSuperAdmins,
      },
      patients: {
        total: totalPatients,
        active: activePatients,
      },
      appointments: {
        total: totalAppointments,
        pending: pendingAppointments,
        confirmed: confirmedAppointments,
      },
      monthlyPatients,
    };
  }

  private async getMonthlyPatients(months: number) {
  const now = new Date();
  const data: { month: string; count: number }[] = [];

    for (let i = months - 1; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const startDate = new Date(date.getFullYear(), date.getMonth(), 1);
      const endDate = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59);

      const count = await this.prisma.patient.count({
        where: {
          createdAt: {
            gte: startDate,
            lte: endDate,
          },
        },
      });

      const monthNames = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
      ];

      data.push({
        month: monthNames[date.getMonth()],
        count,
      });
    }

    return data;
  }
}

