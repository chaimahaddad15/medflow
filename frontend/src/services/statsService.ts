import axios from './axios';

export interface DashboardStats {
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
  monthlyPatients: Array<{
    month: string;
    count: number;
  }>;
}

class StatsService {
  private baseUrl = '/api/stats';

  async getDashboardStats(tenantId?: string): Promise<DashboardStats> {
    const response = await axios.get(`${this.baseUrl}/dashboard`, {
      params: tenantId ? { tenantId } : {},
    });
    return response.data;
  }
}

export default new StatsService();

