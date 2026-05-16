# Scaling Suggestions

- Replace the in-process queue with BullMQ + Redis.
- Move delivery retries into durable jobs.
- Add organization/team tables for multi-seat SaaS.
- Add per-account rate limits backed by Redis.
- Add webhook replay storage for debugging and idempotency.
- Add S3-compatible export storage for large lead exports.
- Add OpenTelemetry tracing around Meta API calls.
