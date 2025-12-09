import { Module } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { PatientsController } from './patients.controller';
import { PrismaModule } from '../../prisma/prisma.module';
<<<<<<< HEAD
import { UsersModule } from '../users/users.module';

@Module({
  imports: [PrismaModule, UsersModule],
=======

@Module({
  imports: [PrismaModule],
>>>>>>> update2
  controllers: [PatientsController],
  providers: [PatientsService],
  exports: [PatientsService],
})
export class PatientsModule {}
