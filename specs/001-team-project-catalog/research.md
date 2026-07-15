# Research: Team Project Catalog

**Phase**: 0 — Outline & Research
**Date**: 2026-07-15

## Overview

The user provided a complete technical stack for the TeamHub implementation. No NEEDS CLARIFICATION markers were present in the Technical Context. This document confirms the chosen decisions.

## Decisions

### Architecture: Node.js/Express API + Vanilla JS SPA

- **Decision**: Single-page app frontend served by an Express backend exposing a REST JSON API.
- **Rationale**: User explicitly chose this. Express is the minimal viable server for serving static files and a REST API with zero additional dependencies beyond express itself.
- **Alternatives considered**: 
  - Pure client-side (localStorage/IndexedDB): Preferred by constitution (no server), but does not produce an inspectable `data/projects.json` file on disk.
  - Python/Flask: Heavier dependency, not pre-installed on all machines.
  - Go/Rust: Overkill for a 2-endpoint API.

### Storage: JSON file on server filesystem

- **Decision**: `data/projects.json` read and written by the Express server on each API call.
- **Rationale**: Simple, no database setup, file is human-readable and directly editable. Matches the "single JSON file" requirement from the feature spec.
- **Alternatives considered**: 
  - SQLite: Requires additional npm package (sqlite3), adds schema management.
  - In-memory storage: Data lost on server restart.

### Frontend: Vanilla HTML + CSS + JavaScript

- **Decision**: Single `index.html` with embedded/inline `<style>` and `<script>` tags. No bundler, no frameworks.
- **Rationale**: Matches constitution Principle I (Simplicity First) perfectly.
- **Alternatives considered**: 
  - React/Vue: Violates constitution — requires build step and npm dependencies.
  - jQuery: Unnecessary for modern DOM APIs.

### API Design: RESTful JSON over HTTP

- **Decision**: Three endpoints — `GET /api/projects`, `POST /api/projects`, `PUT /api/projects/:id`.
- **Rationale**: Matches the CRUD operations required by the spec (list, add, edit projects).
- **Alternatives considered**:
  - GraphQL: Overkill for 2 entity types and 3 operations.
  - Server-Sent Events: Not needed — no real-time requirement.
