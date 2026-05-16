# Meta Developer Setup

## Required Meta Configuration

1. Create a Meta app at the Meta for Developers portal.
2. Add Instagram Graph API and Webhooks products.
3. Connect a Facebook Page to an Instagram Professional account.
4. Configure OAuth redirect URI:

```text
https://YOUR_API_DOMAIN/api/meta/callback
```

5. Configure webhook callback:

```text
https://YOUR_API_DOMAIN/api/webhooks/meta
```

6. Set the verify token to the same value as `META_WEBHOOK_VERIFY_TOKEN`.
7. Subscribe to Instagram comment and mention events supported by your app/API version.
8. Request App Review permissions needed for production, commonly including:

- `instagram_basic`
- `instagram_manage_comments`
- `instagram_manage_messages`
- `pages_show_list`
- `pages_read_engagement`
- `pages_manage_metadata`

## Webhook Security

Meta sends `x-hub-signature-256`. The API computes HMAC-SHA256 over the raw request body with `META_APP_SECRET` and rejects mismatches.

## API Limitations To Expect

- Private replies must be tied to eligible comments.
- Meta can restrict private replies to a limited time window after the comment.
- Some messaging features require App Review and may not work in development mode for users outside app roles.
- You cannot spam arbitrary users. The platform stores cooldowns, delivery attempts, blacklist entries, and failure reasons for compliance.
