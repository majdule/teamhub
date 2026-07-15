# Quickstart: TeamHub Project Catalog

**Phase**: 1 — Design & Contracts
**Date**: 2026-07-15

## Prerequisites

- Node.js 18+ installed (`node --version`)
- npm installed (`npm --version`)

## Setup

```bash
# From the repository root
npm install
```

This installs the single dependency (express).

## Running

```bash
npm start
```

The server starts on `http://localhost:3000`. Open this URL in a browser.

## Validation Scenarios

### 1. Browse seeded projects
1. Open `http://localhost:3000`
2. **Expected**: A list of 5 projects is displayed (Customer Analytics Platform, Checkout Redesign, etc.)

### 2. View project details
1. Click on "Customer Analytics Platform" in the list
2. **Expected**: Detail view shows name, business case, status `active`, tech stack `[Python, Spark, Airflow, Tableau]`, and team members Ana Silva (Data Engineer), Priya Kumar (Analyst), Tom Watson (PM)

### 3. Search by technology
1. Type `Kafka` in the search box
2. **Expected**: Only "Checkout Redesign" is shown (the only project using Kafka)

### 4. Search by name
1. Type `Ana` in the search box
2. **Expected**: Projects containing "Ana" in the name or team member names are shown

### 5. Add a new project
1. Click "Add Project"
2. Fill in: Name = "Test Project", Status = "idea"
3. Add tech: "Node.js", "Redis"
4. Add team member: Name = "Test User", Role = "Tester"
5. Submit
6. **Expected**: New project appears in list. Refresh the page — it persists.

### 6. Edit a project
1. Open "Checkout Redesign" details
2. Click "Edit"
3. Change status to "done", add technology "Docker"
4. Submit
5. **Expected**: Status shows "done" in list and detail view. Tech stack now includes "Docker".

### 7. Validation — empty name
1. Click "Add Project"
2. Leave Name blank, set Status to "active"
3. Submit
4. **Expected**: Error message shown: "Name is required". Project is NOT created.

### 8. Validation — invalid status
1. Click "Add Project"
2. Set Name = "Test", Status = "invalid"
3. Submit
4. **Expected**: Error message shown. Project is NOT created.

### 9. Data persistence
1. Add or edit a project
2. Refresh the browser (`Cmd+R` / `F5`)
3. **Expected**: All changes are still visible

### 10. Empty search
1. Type `zzzznotexist` in the search box
2. **Expected**: "No projects match your search" message displayed

## API Verification (optional, using curl)

```bash
# List all projects
curl http://localhost:3000/api/projects

# Create a project
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"name":"API Test","status":"idea","techStack":["curl"],"team":[]}'

# Update a project (replace :id with actual project ID)
curl -X PUT http://localhost:3000/api/projects/:id \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated","status":"active","businessCase":"Updated via curl","techStack":[],"team":[]}'
```

## Data File

Projects are stored in `data/projects.json` at the repository root. You can inspect or manually edit this file while the server is stopped.

## Contracts

See [contracts/api.md](contracts/api.md) for the full REST API contract.
See [data-model.md](data-model.md) for the data model and validation rules.
