"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let EmailService = class EmailService {
    constructor(configService) {
        this.configService = configService;
        this.brevoApiKey = null;
        this.brevoSenderName = null;
        this.brevoSenderEmail = null;
        this.brevoApiUrl = 'https://api.brevo.com/v3/smtp/email';
        this.brevoApiKey = this.configService.get('brevo.apiKey') ?? null;
        this.brevoSenderName = this.configService.get('brevo.senderName') ?? null;
        this.brevoSenderEmail = this.configService.get('brevo.senderEmail') ?? null;
        if (!this.brevoApiKey || !this.brevoSenderEmail) {
            console.warn('Brevo credentials not configured. Email sending will be disabled.');
        }
    }
    async sendEmail(data) {
        if (!this.brevoApiKey || !this.brevoSenderEmail) {
            throw new Error('Email service is not configured. Please set BREVO_API_KEY and BREVO_SENDER_EMAIL.');
        }
        const response = await fetch(this.brevoApiUrl, {
            method: 'POST',
            headers: {
                'api-key': this.brevoApiKey,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
            console.error('Brevo API error:', errorData);
            throw new Error(errorData.message || 'Failed to send email');
        }
        return response.json();
    }
    async sendPasswordResetEmail(to, resetUrl) {
        const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #4f46e5 0%, #818cf8 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .content {
            background: #f9fafb;
            padding: 30px;
            border-radius: 0 0 10px 10px;
          }
          .button {
            display: inline-block;
            padding: 12px 30px;
            background: #4f46e5;
            color: white;
            text-decoration: none;
            border-radius: 6px;
            margin: 20px 0;
          }
          .button:hover {
            background: #3730a3;
          }
          .footer {
            text-align: center;
            margin-top: 20px;
            color: #6b7280;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>MedFlow</h1>
            <p>Réinitialisation de mot de passe</p>
          </div>
          <div class="content">
            <p>Bonjour,</p>
            <p>Vous avez demandé à réinitialiser votre mot de passe. Cliquez sur le bouton ci-dessous :</p>
            <div style="text-align: center;">
              <a href="${resetUrl}" class="button">Réinitialiser mon mot de passe</a>
            </div>
            <p>Ou copiez-collez ce lien :</p>
            <p style="word-break: break-all; color: #4f46e5;">${resetUrl}</p>
            <p><strong>Ce lien expire dans 1 heure.</strong></p>
            <p>Cordialement,<br>L'équipe MedFlow</p>
          </div>
          <div class="footer">
            <p>Email automatique, merci de ne pas répondre.</p>
          </div>
        </div>
      </body>
      </html>
    `;
        const emailData = {
            sender: {
                name: this.brevoSenderName || 'MedFlow Support',
                email: this.brevoSenderEmail,
            },
            to: [{ email: to }],
            subject: 'Réinitialisation de votre mot de passe - MedFlow',
            htmlContent,
        };
        return this.sendEmail(emailData);
    }
    async sendWelcomeEmail(to, username, temporaryPassword, firstName, lastName, role) {
        const fullName = firstName && lastName ? `${firstName} ${lastName}` : username;
        const frontendUrl = this.configService.get('frontend.url') || 'http://localhost:5173';
        const loginUrl = `${frontendUrl}/login`;
        const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #4f46e5 0%, #818cf8 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .content {
            background: #f9fafb;
            padding: 30px;
            border-radius: 0 0 10px 10px;
          }
          .credentials-box {
            background: white;
            border: 2px solid #4f46e5;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
          }
          .credential-item {
            margin: 10px 0;
            padding: 10px;
            background: #f3f4f6;
            border-radius: 4px;
          }
          .credential-label {
            font-weight: bold;
            color: #4f46e5;
            display: inline-block;
            width: 120px;
          }
          .credential-value {
            font-family: monospace;
            color: #1f2937;
          }
          .button {
            display: inline-block;
            padding: 12px 30px;
            background: #4f46e5;
            color: white;
            text-decoration: none;
            border-radius: 6px;
            margin: 20px 0;
          }
          .button:hover {
            background: #3730a3;
          }
          .warning {
            background: #fef3c7;
            border-left: 4px solid #f59e0b;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
          }
          .footer {
            text-align: center;
            margin-top: 20px;
            color: #6b7280;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Bienvenue sur MedFlow</h1>
            <p>Votre compte a été créé avec succès</p>
          </div>
          <div class="content">
            <p>Bonjour ${fullName},</p>
            <p>Voici vos identifiants :</p>
            
            <div class="credentials-box">
              <div class="credential-item">
                <span class="credential-label">Utilisateur :</span>
                <span class="credential-value">${username}</span>
              </div>
              <div class="credential-item">
                <span class="credential-label">Mot de passe :</span>
                <span class="credential-value">${temporaryPassword}</span>
              </div>
              ${role ? `
              <div class="credential-item">
                <span class="credential-label">Rôle :</span>
                <span class="credential-value">${role}</span>
              </div>
              ` : ''}
            </div>

            <div class="warning">
              <strong>⚠️ Important :</strong> Changez votre mot de passe à la première connexion.
            </div>

            <div style="text-align: center;">
              <a href="${loginUrl}" class="button">Se connecter</a>
            </div>

            <p>Ou utilisez ce lien :</p>
            <p style="word-break: break-all; color: #4f46e5;">${loginUrl}</p>

            <p>Cordialement,<br>L'équipe MedFlow</p>
          </div>
          <div class="footer">
            <p>Merci de ne pas répondre à cet email automatique.</p>
          </div>
        </div>
      </body>
      </html>
    `;
        const emailData = {
            sender: {
                name: this.brevoSenderName || 'MedFlow Support',
                email: this.brevoSenderEmail,
            },
            to: [{ email: to }],
            subject: 'Bienvenue sur MedFlow - Vos identifiants',
            htmlContent,
        };
        return this.sendEmail(emailData);
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], EmailService);
//# sourceMappingURL=email.service.js.map