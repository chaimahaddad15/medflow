import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ConsultationsService } from './consultations.service';
import { CreateConsultationDto, CreatePrescriptionDto } from './dto/create-consultation.dto';
import { UpdateConsultationDto } from './dto/update-consultation.dto';

@Controller('api/consultations')
export class ConsultationsController {
  constructor(private readonly consultationsService: ConsultationsService) {}

  @Post()
  create(@Body() createConsultationDto: CreateConsultationDto) {
    return this.consultationsService.create(createConsultationDto);
  }

  @Get()
  findAll(
    @Query('doctorId') doctorId?: string,
    @Query('patientId') patientId?: string,
    @Query('status') status?: string,
  ) {
    return this.consultationsService.findAll(doctorId, patientId, status);
  }

  @Get('waiting-room')
  getWaitingRoom(@Query('doctorId') doctorId: string) {
    return this.consultationsService.getWaitingRoom(doctorId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.consultationsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateConsultationDto: UpdateConsultationDto) {
    return this.consultationsService.update(id, updateConsultationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.consultationsService.remove(id);
  }

  @Post(':id/prescriptions')
  addPrescription(
    @Param('id') id: string,
    @Body() createPrescriptionDto: CreatePrescriptionDto,
  ) {
    return this.consultationsService.addPrescription(id, createPrescriptionDto);
  }
}
