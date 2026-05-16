# Deployment

## Free-Tier Friendly Option

- Frontend: Vercel.
- Backend: Railway or Render free tier.
- Database: Supabase Postgres free project.

## API Deployment

Set environment variables from [apps/api/.env.example](../apps/api/.env.example).

Build command:

```bash
pnpm install --frozen-lockfile
pnpm --filter @instadm/api build
```

Start command:

```bash
pnpm --filter @instadm/api start
```

Run migrations:

```bash
pnpm --filter @instadm/api prisma:migrate:deploy
```

## Web Deployment

Set `NEXT_PUBLIC_API_URL` to your API domain.

Build command:

```bash
pnpm install --frozen-lockfile
pnpm --filter @instadm/web build
```

## Production Checklist

- Use HTTPS only.
- Use a 32-byte `TOKEN_ENCRYPTION_KEY`.
- Rotate JWT and encryption secrets before launch.
- Enable Meta App Review permissions.
- Configure webhook subscription and verify challenge.
- Add a managed queue if traffic grows beyond free-tier limits.
