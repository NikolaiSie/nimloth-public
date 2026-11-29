# nimloth-public

The public website for Nimloth Capital, live at [nimlothcapital.com](https://nimlothcapital.com). It publishes a blog and long-form research, and shows market data views backed by a private data platform. The repository holds the application and the Terraform that runs it on Google Cloud.

## Highlights

- `Next.js` (App Router) and TypeScript, server-rendered and deployed as a container to `Cloud Run`
- Blog and research written as Markdown in the repository, with math rendered by KaTeX
- Interactive momentum research views: a forward-return matrix, a heatmap and a cumulative spread chart
- A strict server-side boundary: the browser only talks to this site's own `/api` routes, which call the private data API with a key that never leaves the server
- All infrastructure in Terraform, with separate non-production and production environments
- `Firebase Hosting` as the production edge for the custom domain and managed TLS, which avoids the fixed cost of a global load balancer
- CI with linting, type checking, Vitest unit tests and Terraform validation and tests

The design is described in [docs/architecture.md](docs/architecture.md), the deployment pipeline in [docs/deployment.md](docs/deployment.md) and the main decisions in [docs/decisions/](docs/decisions/).

## Running locally

Requires Node 24 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The pages render without access to the data platform. Until `NIMLOTH_DATA_API_BASE_URL` and `NIMLOTH_DATA_API_KEY` are set, the data views show a "temporarily unavailable" message and the routes under `app/api/` return 503.

## Quality checks

```bash
npm run check    # lint, typecheck and unit tests
npm run build
```

## Repository layout

```text
app/          Routes, including the server-side API routes under app/api/
components/   Shared UI
content/      Markdown for the blog and research sections
lib/          Content loading, the data API client and the momentum chart logic
infra/        Terraform modules and the nonprod and prod environment roots
docs/         Architecture, deployment, design system and decision records
tests/        Vitest unit tests
```

## Branches and environments

| Branch | Deploys to | Access |
| --- | --- | --- |
| `dev` | `nimloth-public-nonprod` | Private, behind Cloud Run IAP |
| `main` | `nimloth-public-prod` | Public, at nimlothcapital.com |

Every push to either branch deploys through GitHub Actions. Changes go to `dev` first and reach production by merging into `main`.
