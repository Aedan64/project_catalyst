# Tech Stack for Project Catalyst

## Overview

This document outlines a production‑ready tech stack for the Project Catalyst application, built on modern web technologies and fully supported by AWS.

## Frontend

- **Next.js 14** (React 18 + App Router)
- **TypeScript** – static typing
- **Tailwind CSS** (JIT) – utility‑first styling
- **React Query** – declarative data fetching & caching
- **NextAuth.js** – authentication (JWT + OAuth providers)

## Backend API

- **Next.js API Routes** (`/app/api/*`) – serverless or container‑based
- **Prisma** – type‑safe ORM for PostgreSQL
- **PostgreSQL** on Amazon RDS/Aurora Serverless v2 – managed relational DB

## Deployment & Infrastructure

| Layer | Tool | Why |
|-------|------|-----|
| Hosting | **AWS Amplify** (or **AWS ECS Fargate** / **AWS App Runner**) | CI/CD, custom domains, CloudFront CDN, easy integration |
| CI/CD | **GitHub Actions** | Automated build, test, deploy pipeline |
| Secrets | **AWS Secrets Manager** | Store DB creds, JWT secrets, API keys |
| Monitoring | **AWS CloudWatch** | Logs, metrics, alarms |
| Error Tracking | **Sentry** (frontend + Node) | Runtime error monitoring |
| IaC | **AWS CDK** | Declarative infrastructure provisioning |
| Email | **Amazon SES** (or third‑party like SendGrid) | Verification, reset, newsletters |
| Analytics | **Google Analytics 4** | Simple client‑side integration |

## Getting Started

```bash
# 1️⃣ Create the project
npx create-next-app@latest project_catalyst --ts

# 2️⃣ Add dependencies
cd project_catalyst
npm i tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm i @tanstack/react-query
npm i next-auth
npm i prisma @prisma/client
npm i @sentry/react @sentry/node
npm i @aws-sdk/client-secrets-manager

# 3️⃣ Configure Prisma
# prisma/schema.prisma → set datasource to PostgreSQL
# npx prisma migrate dev

# 4️⃣ Set up Amplify
amplify init
amplify add hosting
amplify push

# 5️⃣ Add CI/CD
# .github/workflows/deploy.yml (see above)

# 6️⃣ Run locally
npm run dev
```

## Notes

- All secrets (DB password, JWT secret) should be stored in **AWS Secrets Manager** and accessed in the serverless functions via the AWS SDK.
- Amplify automatically provisions a **CloudFront** distribution and configures SSL.
- For heavy background jobs, consider **AWS SQS** + **Lambda** or **Step Functions**.
- For email, you can use **Amazon SES**; if you prefer a SaaS provider, swap it out in the email service layer.

> **Tip**: Keep your code base in a single repo; Amplify can directly deploy from GitHub and uses the same Next.js code for both frontend and API routes.
