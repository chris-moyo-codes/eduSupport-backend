# EduSupport Backend

## Overview
This is the authoritative backend for the EduSupport platform. It is designed as a Modular Monolith built with NestJS, TypeScript, PostgreSQL (via Prisma), Redis, and BullMQ. 

**Critical Architecture Note:**
> Web and Flutter are clients of the same REST API. Business rules belong to the backend, while presentation remains platform-specific.
> This repository must remain completely isolated from the `eduSupport` (Web) and `eduSupport-apk` (Flutter) repositories.

## Prerequisites
- Node.js (v18+)
- npm
- Docker and Docker Compose (for local database & Redis)

## Installation
```bash
npm install
```

## Environment Configuration
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Update the `.env` file with your credentials if not using the default Docker setup. **Never commit real secrets to the repository.**

## Running Infrastructure Locally
Use Docker Compose to spin up PostgreSQL and Redis:
```bash
docker-compose up -d
```
Ensure the containers are healthy by checking `docker-compose ps`.

## Prisma Commands
After the database is running, apply the schema migrations:
```bash
npx prisma migrate dev
```
To generate the Prisma Client:
```bash
npx prisma generate
```

## Running the Application Locally
```bash
# development
npm run start

# watch mode
npm run start:dev

# production mode
npm run start:prod
```

## Testing & Verification
```bash
# Unit tests
npm run test

# e2e tests
npm run test:e2e

# Linting
npm run lint

# Type checking & build
npm run build
```

## API Documentation
Once the server is running (default port 3000), Swagger/OpenAPI documentation is available at:
[http://localhost:3000/api/v1/docs](http://localhost:3000/api/v1/docs)

## Health Checks
The backend provides basic liveness and readiness probes:
- Liveness: `GET /api/v1/health`
- Readiness: `GET /api/v1/health/ready` (Verifies PostgreSQL and Redis connections)
