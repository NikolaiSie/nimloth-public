# ADR 0002: Content and API Boundary

## Status

Accepted

## Decision

Store blog and research content as Markdown in the repository and access the private data platform only from server-side code.

## Why

- Repository-managed content keeps publishing transparent and easy to review
- Server-side API access prevents browser credential leakage
- The site renders without private access, so local development needs no credentials

The mock data mode first planned for local development was later dropped. Without API settings, the data routes return 503 and the data views show a "temporarily unavailable" message.

## Tradeoffs

- Non-technical publishing remains Git-based for now
- API integration requires some deployment-time configuration
