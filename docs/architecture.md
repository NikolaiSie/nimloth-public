# Architecture

## Goals

- Keep the repository clear enough to read end to end
- Make the site runnable locally without access to private infrastructure
- Keep a hard boundary between the browser and the private data platform
- Describe every cloud resource in Terraform

## Application

The site is a server-rendered `Next.js` application deployed as a container. Blog posts and research live in the repository as Markdown, so every change to published content goes through review. Data views call this site's own server routes, which call the private data API. The browser never talks to the data platform directly.

```text
Browser
  -> Firebase Hosting (custom domain, managed TLS, CDN)
    -> Next.js application on Cloud Run
      -> Server routes under /api
           /api/market-snapshot
           /api/research/momentum
           /api/research/momentum/cumulative
        -> Private data API (X-API-Key header)
```

## Security model

- The data API key is read only by server code and sent in the `X-API-Key` header. It never reaches the browser.
- Without the API settings the site still renders. The data routes return 503 with a "temporarily unavailable" message.
- The website runs as its own service account with minimal permissions.
- Non-production reads the production data API's read-only endpoints rather than running its own copy of the data platform.
- Production sets a canonical origin, so the generated Firebase and Cloud Run hostnames redirect permanently to the public domain.

## Infrastructure

The Terraform code is split into small modules and one root per environment.

| Path | Purpose |
| --- | --- |
| `infra/modules/project_services` | Enables the required Google APIs |
| `infra/modules/artifact_registry` | Docker repository for the site image |
| `infra/modules/service_account` | Runtime identity and its roles |
| `infra/modules/cloud_run_service` | The Cloud Run service and its access mode |
| `infra/modules/firebase_hosting` | Routes the production domains to Cloud Run |
| `infra/environments/nonprod` | Root for `nimloth-public-nonprod` |
| `infra/environments/prod` | Root for `nimloth-public-prod` |

## Principles

- Prefer clear files over clever abstractions
- Keep infrastructure modules narrow and composable
- Keep the local development path simple
- Record significant decisions in `docs/decisions/`
