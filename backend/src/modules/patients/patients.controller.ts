<<<<<<< HEAD
import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Request, UseGuards } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
=======
import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
>>>>>>> update2

@Controller('/patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Post()
<<<<<<< HEAD
  @UseGuards(JwtAuthGuard)
  create(@Body() createPatientDto: CreatePatientDto, @Request() req: any) {
    const createdById = req.user?.userId;
    return this.patientsService.create(createPatientDto, createdById);
=======
  create(@Body() createPatientDto: CreatePatientDto) {
    return this.patientsService.create(createPatientDto);
>>>>>>> update2
  }

  @Get()
  findAll(@Query('search') search?: string) {
    return this.patientsService.findAll(search);
  }

  @Get('stats')
  getStats() {
    return this.patientsService.getStats();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.patientsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePatientDto: UpdatePatientDto) {
    return this.patientsService.update(id, updatePatientDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.patientsService.remove(id);
  }
<<<<<<< HEAD
=======

@Get('added-by/:userId')
findByAddedBy(@Param('userId') userId: string) {
  return this.patientsService.findByAddedBy(userId);
}
>>>>>>> update2
}
