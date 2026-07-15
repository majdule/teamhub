const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'projects.json');
const PEOPLE_FILE = path.join(DATA_DIR, 'people.json');

app.use(express.json());
app.use(express.static(__dirname));

function loadProjects() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.projects)) {
      return parsed.projects;
    }
    console.error('Corrupt data/projects.json — resetting to seed data');
    return null;
  } catch {
    console.error('Corrupt data/projects.json — resetting to seed data');
    return null;
  }
}

function saveProjects(projects) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify({ projects }, null, 2));
}

function loadPeople() {
  try {
    if (!fs.existsSync(PEOPLE_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(PEOPLE_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.people)) {
      return parsed.people;
    }
    console.error('Corrupt data/people.json — resetting to seed data');
    return null;
  } catch {
    console.error('Corrupt data/people.json — resetting to seed data');
    return null;
  }
}

function savePeople(people) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(PEOPLE_FILE, JSON.stringify({ people }, null, 2));
}

function migrateProjectTeamToPersonIds() {
  if (!fs.existsSync(DATA_FILE)) return false;
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.projects)) return false;

    let needsMigration = false;
    for (const project of parsed.projects) {
      if (project.team && project.team.length > 0 && project.team[0].name) {
        needsMigration = true;
        break;
      }
    }
    if (!needsMigration) return false;

    const nameToId = {};
    const people = [];

    for (const project of parsed.projects) {
      if (!project.team) continue;
      for (const member of project.team) {
        if (member.name && !nameToId[member.name]) {
          const id = crypto.randomUUID();
          nameToId[member.name] = id;
          people.push({ id, name: member.name, avatarColor: '#999999' });
        }
      }
    }

    for (const project of parsed.projects) {
      if (!project.team) continue;
      project.team = project.team.map(m => ({
        personId: nameToId[m.name],
        role: m.role
      }));
    }

    saveProjects(parsed.projects);
    savePeople(people);
    console.log(`Migrated ${parsed.projects.length} projects to use personId references, created ${people.length} people`);
    return true;
  } catch (e) {
    console.error('Migration failed:', e.message);
    return false;
  }
}

function seedPeopleIfEmpty() {
  if (fs.existsSync(PEOPLE_FILE)) {
    const people = loadPeople();
    if (people !== null) return;
  }

  const seed = [
    { id: crypto.randomUUID(), name: 'Ana Silva',     avatarColor: '#e34c26' },
    { id: crypto.randomUUID(), name: 'Bob Chen',      avatarColor: '#264de4' },
    { id: crypto.randomUUID(), name: 'Carlos Gomez',  avatarColor: '#61dafb' },
    { id: crypto.randomUUID(), name: 'Diana Park',    avatarColor: '#e6a817' },
    { id: crypto.randomUUID(), name: 'Tom Watson',    avatarColor: '#6cc24a' },
    { id: crypto.randomUUID(), name: 'Priya Kumar',   avatarColor: '#ab47bc' },
    { id: crypto.randomUUID(), name: "Sarah O'Connor", avatarColor: '#f57c00' },
    { id: crypto.randomUUID(), name: 'Ed Williams',   avatarColor: '#0077b6' }
  ];

  savePeople(seed);
}

function seedIfEmpty() {
  if (fs.existsSync(DATA_FILE)) {
    const projects = loadProjects();
    if (projects !== null) return;
  }

  seedPeopleIfEmpty();
  const people = loadPeople();
  const personByName = {};
  people.forEach(p => { personByName[p.name] = p.id; });

  const seed = [
    {
      id: '1a2b3c4d-0001-4000-8000-000000000001',
      name: 'Customer Analytics Platform',
      businessCase: 'Unify customer data from multiple sources to enable real-time dashboards and predictive modeling for the marketing team.',
      status: 'active',
      techStack: ['Python', 'Spark', 'Airflow', 'Tableau'],
      team: [
        { personId: personByName['Ana Silva'], role: 'Data Engineer' },
        { personId: personByName['Priya Kumar'], role: 'Analyst' },
        { personId: personByName['Tom Watson'], role: 'PM' }
      ]
    },
    {
      id: '1a2b3c4d-0002-4000-8000-000000000002',
      name: 'Checkout Redesign',
      businessCase: 'Reduce cart abandonment by streamlining the checkout flow and adding support for digital wallets.',
      status: 'active',
      techStack: ['React', 'Node.js', 'Redis', 'Kafka'],
      team: [
        { personId: personByName['Bob Chen'], role: 'Developer' },
        { personId: personByName['Diana Park'], role: 'Designer' },
        { personId: personByName['Carlos Gomez'], role: 'Developer' }
      ]
    },
    {
      id: '1a2b3c4d-0003-4000-8000-000000000003',
      name: 'Legacy Mainframe Decommission',
      businessCase: 'Migrate critical batch processing workloads off the mainframe to reduce annual licensing costs by $200K.',
      status: 'on hold',
      techStack: ['COBOL', 'DB2', 'JCL'],
      team: [
        { personId: personByName["Sarah O'Connor"], role: 'Architect' },
        { personId: personByName['Ed Williams'], role: 'Developer' }
      ]
    },
    {
      id: '1a2b3c4d-0004-4000-8000-000000000004',
      name: 'Internal DevOps Portal',
      businessCase: 'Provide a self-service UI for developers to manage deployments, view logs, and configure CI/CD pipelines.',
      status: 'idea',
      techStack: ['Go', 'React', 'PostgreSQL', 'Terraform'],
      team: [
        { personId: personByName['Bob Chen'], role: 'Developer' },
        { personId: personByName['Priya Kumar'], role: 'PM' }
      ]
    },
    {
      id: '1a2b3c4d-0005-4000-8000-000000000005',
      name: 'SSO Migration',
      businessCase: 'Replace legacy authentication with modern SSO across all internal tools to improve security and user experience.',
      status: 'done',
      techStack: ['OAuth2', 'SAML', 'Azure AD', 'Node.js'],
      team: [
        { personId: personByName['Ana Silva'], role: 'Tech Lead' },
        { personId: personByName['Carlos Gomez'], role: 'Developer' }
      ]
    }
  ];

  saveProjects(seed);
}

function validateProject(body) {
  const errors = [];
  if (!body.name || typeof body.name !== 'string' || !body.name.trim()) {
    errors.push('Name is required');
  }
  const validStatuses = ['idea', 'active', 'on hold', 'done'];
  if (!body.status || !validStatuses.includes(body.status)) {
    errors.push('Status must be one of: idea, active, on hold, done');
  }
  return errors;
}

function validatePersonIds(team, people) {
  const validIds = new Set(people.map(p => p.id));
  for (const member of team) {
    if (!validIds.has(member.personId)) {
      return `Person with id '${member.personId}' not found in registry`;
    }
  }
  return null;
}

function enrichTeam(project, people) {
  const personMap = {};
  people.forEach(p => { personMap[p.id] = p; });
  return {
    ...project,
    team: (project.team || []).map(m => ({
      personId: m.personId,
      role: m.role,
      person: personMap[m.personId] ? { name: personMap[m.personId].name, avatarColor: personMap[m.personId].avatarColor } : { name: 'Unknown', avatarColor: '#999999' }
    }))
  };
}

app.get('/api/people', (req, res) => {
  const people = loadPeople();
  if (people === null) {
    seedPeopleIfEmpty();
    return res.json({ people: loadPeople() });
  }
  res.json({ people });
});

app.post('/api/people', (req, res) => {
  const errors = [];
  if (!req.body.name || typeof req.body.name !== 'string' || !req.body.name.trim()) {
    errors.push('Name is required');
  }
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join('; ') });
  }

  const person = {
    id: crypto.randomUUID(),
    name: req.body.name.trim(),
    avatarColor: req.body.avatarColor || '#999999'
  };

  const people = loadPeople();
  if (people === null) {
    seedPeopleIfEmpty();
    return res.status(201).json({ person });
  }

  people.push(person);
  savePeople(people);
  res.status(201).json({ person });
});

app.put('/api/people/:id', (req, res) => {
  const people = loadPeople();
  if (people === null) {
    return res.status(500).json({ error: 'Data file is corrupt' });
  }

  const index = people.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Person not found' });
  }

  const errors = [];
  if (!req.body.name || typeof req.body.name !== 'string' || !req.body.name.trim()) {
    errors.push('Name is required');
  }
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join('; ') });
  }

  people[index] = {
    id: req.params.id,
    name: req.body.name.trim(),
    avatarColor: req.body.avatarColor || people[index].avatarColor
  };

  savePeople(people);
  res.json({ person: people[index] });
});

app.get('/api/projects', (req, res) => {
  const projects = loadProjects();
  if (projects === null) {
    seedIfEmpty();
    return res.json({ projects: loadProjects() });
  }
  const people = loadPeople();
  const enriched = people ? projects.map(p => enrichTeam(p, people)) : projects;
  res.json({ projects: enriched });
});

app.post('/api/projects', (req, res) => {
  const errors = validateProject(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join('; ') });
  }

  const people = loadPeople();
  const team = Array.isArray(req.body.team) ? req.body.team.filter(m => m.personId && m.role && m.role.trim()) : [];
  if (team.length > 0 && people) {
    const personErr = validatePersonIds(team, people);
    if (personErr) {
      return res.status(400).json({ error: personErr });
    }
  }

  const project = {
    id: crypto.randomUUID(),
    name: req.body.name.trim(),
    businessCase: req.body.businessCase || null,
    status: req.body.status,
    techStack: Array.isArray(req.body.techStack)
      ? req.body.techStack.filter(t => t.trim())
      : [],
    team: team.map(m => ({ personId: m.personId, role: m.role.trim() }))
  };

  const projects = loadProjects();
  if (projects === null) {
    seedIfEmpty();
    return res.status(201).json({ project });
  }

  projects.push(project);
  saveProjects(projects);
  const enriched = people ? enrichTeam(project, people) : project;
  res.status(201).json({ project: enriched });
});

app.put('/api/projects/:id', (req, res) => {
  const projects = loadProjects();
  if (projects === null) {
    return res.status(500).json({ error: 'Data file is corrupt' });
  }

  const index = projects.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Project not found' });
  }

  const errors = validateProject(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join('; ') });
  }

  const people = loadPeople();
  const team = Array.isArray(req.body.team) ? req.body.team.filter(m => m.personId && m.role && m.role.trim()) : [];
  if (team.length > 0 && people) {
    const personErr = validatePersonIds(team, people);
    if (personErr) {
      return res.status(400).json({ error: personErr });
    }
  }

  projects[index] = {
    id: req.params.id,
    name: req.body.name.trim(),
    businessCase: req.body.businessCase || null,
    status: req.body.status,
    techStack: Array.isArray(req.body.techStack)
      ? req.body.techStack.filter(t => t.trim())
      : [],
    team: team.map(m => ({ personId: m.personId, role: m.role.trim() }))
  };

  saveProjects(projects);
  const enriched = people ? enrichTeam(projects[index], people) : projects[index];
  res.json({ project: enriched });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

migrateProjectTeamToPersonIds();
seedIfEmpty();

app.listen(PORT, () => {
  console.log(`TeamHub running at http://localhost:${PORT}`);
});
