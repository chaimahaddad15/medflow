"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    port: parseInt(process.env.PORT || '5000', 10),
    database: {
        url: process.env.DATABASE_URL,
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'your-super-secret-key-change-in-production',
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },
    brevo: {
        apiKey: process.env.BREVO_API_KEY,
        senderName: process.env.BREVO_SENDER_NAME || 'MedFlow Support',
        senderEmail: process.env.BREVO_SENDER_EMAIL,
    },
    frontend: {
        url: process.env.FRONTEND_URL || 'http://localhost:5173',
    },
});
//# sourceMappingURL=configuration.js.map