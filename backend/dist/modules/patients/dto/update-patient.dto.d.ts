import { Gender, PatientStatus } from './create-patient.dto';
export declare class UpdatePatientDto {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    dateOfBirth?: string;
    gender?: Gender;
    address?: string;
    condition?: string;
    status?: PatientStatus;
}
