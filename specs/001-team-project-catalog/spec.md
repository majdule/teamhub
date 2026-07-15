# Feature Specification: Team Project Catalog

**Feature Branch**: `001-team-project-catalog`

**Created**: 2026-07-15

**Status**: Draft

**Input**: User description: "Build \"TeamHub\", a lightweight internal catalog of the projects our team is working on. Each project entry has a name, a short business case (why it exists and who it's for), a status (idea, active, on hold, done), the tech stack as a list of technologies, and the team members assigned to it with their roles. Users can browse all projects in a list view, open a project to see its full details, and add or edit projects through a simple form. A search box filters projects by name or technology, so anyone can quickly answer \"who is using Kafka?\" or \"what is Ana working on?\" This is a single-user internal tool with no authentication, no user accounts, and no external integrations. All data is stored locally in a single JSON file so the app works offline and requires no database setup. Seed the app with 4-5 realistic example projects on first run so the list view is never empty."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse and Search Projects (Priority: P1)

A user opens the TeamHub page and sees a list of all projects. They can scroll through the list to get a quick overview of what the team is working on. When they want to find something specific — like which projects use a particular technology — they type a keyword into the search box and the list filters immediately.

**Why this priority**: Browsing and searching is the primary way users interact with the catalog. Without this, the app serves no purpose. It delivers the core value of answering "what is happening?" and "who is doing what?".

**Independent Test**: Can be fully tested by opening the HTML file, confirming the list of seeded projects appears, and typing search terms to see the list filter in real time.

**Acceptance Scenarios**:

1. **Given** the app is loaded with seeded projects, **When** a user views the home page, **Then** all projects are displayed as a list showing at least the project name and status.
2. **Given** the project list is displayed, **When** a user types "Kafka" into the search box, **Then** only projects whose name or tech stack includes "Kafka" are shown.
3. **Given** search results are displayed, **When** the user clears the search box, **Then** the full project list is restored.
4. **Given** no project matches the search term, **When** the user searches, **Then** a "no results" message is shown instead of an empty list.

---

### User Story 2 - View Project Details (Priority: P1)

A user sees a project name in the list and wants to learn more. They click or tap the project entry and are shown a full detail view with the business case, status, tech stack, and team members with their roles.

**Why this priority**: Without details, the list is superficial. Users need to understand "why does this project exist?" and "who is involved?" to get value from the catalog.

**Independent Test**: Can be tested by clicking a project in the list and verifying all detail fields are displayed correctly.

**Acceptance Scenarios**:

1. **Given** a project list is displayed, **When** the user clicks on a project, **Then** a detail view opens showing the project name, business case, status, tech stack, and team members with roles.
2. **Given** the detail view is open, **When** the user closes it, **Then** they are returned to the project list.

---

### User Story 3 - Add a New Project (Priority: P2)

A team member starts a new project and wants it reflected in the catalog. They click an "Add Project" button, fill out a simple form with the project's details, and submit it. The new project appears in the list immediately.

**Why this priority**: Adding projects is how the catalog stays current. This is the primary data entry path and is essential for the tool to remain useful over time.

**Independent Test**: Can be tested by filling out the add form with new project details, submitting, and confirming the new project appears in the list and in the JSON data file.

**Acceptance Scenarios**:

1. **Given** the user is on the project list, **When** they click "Add Project", **Then** a form is displayed with fields for name, business case, status, tech stack, and team members.
2. **Given** the add form is displayed, **When** the user submits with all required fields filled, **Then** the new project is saved and appears in the project list.
3. **Given** the add form is displayed, **When** the user submits with a missing required field, **Then** an error message is shown indicating which field is required.
4. **Given** the add form is displayed, **When** the user clicks cancel, **Then** the form is dismissed and the user returns to the project list.

---

### User Story 4 - Edit an Existing Project (Priority: P2)

A project's status changes from "active" to "done" or a new team member joins. The user opens the project details, clicks "Edit", updates the relevant fields, and saves. The changes are reflected immediately in the list and detail views.

**Why this priority**: Projects evolve — statuses change, people join, technologies are added. Editing keeps the catalog accurate without needing to delete and recreate entries.

**Independent Test**: Can be tested by editing an existing project, changing multiple fields, saving, and confirming the updated values appear in both the list and detail views.

**Acceptance Scenarios**:

1. **Given** a project detail view is displayed, **When** the user clicks "Edit", **Then** the form is pre-filled with the project's current data.
2. **Given** the edit form is pre-filled, **When** the user changes fields and submits, **Then** the project is updated and the changes are visible in the list and detail views.
3. **Given** the edit form is displayed, **When** the user cancels, **Then** no changes are saved and the detail view is shown.
4. **Given** a project with a given name exists, **When** the user edits it to have a blank name, **Then** an error message is shown and the project is not updated.

---

### Edge Cases

- What happens when the JSON data file is corrupt or unreadable? The app should show a clear error message and offer to reset to seeded data.
- What happens when the user reloads the page after adding or editing? All changes should persist because the data is saved to the JSON file.
- What happens when a project has an empty tech stack or no team members? These fields should be optional and the project should display gracefully with "None listed" or similar.
- What happens when the user tries to add a project with the same name as an existing one? This should be allowed (two different teams might have projects with the same name).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a list of all projects on initial load, with each entry showing at least the project name and status.
- **FR-002**: Users MUST be able to click a project in the list to view its full details including name, business case, status, tech stack, and team members with roles.
- **FR-003**: Users MUST be able to search projects by name or technology keyword, with results updating in real time as they type.
- **FR-004**: System MUST provide an "Add Project" form with fields for name (required), business case (optional), status (required, one of: idea, active, on hold, done), tech stack (optional, list), and team members (optional, each with name and role).
- **FR-005**: Users MUST be able to edit any existing project through a pre-filled form.
- **FR-006**: System MUST persist all project data to a single JSON file that loads on page refresh.
- **FR-007**: System MUST seed the data file with 4-5 realistic example projects on first run if no data file exists.
- **FR-008**: Users MUST be able to close or return from the detail view to the project list.
- **FR-009**: System MUST validate that required fields (name, status) are filled before saving a project.
- **FR-010**: System MUST display appropriate messages for empty states: empty search results, empty tech stack, no team members.

### Key Entities

- **Project**: A piece of work the team is doing. Has a name, business case (free text), status (idea/active/on hold/done), tech stack (list of technology names), and a list of team members.
- **Team Member**: A person assigned to a project. Has a name and a role (e.g., "Developer", "PM", "Designer"). Each team member belongs to exactly one project entry (team members are not shared entities — they are recorded per project).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time user can browse all projects within 3 seconds of opening the HTML file.
- **SC-002**: A user can answer "which projects use technology X?" in under 5 seconds by typing a search term.
- **SC-003**: A user can add a new project with all fields in under 2 minutes on their first attempt.
- **SC-004**: All project data survives a page refresh — no data loss occurs when the browser is reloaded.
- **SC-005**: The detail view displays all project fields correctly for any project the user clicks.
- **SC-006**: The search correctly filters by both project name and technology, with zero false negatives for exact matches.

## Assumptions

- The app will be a single HTML file (or small set of HTML/CSS/JS files) opened directly in a browser via `file://` protocol — no server required.
- Data is stored in localStorage or a companion JSON file loaded via JavaScript. Given the browser-demonstrable constraint, localStorage is the assumed mechanism for persistence.
- The user is a single person on one machine — no concurrent access or sync concerns.
- The user's browser supports ES modules and modern JavaScript features available in Chrome, Firefox, and Safari as of 2026.
- Tech stack entries are free-form text labels (e.g., "Kafka", "React", "PostgreSQL") — no taxonomy or pre-defined list.
- Team member roles are free-form text — no pre-defined role types.
- 4-5 seeded projects will cover a realistic range: different statuses, different tech stacks, multiple team members per project.
