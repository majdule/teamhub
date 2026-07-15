## Why

Team members are currently embedded as free-text `{name, role}` objects inside each project. This means the same person is duplicated across projects (e.g., "Bob Chen" appears in two projects), there is no single source of truth for who is on the team, and it's impossible to answer "what is Ana working on?" without scanning every project. A shared people registry eliminates duplication, enables person-centric views, and prepares the data model for future features like per-person dashboards or notifications.

## What Changes

- **BREAKING**: Project `team` array changes from `[{name, role}]` to `[{personId, role}]` — person data lives in a separate people registry
- **New**: `data/people.json` — shared registry of people with id, name, and avatarColor
- **New**: `GET/POST/PUT /api/people` — CRUD endpoints for the people registry
- **New**: Person-centric view in the UI showing a person's details and all projects they're assigned to
- **Modify**: `GET /api/projects` returns enriched team data with resolved person info (name, avatarColor)
- **Modify**: Project add/edit form replaces free-text name+role fields with a person picker (dropdown/autocomplete) and per-assignment role
- **Modify**: Search now resolves person references so it still finds projects by person name
- **Modify**: Seed data creates people first, then references them from projects

## Capabilities

### New Capabilities
- `people-registry`: Shared registry of all team members — each person has a unique id, name, and avatar color. API endpoints for listing, creating, and updating people. Person detail view showing their info and all assigned projects.

### Modified Capabilities
- `001-team-project-catalog`: Team member storage changes from embedded objects to references by personId. Project API returns enriched team data. Project form uses a person selector instead of free-text name input. Search resolves person references.

## Impact

- **server.js**: New load/save functions for people.json, new API routes for people, modified project CRUD to accept personId references, enrichment join on project reads
- **index.html**: New people view (list + detail), modified project form (person picker instead of text inputs), modified detail view (resolves person names from registry), modified search (resolves person references)
- **data/projects.json**: Team entries change format — existing data needs migration
- **data/people.json**: New file created and seeded
- **specs/001-team-project-catalog/**: data-model.md and spec.md need updates to reflect new entity model
