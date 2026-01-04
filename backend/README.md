# SGEE - Backend (NestJS)

## Description
Systeme de Gestion des Enrollement Etudiant / Plateforme de Gestion des Concours Nationaux (PGCN).
Backend API construit avec NestJS, PostgreSQL, TypeORM.

## Architecture
- **Framework**: NestJS (Modular, Clean Architecture)
- **Database**: PostgreSQL with TypeORM
- **Auth**: JWT (Passport) + RBAC (Roles: CANDIDATE, AGENT, SURVEILLANT, JURY, ADMIN)
- **Logging**: Pino
- **Validation**: Class-Validator
- **Docs**: Swagger

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env` and configure:
   ```bash
   cp .env.example .env
   ```
   (See `.env.example` for required variables)

3. **Run Database**
   Ensure PostgreSQL is running and database `sgee` exists.

4. **Start Application**
   ```bash
   # Development
   npm run start:dev

   # Production
   npm run build
   npm run start:prod
   ```

## Security
- Passwords hashed with `bcrypt`.
- JWT used for session management.
- `RolesGuard` implements RBAC.
- Input validation via `ValidationPipe`.

## Workflows
1. **Inscription**: User registers -> Creates Candidature -> Uploads Docs.
2. **Validation**: Agent reviews Candidature -> Validates (triggers PDF/QR) or Rejects.
3. **Audit**: Critical actions are logged to `audit_logs` table.

## Database Model
- **User**: Auth & Profile
- **Candidature**: Exam application details (linked to User)
- **Centre**: Exam centers & capacity
- **AuditLog**: Traceability

## Audit
Actions like `CREATE_CANDIDATURE`, `UPDATE_STATUS` are logged with IP, User ID, and details.
