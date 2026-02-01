# Architecture & Tech Stack: Freelancer Solo-Accounting

## 1. Tech Stack Selection (Stack Choice)
考虑到是 MVP 且是一人公司，核心诉求是**开发效率**和**免费部署**。

*   **Frontend**: `Next.js 14` (App Router) + `Tailwind CSS`.
    *   *Reason*: 服务端渲染对 SEO 友好，Vercel 免费部署，React 生态丰富。
*   **Backend**: `Go` (Gin Framework).
    *   *Reason*: 高性能，部署成二进制文件非常省资源（适合便宜的 VPS），强类型减少 Bug。
*   **Database**: `PostgreSQL` (Supabase / Neon).
    *   *Reason*: Serverless PG 免费额度大，支持 JSONB 扩展性强。
*   **Auth**: `Clerk` / `NextAuth`.
    *   *Reason*: 开箱即用的登录组件，省去写鉴权的麻烦。

## 2. Database Schema (ERD)

### Tables

#### `users` (Managed by Auth Provider, but linked here)
*   `id` (UUID, PK)
*   `email` (String)
*   `created_at` (Timestamp)

#### `projects` (项目表)
*   `id` (UUID, PK)
*   `user_id` (UUID, FK -> users.id)
*   `name` (String, e.g., "SaaS Dev")
*   `status` (Enum: active, archived)
*   `created_at` (Timestamp)

#### `transactions` (流水表)
*   `id` (UUID, PK)
*   `user_id` (UUID, FK -> users.id)
*   `project_id` (UUID, FK -> projects.id, Nullable)
*   `amount` (Decimal, e.g., 100.00)
*   `type` (Enum: income, expense)
*   `category` (String, e.g., "Server", "Design Fee")
*   `date` (Date)
*   `notes` (Text)

## 3. API Design (RESTful)

### Projects
*   `GET /api/v1/projects`: List all projects with profit summary.
*   `POST /api/v1/projects`: Create new project.

### Transactions
*   `POST /api/v1/transactions`: Record a new entry.
    *   Body: `{ amount: 100, type: "income", projectId: "xyz" ... }`
*   `GET /api/v1/transactions`: List recent transactions (Pagination).

### Dashboard
*   `GET /api/v1/dashboard/stats`: Return { net_profit, total_income, total_expense }.

## 4. Development Plan

### Phase 1: Backend Core (Day 1-2)
*   Setup Go + Gin structure.
*   Implement DB migrations (GORM / sqlc).
*   CRUD for Transactions.

### Phase 2: Frontend UI (Day 3-5)
*   Setup Next.js + Tailwind.
*   Implement Dashboard UI (Mock data).
*   Integrate API.

### Phase 3: Polish (Day 6)
*   Mobile responsive check.
*   Deployment (Vercel + Railway/Fly.io).
