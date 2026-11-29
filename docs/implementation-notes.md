# Implementation Notes

Smaller decisions that don't warrant a full decision record.

## Decisions

- Content is plain Markdown rather than MDX, which keeps published content free of executable code.
- Styles are plain CSS with no framework, so the visual system stays easy to read and change. See [design-system.md](design-system.md).
- Data views fetch from the site's own server routes at request time, so builds never need access to private services.
- Terraform uses a separate root per environment rather than workspaces, so production and non-production stay explicit.
- Each environment root declares a GCS backend. CI supplies only the bucket and prefix, so state persists between ephemeral runners.
- Provider lock files are committed for each environment root, so local validation and CI use the same provider versions.
- Cloud Run IAP for non-production is managed in Terraform, so deploys never drop browser access configured by hand. It uses the Google beta provider because direct Cloud Run IAP is still a beta field.
- Firebase Hosting is the production edge. It avoids the fixed cost of a global load balancer and the limitations of direct Cloud Run domain mapping. See [ADR 0004](decisions/0004-firebase-production-edge.md).
- DNS stays with its current provider because the domain also carries Google Workspace mail. Terraform outputs the records Firebase needs instead of managing DNS.

## Possible next steps

- Add uptime checks and alerting policies
- Move DNS into Terraform once the existing records are inventoried
- Upgrade to React 19 and ESLint 10
