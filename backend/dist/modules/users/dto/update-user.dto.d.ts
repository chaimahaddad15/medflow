import { UserRole } from './create-user.dto';
export declare class UpdateUserDto {
    username?: string;
    password?: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    role?: UserRole;
}
