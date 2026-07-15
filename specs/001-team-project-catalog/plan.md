# Implementation Plan: Team Project Catalog

**Branch**: `001-team-project-catalog` | **Date**: 2026-07-15 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-team-project-catalog/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command; its definition describes the execution workflow.

## Summary

A single-user internal project catalog that stores team projects in a JSON file, served via a Node.js/Express API. The frontend is a single `index.html` with vanilla JavaScript and CSS. Users browse, search, view, add, and edit projects through a browser UI. The Express server exposes a RESTful JSON API (`GET/POST/PUT /api/projects`) that reads and writes `data/projects.json`.

## Technical Context

**Language/Version**: JavaScript (Node.js 18+ for backend, ES modules for frontend)

**Primary Dependencies**: express (npm) — zero other runtime dependencies

**Storage**: `data/projects.json` file on the server filesystem, read/written synchronously on each API call

**Testing**: Manual browser inspection (per constitution). Automated tests may be added later.

**Target Platform**: Desktop browser (Chrome, Firefox, Safari 2026); served via localhost:3000

**Project Type**: Web application (SPA frontend + REST API backend)

**Performance Goals**: N/A — single-user internal tool, sub-second API response on localhost

**Constraints**: No bundler, no build step, no database, no auth, no external network calls

**Scale/Scope**: Single user, single team, ~5-50 projects

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Principle I — Simplicity First
**PASS** ✅ — Vanilla JS, no frontend frameworks, no build step, single npm dependency (express).

### Principle II — Local-First, Offline-Capable
**VIOLATION** ❌ — The constitution mandates "Server: None. Zero server-side code. All logic runs in the browser." and "Everything MUST run locally offline with zero configuration." This plan requires Node.js, `npm install`, `npm start`, and a running server process.

Justification: The user explicitly chose this architecture. See Complexity Tracking for detailed rationale.

### Principle III — Readable Code
**PASS** ✅ — Short functions, descriptive names, flat structure. Single-file backend and frontend.

### Principle IV — Browser-Demonstrable
**VIOLATION** ❌ — A running server (`npm start`) is required before the app can be demonstrated in the browser. Does not work from `file://`.

Justification: Same as Principle II. See Complexity Tracking.

> **Gate verdict**: Violations documented and justified. Proceeding to Phase 0 with user awareness.

### Post-Design Re-check

Same violations persist (server requirement inherent to chosen architecture). No new violations introduced by the design. Complexity Tracking justification remains valid.

## Project Structure

### Documentation (this feature)

```text
specs/001-team-project-catalog/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
.
├── index.html               # SPA frontend (vanilla JS + CSS)
├── server.js                # Express API server
├── data/
│   └── projects.json        # Persistent project storage
├── package.json             # npm config (dependency: express only)
└── specs/001-team-project-catalog/
    └── ...                  # Spec, plan, design artifacts
```

**Structure Decision**: Chosen Option 2 (Web application) with backend (Express) and frontend (SPA in `index.html`) in the root for flat structure. Data file stored in `data/` subdirectory.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Node.js server (Principle II, IV) | User explicitly requested Node.js/Express architecture with JSON API and persistent file storage | Pure client-side (localStorage/IndexedDB) was the constitution-preferred alternative but does not provide a shared JSON file on disk that can be directly edited, backed up, or inspected by the user. The user's requirement for `data/projects.json` as an accessible file favors the server approach. |
