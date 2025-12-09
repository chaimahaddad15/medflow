import { ConfigService } from '@nestjs/config';
export declare class EmailService {
    private configService;
    private brevoApiKey;
    private brevoSenderName;
    private brevoSenderEmail;
    private readonly brevoApiUrl;
    constructor(configService: ConfigService);
    private sendEmail;
    sendPasswordResetEmail(to: string, resetUrl: string): Promise<any>;
    sendWelcomeEmail(to: string, username: string, temporaryPassword: string, firstName?: string, lastName?: string, role?: string): Promise<any>;
}
