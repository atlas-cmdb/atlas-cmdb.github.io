---
title: Installation
description: Run Atlas on your own server with Docker Compose.
keywords: install deploy docker compose self-host selfhost server requirements postgres redis oidc first run setup backup upgrade update
---

> [!NOTE]
> Atlas is available soon. This page is for people who already received it, and shows others what to expect. You get the location of the image together with Atlas.

## What you need

- A server with Docker and Docker Compose
- PostgreSQL and Redis; both can run next to Atlas
- An OpenID Connect provider for signing in, such as Keycloak or Microsoft Entra ID
- An address with HTTPS, such as `https://atlas.example.com`

Atlas has no passwords of its own: everyone signs in through your provider.

## 1. Register Atlas with your sign-in provider

Create a confidential client and allow these addresses:

| For | Address |
| --- | --- |
| Sign-in | `https://atlas.example.com/api/v1/authentication/callback` |
| Sign-out | `https://atlas.example.com/api/v1/authentication/logout/callback` |
| Back-channel logout, optional | `https://atlas.example.com/api/v1/authentication/backchannel-logout` |

## 2. Write the settings

Put these in a file called `.env`, with your own values:

```
ORIGIN=https://atlas.example.com
PUBLIC_CANONICAL_URL=https://atlas.example.com

SECRET_DATABASE_URL=postgresql://atlas:<database password>@db:5432/atlas
SECRET_REDIS_URL=redis://redis:6379
SECRET_REDIS_PASSWORD=<redis password>

PUBLIC_OIDC_ISSUER=https://id.example.com/realms/example
PUBLIC_OIDC_CLIENT_ID=atlas
SECRET_OIDC_CLIENT_SECRET=<from your provider>
SECRET_OIDC_COOKIE_SECRET=<at least 32 random characters>

SECRET_FIRST_RUN_TOKEN=<at least 24 random characters>
PUBLIC_FEATURE_FLAG_CALENDAR=true
```

This command makes a good random value:

```
openssl rand -hex 32
```

The [configuration](/docs/configuration/) page has the other settings.

## 3. Start it

```
services:
  web:
    image: <the Atlas image>
    restart: always
    depends_on: [db, redis]
    ports: ['3000:3000']
    volumes: ['res:/app/res']
    env_file: .env
    environment:
      SECRET_ALLOW_GENERATED_KEYS: 'true'
  redis:
    image: redis:8
    restart: always
    command: redis-server --requirepass <redis password>
  db:
    image: postgres:17
    restart: always
    environment:
      POSTGRES_USER: atlas
      POSTGRES_PASSWORD: <database password>
    volumes: ['pg_data:/var/lib/postgresql/data']
volumes:
  res:
  pg_data:
```

Save this as `docker-compose.yml` next to `.env`, then run:

```
docker compose up -d
```

Atlas prepares the database and listens on port 3000. Put a reverse proxy with HTTPS in front of it.

## 4. Finish the setup

1. Sign in. You must be the first and only person who has signed in.
2. Go to `/setup`.
3. Enter a name for your first organisation and the first-run token.
4. Choose **Finish setup**.

You are now Manager of that organisation and instance administrator. The token can't be used again.

## Run extensions

Some [extensions](/docs/extensions/) run in containers of their own. For those you also need the extension runner, which comes with Atlas. Tell Atlas where it is:

```
SECRET_EXTENSION_RUNTIME=docker
SECRET_EXTENSION_RUNNER_URL=http://atlas-runner:8090
SECRET_EXTENSION_RUNNER_TOKEN=<the runner's RUNNER_TOKEN>
SECRET_EXTENSION_GATEWAY_URL=http://atlas-runner:8081/api/v1
SECRET_EXTENSION_EGRESS_URL=http://atlas-runner:8081/egress
```

## Backup

Back up both of these, together:

- the **PostgreSQL database**, which holds your inventory;
- the **`res` volume**, which holds the signing keys and uploaded files.

> [!WARNING]
> The keys in `res` are created once, at the first start. A backup of only the database isn't enough.

## Update

1. Make a backup.
2. Get the new image and start it again:

```
docker compose pull
docker compose up -d
```

Atlas updates the database when it starts.
