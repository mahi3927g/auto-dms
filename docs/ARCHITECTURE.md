# Architecture

## System Overview

The platform is split into a web dashboard, API service, database, and async automation worker.

```mermaid
flowchart LR
  U["Creator / SaaS User"] --> W["Next.js Dashboard"]
  W --> A["Express API"]
  A --> P["PostgreSQL via Prisma"]
  M["Meta OAuth + Graph API"] --> A
  IG["Instagram Webhooks"] --> A
  A --> Q["In-process Job Queue"]
  Q --> D["DM Engine"]
  D --> M
```

## Folder Structure

```text
apps/
  api/
    prisma/schema.prisma
    src/
      config/        environment, prisma, logger
      controllers/   HTTP handlers
      middleware/    auth, validation, security
      routes/        route registration
      services/      domain services
      utils/         crypto, csv, async helpers
      workers/       automation queue
  web/
    app/             Next App Router pages
    components/      SaaS UI components
    lib/             API client and utilities
packages/
  shared/src/        Zod schemas and shared types
docs/                setup, deployment, testing, scaling
```

## Database Schema

Core tables:

- `User`: account owner.
- `InstagramAccount`: connected Instagram Professional account and encrypted token data.
- `Campaign`: keyword/post targeting and active state.
- `MessageStep`: delayed DM sequence steps.
- `Lead`: commenter profile and status.
- `Activity`: analytics event stream.
- `Delivery`: DM delivery attempts.
- `BlacklistEntry`: spam/user exclusion.
- `Notification`: dashboard notifications.

See [apps/api/prisma/schema.prisma](../apps/api/prisma/schema.prisma).
