export declare enum UserRole {
    ADMIN = "ADMIN",
    SUPERADMIN = "SUPERADMIN",
    DOCTOR = "DOCTOR",
    PATIENT = "PATIENT",
    RECEPTIONIST = "RECEPTIONIST"
}
export declare class CreateUserDto {
    username: string;
    password?: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    role?: UserRole;
    department?: string;
    addedBy?: string;
    tenantId?: string;
}
