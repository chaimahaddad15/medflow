import { StatsService } from './stats.service';
export declare class StatsController {
    private readonly statsService;
    constructor(statsService: StatsService);
    getDashboardStats(req: any, tenantId?: string): Promise<{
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
}
