# Finance Dashboard Backend

Production-grade backend built with Node.js, Express, TypeScript, MongoDB Atlas (Mongoose), JWT auth, RBAC, Zod validation, Swagger docs, and aggregation-based analytics.

## Tech Stack
- Node.js + Express + TypeScript
- MongoDB Atlas + Mongoose
- JWT + bcrypt
- Zod validation
- Swagger (`/docs`)

## Folder Structure
```txt
src/
  config/
  models/
  controllers/
  routes/
  services/
  middleware/
  utils/
  validations/
  app.ts
  server.ts
```

## Setup
1. Install dependencies:
   - `npm install`
2. Create `.env` from `.env.example`.
3. Fill values:
   - `MONGODB_URI` (MongoDB Atlas connection string)
   - `JWT_SECRET`
4. Run locally:
   - `npm run dev`

## Environment Variables
- `NODE_ENV=development`
- `PORT=5000`
- `BASE_URL=http://localhost:5000`
- `MONGODB_URI=<your_atlas_uri>`
- `JWT_SECRET=<your_secret>`
- `JWT_EXPIRES_IN=1d`

## MongoDB Atlas Setup
1. Create Atlas cluster.
2. Create DB user and whitelist IP.
3. Copy connection URI.
4. Put URI into `.env` as `MONGODB_URI`.

## Scripts
- `npm run dev` - development
- `npm run build` - compile to `dist`
- `npm start` - run production build

## Render Deployment
1. Push repository.
2. Create new Web Service in Render.
3. Build command: `npm run build`
4. Start command: `npm start`
5. Add environment variables from `.env.example`.

## Swagger Docs
- URL: `http://localhost:5000/docs`

## Role Access Matrix
- `ADMIN`: full CRUD on users and records, analytics access.
- `ANALYST`: read-only users/records + analytics.
- `VIEWER`: read-only users/records.

## API Endpoints

### Auth
- `POST /auth/register` (ADMIN only after first user bootstrap)
- `POST /auth/login`

### Users
- `GET /users`
- `PUT /users/:id` (ADMIN)
- `PATCH /users/:id/status` (ADMIN)
- `DELETE /users/:id` (ADMIN)

### Records
- `GET /records?dateRange=YYYY-MM-DD,YYYY-MM-DD&category=&type=&page=1&limit=10`
- `GET /records/:id`
- `POST /records` (ADMIN)
- `PUT /records/:id` (ADMIN)
- `DELETE /records/:id` (ADMIN)

### Dashboard
- `GET /dashboard/summary`
- `GET /dashboard/category-totals`
- `GET /dashboard/monthly-trend`
- `GET /dashboard/recent`

## Example JSON Bodies

### Register
```json
{
  "name": "System Admin",
  "email": "admin@gmail.com",
  "password": "StrongPass123",
  "role": "ADMIN"
}
```

### Login
```json
{
  "email": "admin@gmail.com",
  "password": "StrongPass123"
}
```

### Create Record
```json
{
  "amount": 1200.5,
  "type": "income",
  "category": "Salary",
  "date": "2026-04-01T00:00:00.000Z",
  "description": "Monthly salary"
}
```

### Update User Status
```json
{
  "status": "inactive"
}
```

## cURL Examples

### Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gmail.com","password":"StrongPass123"}'
```

### Create Record (ADMIN)
```bash
curl -X POST http://localhost:5000/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -d '{"amount":1200.5,"type":"income","category":"Salary","date":"2026-04-01T00:00:00.000Z"}'
```

### Get Records with Filters
```bash
curl "http://localhost:5000/records?dateRange=2026-01-01,2026-03-31&type=expense&page=1&limit=10" \
  -H "Authorization: Bearer <JWT_TOKEN>"
```

## Notes
- Validation errors follow:
```json
{
  "success": false,
  "message": "Validation failed",
  "details": {}
}
```
- All protected endpoints use `Authorization: Bearer <token>`.
