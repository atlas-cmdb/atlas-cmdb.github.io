---
title: Configuration
description: The environment variables of the Atlas server, by topic.
keywords: environment variables env settings smtp mail email push vapid minio s3 storage limits siem log proxy feature flag
---

Atlas reads its settings from environment variables when it starts. Restart it after a change.

## Required

| Variable | What it is |
| --- | --- |
| `ORIGIN` | The public address of Atlas |
| `SECRET_DATABASE_URL` | The PostgreSQL connection |
| `SECRET_REDIS_URL`, `SECRET_REDIS_PASSWORD` | The Redis connection |
| `PUBLIC_OIDC_ISSUER`, `PUBLIC_OIDC_CLIENT_ID` | Your sign-in provider and client |
| `SECRET_OIDC_CLIENT_SECRET` | The client's secret |
| `SECRET_OIDC_COOKIE_SECRET` | At least 32 random characters, to protect sessions |

## Sign-in and administrators

| Variable | Default | What it does |
| --- | --- | --- |
| `SECRET_FIRST_RUN_TOKEN` | | The token for the first setup, at least 24 characters |
| `SECRET_INSTANCE_SETTINGS_INSTANCE_GROUP_ADMIN` | | The provider group whose members are instance administrators |
| `SECRET_OIDC_SESSION_MAX_AGE_SECONDS` | `28800` | How long a session lasts: 8 hours |

## Features

| Variable | What it does |
| --- | --- |
| `PUBLIC_FEATURE_FLAG_CALENDAR` | `true` shows the calendar, `false` turns it off. Always set one of the two: without it the pages are hidden while the API stays on |

## E-mail and push

| Variable | What it is |
| --- | --- |
| `SECRET_NOTIFICATION_SMTP_URL` | The mail server, as `smtps://…` or `smtp://…` |
| `SECRET_NOTIFICATION_SMTP_FROM` | The sender's address |
| `PUBLIC_CANONICAL_URL` | The public address, used in links. Falls back to `ORIGIN` |
| `SECRET_NOTIFICATION_PUSH_PUBLIC_KEY`, `SECRET_NOTIFICATION_PUSH_PRIVATE_KEY` | VAPID keys for browser push |
| `SECRET_NOTIFICATION_PUSH_CONTACT` | A `mailto:` or HTTPS address that push services can contact |

Notification e-mails contain a link and no asset data. Scheduled exports use the same mail server and do attach data.

## Files

Files are stored in `/app/res/buckets` by default. To use MinIO or another S3-compatible store:

| Variable | Default |
| --- | --- |
| `SECRET_FILE_SERVICE_BACKEND_TYPE` | `local`; set it to `minio` |
| `SECRET_FILE_BUCKET_NAME` | `atlas` |
| `SECRET_FILE_SERVICE_MINIO_ENDPOINT` | |
| `SECRET_FILE_SERVICE_MINIO_ENDPOINT_PORT` | `9000` |
| `SECRET_FILE_SERVICE_MINIO_USE_SSL` | `true` |
| `SECRET_FILE_SERVICE_MINIO_ACCESS_KEY`, `SECRET_FILE_SERVICE_MINIO_SECRET_KEY` | |

## Extensions

The settings for the runner are under [installation](/docs/installation/#run-extensions).

| Variable | What it does |
| --- | --- |
| `SECRET_EXTENSION_PRIVATE_REGISTRY_TOKEN` | Gives access to paid extensions |
| `SECRET_EXTENSION_OFFICIAL_REGISTRY` | `false` switches the official registry off; an address uses a mirror |
| `SECRET_EXTENSION_REGISTRIES_LOCKED` | `true` stops administrators from adding registries in the app |

## Limits

| Variable | Default |
| --- | --- |
| `SECRET_API_READ_RATE_LIMIT` | `120` a minute |
| `SECRET_API_MUTATION_RATE_LIMIT` | `30` a minute |
| `SECRET_API_MAX_UPLOAD_BYTES` | 25 MB |
| `SECRET_IMPORT_MAX_FILE_BYTES` | 100 MB per file, when copying from another Atlas |
| `SECRET_IMPORT_ALLOW_PRIVATE_HOSTS` | `false`; `true` allows copying from an Atlas on a private address |

## Behind a proxy

Set `SECRET_TRUST_PROXY_HEADERS=true` if a reverse proxy passes on the visitor's address, and `SECRET_TRUST_PROXY_HOPS` to the number of proxies. Leave it off when Atlas is reachable directly, because visitors could then fake their address.

## Logs

`LOG_LEVEL` sets how much is logged. To send events to a SIEM, set `SECRET_SIEM_ENDPOINT`, and if needed `SECRET_SIEM_API_KEY` and `SECRET_SIEM_FORMAT` (`cef`, `json` or `syslog`).
