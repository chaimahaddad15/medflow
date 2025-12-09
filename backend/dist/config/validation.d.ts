declare class EnvironmentVariables {
    PORT?: number;
    DATABASE_URL?: string;
    JWT_SECRET?: string;
    JWT_EXPIRES_IN?: string;
    BREVO_API_KEY?: string;
    BREVO_SENDER_NAME?: string;
    BREVO_SENDER_EMAIL?: string;
    FRONTEND_URL?: string;
}
export declare function validate(config: Record<string, unknown>): EnvironmentVariables;
export {};
