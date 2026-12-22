---
title: Kubernetes
description: Run Atlas on a cluster with the Helm chart.
keywords: k8s helm chart ingress replicas scale minio s3 network policy secrets
---

The Helm chart comes with Atlas. It deploys Atlas itself, the extension runner, and a separate namespace for extensions. PostgreSQL and Redis are yours to provide.

## Production

Create a Secret named `atlas-app` with at least:

- `SECRET_DATABASE_URL`
- `SECRET_REDIS_URL` and `SECRET_REDIS_PASSWORD`
- `SECRET_OIDC_CLIENT_SECRET` and `SECRET_OIDC_COOKIE_SECRET`
- `SECRET_FIRST_RUN_TOKEN`, for the [first setup](/docs/installation/#4-finish-the-setup)

Then write `values.yaml`:

```
url: https://atlas.example.com
oidc:
  issuer: https://id.example.com/realms/example
  clientId: atlas
secrets:
  existingSecret: atlas-app
files:
  backend: minio
  minio: { endpoint: s3.example.com, port: 443, useSSL: true }
replicaCount: 2
ingress:
  enabled: true
  className: nginx
  stickySessions: true
  tls: [{ hosts: [atlas.example.com], secretName: atlas-tls }]
```

With MinIO storage, add `SECRET_FILE_SERVICE_MINIO_ACCESS_KEY` and `SECRET_FILE_SERVICE_MINIO_SECRET_KEY` to the Secret. Install it from the folder that has the chart:

```
helm upgrade --install atlas deploy/helm/atlas -n atlas --create-namespace -f values.yaml
```

Run the same command to update. Database changes are applied before the new version starts.

## Good to know

- **More than one replica** needs `files.backend: minio` and `ingress.stickySessions: true`.
- **Signing keys** are generated once and kept in a Secret. Back it up.
- **Extensions are isolated with network policies.** Those only work if your cluster's network plugin enforces them, as Calico and Cilium do.
- **Extensions can't reach private addresses.** Use an [agent](/docs/agents/) for systems in your own network.

## Try it out

For a test you can let the chart run its own PostgreSQL and Redis, with `devDependencies.postgresql.enabled=true` and `devDependencies.redis.enabled=true`. Don't use those for real data.

## Health checks

| Address | Answers |
| --- | --- |
| `/healthz` | Atlas is running |
| `/healthz?ready` | Atlas is ready to take requests |
