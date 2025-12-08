# MedFlow SaaS - NestJS Backend

## Project Structure

```
server/
├── prisma/
│   ├── schema.prisma           # Data model
│   ├── migrations/             # Generated migrations
│   └── seed.ts                 # Seed script (optional)
│
├── src/
│   ├── app.module.ts
│   ├── main.ts
│   │
│   ├── config/                 # Configuration: env, database...
│   │   ├── configuration.ts
│   │   └── validation.ts
│   │
│   ├── common/                 # Reusable code
│   │   ├── decorators/         # Custom decorators
│   │   ├── filters/            # Exception filters
│   │   ├── guards/             # Auth guards
│   │   ├── interceptors/
│   │   ├── middlewares/
│   │   └── utils/
│   │
│   ├── prisma/
│   │   ├── prisma.module.ts    # Provides PrismaService
│   │   └── prisma.service.ts   # DB Connection
│   │
│   ├── modules/                # Business modules
│   │   ├── auth/
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── dto/
│   │   │   └── strategies/     # JWT, Local...
│   │   │
│   │   ├── users/
│   │   │   ├── users.module.ts
│   │   │   ├── users.controller.ts
│   │   │   ├── users.service.ts
│   │   │   └── dto/
│   │
│   ├── exceptions/             # Centralized error handling
│   └── pipes/                  # Custom validation
│
├── test/                       # E2E tests
│
├── .env                        # Environment variables
├── .env.example                # Template for developers
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

3. Generate Prisma client:
   ```bash
   npx prisma generate
   ```

4. Run migrations:
   ```bash
   npx prisma migrate dev
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get current user profile (protected)
- `POST /api/auth/logout` - Logout (protected)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID (protected)
- `PATCH /api/users/:id` - Update user (protected)
- `DELETE /api/users/:id` - Delete user (admin only)
