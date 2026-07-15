# Data Model: Team Project Catalog

**Phase**: 1 — Design & Contracts
**Date**: 2026-07-15

## Entities

### Project

A unit of work the team is tracking.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string (UUID) | yes | Unique identifier, generated on creation |
| `name` | string | yes | Project display name |
| `businessCase` | string | no | Free-text description of why the project exists and who it's for |
| `status` | enum | yes | One of: `idea`, `active`, `on hold`, `done` |
| `techStack` | array of strings | no | List of technologies used (e.g., `["Kafka", "React"]`) |
| `team` | array of TeamMember | no | People assigned to the project with their roles |

**Validation rules**:
- `name` must be non-empty (whitespace-only is invalid)
- `status` must be one of the four allowed values
- `techStack` items must be non-empty strings (whitespace-only is invalid)
- Each `team` entry must have a non-empty `name` and `role`

**State transitions** (status):
```
idea → active → on hold → active
  ↓        ↓
  └─────→ done
```
No restrictions on transitions — any status can change to any other.

### TeamMember

A person assigned to a project.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | yes | Person's name |
| `role` | string | yes | Their role on the project (e.g., "Developer", "PM", "Designer") |

**Validation rules**:
- `name` must be non-empty
- `role` must be non-empty

## JSON Schema (data/projects.json)

```json
{
  "projects": [
    {
      "id": "a1b2c3d4-...",
      "name": "Platform Migration",
      "businessCase": "Move legacy monolith to microservices to reduce deploy times.",
      "status": "active",
      "techStack": ["Kubernetes", "Docker", "PostgreSQL"],
      "team": [
        { "name": "Ana Silva", "role": "Tech Lead" },
        { "name": "Bob Chen", "role": "Developer" }
      ]
    }
  ]
}
```

## Seeded Data

On first run (when `data/projects.json` does not exist), the server creates the file with 5 example projects:

1. **Customer Analytics Platform** — `active` — `[Python, Spark, Airflow, Tableau]` — Team: Ana Silva (Data Engineer), Priya Kumar (Analyst), Tom Watson (PM)
2. **Checkout Redesign** — `active` — `[React, Node.js, Redis, Kafka]` — Team: Bob Chen (Developer), Diana Park (Designer), Carlos Gomez (Developer)
3. **Legacy Mainframe Decommission** — `on hold` — `[COBOL, DB2, JCL]` — Team: Sarah O'Connor (Architect), Ed Williams (Developer)
4. **Internal DevOps Portal** — `idea` — `[Go, React, PostgreSQL, Terraform]` — Team: Bob Chen (Developer), Priya Kumar (PM)
5. **SSO Migration** — `done` — `[OAuth2, SAML, Azure AD, Node.js]` — Team: Ana Silva (Tech Lead), Carlos Gomez (Developer)
