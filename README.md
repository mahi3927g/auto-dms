# InstaDM Automator

Self-hostable Instagram comment-to-DM automation platform built with Next.js, Express, TypeScript, Prisma, and PostgreSQL.

This repository contains:

- `apps/web`: SaaS dashboard, campaign builder, analytics, lead manager.
- `apps/api`: Auth, Meta OAuth, webhooks, automation engine, analytics APIs.
- `packages/shared`: Shared Zod validation schemas and TypeScript types.
- `docs`: Meta setup, deployment, testing, and production notes.

## Honest Instagram API Limits

Instagram automation is not an unrestricted DM system. Meta requires:

- Instagram Professional account connected to a Facebook Page.
- Meta app with approved permissions such as `instagram_basic`, `instagram_manage_comments`, `instagram_manage_messages`, and related Page permissions.
- Webhook callback with verification and signature validation.
- Private replies must be tied to an eligible comment and are subject to Meta timing, review, rate, and anti-spam limits.
- Message windows and feature availability can change by app review status, account type, region, and API version.

The code is designed around official private reply and messaging constraints. Use Meta App Review before production traffic.

## Local Development

1. Install Node.js 22 LTS and pnpm 10.
2. Copy environment files:

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
```

3. Start Postgres locally or use a free Supabase project.
4. Install dependencies:

```bash
pnpm install
```

5. Generate and migrate the database:

```bash
pnpm db:generate
pnpm db:migrate
```

6. Run both apps:

```bash
pnpm dev
```

Web: `http://localhost:3000`
API: `http://localhost:4000`

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Meta Setup](docs/META_SETUP.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Testing](docs/TESTING.md)
- [Scaling](docs/SCALING.md)
