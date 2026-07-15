## ADDED Requirements

### Requirement: People are stored in a shared registry

The system SHALL maintain a shared people registry stored in `data/people.json`. Each person record SHALL have a unique id, a display name, and an avatar color.

#### Scenario: Person registry is seeded on first run
- **WHEN** the server starts and `data/people.json` does not exist
- **THEN** the system creates the file with 8 people matching the unique people referenced by seeded projects

#### Scenario: Person registry persists across restarts
- **WHEN** the server restarts
- **THEN** existing `data/people.json` data is preserved

### Requirement: People have id, name, and avatarColor

Each person record MUST contain `id` (UUID string), `name` (non-empty string), and `avatarColor` (hex color string). The `avatarColor` is a free-form hex value.

#### Scenario: Person record has required fields
- **WHEN** a person record is created
- **THEN** it contains `id`, `name`, and `avatarColor` fields, all non-empty

#### Scenario: Person name is validated
- **WHEN** creating or updating a person with an empty name
- **THEN** the system returns a 400 error

### Requirement: API lists all people

`GET /api/people` SHALL return all people as `{ "people": [...] }`.

#### Scenario: List people
- **WHEN** a client calls `GET /api/people`
- **THEN** the response contains a `people` array with all registered persons

### Requirement: API creates a person

`POST /api/people` SHALL validate required fields, generate an id, save, and return the new person with status 201.

#### Scenario: Create person successfully
- **WHEN** a client sends a valid `POST /api/people` with `name` and `avatarColor`
- **THEN** the system returns status 201 with the created person object

#### Scenario: Create person with missing name
- **WHEN** a client sends `POST /api/people` without a name
- **THEN** the system returns status 400 with an error message

### Requirement: API updates a person

`PUT /api/people/:id` SHALL find the person by id, update their fields, save, and return the updated person. Return 404 if id not found.

#### Scenario: Update person successfully
- **WHEN** a client sends a valid `PUT /api/people/:id`
- **THEN** the system updates and returns the person with the modified fields

#### Scenario: Update nonexistent person
- **WHEN** a client sends `PUT /api/people/:id` with an unknown id
- **THEN** the system returns status 404

### Requirement: Person detail view shows person and their projects

The UI SHALL provide a "People" view accessible from the main navigation. Clicking a person SHALL show their name, avatar color, role, and a list of all projects they are assigned to with their role on each project.

#### Scenario: View person details
- **WHEN** a user clicks a person in the people list
- **THEN** a detail view shows the person's name, avatar color (as a colored dot), and a table of projects they're assigned to with their role on each

#### Scenario: Person not assigned to any projects
- **WHEN** viewing a person with no project assignments
- **THEN** the project list section shows "(no projects assigned)"
