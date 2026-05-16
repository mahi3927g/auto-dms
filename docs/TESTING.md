# Testing

## Local API Checks

```bash
pnpm --filter @instadm/api typecheck
pnpm --filter @instadm/api lint
```

## Local Web Checks

```bash
pnpm --filter @instadm/web typecheck
pnpm --filter @instadm/web lint
```

## Webhook Testing

Use a tunnel such as Cloudflare Tunnel or ngrok and configure the public URL in Meta.

Webhook verification:

```text
GET /api/webhooks/meta?hub.mode=subscribe&hub.verify_token=...&hub.challenge=...
```

Signed event delivery must include `x-hub-signature-256`.

## Manual Flow

1. Register a user.
2. Connect Instagram through Meta OAuth.
3. Create an active campaign with keywords.
4. Trigger a test webhook comment payload.
5. Verify lead, activity, and delivery records in the dashboard.
