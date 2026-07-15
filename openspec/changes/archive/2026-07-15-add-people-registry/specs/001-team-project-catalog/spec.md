## MODIFIED Requirements

### Requirement: Project team stores personId references

The project's `team` array SHALL store `{ personId, role }` objects instead of `{ name, role }`. The `personId` MUST reference a valid person in the people registry. The `role` SHALL be the person's role on this specific project (overriding their default role if different).

#### Scenario: Project created with valid person references
- **WHEN** creating a project with `team: [{ personId: "p-ana", role: "Tech Lead" }]`
- **THEN** the project is saved and the team entry references the existing person

#### Scenario: Project created with invalid personId
- **WHEN** creating a project with a `personId` that does not exist in the people registry
- **THEN** the system returns status 400 with an error message

### Requirement: Project API returns enriched team data

`GET /api/projects` SHALL enrich each team entry with the resolved person's name and avatarColor under a `person` key.

#### Scenario: Project team includes resolved person data
- **WHEN** a client calls `GET /api/projects`
- **THEN** each project's team entries include a `person` object with `name` and `avatarColor`

### Requirement: Project form uses a person selector

The "Add Project" and "Edit Project" forms SHALL provide a person selector (dropdown or autocomplete) populated from the people registry, instead of free-text name inputs. Each selected person SHALL have a role text input pre-filled with their default role.

#### Scenario: Add project form shows person picker
- **WHEN** a user opens the Add Project form
- **THEN** the team section shows a person selector listing all registered people and a role field per selected person

#### Scenario: Edit project form pre-fills with person references
- **WHEN** a user edits a project with existing team assignments
- **THEN** the person picker shows the currently assigned people pre-selected with their roles

### Requirement: Search resolves person references

The search feature SHALL match projects by resolved person name (from the registry), not by raw embedded name. Searching "Ana" SHALL find all projects where Ana Silva is assigned.

#### Scenario: Search by person name
- **WHEN** a user types "Ana" in the search box
- **THEN** all projects where Ana Silva is assigned are displayed in the results

## REMOVED Requirements

### Requirement: Team members are not shared entities

**Reason**: The people registry introduces shared person entities. Team members are now references to a shared registry rather than per-project embedded objects.

**Migration**: Existing `data/projects.json` files with embedded `{name, role}` team entries will be migrated on first run. Unique name+role combinations become person records; project team entries are updated to reference them by personId.
