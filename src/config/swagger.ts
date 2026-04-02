import swaggerJSDoc from 'swagger-jsdoc';
import { env } from './env';

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Finance Dashboard Backend API',
      version: '1.0.0',
      description: `
Production-grade Finance Dashboard Backend.
### Test Admin Credentials
- **Email:** admin@gmail.com
- **Password:** admin123

Login at \`POST /auth/login\` and then click **Authorize** → \`Bearer <token>\`.

### Bootstrap Behavior
- If the database is empty: \`POST /auth/register\` does **not** require a token and the first user becomes **ADMIN**.
- After first admin exists: Only ADMIN can register new users.`,
    },
    servers: [{ url: env.baseUrl }],
    tags: [
      { name: 'Health', description: 'Service health' },
      { name: 'Auth', description: 'Registration and login' },
      { name: 'Users', description: 'User management (RBAC)' },
      { name: 'Records', description: 'Financial records CRUD' },
      { name: 'Dashboard', description: 'Aggregations and analytics' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        ApiError: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Validation failed' },
            details: { type: 'object', nullable: true },
          },
        },
        SuccessEnvelope: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            message: { type: 'string' },
            data: { type: 'object' },
            meta: { type: 'object', description: 'Pagination metadata when applicable' },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'admin@gmail.com' },
            password: { type: 'string', example: 'StrongPass123' },
          },
        },
        RegisterRequest: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'System Admin' },
            email: { type: 'string', format: 'email', example: 'admin@gmail.com' },
            password: { type: 'string', minLength: 8, example: 'StrongPass123' },
            role: { type: 'string', enum: ['VIEWER', 'ANALYST', 'ADMIN'], example: 'ADMIN' },
          },
        },
        LoginResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            message: { type: 'string' },
            data: {
              type: 'object',
              properties: {
                token: { type: 'string' },
                user: { $ref: '#/components/schemas/UserPublic' },
              },
            },
          },
        },
        UserPublic: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string', example: 'analyst@gmail.com' },
            role: { type: 'string', enum: ['VIEWER', 'ANALYST', 'ADMIN'] },
            status: { type: 'string', enum: ['active', 'inactive'] },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string', enum: ['VIEWER', 'ANALYST', 'ADMIN'] },
            status: { type: 'string', enum: ['active', 'inactive'] },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        UpdateUserBody: {
          type: 'object',
          properties: {
            name: { type: 'string', example: 'Updated Name' },
            email: { type: 'string', format: 'email', example: 'updated@gmail.com' },
            role: { type: 'string', enum: ['VIEWER', 'ANALYST', 'ADMIN'] },
          },
        },
        UpdateUserStatusBody: {
          type: 'object',
          required: ['status'],
          properties: {
            status: { type: 'string', enum: ['active', 'inactive'], example: 'inactive' },
          },
        },
        Record: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            amount: { type: 'number', example: 1200.5 },
            type: { type: 'string', enum: ['income', 'expense'] },
            category: { type: 'string', example: 'Salary' },
            date: { type: 'string', format: 'date-time' },
            description: { type: 'string' },
            createdBy: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        RecordCreate: {
          type: 'object',
          required: ['amount', 'type', 'category', 'date'],
          properties: {
            amount: { type: 'number', example: 1200.5 },
            type: { type: 'string', enum: ['income', 'expense'] },
            category: { type: 'string', example: 'Salary' },
            date: { type: 'string', format: 'date-time', example: '2026-04-01T00:00:00.000Z' },
            description: { type: 'string', example: 'Monthly salary' },
          },
        },
        RecordUpdate: {
          type: 'object',
          properties: {
            amount: { type: 'number' },
            type: { type: 'string', enum: ['income', 'expense'] },
            category: { type: 'string' },
            date: { type: 'string', format: 'date-time' },
            description: { type: 'string' },
          },
        },
        DashboardSummary: {
          type: 'object',
          properties: {
            totalIncome: { type: 'number', example: 50000 },
            totalExpenses: { type: 'number', example: 12000 },
            netBalance: { type: 'number', example: 38000 },
          },
        },
        CategoryTotalRow: {
          type: 'object',
          properties: {
            category: { type: 'string' },
            type: { type: 'string', enum: ['income', 'expense'] },
            total: { type: 'number' },
          },
        },
        MonthlyTrendRow: {
          type: 'object',
          properties: {
            month: { type: 'integer', example: 4 },
            year: { type: 'integer', example: 2026 },
            type: { type: 'string', enum: ['income', 'expense'] },
            total: { type: 'number' },
          },
        },
      },
    },
  },
  apis: ['./src/app.ts', './src/routes/*.ts'],
});
