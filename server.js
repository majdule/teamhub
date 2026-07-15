const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'projects.json');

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

function seedIfEmpty() {
  if (fs.existsSync(DATA_FILE)) {
    const projects = loadProjects();
    if (projects !== null) return;
  }

  const seed = [
    {
      id: '1a2b3c4d-0001-4000-8000-000000000001',
      name: 'Customer Analytics Platform',
      businessCase: 'Unify customer data from multiple sources to enable real-time dashboards and predictive modeling for the marketing team.',
      status: 'active',
      techStack: ['Python', 'Spark', 'Airflow', 'Tableau'],
      team: [
        { name: 'Ana Silva', role: 'Data Engineer' },
        { name: 'Priya Kumar', role: 'Analyst' },
        { name: 'Tom Watson', role: 'PM' }
      ]
    },
    {
      id: '1a2b3c4d-0002-4000-8000-000000000002',
      name: 'Checkout Redesign',
      businessCase: 'Reduce cart abandonment by streamlining the checkout flow and adding support for digital wallets.',
      status: 'active',
      techStack: ['React', 'Node.js', 'Redis', 'Kafka'],
      team: [
        { name: 'Bob Chen', role: 'Developer' },
        { name: 'Diana Park', role: 'Designer' },
        { name: 'Carlos Gomez', role: 'Developer' }
      ]
    },
    {
      id: '1a2b3c4d-0003-4000-8000-000000000003',
      name: 'Legacy Mainframe Decommission',
      businessCase: 'Migrate critical batch processing workloads off the mainframe to reduce annual licensing costs by $200K.',
      status: 'on hold',
      techStack: ['COBOL', 'DB2', 'JCL'],
      team: [
        { name: "Sarah O'Connor", role: 'Architect' },
        { name: 'Ed Williams', role: 'Developer' }
      ]
    },
    {
      id: '1a2b3c4d-0004-4000-8000-000000000004',
      name: 'Internal DevOps Portal',
      businessCase: 'Provide a self-service UI for developers to manage deployments, view logs, and configure CI/CD pipelines.',
      status: 'idea',
      techStack: ['Go', 'React', 'PostgreSQL', 'Terraform'],
      team: [
        { name: 'Bob Chen', role: 'Developer' },
        { name: 'Priya Kumar', role: 'PM' }
      ]
    },
    {
      id: '1a2b3c4d-0005-4000-8000-000000000005',
      name: 'SSO Migration',
      businessCase: 'Replace legacy authentication with modern SSO across all internal tools to improve security and user experience.',
      status: 'done',
      techStack: ['OAuth2', 'SAML', 'Azure AD', 'Node.js'],
      team: [
        { name: 'Ana Silva', role: 'Tech Lead' },
        { name: 'Carlos Gomez', role: 'Developer' }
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

app.get('/api/projects', (req, res) => {
  const projects = loadProjects();
  if (projects === null) {
    seedIfEmpty();
    return res.json({ projects: loadProjects() });
  }
  res.json({ projects });
});

app.post('/api/projects', (req, res) => {
  const errors = validateProject(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join('; ') });
  }

  const project = {
    id: crypto.randomUUID(),
    name: req.body.name.trim(),
    businessCase: req.body.businessCase || null,
    status: req.body.status,
    techStack: Array.isArray(req.body.techStack)
      ? req.body.techStack.filter(t => t.trim())
      : [],
    team: Array.isArray(req.body.team)
      ? req.body.team.filter(m => m.name && m.name.trim() && m.role && m.role.trim())
      : []
  };

  const projects = loadProjects();
  if (projects === null) {
    seedIfEmpty();
    return res.status(201).json({ project });
  }

  projects.push(project);
  saveProjects(projects);
  res.status(201).json({ project });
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

  projects[index] = {
    id: req.params.id,
    name: req.body.name.trim(),
    businessCase: req.body.businessCase || null,
    status: req.body.status,
    techStack: Array.isArray(req.body.techStack)
      ? req.body.techStack.filter(t => t.trim())
      : [],
    team: Array.isArray(req.body.team)
      ? req.body.team.filter(m => m.name && m.name.trim() && m.role && m.role.trim())
      : []
  };

  saveProjects(projects);
  res.json({ project: projects[index] });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

seedIfEmpty();

app.listen(PORT, () => {
  console.log(`TeamHub running at http://localhost:${PORT}`);
});
