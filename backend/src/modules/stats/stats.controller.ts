import { Controller, Get, Query, UseGuards, Request } from '@nestjs/common';
import { StatsService } from './stats.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('api/stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('dashboard')
  @UseGuards(JwtAuthGuard)
  async getDashboardStats(@Request() req: any, @Query('tenantId') tenantId?: string) {
    // Si tenantId n'est pas fourni, utiliser celui de l'utilisateur connecté
    const userTenantId = req.user?.tenantId || tenantId;
    return this.statsService.getDashboardStats(userTenantId);
  }
}

