## Context

TeamHub uses a single `data/projects.json` file where team members are embedded as `{name, role}` objects inside each project. This works for simple browsing but creates data duplication (same person repeated across projects) and makes it impossible to answer "what is Ana working on?" without iterating all projects. The app is a single-file Express server (`server.js`) with a vanilla JS frontend (`index.html`).

## Goals / Non-Goals

**Goals:**
- Create a shared people registry as a separate data file with CRUD API
- Change project team storage from embedded objects to personId references
- Backend enriches project data with resolved person info on read
- Add a person-centric UI view (list all people, click to see their projects)
- Update the project form to use a person selector instead of free-text name
- Migrate existing seed data to the new format
- Search continues to find projects by person name

**Non-Goals:**
- No DELETE endpoint for people (avoids orphan handling complexity for now)
- No authentication or access control
- No real-time sync or WebSocket updates
- No drag-and-drop or rich person management UI
- Avatar colors are stored, not generated deterministically

## Decisions

### 1. Separate data file for people

`data/people.json` is a new file alongside the existing `data/projects.json`. Both are read/written independently.

Rationale over alternatives:
- **Single file with both collections**: Would require changing the existing load/save functions and schema. Separate file means existing projects.json stays focused and people.json is purely additive.
- **In-memory only**: Data would be lost on restart. File persistence matches the existing pattern.
- **SQLite**: Overkill for ~8 person records. Adds a dependency.

### 2. Role is per-assignment, not per-person

The `team` entry in a project stores both `personId` and `role`. The person record has a default `role` but the assignment can override it.

Rationale: The existing seed data shows Ana Silva as "Data Engineer" on one project and "Tech Lead" on another. Role is a property of the project-person relationship, not a fixed attribute.

### 3. Backend enrichment on read

`GET /api/projects` resolves person references and returns enriched team data:
```json
{
  "team": [
    { "personId": "p-ana", "role": "Data Engineer",
      "person": { "name": "Ana Silva", "avatarColor": "#e34c26" } }
  ]
}
```

Rationale over alternatives:
- **Frontend-only join**: Would require the frontend to manage cross-referencing two data sets. More complex client code.
- **Separate endpoint per person**: Chatty — N+1 requests for N team members.
Backend enrichment keeps frontend changes minimal for the detail/list views.

### 4. Person picker in the project form

The add/edit project form replaces free-text name+role inputs with:
- A dropdown/autocomplete that lists all registered people (showing name + avatar color dot)
- A role text input next to each selected person (pre-filled with their default role, editable)

Rationale: Prevents creating orphan references and ensures name consistency. The free-text approach was the root cause of the duplication problem.

### 5. Avatar color is stored on the person record

Each person has an `avatarColor` field (hex color string). The seed data assigns distinct colors from a curated palette.

Rationale over deterministic hash:
- Deterministic: Colors might clash or produce unreadable values.
- Stored lets users pick their own color later.

### 6. No DELETE endpoint for people

People cannot be deleted through the API. If a person leaves the team... well, that's an open question. The initial implementation focuses on the positive case (adding people, assigning them to projects).

## Risks / Trade-offs

- **[Data migration]**: Existing `data/projects.json` files have `{name, role}` team entries. A migration function must convert these to `{personId, role}` references, creating people records for unique name+role combinations. If the migration is buggy, existing data could be lost.
- **[Orphaned references]**: If a person is deleted (once DELETE is added), projects referencing that personId would display broken data. Mitigation: No DELETE endpoint in this change.
- **[Form complexity]**: The person picker replaces simple text inputs with a more complex UI. If there are many people, a plain dropdown becomes unwieldy. Mitigation: Start with a searchable select (datalist or typeahead).
- **[Dual data sync]**: Two JSON files mean two sources of truth that can drift (a project references a personId that no longer exists). Mitigation: Validate personIds on project write; enrichment on read naturally handles missing references (show "Unknown").
