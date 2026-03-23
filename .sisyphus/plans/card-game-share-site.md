# 影之诗卡牌分享网站 (Shadowverse Deck Share)

## TL;DR

> **Quick Summary**: 影之诗卡牌游戏牌组分享站，支持用户注册登录、牌组代码上传并通过 iframe 在 shadowverse-planetarium.cn 展示、公共黑名单记录天梯 BM 玩家。
>
> **Deliverables**:
> - Next.js 15 + Supabase (Auth + PostgreSQL) 网站
> - 用户注册/登录功能
> - 牌组上传 → 解析 → iframe 嵌入展示页面
> - 公共黑名单（无需登录即可添加）
>
> **Estimated Effort**: Medium
> **Parallel Execution**: YES — 3 waves
> **Critical Path**: Wave 1 (基础) → Wave 2 (核心功能) → Wave 3 (测试) → Final

---

## Context

### Original Request
用户希望实现一个卡牌游戏分享网站，三个主要功能：
1. 用户注册登录模块
2. 卡牌牌组代码上传，并且在 https://shadowverse-planetarium.cn/ 展示
3. 黑名单人员记录

### Interview Summary
**Key Discussions**:
- shadowverse-planetarium.cn 是第三方站点，使用 Vue/Vite 构建
- 牌组代码格式：标准 Portal URL hash 格式（`1.7.6N9tI.6N9tI...`）
- 集成方式：iframe 嵌入展示
- 黑名单：任意访客可添加（无需登录），仅记录 ID + 工会名
- 无需管理员后台
- 技术栈：Next.js + Supabase + Vercel

**Research Findings**:
- 牌组格式：`<version>.<class>.<card_ids>` (例: `1.7.6N9tI.6N9tI.6N9tI...`)
- shadowverse-portal.com API: `GET /api/v1/deck?format=json&hash=<hash>`
- shadowverse-planetarium.cn 使用 Vue/Vite，通过 iframe 接受标准牌组代码参数
- 参考项目：deck-share (Next.js + NextAuth + PostgreSQL)

### Metis Review
Metis 调用被系统中断。基于研究阶段已收集足够信息：
- 牌组解析方案已确定（Server Actions 端解析 hash 格式）
- iframe 集成方案已确认（URL 参数传递）
- 黑名单无需鉴权已确认

---

## Work Objectives

### Core Objective
实现一个完整的影之诗牌组分享网站，用户可注册登录、上传牌组代码并通过 iframe 在目标站展示，同时提供公共黑名单记录 BM 玩家。

### Concrete Deliverables
- `https://your-site.com/auth/login` — 登录页面
- `https://your-site.com/auth/register` — 注册页面
- `https://your-site.com/decks/upload` — 牌组上传页面
- `https://your-site.com/decks/[id]` — 牌组展示页（iframe 嵌入）
- `https://your-site.com/blacklist` — 公共黑名单页面
- Supabase Auth 集成（邮箱/密码注册登录）
- Supabase PostgreSQL 数据库（用户、牌组、黑名单表）

### Definition of Done
- [ ] 用户可注册并登录
- [ ] 登录用户可上传牌组代码
- [ ] 牌组展示页通过 iframe 嵌入 shadowverse-planetarium.cn 显示牌组
- [ ] 任意访客可添加黑名单记录（ID + 工会）
- [ ] 黑名单页面公开显示所有记录
- [ ] 所有测试通过

### Must Have
- Supabase Auth（邮箱/密码注册和登录）
- 牌组代码解析（Portal URL hash 格式）
- iframe 嵌入展示组件
- 黑名单添加和展示
- Vercel 部署配置

### Must NOT Have (Guardrails)
- 暂不包含管理员后台（用户需求明确）
- 不实现牌组搜索/过滤功能（scope 外的 AI slop）
- 不实现评论系统或社交功能
- 不使用其他第三方 auth 方案（只用 Supabase Auth）

---

## Verification Strategy

### Test Decision
- **Infrastructure exists**: NO — 需要初始化测试基础设施
- **Automated tests**: YES — TDD 流程
- **Framework**: Vitest + React Testing Library
- **测试策略**: 先写测试 → 红色（失败）→ 绿色（通过）→ 重构

### QA Policy
Every task MUST include agent-executed QA scenarios.
证据保存至 `.sisyphus/evidence/task-{N}-{scenario-slug}.{ext}`。

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Foundation — scaffolding + auth + database):
├── Task 1: Next.js 项目初始化 + Tailwind + TypeScript
├── Task 2: Supabase 项目创建 + PostgreSQL 数据库配置
├── Task 3: 环境变量配置（.env.local）
├── Task 4: Prisma Schema 定义（users, decks, blacklist）
├── Task 5: Prisma 迁移 + Supabase 种子数据
├── Task 6: Supabase Auth 集成（注册/登录/会话）
└── Task 7: Auth 页面 UI（登录/注册表单）

Wave 2 (Core features — deck + blacklist):
├── Task 8: 牌组代码解析器（Portal URL hash 格式）
├── Task 9: 牌组上传 API + 数据库写入
├── Task 10: 牌组上传页面 UI
├── Task 11: iframe 嵌入展示组件
├── Task 12: 牌组展示页面（/decks/[id]）
├── Task 13: 牌组列表/首页 Gallery
├── Task 14: 黑名单 API + 数据库写入
└── Task 15: 黑名单页面 UI

Wave 3 (Testing + deployment):
├── Task 16: 测试基础设施（Vitest + RTL）
├── Task 17: Auth 流程测试（注册/登录/登出）
├── Task 18: 牌组解析器测试
├── Task 19: 牌组上传/展示测试
├── Task 20: 黑名单功能测试
└── Task 21: Vercel 部署配置

Wave FINAL (4 parallel reviews):
├── Task F1: Plan compliance audit
├── Task F2: Code quality review
├── Task F3: Real manual QA
└── Task F4: Scope fidelity check
→ Present results → Get explicit user okay
```

### Critical Path
Task 1 → Task 2 → Task 4 → Task 6 → Task 8 → Task 9 → Task 11 → Task 12 → Task 14 → Task 15 → F1-F4

---

## TODOs

---

## Wave 1: Foundation

- [ ] 1. **Next.js 项目初始化 + 基础配置**

  **What to do**:
  - 运行 `npx create-next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*" --use-npm --no-git`
  - 安装依赖：`npm install @supabase/supabase-js @supabase/ssr @prisma/client`
  - 安装开发依赖：`npm install -D vitest @testing-library/react @testing-library/user-event @testing-library/dom jsdom`
  - 初始化 Vitest：`npx vitest init`
  - 配置 `vitest.config.ts`：appDir: true, globals: true, environment: 'jsdom'
  - 创建 `src/lib/supabase/client.ts`（浏览器端 Supabase 客户端）
  - 创建 `src/lib/supabase/server.ts`（服务端 Supabase 客户端，SSR 用）
  - 创建 `src/types/database.ts` 从 Supabase 自动生成类型（`npx supabase gen types typescript`）

  **Must NOT do**:
  - 不修改 Tailwind 默认配置（保持标准）
  - 不添加其他 UI 框架（只用 Tailwind + shadcn/ui）

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: 项目初始化是标准模板操作，步骤明确
  - **Skills**: [`git-master`]
    - `git-master`: 初始化 git 仓库配置（commitizen 规范）
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: 暂不需要定制设计

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 2, 3)
  - **Blocks**: Tasks 4-7
  - **Blocked By**: None

  **References**:

  **Pattern References** (existing code to follow):
  - `https://supabase.com/docs/guides/getting-started/tutorials/nextjs` — Next.js + Supabase 集成模板
  - `https://github.com/vercel/next.js/tree/canary/examples/with-supabase` — 官方 with-supabase 示例

  **API/Type References** (contracts to implement against):
  - `src/types/database.ts` — 将从 Supabase 生成的 DB 类型

  **External References** (libraries and frameworks):
  - `https://vitest.dev/` — Vitest 测试框架
  - `https://testing-library.com/docs/react-testing-library/intro/` — React Testing Library

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] Test infrastructure: `npx vitest --run` → PASS (0 tests initially, config works)
  - [ ] TypeScript 编译: `npx tsc --noEmit` → PASS (0 errors)
  - [ ] Supabase 客户端: `src/lib/supabase/client.ts` 存在且导出 `createClient`
  - [ ] Supabase 服务端客户端: `src/lib/supabase/server.ts` 存在且导出 `createServerClient`

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: Next.js 开发服务器启动成功
    Tool: Bash
    Preconditions: 项目刚初始化完成
    Steps:
      1. cd 到项目目录
      2. 运行 `npm run dev`
      3. 等待 10 秒
      4. curl http://localhost:3000
    Expected Result: HTTP 200，返回 HTML 页面
    Failure Indicators: 连接超时、500 错误、模块导入失败
    Evidence: .sisyphus/evidence/task-1-dev-server.log

  Scenario: TypeScript 类型检查无错误
    Tool: Bash
    Preconditions: 初始化完成
    Steps:
      1. 运行 `npx tsc --noEmit`
    Expected Result: 退出码 0，无类型错误
    Failure Indicators: 任何 TypeScript 错误输出
    Evidence: .sisyphus/evidence/task-1-tsc.log

  Scenario: Vitest 测试配置有效
    Tool: Bash
    Preconditions: 初始化完成
    Steps:
      1. 运行 `npx vitest --run --reporter=verbose`
    Expected Result: 测试通过（0 tests，0 failures）
    Failure Indicators: vitest 配置错误、无法识别测试文件
    Evidence: .sisyphus/evidence/task-1-vitest.log
  \`\`\`

  **Commit**: YES
  - Message: `chore: initialize Next.js project with TypeScript, Tailwind, Vitest`
  - Files: `package.json`, `tsconfig.json`, `vitest.config.ts`, `tailwind.config.ts`, `src/lib/supabase/`, `src/types/database.ts`

---

- [ ] 2. **Supabase 项目创建 + PostgreSQL 数据库配置**

  **What to do**:
  - 在 https://supabase.com 创建新项目
  - 获取 Project URL 和 `anon` / `service_role` keys
  - 在 Supabase SQL Editor 中创建以下表（等效 Schema）：
    ```sql
    -- 用户表（扩展 auth.users）
    CREATE TABLE public.profiles (
      id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    -- 触发器：创建用户时自动生成 profile
    CREATE OR REPLACE FUNCTION public.handle_new_user()
    RETURNS TRIGGER AS $$
    BEGIN
      INSERT INTO public.profiles (id, username)
      VALUES (NEW.id, NEW.email);
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql SECURITY DEFINER;

    CREATE TRIGGER on_auth_user_created
      AFTER INSERT ON auth.users
      FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
    ```
  - 启用 Email Auth（Supabase Dashboard → Authentication → Providers → Email）

  **Must NOT do**:
  - 不在 SQL 中硬编码 secrets（用环境变量）
  - 不开启匿名访问（disable anonymous sign-ins）

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Supabase 配置是标准操作
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要 git 操作

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 1, 3)
  - **Blocks**: Tasks 4-7
  - **Blocked By**: None

  **References**:

  **External References**:
  - `https://supabase.com/docs/guides/auth` — Supabase Auth 文档
  - `https://supabase.com/docs/guides/database/tables` — 数据库表配置
  - `https://supabase.com/docs/reference/javascript/typescript-support` — Supabase TypeScript 支持

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] Supabase 项目可访问（ping `supabaseUrl` 返回 200）
  - [ ] `profiles` 表存在（`SELECT * FROM profiles LIMIT 1` 不报错）

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: Supabase 项目连接验证
    Tool: Bash
    Preconditions: Supabase 项目已创建
    Steps:
      1. 运行 `curl -s https://<PROJECT_REF>.supabase.co/rest/v1/profiles -H "apikey: <ANON_KEY>" | head -c 100`
    Expected Result: 返回 JSON（可能是空数组 []）
    Failure Indicators: 403 Forbidden、404 Not Found
    Evidence: .sisyphus/evidence/task-2-supabase-ping.log

  Scenario: Email Auth Provider 已启用
    Tool: Bash
    Preconditions: Supabase Dashboard 配置完成
    Steps:
      1. 访问 Supabase Dashboard → Authentication → Providers → 确认 Email 已启用
    Expected Result: Email provider 状态为 Enabled
    Failure Indicators: Provider 显示为 Disabled
    Evidence: .sisyphus/evidence/task-2-auth-provider.png (截图)
  \`\`\`

  **Commit**: YES
  - Message: `chore: configure Supabase project with PostgreSQL schema`
  - Files: `supabase/config.toml` (如需本地开发), `src/lib/supabase/schema.sql`

---

- [ ] 3. **环境变量配置**

  **What to do**:
  - 创建 `.env.local` 文件：
    ```
    NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
    NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
    SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
    ```
  - 创建 `.env.example` 文件（不包含真实 keys）：
    ```
    NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
    ```
  - 在 `next.config.ts` 或 `src/lib/supabase/client.ts` 中验证环境变量存在
  - 在 `.gitignore` 中添加 `.env.local`（确保不提交 secrets）
  - 验证 `npx tsc --noEmit` 在缺少环境变量时报错（可选：运行时验证）

  **Must NOT do**:
  - 不在代码中硬编码 Supabase keys
  - 不将 `.env.local` 提交到 git

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: 环境配置是标准模板操作
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 1, 2)
  - **Blocks**: Tasks 4-7
  - **Blocked By**: None

  **References**:

  **Pattern References**:
  - `https://nextjs.org/docs/app/building-your-application/configuring/environment-variables` — Next.js 环境变量文档

  **External References**:
  - `https://supabase.com/docs/guides/getting-started/tutorials/nextjs` — 环境变量配置示例

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `.env.local` 文件存在且包含 `NEXT_PUBLIC_SUPABASE_URL` 和 `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `.env.example` 文件存在（不包含真实值）
  - [ ] `.gitignore` 包含 `.env.local`

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 环境变量文件存在且格式正确
    Tool: Bash
    Preconditions: 环境变量文件已创建
    Steps:
      1. 运行 `cat .env.local | grep -E "NEXT_PUBLIC_SUPABASE"`
    Expected Result: 输出两行，包含 URL 和 ANON_KEY
    Failure Indicators: 文件不存在、变量缺失
    Evidence: .sisyphus/evidence/task-3-env-check.log

  Scenario: .gitignore 正确忽略 .env.local
    Tool: Bash
    Preconditions: .gitignore 已配置
    Steps:
      1. 运行 `git check-ignore -v .env.local`
    Expected Result: 输出 .env.local 路径（表示被忽略）
    Failure Indicators: 文件未被忽略（git status 会显示）
    Evidence: .sisyphus/evidence/task-3-gitignore.log
  \`\`\`

  **Commit**: YES
  - Message: `chore: add environment variables template and gitignore`
  - Files: `.env.local`, `.env.example`, `.gitignore`

---

- [ ] 4. **Prisma Schema 定义**

  **What to do**:
  - 安装 Prisma：`npm install -D prisma`
  - 初始化：`npx prisma init`
  - 编辑 `prisma/schema.prisma`：
    ```prisma
    generator client {
      provider = "prisma-client-js"
    }

    datasource db {
      provider  = "postgresql"
      url       = env("DATABASE_URL")
    }

    model Profile {
      id        String   @id @default(uuid())
      username  String   @unique
      createdAt DateTime @default(now()) @map("created_at")
      decks     Deck[]
      bannedIn  BanRecord[]

      @@map("profiles")
    }

    model Deck {
      id          String   @id @default(uuid())
      userId      String
      name        String
      description String?
      deckCode    String   @map("deck_code")
      format      String   @default("standard")
      isPublic    Boolean  @default(true) @map("is_public")
      createdAt   DateTime @default(now()) @map("created_at")
      updatedAt   DateTime @updatedAt @map("updated_at")
      user        Profile  @relation(fields: [userId], references: [id], onDelete: Cascade)

      @@map("decks")
    }

    model BanRecord {
      id        String   @id @default(uuid())
      playerId  String   @map("player_id")
      guild     String?
      reason    String?
      createdAt DateTime @default(now()) @map("created_at")
      reporterId String? @map("reporter_id")
      reporter   Profile? @relation(fields: [reporterId], references: [id])
      reportedBy String  @map("reported_by") // 匿名用户用 IP 或随机 ID

      @@map("ban_records")
    }
    ```
  - 从 Supabase DATABASE_URL 获取连接字符串（Supabase Dashboard → Settings → Database → Connection string）
  - 运行 `npx prisma validate` 验证 schema

  **Must NOT do**:
  - 不使用 MongoDB provider（用户确认用 Supabase PostgreSQL）
  - 不跳过 `@map` 映射（保持与 Supabase SQL 表名一致）

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Prisma schema 是标准配置
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 1, 2, 3)
  - **Blocks**: Task 5
  - **Blocked By**: Task 2 (需要 DATABASE_URL)

  **References**:

  **External References**:
  - `https://www.prisma.io/docs/orm/prisma-schema` — Prisma Schema 文档
  - `https://www.prisma.io/docs/orm/overview/databases/postgresql` — PostgreSQL + Prisma

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `npx prisma validate` → PASS (0 errors)
  - [ ] `prisma/schema.prisma` 包含 Profile、Deck、BanRecord 三个模型
  - [ ] DATABASE_URL 环境变量已设置

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: Prisma Schema 语法验证通过
    Tool: Bash
    Preconditions: schema.prisma 已创建
    Steps:
      1. 运行 `npx prisma validate`
    Expected Result: 退出码 0，输出 "Prisma schema validated"
    Failure Indicators: Schema 语法错误、provider 不支持
    Evidence: .sisyphus/evidence/task-4-prisma-validate.log
  \`\`\`

  **Commit**: YES
  - Message: `feat(db): define Prisma schema for profiles, decks, ban_records`
  - Files: `prisma/schema.prisma`, `.env` (update DATABASE_URL)

---

- [ ] 5. **Prisma 迁移 + Supabase 种子数据**

  **What to do**:
  - 运行 `npx prisma migrate dev --name init` 生成迁移文件
  - 确认迁移在 Supabase 上成功执行（可通过 Supabase Dashboard → Database → Migrations 确认）
  - 创建 `prisma/seed.ts` 种子文件（可选，测试用）
  - 在 `package.json` 添加 `"prisma": { "seed": "tsx prisma/seed.ts" }`
  - 运行 `npx prisma db seed`（可选）

  **Must NOT do**:
  - 不在 seed 中创建真实用户数据
  - 不跳过迁移确认步骤

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: 数据库迁移是标准 DevOps 操作
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: N/A
  - **Blocks**: Tasks 6, 7
  - **Blocked By**: Task 4

  **References**:

  **External References**:
  - `https://www.prisma.io/docs/orm/prisma-migrate` — Prisma Migrate 文档
  - `https://supabase.com/docs/guides/database/managing-migrations` — Supabase 迁移管理

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `npx prisma migrate status` → 显示 "No pending migrations"
  - [ ] Supabase Dashboard 中 profiles、decks、ban_records 三张表存在

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 数据库迁移成功执行
    Tool: Bash
    Preconditions: prisma migrate dev 已运行
    Steps:
      1. 运行 `npx prisma migrate status`
    Expected Result: 退出码 0，显示 "No pending migrations"
    Failure Indicators: 迁移失败、连接错误
    Evidence: .sisyphus/evidence/task-5-migrate-status.log
  \`\`\`

  **Commit**: YES
  - Message: `chore: run initial Prisma migration`
  - Files: `prisma/migrations/`, `prisma/schema.prisma`

---

- [ ] 6. **Supabase Auth 集成**

  **What to do**:
  - 创建 `src/lib/auth.ts`：导出 Auth 相关的 helper 函数
    ```typescript
    import { createClient } from '@/lib/supabase/server'
    import { redirect } from 'next/navigation'

    // 获取当前会话用户
    export async function getSession() {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      return session
    }

    // 获取当前用户（包含 profile）
    export async function getCurrentUser() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return null

      const { data: { user: userWithProfile } } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()
      return userWithProfile
    }

    // 注册
    export async function signUp(email: string, password: string, username: string) {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { username } }
      })
      return { data, error }
    }

    // 登录
    export async function signIn(email: string, password: string) {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      return { data, error }
    }

    // 登出
    export async function signOut() {
      const supabase = createClient()
      await supabase.auth.signOut()
      redirect('/auth/login')
    }
    ```
  - 创建 `src/middleware.ts`：保护需要登录的路由
    ```typescript
    import { createServerClient } from '@supabase/ssr'
    import { NextResponse, type NextRequest } from 'next/server'

    export async function middleware(request: NextRequest) {
      let supabaseResponse = NextResponse.next({ request })

      const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            getAll() { return request.cookies.getAll() },
            setAll(cookiesToSet) {
              cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
              supabaseResponse = NextResponse.next({ request })
              cookiesToSet.forEach(({ name, value, options }) =>
                supabaseResponse.cookies.set(name, value, options)
              )
            },
          },
        }
      )

      const { data: { user } } = await supabase.auth.getUser()

      // 保护 /decks/upload 路由
      if (request.nextUrl.pathname.startsWith('/decks/upload') && !user) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }

      return supabaseResponse
    }

    export const config = {
      matcher: ['/decks/upload/:path*', '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)']
    }
    ```
  - 创建 `src/types/next-auth.d.ts`：扩展 NextAuth 类型（如果使用 NextAuth）

  **Must NOT do**:
  - 不在服务端组件中直接使用浏览器 Supabase 客户端
  - 不将 auth logic 放在客户端组件（安全风险）

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: Auth 集成涉及安全关键逻辑
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Blocks**: Task 7
  - **Blocked By**: Tasks 1, 2, 3

  **References**:

  **Pattern References**:
  - `https://github.com/vercel/next.js/tree/canary/examples/with-supabase` — 官方 with-supabase 模板
  - `https://supabase.com/docs/guides/auth/server-side/nextjs` — Supabase + Next.js SSR Auth

  **External References**:
  - `https://supabase.com/docs/reference/javascript/auth-getsession` — getSession 文档
  - `https://supabase.com/docs/guides/auth/server-side/cookies` — Cookie-based sessions

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `npx tsc --noEmit` → PASS (0 errors，类型正确)
  - [ ] `src/lib/auth.ts` 导出 signIn、signUp、signOut、getSession
  - [ ] `src/middleware.ts` 保护 /decks/upload 路由

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 未登录用户访问 /decks/upload 被重定向到登录页
    Tool: Bash
    Preconditions: 中间件已配置
    Steps:
      1. 运行 dev server
      2. curl -s -I http://localhost:3000/decks/upload
    Expected Result: HTTP 302 重定向到 /auth/login
    Failure Indicators: 200 OK（未保护）、500 错误
    Evidence: .sisyphus/evidence/task-6-auth-redirect.log

  Scenario: signIn 函数正确调用 Supabase Auth
    Tool: Bash
    Preconditions: auth.ts 已创建
    Steps:
      1. 检查 src/lib/auth.ts 包含 signIn 函数
      2. 检查 signIn 调用 supabase.auth.signInWithPassword
    Expected Result: 代码结构正确
    Failure Indicators: 函数不存在、调用方式错误
    Evidence: .sisyphus/evidence/task-6-signin-check.log
  \`\`\`

  **Commit**: YES
  - Message: `feat(auth): integrate Supabase Auth with server-side helpers`
  - Files: `src/lib/auth.ts`, `src/middleware.ts`, `src/types/next-auth.d.ts`

---

- [ ] 7. **Auth 页面 UI（登录/注册表单）**

  **What to do**:
  - 创建 `src/app/auth/login/page.tsx`：登录表单
    - 邮箱 + 密码输入框
    - 提交按钮
    - 错误提示（无效凭据）
    - 跳转链接（没有账号？去注册）
    - 使用 Server Actions 处理表单提交（`src/app/auth/login/actions.ts`）
  - 创建 `src/app/auth/register/page.tsx`：注册表单
    - 用户名 + 邮箱 + 密码输入框
    - 确认密码
    - 提交按钮
    - 错误提示（邮箱已存在等）
    - 跳转链接（已有账号？去登录）
  - 创建 `src/app/auth/callback/route.ts`：OAuth/Email 回调处理
    ```typescript
    import { createClient } from '@/lib/supabase/server'
    import { NextResponse } from 'next/server'

    export async function GET(request: Request) {
      const { searchParams, origin } = new URL(request.url)
      const code = searchParams.get('code')
      const next = searchParams.get('next') ?? '/decks'

      if (code) {
        const supabase = createClient()
        await supabase.auth.exchangeCodeForSession(code)
      }

      return NextResponse.redirect(`${origin}${next}`)
    }
    ```
  - 样式使用 Tailwind CSS（简洁美观）

  **Must NOT do**:
  - 不在表单中明文显示密码
  - 不在前端验证密码强度（留给 Supabase）
  - 不使用第三方 UI 库（只用 Tailwind）

  **Recommended Agent Profile**:
  - **Category**: `frontend-ui-ux`
    - Reason: UI 开发，需要设计感
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `frontend-design`: 暂不需要完整设计系统

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (独立任务)
  - **Blocks**: Wave 2 (牌组和黑名单功能)
  - **Blocked By**: Task 6

  **References**:

  **Pattern References**:
  - `https://github.com/vercel/next.js/tree/canary/examples/with-supabase` — 官方登录表单示例
  - `https://tailwindcss.com/docs/forms` — Tailwind 表单样式

  **External References**:
  - `https://supabase.com/docs/guides/auth/passwords` — 密码策略

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] 登录页: `http://localhost:3000/auth/login` → HTTP 200
  - [ ] 注册页: `http://localhost:3000/auth/register` → HTTP 200
  - [ ] 表单提交: 无效凭据时显示错误提示

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 登录页面加载成功
    Tool: Bash
    Preconditions: dev server 运行中
    Steps:
      1. curl -s http://localhost:3000/auth/login
    Expected Result: HTTP 200，包含 "登录" 或 "Sign in" 文本
    Failure Indicators: 500 错误、页面不存在
    Evidence: .sisyphus/evidence/task-7-login-page.log

  Scenario: 注册页面加载成功
    Tool: Bash
    Preconditions: dev server 运行中
    Steps:
      1. curl -s http://localhost:3000/auth/register
    Expected Result: HTTP 200，包含 "注册" 或 "Sign up" 文本
    Failure Indicators: 500 错误、页面不存在
    Evidence: .sisyphus/evidence/task-7-register-page.log

  Scenario: 登录表单提交 - 无效凭据
    Tool: Playwright
    Preconditions: 登录页加载成功
    Steps:
      1. 打开 http://localhost:3000/auth/login
      2. 输入邮箱 "wrong@test.com"
      3. 输入密码 "wrongpassword"
      4. 点击登录按钮
      5. 等待错误提示出现
    Expected Result: 显示 "Invalid login credentials" 或类似错误
    Failure Indicators: 页面崩溃、无错误提示
    Evidence: .sisyphus/evidence/task-7-login-error.png (截图)
  \`\`\`

  **Commit**: YES
  - Message: `feat(auth): add login and register pages with forms`
  - Files: `src/app/auth/login/page.tsx`, `src/app/auth/register/page.tsx`, `src/app/auth/callback/route.ts`

---

## Wave 2: Core Features

- [ ] 8. **牌组代码解析器（Portal URL hash 格式）**

  **What to do**:
  - 创建 `src/lib/deck-parser.ts`：解析 Shadowverse Portal URL hash 格式
    ```typescript
    // 格式: 1.7.6N9tI.6N9tI.6N9tI.6Qzmg...
    // <version>.<class>.<card_ids>

    export interface ParsedDeck {
      version: number
      classId: number
      cardIds: string[]
      isValid: boolean
    }

    export function parseDeckCode(deckCode: string): ParsedDeck {
      // 清理输入（去除空格、换行）
      const cleaned = deckCode.trim()

      // 解析版本号
      const firstDot = cleaned.indexOf('.')
      if (firstDot === -1) return { version: 0, classId: 0, cardIds: [], isValid: false }
      const version = parseInt(cleaned.substring(0, firstDot), 10)

      // 解析职业 ID
      const secondDot = cleaned.indexOf('.', firstDot + 1)
      if (secondDot === -1) return { version, classId: 0, cardIds: [], isValid: false }
      const classId = parseInt(cleaned.substring(firstDot + 1, secondDot), 10)

      // 解析卡牌 ID 列表
      const cardIdsStr = cleaned.substring(secondDot + 1)
      const cardIds = cardIdsStr.split('.').filter(id => id.length > 0)

      return {
        version,
        classId,
        cardIds,
        isValid: validateDeck(cardIds)
      }
    }

    // 验证牌组有效性：40 张卡（不含 leader）
    function validateDeck(cardIds: string[]): boolean {
      // 牌组总张数（不含 leader）应为 40
      // leader 牌（如 1 leader）在 classId 后单独计算
      return cardIds.length === 40
    }

    // 转换为 shadowverse-planetarium.cn iframe URL 参数
    export function toPlanetariumEmbedUrl(deckCode: string): string {
      const parsed = parseDeckCode(deckCode)
      if (!parsed.isValid) return ''
      // 构造 shadowverse-planetarium.cn 的 iframe src
      // 假设该站接受 hash 参数，格式为 ?deck=<deck_code>
      return `https://shadowverse-planetarium.cn/deck?deck=${encodeURIComponent(deckCode)}`
    }
    ```
  - 验证函数：`parseDeckCode('1.7.6N9tI.6N9tI.6N9tI.6Qzmg...')` 返回 ParsedDeck
  - 测试无效格式返回 `isValid: false`

  **Must NOT do**:
  - 不调用外部 API 来验证牌组（离线验证）
  - 不存储解析结果（只做解析）
  - 不实现其他游戏格式（只用 Shadowverse）

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: 核心业务逻辑，需要正确处理各种边界情况
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 9, 10, 11)
  - **Blocks**: Tasks 9, 10, 11, 12
  - **Blocked By**: None

  **References**:

  **Pattern References**:
  - `https://github.com/zxt/shadowverse-portal` — 牌组代码解析参考

  **External References**:
  - `https://shadowverse-portal.com` — 牌组 Portal

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `parseDeckCode('1.7.6N9tI.6N9tI.6N9tI.6Qzmg...')` 返回 `{ version: 1, classId: 7, cardIds: [...], isValid: true }`
  - [ ] 无效格式 `parseDeckCode('invalid')` 返回 `isValid: false`
  - [ ] `npx vitest run src/lib/deck-parser.test.ts` → PASS

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 解析有效牌组代码
    Tool: Bash
    Preconditions: deck-parser.ts 已创建
    Steps:
      1. 创建测试脚本调用 parseDeckCode
      2. 传入示例牌组代码
    Expected Result: 返回 version=1, classId=7, cardIds 数组, isValid=true
    Failure Indicators: 解析错误、抛出异常
    Evidence: .sisyphus/evidence/task-8-parse-valid.log

  Scenario: 解析无效牌组代码
    Tool: Bash
    Preconditions: deck-parser.ts 已创建
    Steps:
      1. 调用 parseDeckCode('not-a-deck-code')
    Expected Result: 返回 isValid=false
    Failure Indicators: 抛出异常或返回 isValid=true
    Evidence: .sisyphus/evidence/task-8-parse-invalid.log

  Scenario: 生成 shadowverse-planetarium.cn iframe URL
    Tool: Bash
    Preconditions: toPlanetariumEmbedUrl 已实现
    Steps:
      1. 调用 toPlanetariumEmbedUrl('1.7.6N9tI...')
    Expected Result: 返回包含 shadowverse-planetarium.cn 和编码后 deck 参数的 URL
    Failure Indicators: URL 格式错误、参数未编码
    Evidence: .sisyphus/evidence/task-8-embed-url.log
  \`\`\`

  **Commit**: YES
  - Message: `feat(deck): add Shadowverse deck code parser`
  - Files: `src/lib/deck-parser.ts`, `src/lib/deck-parser.test.ts`

---

- [ ] 9. **牌组上传 API + 数据库写入**

  **What to do**:
  - 创建 `src/lib/deck-actions.ts`：Server Actions 处理牌组上传
    ```typescript
    'use server'

    import { createClient } from '@/lib/supabase/server'
    import { parseDeckCode } from '@/lib/deck-parser'
    import { redirect } from 'next/navigation'

    export async function uploadDeck(formData: FormData) {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        redirect('/auth/login')
      }

      const name = formData.get('name') as string
      const description = formData.get('description') as string
      const deckCode = formData.get('deckCode') as string
      const format = formData.get('format') as string || 'standard'

      // 验证牌组代码
      const parsed = parseDeckCode(deckCode)
      if (!parsed.isValid) {
        return { error: '无效的牌组代码' }
      }

      // 写入数据库
      const { data, error } = await supabase
        .from('decks')
        .insert({
          user_id: user.id,
          name,
          description,
          deck_code: deckCode,
          format,
          is_public: true
        })
        .select()
        .single()

      if (error) {
        return { error: '上传失败，请重试' }
      }

      return { data }
    }

    export async function getUserDecks() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return []

      const { data } = await supabase
        .from('decks')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      return data || []
    }

    export async function getPublicDecks() {
      const supabase = createClient()
      const { data } = await supabase
        .from('decks')
        .select('*, profiles:user_id(username)')
        .eq('is_public', true)
        .order('created_at', { ascending: false })

      return data || []
    }
    ```
  - 在 `src/lib/supabase/server.ts` 中确保 `createClient` 导出

  **Must NOT do**:
  - 不允许未登录用户上传（auth 检查必须存在）
  - 不存储未验证的牌组代码
  - 不跳过 deckCode 格式验证

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: 涉及数据库写入和安全验证
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 8, 10, 11)
  - **Blocks**: Tasks 10, 12
  - **Blocked By**: Tasks 6, 8

  **References**:

  **Pattern References**:
  - `https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions` — Next.js Server Actions
  - `https://supabase.com/docs/reference/javascript/insert` — Supabase Insert

  **External References**:
  - `https://supabase.com/docs/guides/auth/server-side/nextjs` — Server-side Supabase

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `uploadDeck` 拒绝未登录用户（返回 redirect 或 error）
  - [ ] `uploadDeck` 拒绝无效牌组代码
  - [ ] `uploadDeck` 成功写入有效牌组

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 上传有效牌组
    Tool: Playwright
    Preconditions: 已登录用户，dev server 运行
    Steps:
      1. 访问 http://localhost:3000/decks/upload
      2. 填写牌组名称 "Test Deck"
      3. 粘贴有效牌组代码
      4. 点击上传按钮
      5. 等待跳转
    Expected Result: 跳转到 /decks/[新牌组ID]，显示牌组内容
    Failure Indicators: 停留在上传页、显示错误
    Evidence: .sisyphus/evidence/task-9-upload-success.png (截图)

  Scenario: 上传无效牌组代码
    Tool: Playwright
    Preconditions: 已登录用户
    Steps:
      1. 访问 http://localhost:3000/decks/upload
      2. 填写名称 "Invalid Deck"
      3. 粘贴 "not-a-valid-code"
      4. 点击上传
    Expected Result: 显示错误提示 "无效的牌组代码"
    Failure Indicators: 无错误提示、服务器错误
    Evidence: .sisyphus/evidence/task-9-upload-invalid.png (截图)
  \`\`\`

  **Commit**: YES
  - Message: `feat(deck): add deck upload Server Action with validation`
  - Files: `src/lib/deck-actions.ts`

---

- [ ] 10. **牌组上传页面 UI**

  **What to do**:
  - 创建 `src/app/decks/upload/page.tsx`：
    ```typescript
    import { uploadDeck } from '@/lib/deck-actions'
    import { redirect } from 'next/navigation'

    export default async function UploadPage() {
      // 服务端渲染，检查登录状态
      const { getSession } = await import('@/lib/auth')
      const session = await getSession()
      if (!session) redirect('/auth/login')

      return (
        <div className="max-w-2xl mx-auto p-6">
          <h1 className="text-2xl font-bold mb-6">上传牌组</h1>
          <form action={uploadDeck} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">牌组名称</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="例如：精灵速攻"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium mb-1">描述（可选）</label>
              <textarea
                id="description"
                name="description"
                rows={3}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="简要说明牌组策略..."
              />
            </div>
            <div>
              <label htmlFor="deckCode" className="block text-sm font-medium mb-1">牌组代码</label>
              <textarea
                id="deckCode"
                name="deckCode"
                required
                rows={5}
                className="w-full px-3 py-2 border rounded-lg font-mono text-sm"
                placeholder="粘贴 Shadowverse 牌组代码，例如：1.7.6N9tI.6N9tI..."
              />
            </div>
            <div>
              <label htmlFor="format" className="block text-sm font-medium mb-1">赛制</label>
              <select id="format" name="format" className="w-full px-3 py-2 border rounded-lg">
                <option value="standard">标准</option>
                <option value="grandmaster">宗师</option>
                <option value="open">公开</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              上传牌组
            </button>
          </form>
        </div>
      )
    }
    ```
  - 添加响应式样式（Tailwind）
  - 添加表单验证（客户端 + 服务端双重验证）

  **Must NOT do**:
  - 不在客户端存储敏感信息
  - 不跳过登录检查（服务端必须验证 session）

  **Recommended Agent Profile**:
  - **Category**: `frontend-ui-ux`
    - Reason: 表单 UI 开发
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `frontend-design`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 8, 9, 11)
  - **Blocks**: None
  - **Blocked By**: Task 9

  **References**:

  **Pattern References**:
  - `https://tailwindcss.com/docs/forms` — Tailwind 表单样式

  **External References**:
  - `https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions` — Server Actions 表单

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `http://localhost:3000/decks/upload` → HTTP 200（已登录）
  - [ ] `http://localhost:3000/decks/upload` → HTTP 302 重定向（未登录）

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 已登录用户访问上传页
    Tool: Playwright
    Preconditions: 用户已登录，dev server 运行
    Steps:
      1. 访问 http://localhost:3000/decks/upload
    Expected Result: 显示上传表单（标题"上传牌组"、输入框、提交按钮）
    Failure Indicators: 页面不存在、重定向到登录页
    Evidence: .sisyphus/evidence/task-10-upload-page.png (截图)
  \`\`\`

  **Commit**: YES
  - Message: `feat(deck): add deck upload page UI`
  - Files: `src/app/decks/upload/page.tsx`

---

- [ ] 11. **iframe 嵌入展示组件**

  **What to do**:
  - 创建 `src/components/DeckEmbed.tsx`：
    ```typescript
    interface DeckEmbedProps {
      deckCode: string
      height?: number
      className?: string
    }

    export function DeckEmbed({ deckCode, height = 600, className = '' }: DeckEmbedProps) {
      // 构造 shadowverse-planetarium.cn 的嵌入 URL
      // 方式 1：URL 参数传递牌组代码
      const embedUrl = `https://shadowverse-planetarium.cn/deck?code=${encodeURIComponent(deckCode)}`

      // 备选：直接使用 shadowverse-portal 链接
      const portalUrl = `https://shadowverse-portal.com/deck/${deckCode}`

      return (
        <div className={`w-full ${className}`}>
          <iframe
            src={embedUrl}
            width="100%"
            height={height}
            className="border rounded-lg"
            loading="lazy"
            title="Shadowverse Deck"
            allow="accelerometer; clipboard-write"
          />
          {/* 备用：如果 iframe 无法加载，显示直接链接 */}
          <div className="mt-2 text-center">
            <a
              href={portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline"
            >
              在 shadowverse-planetarium.cn 查看完整牌组 ↗
            </a>
          </div>
        </div>
      )
    }
    ```
  - 组件接受 deckCode，显示 iframe
  - 添加 fallback 链接（如果 iframe 被阻止）
  - 验证 `allow` 属性允许必要权限

  **Must NOT do**:
  - 不强制要求 iframe 可用（提供 fallback）
  - 不传递敏感信息到 iframe（只传递牌组代码）

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: iframe 组件是标准模式
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `frontend-design`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 8, 9, 10)
  - **Blocks**: Task 12
  - **Blocked By**: Task 8

  **References**:

  **Pattern References**:
  - `https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe` — iframe 使用最佳实践

  **External References**:
  - shadowverse-planetarium.cn 的 iframe 嵌入规范（待确认，可能需要调整 URL 格式）

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `DeckEmbed` 组件渲染 `<iframe>` 标签
  - [ ] iframe src 包含编码后的 deckCode
  - [ ] fallback 链接显示

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: DeckEmbed 组件渲染正确的 iframe
    Tool: Playwright
    Preconditions: DeckEmbed 组件已创建
    Steps:
      1. 创建测试页面使用 DeckEmbed
      2. 传入示例 deckCode
      3. 打开页面
    Expected Result: 页面包含 <iframe> 标签，src 包含 deckCode
    Failure Indicators: iframe 不存在、src 格式错误
    Evidence: .sisyphus/evidence/task-11-iframe-render.png (截图)

  Scenario: iframe 无法加载时 fallback 链接可用
    Tool: Playwright
    Preconditions: iframe 加载失败
    Steps:
      1. 访问包含 DeckEmbed 的页面
      2. 检查 fallback 链接存在且指向 portal URL
    Expected Result: fallback 链接可见且 href 正确
    Failure Indicators: fallback 缺失
    Evidence: .sisyphus/evidence/task-11-fallback.png (截图)
  \`\`\`

  **Commit**: YES
  - Message: `feat(deck): add iframe deck embed component`
  - Files: `src/components/DeckEmbed.tsx`

---

- [ ] 12. **牌组展示页面（/decks/[id]）**

  **What to do**:
  - 创建 `src/app/decks/[id]/page.tsx`：
    ```typescript
    import { createClient } from '@/lib/supabase/server'
    import { DeckEmbed } from '@/components/DeckEmbed'
    import { notFound } from 'next/navigation'

    export default async function DeckPage({ params }: { params: { id: string } }) {
      const supabase = createClient()
      const { data: deck, error } = await supabase
        .from('decks')
        .select('*, profiles:user_id(username)')
        .eq('id', params.id)
        .single()

      if (error || !deck) {
        notFound()
      }

      // 隐私检查：只有本人或公开牌组才能查看
      const { data: { user } } = await supabase.auth.getUser()
      const isOwner = user?.id === deck.user_id

      if (!deck.is_public && !isOwner) {
        notFound()
      }

      return (
        <div className="max-w-4xl mx-auto p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">{deck.name}</h1>
            {deck.description && (
              <p className="text-gray-600 mt-2">{deck.description}</p>
            )}
            <div className="text-sm text-gray-500 mt-1">
              上传者：{deck.profiles?.username || '匿名'} | 
              赛制：{deck.format} | 
              创建时间：{new Date(deck.created_at).toLocaleDateString('zh-CN')}
            </div>
          </div>

          {/* iframe 嵌入展示 */}
          <DeckEmbed deckCode={deck.deck_code} height={650} />

          {/* 复制牌组代码 */}
          <div className="mt-6 p-4 bg-gray-100 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">牌组代码</span>
              <button
                onClick={() => navigator.clipboard.writeText(deck.deck_code)}
                className="text-sm text-blue-600 hover:underline"
              >
                复制
              </button>
            </div>
            <pre className="text-xs overflow-x-auto font-mono">{deck.deck_code}</pre>
          </div>
        </div>
      )
    }
    ```
  - 创建 `src/app/decks/[id]/page.tsx` 的客户端复制按钮（使用 `use client`）
  - 处理 `notFound()` 情况

  **Must NOT do**:
  - 不允许查看非公开牌组（除非是本人）
  - 不在 URL 中暴露完整 deckCode（使用数据库 ID）

  **Recommended Agent Profile**:
  - **Category**: `frontend-ui-ux`
    - Reason: 页面展示开发
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `frontend-design`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 8, 9, 10, 11)
  - **Blocks**: None
  - **Blocked By**: Tasks 9, 11

  **References**:

  **Pattern References**:
  - `https://nextjs.org/docs/app/building-your-application/routing/parallel-routes` — 动态路由

  **External References**:
  - shadowverse-planetarium.cn iframe 集成规范

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] 有效牌组 ID：`/decks/[valid-id]` → HTTP 200
  - [ ] 无效牌组 ID：`/decks/invalid-id` → 404 页面
  - [ ] iframe 正确渲染

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 查看有效牌组页面
    Tool: Playwright
    Preconditions: 存在有效牌组数据
    Steps:
      1. 访问 /decks/[已知有效ID]
    Expected Result: 显示牌组名称、描述、iframe 嵌入、复制按钮
    Failure Indicators: 404 页面、iframe 加载失败
    Evidence: .sisyphus/evidence/task-12-deck-page.png (截图)

  Scenario: 无效牌组 ID 显示 404
    Tool: Playwright
    Preconditions: dev server 运行
    Steps:
      1. 访问 /decks/non-existent-id
    Expected Result: 显示 Next.js 404 页面
    Failure Indicators: 500 错误或显示错误数据
    Evidence: .sisyphus/evidence/task-12-404.png (截图)
  \`\`\`

  **Commit**: YES
  - Message: `feat(deck): add deck detail page with iframe embed`
  - Files: `src/app/decks/[id]/page.tsx`

---

- [ ] 13. **牌组列表/首页 Gallery**

  **What to do**:
  - 创建 `src/app/page.tsx`（首页）：
    ```typescript
    import { getPublicDecks } from '@/lib/deck-actions'
    import Link from 'next/link'

    export default async function HomePage() {
      const decks = await getPublicDecks()

      return (
        <div className="max-w-6xl mx-auto p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">影之诗牌组分享</h1>
            <Link
              href="/decks/upload"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              上传牌组
            </Link>
          </div>

          {decks.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              暂无公开牌组，成为第一个上传者！
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {decks.map((deck) => (
                <Link
                  key={deck.id}
                  href={`/decks/${deck.id}`}
                  className="block p-4 border rounded-lg hover:shadow-md transition"
                >
                  <h2 className="font-semibold text-lg">{deck.name}</h2>
                  {deck.description && (
                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                      {deck.description}
                    </p>
                  )}
                  <div className="text-xs text-gray-400 mt-2">
                    {deck.profiles?.username || '匿名'} | {deck.format}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )
    }
    ```
  - 响应式网格布局
  - 空状态提示

  **Must NOT do**:
  - 不实现搜索/过滤（scope 外）
  - 不显示非公开牌组

  **Recommended Agent Profile**:
  - **Category**: `frontend-ui-ux`
    - Reason: 页面 UI 开发
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `frontend-design`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 8, 9, 10, 11, 12)
  - **Blocks**: None
  - **Blocked By**: Task 9

  **References**:

  **Pattern References**:
  - `https://tailwindcss.com/docs/grid-template-columns` — Tailwind 网格

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `http://localhost:3000/` → HTTP 200
  - [ ] 显示公开牌组列表或空状态

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 首页显示公开牌组列表
    Tool: Playwright
    Preconditions: 存在公开牌组数据
    Steps:
      1. 访问 http://localhost:3000/
    Expected Result: 显示牌组卡片网格，每个卡片包含名称、描述、上传者
    Failure Indicators: 页面空白、错误
    Evidence: .sisyphus/evidence/task-13-gallery.png (截图)

  Scenario: 空状态显示
    Tool: Playwright
    Preconditions: 无公开牌组
    Steps:
      1. 访问 http://localhost:3000/
    Expected Result: 显示"暂无公开牌组"提示
    Failure Indicators: 页面崩溃
    Evidence: .sisyphus/evidence/task-13-empty.png (截图)
  \`\`\`

  **Commit**: YES
  - Message: `feat(deck): add deck gallery home page`
  - Files: `src/app/page.tsx`

---

- [ ] 14. **黑名单 API + 数据库写入**

  **What to do**:
  - 创建 `src/lib/blacklist-actions.ts`：
    ```typescript
    'use server'

    import { createClient } from '@/lib/supabase/server'

    export async function addBanRecord(formData: FormData) {
      const supabase = createClient()

      const playerId = formData.get('playerId') as string
      const guild = formData.get('guild') as string
      const reason = formData.get('reason') as string

      if (!playerId || playerId.trim().length === 0) {
        return { error: '请输入玩家 ID' }
      }

      const { data: { user } } = await supabase.auth.getUser()
      const reporterId = user?.id || null
      // 匿名用户使用 IP 或随机 ID
      const reportedBy = reporterId || `anonymous-${Date.now()}`

      const { data, error } = await supabase
        .from('ban_records')
        .insert({
          player_id: playerId.trim(),
          guild: guild?.trim() || null,
          reason: reason?.trim() || null,
          reporter_id: reporterId,
          reported_by: reportedBy
        })
        .select()
        .single()

      if (error) {
        return { error: '添加失败，请重试' }
      }

      return { data }
    }

    export async function getBanRecords() {
      const supabase = createClient()
      const { data } = await supabase
        .from('ban_records')
        .select('*')
        .order('created_at', { ascending: false })

      return data || []
    }

    export async function searchBanRecords(query: string) {
      const supabase = createClient()
      const { data } = await supabase
        .from('ban_records')
        .select('*')
        .or(`player_id.ilike.%${query}%,guild.ilike.%${query}%`)
        .order('created_at', { ascending: false })

      return data || []
    }
    ```
  - 搜索功能（按玩家 ID 或工会名搜索）

  **Must NOT do**:
  - 不限制添加频率（无鉴权，任何人可添加）
  - 不允许删除记录（用户明确不需要管理功能）

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: 涉及数据写入
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 8, 9, 10, 11, 12, 13)
  - **Blocks**: Task 15
  - **Blocked By**: None

  **References**:

  **Pattern References**:
  - `https://supabase.com/docs/reference/javascript/insert` — Supabase Insert
  - `https://supabase.com/docs/reference/javascript/ilike` — Case-insensitive search

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `addBanRecord` 成功写入记录
  - [ ] `addBanRecord` 拒绝空 playerId
  - [ ] `getBanRecords` 返回所有记录

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 添加黑名单记录
    Tool: Playwright
    Preconditions: 黑名单页面加载成功
    Steps:
      1. 访问 /blacklist
      2. 输入玩家 ID "TestPlayer123"
      3. 输入工会 "TestGuild"
      4. 点击添加
    Expected Result: 页面刷新，新记录出现在列表顶部
    Failure Indicators: 添加失败、无新记录
    Evidence: .sisyphus/evidence/task-14-add-success.png (截图)

  Scenario: 添加空玩家 ID 被拒绝
    Tool: Playwright
    Preconditions: 黑名单页面加载成功
    Steps:
      1. 访问 /blacklist
      2. 留空玩家 ID
      3. 点击添加
    Expected Result: 显示错误提示"请输入玩家 ID"
    Failure Indicators: 服务器错误
    Evidence: .sisyphus/evidence/task-14-empty-error.png (截图)
  \`\`\`

  **Commit**: YES
  - Message: `feat(blacklist): add ban record CRUD operations`
  - Files: `src/lib/blacklist-actions.ts`

---

- [ ] 15. **黑名单页面 UI**

  **What to do**:
  - 创建 `src/app/blacklist/page.tsx`：
    ```typescript
    import { getBanRecords } from '@/lib/blacklist-actions'
    import { BanRecordForm } from './form'

    export default async function BlacklistPage() {
      const records = await getBanRecords()

      return (
        <div className="max-w-4xl mx-auto p-6">
          <h1 className="text-2xl font-bold mb-6">BM 玩家黑名单</h1>

          {/* 添加记录表单 */}
          <div className="mb-8 p-4 bg-gray-50 rounded-lg">
            <h2 className="font-semibold mb-3">添加记录</h2>
            <BanRecordForm />
          </div>

          {/* 记录列表 */}
          <div className="space-y-3">
            {records.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                暂无记录
              </div>
            ) : (
              records.map((record) => (
                <div
                  key={record.id}
                  className="p-4 border rounded-lg"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">{record.player_id}</div>
                      {record.guild && (
                        <div className="text-sm text-gray-600">
                          工会：{record.guild}
                        </div>
                      )}
                      {record.reason && (
                        <div className="text-sm text-gray-500 mt-1">
                          原因：{record.reason}
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-gray-400">
                      {new Date(record.created_at).toLocaleDateString('zh-CN')}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )
    }
    ```
  - 创建 `src/app/blacklist/form.tsx`（客户端组件）：
    ```typescript
    'use client'

    import { useState } from 'react'
    import { addBanRecord } from '@/lib/blacklist-actions'

    export function BanRecordForm() {
      const [error, setError] = useState<string | null>(null)
      const [loading, setLoading] = useState(false)

      async function handleSubmit(formData: FormData) {
        setLoading(true)
        setError(null)
        const result = await addBanRecord(formData)
        setLoading(false)
        if (result.error) {
          setError(result.error)
        } else {
          window.location.reload()
        }
      }

      return (
        <form action={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              name="playerId"
              required
              placeholder="玩家 ID *"
              className="px-3 py-2 border rounded"
            />
            <input
              type="text"
              name="guild"
              placeholder="工会（可选）"
              className="px-3 py-2 border rounded"
            />
          </div>
          <input
            type="text"
            name="reason"
            placeholder="原因描述（可选）"
            className="w-full px-3 py-2 border rounded"
          />
          {error && (
            <div className="text-red-600 text-sm">{error}</div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? '提交中...' : '添加黑名单'}
          </button>
        </form>
      )
    }
    ```
  - 简洁的列表展示
  - 添加记录表单（无需登录）

  **Must NOT do**:
  - 不实现编辑/删除功能（用户明确不需要）
  - 不要求登录才能添加（任何人都可以添加）

  **Recommended Agent Profile**:
  - **Category**: `frontend-ui-ux`
    - Reason: 表单 + 列表 UI 开发
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `frontend-design`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 8-14)
  - **Blocks**: None
  - **Blocked By**: Task 14

  **References**:

  **Pattern References**:
  - `https://tailwindcss.com/docs/forms` — Tailwind 表单

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `http://localhost:3000/blacklist` → HTTP 200
  - [ ] 添加表单存在
  - [ ] 记录列表存在

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 黑名单页面加载
    Tool: Playwright
    Preconditions: dev server 运行
    Steps:
      1. 访问 http://localhost:3000/blacklist
    Expected Result: 显示页面标题"BM 玩家黑名单"、添加表单、记录列表
    Failure Indicators: 页面不存在、加载错误
    Evidence: .sisyphus/evidence/task-15-blacklist-page.png (截图)

  Scenario: 匿名用户添加黑名单记录
    Tool: Playwright
    Preconditions: 无需登录
    Steps:
      1. 访问 /blacklist
      2. 填写表单
      3. 点击添加
    Expected Result: 记录成功添加并显示在列表
    Failure Indicators: 要求登录、无权限
    Evidence: .sisyphus/evidence/task-15-add-anonymous.png (截图)
  \`\`\`

  **Commit**: YES
  - Message: `feat(blacklist): add blacklist page with public submission form`
  - Files: `src/app/blacklist/page.tsx`, `src/app/blacklist/form.tsx`

---

## Wave 3: Testing + Deployment

- [ ] 16. **测试基础设施（Vitest + RTL）**

  **What to do**:
  - 配置 `vitest.config.ts`：
    ```typescript
    import { defineConfig } from 'vitest/config'
    import path from 'path'

    export default defineConfig({
      test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./src/test/setup.ts'],
        include: ['src/**/*.test.{ts,tsx}'],
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, './src'),
        },
      },
    })
    ```
  - 创建 `src/test/setup.ts`：
    ```typescript
    import '@testing-library/jest-dom'
    ```
  - 创建 `src/test/utils.ts`：测试辅助函数（render with providers, mock Supabase）
  - 在 `package.json` 添加 test scripts：
    ```json
    {
      "scripts": {
        "test": "vitest",
        "test:run": "vitest run",
        "test:coverage": "vitest run --coverage"
      }
    }
    ```

  **Must NOT do**:
  - 不跳过测试配置（确保 CI 可运行）
  - 不使用过时的测试库

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: 测试配置是标准模板
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Tasks 17, 18, 19, 20)
  - **Blocks**: Tasks 17-20
  - **Blocked By**: None

  **References**:

  **External References**:
  - `https://vitest.dev/guide/testing-types.html` — Vitest + TypeScript
  - `https://testing-library.com/docs/react-testing-library/intro/` — RTL 入门

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `npm run test:run` → PASS (0 tests initially，config works)
  - [ ] `npm run test:coverage` → 生成 coverage 报告

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: Vitest 配置有效
    Tool: Bash
    Preconditions: vitest.config.ts 已配置
    Steps:
      1. 运行 `npm run test:run -- --reporter=verbose`
    Expected Result: 退出码 0，显示 "0 tests passed"
    Failure Indicators: 配置错误、无法识别测试文件
    Evidence: .sisyphus/evidence/task-16-vitest-config.log
  \`\`\`

  **Commit**: YES
  - Message: `test: setup Vitest with React Testing Library`
  - Files: `vitest.config.ts`, `src/test/setup.ts`, `src/test/utils.ts`

---

- [ ] 17. **Auth 流程测试（注册/登录/登出）**

  **What to do**:
  - 创建 `src/lib/auth.test.ts`：
    ```typescript
    import { describe, it, expect, vi } from 'vitest'
    import { render, screen, waitFor } from '@testing-library/react'
    import userEvent from '@testing-library/user-event'

    // Mock Supabase
    vi.mock('@/lib/supabase/server', () => ({
      createClient: () => ({
        auth: {
          getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
          signInWithPassword: vi.fn(),
          signUp: vi.fn(),
          signOut: vi.fn(),
        },
      }),
    }))

    describe('Auth Flow', () => {
      it('shows login form with email and password fields', async () => {
        // 测试登录表单渲染
      })

      it('rejects invalid credentials', async () => {
        // 测试无效凭据处理
      })

      it('successfully logs in with valid credentials', async () => {
        // 测试有效凭据登录
      })
    })
    ```
  - 创建 `src/app/auth/login/page.test.tsx`
  - 创建 `src/app/auth/register/page.test.tsx`
  - 测试覆盖：登录表单渲染、表单验证、错误提示、登录成功跳转

  **Must NOT do**:
  - 不测试真实的 Supabase API（使用 mock）
  - 不跳过边界情况（空字段、无效邮箱格式）

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: TDD 流程，测试驱动开发
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Tasks 16, 18, 19, 20)
  - **Blocks**: None
  - **Blocked By**: Task 16

  **References**:

  **Pattern References**:
  - `https://testing-library.com/docs/react-testing-library/example-intro/` — RTL 完整示例

  **External References**:
  - `https://vitest.dev/guide/mocking.html` — Vitest Mock

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `npm run test:run src/lib/auth.test.ts` → PASS
  - [ ] `npm run test:run src/app/auth/login/page.test.tsx` → PASS
  - [ ] `npm run test:run src/app/auth/register/page.test.tsx` → PASS

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: Auth 测试套件全部通过
    Tool: Bash
    Preconditions: 测试文件已创建
    Steps:
      1. 运行 `npm run test:run src/lib/auth.test.ts src/app/auth/ --reporter=verbose`
    Expected Result: 所有测试 PASS (N tests, 0 failures)
    Failure Indicators: 任何测试失败
    Evidence: .sisyphus/evidence/task-17-auth-tests.log
  \`\`\`

  **Commit**: YES
  - Message: `test(auth): add auth flow tests`
  - Files: `src/lib/auth.test.ts`, `src/app/auth/login/page.test.tsx`, `src/app/auth/register/page.test.tsx`

---

- [ ] 18. **牌组解析器测试**

  **What to do**:
  - 创建 `src/lib/deck-parser.test.ts`：
    ```typescript
    import { describe, it, expect } from 'vitest'
    import { parseDeckCode, toPlanetariumEmbedUrl } from './deck-parser'

    describe('parseDeckCode', () => {
      it('parses valid deck code correctly', () => {
        const result = parseDeckCode('1.7.6N9tI.6N9tI.6N9tI.6Qzmg.6Qzmg.6Qzmg.6V8e.6V8e.6V8e.6V8e.6V8e.6MaS.6MaS.6MaS.6MaS.6MaS.6Qxys.6Qxys.6Qxys.6Qxys.6Uj6.6Uj6.6Uj6.6Uj6.6Uj6.6D5l.6D5l.6D5l.6D5l.6D5l.6D5l.6V Kramer.6V Kramer.6V Kramer.6MHo.6MHo.6MHo.6MHo.6MHo.6MNc.6MNc.6MNc.6MNc.6MNc.6Z0c.6Z0c.6Z0c.6Z0c.6Z0c')
        expect(result.isValid).toBe(true)
        expect(result.version).toBe(1)
        expect(result.classId).toBe(7)
        expect(result.cardIds.length).toBe(40)
      })

      it('returns invalid for empty string', () => {
        const result = parseDeckCode('')
        expect(result.isValid).toBe(false)
      })

      it('returns invalid for malformed code', () => {
        const result = parseDeckCode('not-a-deck-code')
        expect(result.isValid).toBe(false)
      })
    })

    describe('toPlanetariumEmbedUrl', () => {
      it('generates correct embed URL', () => {
        const url = toPlanetariumEmbedUrl('1.7.test.test')
        expect(url).toContain('shadowverse-planetarium.cn')
        expect(url).toContain('deck=')
      })

      it('returns empty string for invalid deck code', () => {
        const url = toPlanetariumEmbedUrl('invalid')
        expect(url).toBe('')
      })
    })
    ```
  - 测试有效/无效牌组代码
  - 测试 URL 编码
  - 测试边界情况（空字符串、超长输入）

  **Must NOT do**:
  - 不依赖外部 API 进行测试（离线测试）
  - 不跳过边界情况测试

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: TDD 核心测试
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Tasks 16, 17, 19, 20)
  - **Blocks**: None
  - **Blocked By**: Task 8

  **References**:

  **External References**:
  - `https://vitest.dev/guide/testing-types.html` — Vitest 测试类型

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `npm run test:run src/lib/deck-parser.test.ts` → PASS (所有用例)

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 牌组解析器测试通过
    Tool: Bash
    Preconditions: 测试文件已创建
    Steps:
      1. 运行 `npm run test:run src/lib/deck-parser.test.ts --reporter=verbose`
    Expected Result: 所有测试 PASS (5 tests, 0 failures)
    Failure Indicators: 任何测试失败
    Evidence: .sisyphus/evidence/task-18-parser-tests.log
  \`\`\`

  **Commit**: YES
  - Message: `test(deck): add deck parser tests`
  - Files: `src/lib/deck-parser.test.ts`

---

- [ ] 19. **牌组上传/展示测试**

  **What to do**:
  - 创建 `src/app/decks/upload/page.test.tsx`：
    - 测试上传页面渲染
    - 测试未登录重定向
    - 测试表单提交（mock Server Action）
  - 创建 `src/components/DeckEmbed.test.tsx`：
    - 测试 iframe 渲染
    - 测试 embedUrl 格式
  - 创建 `src/app/decks/[id]/page.test.tsx`：
    - 测试有效牌组显示
    - 测试无效 ID 显示 404
    - 测试 iframe 嵌入存在

  **Must NOT do**:
  - 不测试真实的 Supabase（使用 MSW 或 vi.mock）
  - 不跳过无权限访问测试

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: TDD 测试
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Tasks 16, 17, 18, 20)
  - **Blocks**: None
  - **Blocked By**: Tasks 12, 16

  **References**:

  **External References**:
  - `https://testing-library.com/docs/react-testing-library/intro/` — RTL
  - `https://vitest.dev/guide/mocking.html` — Vitest Mock

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `npm run test:run src/app/decks/` → PASS

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 牌组相关测试全部通过
    Tool: Bash
    Preconditions: 测试文件已创建
    Steps:
      1. 运行 `npm run test:run src/app/decks/ src/components/DeckEmbed.test.tsx --reporter=verbose`
    Expected Result: 所有测试 PASS
    Failure Indicators: 任何测试失败
    Evidence: .sisyphus/evidence/task-19-deck-tests.log
  \`\`\`

  **Commit**: YES
  - Message: `test(deck): add deck upload and display tests`
  - Files: `src/app/decks/upload/page.test.tsx`, `src/components/DeckEmbed.test.tsx`, `src/app/decks/[id]/page.test.tsx`

---

- [ ] 20. **黑名单功能测试**

  **What to do**:
  - 创建 `src/lib/blacklist-actions.test.ts`：
    - 测试 `addBanRecord` 拒绝空 playerId
    - 测试 `addBanRecord` 成功写入
    - 测试 `getBanRecords` 返回数据
  - 创建 `src/app/blacklist/page.test.tsx`：
    - 测试页面渲染
    - 测试记录列表显示
  - 创建 `src/app/blacklist/form.test.tsx`：
    - 测试表单渲染
    - 测试表单提交（mock Server Action）
    - 测试空 playerId 错误提示

  **Must NOT do**:
  - 不测试真实的 Supabase（使用 mock）
  - 不跳过匿名提交测试

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: TDD 测试
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Tasks 16, 17, 18, 19)
  - **Blocks**: None
  - **Blocked By**: Task 15

  **References**:

  **External References**:
  - `https://vitest.dev/guide/mocking.html` — Vitest Mock

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `npm run test:run src/app/blacklist/ src/lib/blacklist-actions.test.ts` → PASS

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 黑名单测试全部通过
    Tool: Bash
    Preconditions: 测试文件已创建
    Steps:
      1. 运行 `npm run test:run src/app/blacklist/ src/lib/blacklist-actions.test.ts --reporter=verbose`
    Expected Result: 所有测试 PASS
    Failure Indicators: 任何测试失败
    Evidence: .sisyphus/evidence/task-20-blacklist-tests.log
  \`\`\`

  **Commit**: YES
  - Message: `test(blacklist): add blacklist feature tests`
  - Files: `src/lib/blacklist-actions.test.ts`, `src/app/blacklist/page.test.tsx`, `src/app/blacklist/form.test.tsx`

---

- [ ] 21. **Vercel 部署配置**

  **What to do**:
  - 确保 `vercel.json`（可选，Next.js 默认已配置）：
    ```json
    {
      "framework": "nextjs",
      "buildCommand": "npm run build",
      "devCommand": "npm run dev",
      "installCommand": "npm install"
    }
    ```
  - 确保 `.gitignore` 包含所有不需要的文件：
    ```
    .env.local
    .env*.local
    node_modules/
    .next/
    out/
    coverage/
    ```
  - 在 Vercel Dashboard 添加环境变量：
    - `NEXT_PUBLIC_SUPABASE_URL`
    - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
    - `SUPABASE_SERVICE_ROLE_KEY`
  - 部署流程：
    1. `git push` 到 GitHub
    2. Vercel 自动检测 Next.js 并部署
  - 验证部署成功：
    1. 访问 `https://your-project.vercel.app`
    2. 检查首页加载
    3. 测试登录流程

  **Must NOT do**:
  - 不在代码中硬编码环境变量
  - 不将 `.env.local` 提交到 git

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: 部署配置是标准 DevOps
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - `git-master`: 暂不需要

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Tasks 16-20)
  - **Blocks**: Final Verification
  - **Blocked By**: None

  **References**:

  **External References**:
  - `https://vercel.com/docs/deployments/deploy-settings` — Vercel 部署配置
  - `https://vercel.com/docs/environment-variables` — Vercel 环境变量

  **Acceptance Criteria**:

  **If TDD (tests enabled)**:
  - [ ] `npm run build` → 成功构建（0 errors）
  - [ ] Vercel 部署状态：Production → Deployed

  **QA Scenarios (MANDATORY)**:

  \`\`\`
  Scenario: 本地构建成功
    Tool: Bash
    Preconditions: 所有代码已完成
    Steps:
      1. 运行 `npm run build`
    Expected Result: 退出码 0，构建产物生成在 .next/
    Failure Indicators: TypeScript 错误、构建失败
    Evidence: .sisyphus/evidence/task-21-build.log

  Scenario: Vercel 部署成功
    Tool: Bash
    Preconditions: GitHub repo 已连接 Vercel
    Steps:
      1. 检查 Vercel Dashboard
    Expected Result: Latest deployment 显示 "Ready" 状态
    Failure Indicators: 部署失败、构建错误
    Evidence: .sisyphus/evidence/task-21-vercel.png (截图)
  \`\`\`

  **Commit**: YES
  - Message: `chore: add Vercel deployment configuration`
  - Files: `vercel.json` (optional), `.gitignore`

---

## Final Verification Wave (MANDATORY — 4 parallel reviews, then user okay)

> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.
>
> **Do NOT auto-proceed after verification. Wait for user's explicit approval before marking work complete.**

- [ ] F1. **Plan Compliance Audit** — `oracle`
  Read the plan end-to-end. For each "Must Have": verify implementation exists (read file, curl endpoint, run command). For each "Must NOT Have": search codebase for forbidden patterns — reject with file:line if found. Check evidence files exist in .sisyphus/evidence/. Compare deliverables against plan.
  Output: `Must Have [N/N] | Must NOT Have [N/N] | Tasks [N/N] | VERDICT: APPROVE/REJECT`

- [ ] F2. **Code Quality Review** — `unspecified-high`
  Run `npx tsc --noEmit` + linter + `npm run test:run`. Review all changed files for: `as any`/`@ts-ignore`, empty catches, `console.log` in prod, commented-out code, unused imports. Check AI slop: excessive comments, over-abstraction, generic names (data/result/item/temp).
  Output: `Build [PASS/FAIL] | Lint [PASS/FAIL] | Tests [N pass/N fail] | Files [N clean/N issues] | VERDICT`

- [ ] F3. **Real Manual QA** — `unspecified-high` (+ `playwright` skill if UI)
  Start from clean state. Execute EVERY QA scenario from EVERY task — follow exact steps, capture evidence. Test cross-task integration (features working together, not isolation). Test edge cases: empty state, invalid input, rapid actions. Save to `.sisyphus/evidence/final-qa/`.
  Output: `Scenarios [N/N pass] | Integration [N/N] | Edge Cases [N tested] | VERDICT`

- [ ] F4. **Scope Fidelity Check** — `deep`
  For each task: read "What to do", read actual diff (git log/diff). Verify 1:1 — everything in spec was built (no missing), nothing beyond spec was built (no creep). Check "Must NOT do" compliance. Detect cross-task contamination: Task N touching Task M's files. Flag unaccounted changes.
  Output: `Tasks [N/N compliant] | Contamination [CLEAN/N issues] | Unaccounted [CLEAN/N files] | VERDICT`

---

## Commit Strategy

| Wave | Message | Files | Pre-commit |
|------|---------|-------|------------|
| 1 | `chore: initialize Next.js project with TypeScript, Tailwind, Vitest` | `package.json`, `tsconfig.json`, `vitest.config.ts`, `tailwind.config.ts`, `src/lib/supabase/`, `src/types/database.ts` | `npm run test:run` |
| 1 | `chore: configure Supabase project with PostgreSQL schema` | `supabase/config.toml`, `src/lib/supabase/schema.sql` | None |
| 1 | `chore: add environment variables template and gitignore` | `.env.local`, `.env.example`, `.gitignore` | None |
| 1 | `feat(db): define Prisma schema for profiles, decks, ban_records` | `prisma/schema.prisma`, `.env` | `npx prisma validate` |
| 1 | `chore: run initial Prisma migration` | `prisma/migrations/`, `prisma/schema.prisma` | `npx prisma migrate status` |
| 1 | `feat(auth): integrate Supabase Auth with server-side helpers` | `src/lib/auth.ts`, `src/middleware.ts`, `src/types/next-auth.d.ts` | `npx tsc --noEmit` |
| 1 | `feat(auth): add login and register pages with forms` | `src/app/auth/login/page.tsx`, `src/app/auth/register/page.tsx`, `src/app/auth/callback/route.ts` | None |
| 2 | `feat(deck): add Shadowverse deck code parser` | `src/lib/deck-parser.ts`, `src/lib/deck-parser.test.ts` | `npm run test:run src/lib/deck-parser.test.ts` |
| 2 | `feat(deck): add deck upload Server Action with validation` | `src/lib/deck-actions.ts` | None |
| 2 | `feat(deck): add deck upload page UI` | `src/app/decks/upload/page.tsx` | None |
| 2 | `feat(deck): add iframe deck embed component` | `src/components/DeckEmbed.tsx` | None |
| 2 | `feat(deck): add deck detail page with iframe embed` | `src/app/decks/[id]/page.tsx` | None |
| 2 | `feat(deck): add deck gallery home page` | `src/app/page.tsx` | None |
| 2 | `feat(blacklist): add ban record CRUD operations` | `src/lib/blacklist-actions.ts` | None |
| 2 | `feat(blacklist): add blacklist page with public submission form` | `src/app/blacklist/page.tsx`, `src/app/blacklist/form.tsx` | None |
| 3 | `test: setup Vitest with React Testing Library` | `vitest.config.ts`, `src/test/setup.ts`, `src/test/utils.ts` | `npm run test:run` |
| 3 | `test(auth): add auth flow tests` | `src/lib/auth.test.ts`, `src/app/auth/login/page.test.tsx`, `src/app/auth/register/page.test.tsx` | `npm run test:run src/lib/auth.test.ts` |
| 3 | `test(deck): add deck parser tests` | `src/lib/deck-parser.test.ts` | `npm run test:run src/lib/deck-parser.test.ts` |
| 3 | `test(deck): add deck upload and display tests` | `src/app/decks/upload/page.test.tsx`, `src/components/DeckEmbed.test.tsx`, `src/app/decks/[id]/page.test.tsx` | `npm run test:run src/app/decks/` |
| 3 | `test(blacklist): add blacklist feature tests` | `src/lib/blacklist-actions.test.ts`, `src/app/blacklist/page.test.tsx`, `src/app/blacklist/form.test.tsx` | `npm run test:run src/app/blacklist/` |
| 3 | `chore: add Vercel deployment configuration` | `vercel.json` (optional), `.gitignore` | `npm run build` |

---

## Success Criteria

### Verification Commands
```bash
npm run test:run                    # All tests pass
npm run build                       # Production build succeeds
npx tsc --noEmit                   # TypeScript: 0 errors
curl http://localhost:3000/        # Home: HTTP 200
curl http://localhost:3000/auth/login  # Login page: HTTP 200
curl http://localhost:3000/auth/register  # Register page: HTTP 200
curl http://localhost:3000/blacklist     # Blacklist page: HTTP 200
```

### Final Checklist
- [ ] All "Must Have" present (Auth, Deck upload, iframe embed, Blacklist)
- [ ] All "Must NOT Have" absent (admin panel, search, comments)
- [ ] All tests pass (`npm run test:run`)
- [ ] Build succeeds (`npm run build`)
- [ ] TypeScript clean (`npx tsc --noEmit`)
- [ ] iframe embed works on deck detail page
- [ ] Blacklist accessible without login
- [ ] Vercel deployment successful
- [ ] Evidence files captured for all QA scenarios

---

## Plan Metadata

| Field | Value |
|-------|-------|
| **Plan Name** | card-game-share-site |
| **Generated** | 2026-03-23 |
| **Stack** | Next.js + Supabase + Vercel |
| **Total Tasks** | 21 + 4 (Final) |
| **Waves** | 3 + Final |
| **Estimated Duration** | ~2-3 days |
