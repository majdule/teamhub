# Tasks: Team Project Catalog

**Input**: Design documents from `specs/001-team-project-catalog/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Not requested — manual browser inspection per constitution.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Source code**: Repository root (flat structure per plan.md)
- **Backend**: `server.js`, `package.json` at root
- **Frontend**: `index.html` at root
- **Data**: `data/projects.json`
- Paths shown below follow the project structure from plan.md

---

## Phase 1: Setup

**Purpose**: Project initialization and basic structure

- [x] T001 Create `package.json` with `express` as the only dependency and `npm start` script pointing to `server.js`
- [x] T002 [P] Create empty `data/` directory with a `.gitkeep` file
- [x] T003 Create minimal `server.js` that starts an Express app listening on port 3000
- [x] T004 Create minimal `index.html` with `<html>`, `<head>`, and `<body>` tags and a `<title>` of "TeamHub"

---

## Phase 2: Foundational

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 In `server.js`, add Express JSON body parser and static file serving from repository root
- [x] T006 In `server.js`, implement a `loadProjects()` function that reads and parses `data/projects.json` (returns empty array if file missing or corrupt)
- [x] T007 In `server.js`, implement a `saveProjects(projects)` function that writes the projects array to `data/projects.json`
- [x] T008 In `server.js`, implement a `seedIfEmpty()` function that creates `data/projects.json` with the 5 seed projects from `data-model.md` when the file does not exist
- [x] T009 In `server.js`, implement `GET /api/projects` endpoint that returns `{ "projects": [...] }`
- [x] T010 In `server.js`, add error handling middleware that catches exceptions and returns `{ "error": "message" }` with status 500

**Checkpoint**: Foundation ready — server starts, serves static files, returns seeded projects from the API.

---

## Phase 3: User Story 1 - Browse and Search Projects (Priority: P1) MVP

**Goal**: Users see a list of all projects on page load and can filter them by typing in a search box. The list updates in real time as they type.

**Independent Test**: Open `http://localhost:3000`, confirm 5 seeded projects appear. Type "Kafka" in the search box — only "Checkout Redesign" should remain. Clear the box — all projects return. Type a nonsense term — "No projects match" message appears.

- [x] T011 [US1] In `index.html`, fetch projects from `GET /api/projects` on page load and store them in a JavaScript array
- [x] T012 [US1] In `index.html`, render the list of projects showing each project's name and status as clickable entries
- [x] T013 [US1] In `index.html`, add a search text input above the project list that filters the displayed projects by name or tech stack (case-insensitive match on each keystroke)
- [x] T014 [US1] In `index.html`, display a "No projects match your search" message when the filtered list is empty
- [x] T015 [US1] In `index.html`, show a "No projects yet — add one!" message when the projects array is empty (no data file)

**Checkpoint**: US1 complete — list renders, search filters in real time, empty states handled.

---

## Phase 4: User Story 2 - View Project Details (Priority: P1)

**Goal**: Users click a project in the list and see its full details — business case, status, tech stack, and team members with roles.

**Independent Test**: Click any project in the list. A detail view opens showing all fields. Click close/back — returns to the project list.

- [x] T016 [P] [US2] In `index.html`, add a detail view panel (hidden by default) that displays all project fields: name, businessCase, status, techStack as a list, team members with name and role
- [x] T017 [US2] In `index.html`, add click handler on project list items that populates the detail view with that project's data and shows it
- [x] T018 [US2] In `index.html`, add a close/back button in the detail view that hides it and returns to the full project list
- [x] T019 [US2] In `index.html`, handle empty fields gracefully — show "(none listed)" for empty techStack, "(no team members)" for empty team, and "(no description)" for empty businessCase

**Checkpoint**: US2 complete — clicking a project shows details, closing returns to list.

---

## Phase 5: User Story 3 - Add a New Project (Priority: P2)

**Goal**: Users click "Add Project", fill out a form with project details, submit, and the new project appears in the list.

**Independent Test**: Click "Add Project". Fill in name and status (required fields). Optionally fill business case, add technologies, add team members. Submit. New project appears in the list. Refresh — it persists.

### Backend

- [x] T020 [US3] In `server.js`, implement `POST /api/projects` endpoint that validates required fields (name, status), generates a UUID `id`, creates the project, saves via `saveProjects()`, and returns the new project with status 201
- [x] T021 [US3] In `server.js`, implement validation: name must be non-empty, status must be one of `idea/active/on hold/done`, return 400 with `{ "error": "..." }` on failure

### Frontend

- [x] T022 [US3] In `index.html`, add an "Add Project" button visible in the list view
- [x] T023 [US3] In `index.html`, create an add-project form with fields: name (text, required), businessCase (textarea, optional), status (select with 4 options, required), techStack (text input for comma-separated tags, optional), team members (dynamic list of name+role pairs, optional)
- [x] T024 [US3] In `index.html`, implement form submission that POSTs to `/api/projects`, validates on the client side before submitting, shows server errors, and on success re-fetches the project list and shows it
- [x] T025 [US3] In `index.html`, implement a Cancel button on the form that returns to the project list without saving

**Checkpoint**: US3 complete — new projects can be added, validated, and persisted.

---

## Phase 6: User Story 4 - Edit an Existing Project (Priority: P2)

**Goal**: Users open a project's details, click "Edit", change fields, save, and the updates are reflected immediately.

**Independent Test**: Open a project's detail view. Click "Edit". The form is pre-filled with the project's current data. Change the status to "done". Save. The list and detail view show the updated status.

### Backend

- [x] T026 [US4] In `server.js`, implement `PUT /api/projects/:id` endpoint that finds the project by ID, replaces it with the request body (same validation as POST), saves, and returns the updated project
- [x] T027 [US4] In `server.js`, return 404 `{ "error": "Project not found" }` when the project ID does not exist

### Frontend

- [x] T028 [US4] In `index.html`, add an "Edit" button in the detail view
- [x] T029 [US4] In `index.html`, create an edit-project form (reuse the same form UI as add) that is pre-filled with the project's current data
- [x] T030 [US4] In `index.html`, implement form submission that PUTs to `/api/projects/:id`, validates client-side, shows server errors, and on success re-fetches the list and shows the updated project's detail view
- [x] T031 [US4] In `index.html`, implement a Cancel button on the edit form that returns to the detail view without saving

**Checkpoint**: US4 complete — projects can be edited, validated, and persisted.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T032 In `index.html`, add CSS styling for a clean, readable layout: list view, detail view, and form should look professional with consistent spacing and typography
- [x] T033 In `index.html`, add visual status badges (colored labels) for the four status values: idea (gray), active (green), on hold (orange), done (blue)
- [x] T034 In `server.js`, add graceful handling for corrupt JSON in `data/projects.json` — log the error and reset to seeded data on next startup
- [x] T035 Run `npm start` and validate all scenarios from `quickstart.md` pass

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Foundational (Phase 2) — no dependency on other stories
- **US2 (Phase 4)**: Depends on Foundational (Phase 2) — independent of US1
- **US3 (Phase 5)**: Depends on Foundational (Phase 2) — independent of US1, US2
- **US4 (Phase 6)**: Depends on Foundational (Phase 2) — independent of US1, US2, US3
- **Polish (Phase 7)**: Depends on all desired user stories being complete

### User Story Dependencies

- **US1 (P1) Browse/Search**: No dependencies on other stories — can be implemented stand-alone after Phase 2
- **US2 (P1) View Details**: No dependencies on other stories — uses the same project data from Phase 2
- **US3 (P2) Add Project**: No dependencies on other stories — adds POST endpoint and form
- **US4 (P2) Edit Project**: No dependencies on other stories — adds PUT endpoint and edit form

### Within Each User Story

- Backend endpoints (if needed) before frontend integration
- Core implementation before edge cases and validation

### Parallel Opportunities

- T001 and T002 can run in parallel (Phase 1)
- T006 and T007 can run in parallel (Phase 2 — different files within server.js)
- T016 detail view HTML/CSS can be done in parallel with any other US1 task
- All user stories (US1-US4) can be implemented in parallel once Phase 2 is done

---

## Parallel Example: Phase 2 Foundational

```bash
# Read/write functions can be written in parallel:
Task: "Implement loadProjects() in server.js"
Task: "Implement saveProjects() in server.js"

# Static serving and seeding can be written in parallel:
Task: "Add JSON body parser and static file serving in server.js"
Task: "Implement seedIfEmpty() in server.js"
```

## Parallel Example: User Stories (after Phase 2)

```bash
# All four stories can be implemented independently:
Task: "US1: Build list view and search in index.html"
Task: "US2: Build detail view panel in index.html"
Task: "US3: Build add form and POST endpoint"
Task: "US4: Build edit form and PUT endpoint"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (Browse + Search)
4. **STOP and VALIDATE**: Open `http://localhost:3000`, confirm seeded list renders and search filters work
5. Ship/demo with browse and search working

### Incremental Delivery

1. Setup + Foundational → Server starts, seeded data loads
2. Add US1 (Browse/Search) → **MVP!** Working project list with search
3. Add US2 (View Details) → Click through to see full project info
4. Add US3 (Add Project) → Full CRUD cycle begins
5. Add US4 (Edit Project) → Complete project management

### Sequential Implementation (Single Developer)

1. Complete Phase 1 (Setup)
2. Complete Phase 2 (Foundational)
3. Phase 3: US1 Browse + Search
4. Phase 4: US2 View Details
5. Phase 5: US3 Add Project
6. Phase 6: US4 Edit Project
7. Phase 7: Polish

---

## Notes

- [P] tasks = different files or independent functions within the same file
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- No automated tests — validate manually per quickstart.md
- Commit after each phase or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
