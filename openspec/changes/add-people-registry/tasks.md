## 1. Backend — People Registry

- [ ] 1.1 Add `loadPeople()` and `savePeople()` functions in `server.js` following the pattern of `loadProjects()`/`saveProjects()`, reading/writing `data/people.json`
- [ ] 1.2 Add `seedPeopleIfEmpty()` in `server.js` that seeds 8 people (Ana Silva, Bob Chen, Carlos Gomez, Diana Park, Tom Watson, Priya Kumar, Sarah O'Connor, Ed Williams) with UUIDs and distinct avatar colors when `data/people.json` does not exist
- [ ] 1.3 Add `GET /api/people` endpoint in `server.js` returning `{ people: [...] }`
- [ ] 1.4 Add `POST /api/people` endpoint in `server.js` with name/avatarColor validation, id generation, save, and 201 response
- [ ] 1.5 Add `PUT /api/people/:id` endpoint in `server.js` with validation, 404 handling, and update logic

## 2. Backend — Project Modification & Enrichment

- [ ] 2.1 Add `validatePersonIds()` helper in `server.js` that checks all `personId` values in a project's team array exist in the loaded people registry
- [ ] 2.2 Add `enrichTeam(project, people)` helper in `server.js` that resolves each `personId` to include `{ name, avatarColor }` under a `person` key
- [ ] 2.3 Modify `POST /api/projects` in `server.js` to validate personIds exist before saving, and store team as `[{personId, role}]`
- [ ] 2.4 Modify `PUT /api/projects/:id` in `server.js` with the same personId validation and format change
- [ ] 2.5 Modify `GET /api/projects` in `server.js` to call `enrichTeam()` before returning enriched project data
- [ ] 2.6 Modify `seedIfEmpty()` in `server.js` to call `seedPeopleIfEmpty()` first, then reference people by personId in project team arrays

## 3. Backend — Data Migration

- [ ] 3.1 Add a migration function in `server.js` that detects old-format team entries (those with `name` instead of `personId`), creates person records for each unique name+role combination, and rewrites project team entries to use personId references
- [ ] 3.2 Call migration on startup if old-format data is detected in `data/projects.json`

## 4. Frontend — People View

- [ ] 4.1 Add a "People" navigation button in `index.html` next to the "Add Project" button, switching between project and people views
- [ ] 4.2 Add a people list panel in `index.html` (hidden by default) that fetches `GET /api/people` and renders each person with their avatar color dot, name, and role
- [ ] 4.3 Add a person detail panel in `index.html` (hidden by default) showing the person's name, avatar color swatch, and a list of all projects they're assigned to (fetched from enriched project data)
- [ ] 4.4 Add click handling on people list items to show the person detail, and a back button to return to the people list
- [ ] 4.5 Handle empty state: "(no projects assigned)" when a person has no project assignments

## 5. Frontend — Project Form (Person Picker)

- [ ] 5.1 Replace the free-text team member name+role inputs in the add/edit project form in `index.html` with a person selector (dropdown or searchable select) populated from the people registry
- [ ] 5.2 Add a role text input per selected person, pre-filled with the person's default role, editable per assignment
- [ ] 5.3 Modify `getFormData()` in `index.html` to collect `{personId, role}` pairs instead of `{name, role}`
- [ ] 5.4 Modify `startEdit()` in `index.html` to pre-fill the person picker with the project's current personId references and roles
- [ ] 5.5 Fetch people on form open so the picker is always current

## 6. Frontend — Search & Detail View Updates

- [ ] 6.1 Modify the search filter in `index.html` to match by resolved person name (`team[i].person.name`) instead of raw `team[i].name`
- [ ] 6.2 Modify `showDetail()` in `index.html` to render team members using enriched person data (`m.person.name`, `m.person.avatarColor`) with avatar color dots next to names
- [ ] 6.3 Verify the project list view shows the same information as before but resolving person names from the enriched data
