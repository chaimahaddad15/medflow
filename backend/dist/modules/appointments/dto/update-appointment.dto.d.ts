import { AppointmentType, AppointmentStatus } from './create-appointment.dto';
export declare class UpdateAppointmentDto {
    date?: string;
    time?: string;
    type?: AppointmentType;
    status?: AppointmentStatus;
    reason?: string;
    duration?: number;
    notes?: string;
}
