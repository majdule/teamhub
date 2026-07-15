# API Contract: TeamHub REST API

**Base URL**: `http://localhost:3000`

**Content-Type**: `application/json`

---

## GET /api/projects

List all projects.

**Response `200`**:
```json
{
  "projects": [
    {
      "id": "string",
      "name": "string",
      "businessCase": "string | null",
      "status": "idea | active | on hold | done",
      "techStack": ["string"],
      "team": [{ "name": "string", "role": "string" }]
    }
  ]
}
```

---

## POST /api/projects

Create a new project.

**Request body**:
```json
{
  "name": "string (required)",
  "businessCase": "string (optional)",
  "status": "idea | active | on hold | done (required)",
  "techStack": ["string (optional)"],
  "team": [{ "name": "string (required)", "role": "string (required)" }]
}
```

**Response `201`**:
```json
{
  "project": {
    "id": "string",
    "name": "string",
    "businessCase": "string | null",
    "status": "string",
    "techStack": ["string"],
    "team": [{ "name": "string", "role": "string" }]
  }
}
```

**Response `400`**:
```json
{
  "error": "Description of validation failure"
}
```

---

## PUT /api/projects/:id

Update an existing project.

**Request body**: Same shape as POST (full replacement, not partial).

**Response `200`**: Full project object (same shape as POST response).

**Response `400`**: Validation error.

**Response `404`**:
```json
{
  "error": "Project not found"
}
```

---

## Error Responses

All error responses use HTTP 400 or 404 with:
```json
{
  "error": "Human-readable error message"
}
```

## Static File Serving

`GET /` serves `index.html`.
`GET /<any-path>` serves the corresponding file from the repository root (Express static middleware).
