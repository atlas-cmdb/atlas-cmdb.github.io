---
title: REST API
description: Read and change your inventory from scripts and other systems.
keywords: api rest token key bearer authentication openapi swagger curl integration rate limit scopes errors
---

Every organisation has its own API address:

```
https://atlas.example.com/api/v1/organizations/<organisation id>
```

Your own Atlas serves the complete reference at `/api/v1/docs`, and the OpenAPI document at `/api/v1/openapi.json`.

## Create a token

You need the Manager role.

1. Go to **Settings → API tokens** and choose **Add API token**.
2. Choose **REST API** as the audience.
3. Choose the access: **Read only**, **Read and write**, or **Export**, which is only for [copying to another Atlas](/docs/moving-organisations/).
4. Set when it expires: 1 to 365 days, 90 by default.
5. Copy the token. Atlas shows it only once.

![The API tokens tab with one token](docs-tokens "The **API tokens** tab (1) and **Add API token** (2).")

> [!WARNING]
> Treat a token like a password. If it leaks, choose **Revoke credential**. **Rotate credential** replaces it with a new one that is valid for 90 days.

## Make a request

```
curl "https://atlas.example.com/api/v1/organizations/$ORG/assets?q=router" \
  -H "Authorization: Bearer $ATLAS_TOKEN"
```

A list returns `data` and a `next_cursor`. Pass that as `cursor` to get the next page, with the same filters.

## Filter assets

Send a filter to `/assets/query`. This one finds important assets that depend on something inactive:

```
curl -X POST "https://atlas.example.com/api/v1/organizations/$ORG/assets/query" \
  -H "Authorization: Bearer $ATLAS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "filter": {
      "and": [
        { "column": "criticality", "op": "gte", "value": "HIGH" },
        { "relation": "depends_on",
          "to": { "column": "state", "op": "eq", "value": "INACTIVE" } }
      ]
    },
    "limit": 50
  }'
```

To run a filter you made in the app, use `GET /views/<view id>/assets`. A token can only use views that are visible to the whole organisation.

## Change assets

- `PATCH` changes only the fields you send. Send `null` to clear one.
- Values must have the right type: a number is `42`, not `"42"`, and a date is `2026-12-31`.
- Everything in one request is saved together, or not at all.
- Changes appear in the asset's history with the name of the token.

## Look up the past and the impact

- `GET /assets/<id>/history?at=2026-11-01T09:00:00Z` returns the asset as it was then.
- `GET /assets/<id>/impact` returns what would be affected if it went down.

## Errors and limits

Errors are JSON with a `code` you can check for.

| Status | Meaning |
| --- | --- |
| `401` | The token is missing, wrong or expired |
| `403` | The token doesn't have the access this needs |
| `409` | It conflicts with the current data, or a [change freeze](/docs/calendar/#change-freezes) is active |
| `422` | A value isn't valid; `errors` says which |
| `429` | Too many requests; wait as long as `Retry-After` says |

By default you can make 120 read and 30 write requests a minute.
