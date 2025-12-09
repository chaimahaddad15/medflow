import { PrismaService } from '../../prisma/prisma.service';
export declare class StatsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getDashboardStats(tenantId?: string): Promise<{
        users: {
            totalDoctors: number;
            totalReceptionists: number;
            totalAdmins: number;
            totalSuperAdmins: number;
        };
        patients: {
            total: number;
            active: number;
        };
        appointments: {
            total: number;
            pending: number;
            confirmed: number;
        };
        monthlyPatients: {
            month: string;
            count: number;
        }[];
    }>;
    private getMonthlyPatients;
}
