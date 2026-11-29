# Deployment

## Environments

| Branch | GCP project | Access |
| --- | --- | --- |
| `dev` | `nimloth-public-nonprod` | Private, behind Cloud Run IAP |
| `main` | `nimloth-public-prod` | Public, through Firebase Hosting |

Every push deploys through GitHub Actions to the matching GitHub environment, `nonprod` or `production`. Infrastructure and application changes are tested on non-production and reach production through a merge into `main`.

Non-production doesn't run its own copy of the data platform. It calls the read-only endpoints of the production data API.

## Pipeline

Both workflows follow the same steps, with a separate project and state prefix:

1. Authenticate to Google Cloud through Workload Identity Federation, so no long-lived keys are stored in GitHub.
2. Import known singleton resources into Terraform state, so a rerun can recover from a partially created environment instead of failing with `409 already exists`.
3. Run a targeted bootstrap apply with `deploy_website=false`. This creates the APIs, Artifact Registry and the runtime service account before the image exists, which breaks the circular dependency between the registry and the Cloud Run image reference.
4. Build the container image and push it to Artifact Registry.
5. Run a full apply with `deploy_website=true` and the new image URI.
6. In production, release a new Firebase Hosting version that rewrites all paths to Cloud Run.

The image URI doubles as the Firebase Hosting deployment id. When it changes, Terraform replaces the Hosting version and creates a new release after the Cloud Run update, which clears cached responses at the edge. A digest of the deployment id is part of the Hosting configuration, so Firebase can't deduplicate the new version against the active one.

## Access modes

- **Non-production** enables direct Cloud Run IAP in Terraform and grants the IAP service agent permission to invoke the service. It never grants `allUsers` access.
- **Production** disables IAP and the Cloud Run invoker IAM check. This makes the service public without an `allUsers` binding, which the organization policy rejects. Firebase Hosting supplies the custom domain, the managed certificate and the `www` redirect.

Terraform tests check both modes.

## GitHub configuration

Each GitHub environment holds these variables:

| Variable | Non-production | Production |
| --- | --- | --- |
| `GCP_PROJECT_ID` | `nimloth-public-nonprod` | `nimloth-public-prod` |
| `GCP_REGION` | `us-east4` | `us-east4` |
| `TF_STATE_BUCKET` | Non-production state bucket | Production state bucket |
| `NIMLOTH_DATA_API_BASE_URL` | Data API base URL | Data API base URL |

And these secrets:

- `GCP_WORKLOAD_IDENTITY_PROVIDER`
- `GCP_DEPLOYER_SERVICE_ACCOUNT`
- `NIMLOTH_DATA_API_KEY`

The production deployer service account also needs `roles/firebase.admin`:

```bash
gcloud projects add-iam-policy-binding nimloth-public-prod \
  --member="serviceAccount:<production-deployer-service-account>" \
  --role="roles/firebase.admin"
```

The site runs as `nimloth-public-site@<project-id>.iam.gserviceaccount.com`.

## Custom domain

The first production deployment created Firebase associations for `nimlothcapital.com` and `www.nimlothcapital.com` without waiting for DNS. The workflow prints the records Firebase needs as `firebase_required_dns_updates`. To set the domain up again:

1. Copy the records under each `desired` block in the deployment log.
2. Add them at the domain's DNS provider, removing only website records that conflict with the requested A, AAAA or CNAME records.
3. Keep all Google Workspace MX, SPF, DKIM, DMARC and other TXT records, and don't change the nameservers.
4. Allow up to 24 hours for verification and certificate issuance.

Later applies refresh `firebase_domain_status`. `www.nimlothcapital.com` redirects permanently to `nimlothcapital.com`.

## Running Terraform locally

```bash
cd infra/environments/nonprod
terraform init
terraform plan -var-file=terraform.tfvars
```

Use `infra/environments/prod` only after a change has been validated on non-production.

## Validation

CI checks formatting and validates both environment roots. Native Terraform tests with mocked providers check the Cloud Run access modes and the Firebase-to-Cloud-Run routing, so tests never create cloud resources.
