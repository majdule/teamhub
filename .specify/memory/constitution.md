<!--
Sync Impact Report
==================
Version change: N/A → 1.0.0
Modified principles: (all new — first fill from template)
  - PRINCIPLE_1: [PRINCIPLE_1_NAME] → I. Simplicity First
  - PRINCIPLE_2: [PRINCIPLE_2_NAME] → II. Local-First, Offline-Capable
  - PRINCIPLE_3: [PRINCIPLE_3_NAME] → III. Readable Code
  - PRINCIPLE_4: [PRINCIPLE_4_NAME] → IV. Browser-Demonstrable
  - PRINCIPLE_5: [PRINCIPLE_5_NAME] → (removed — user specified 4 principles)
Added sections:
  - Tech Stack & Constraints (was [SECTION_2_NAME])
  - Development Workflow (was [SECTION_3_NAME])
  - Governance section filled
Removed sections:
  - Principle V (template had 5, user specified 4)
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ no changes needed (generic gates)
  - .specify/templates/spec-template.md ✅ no changes needed
  - .specify/templates/tasks-template.md ✅ no changes needed
Follow-up TODOs: none
-->

# TeamHub Constitution

## Core Principles

### I. Simplicity First

No frontend frameworks, no build step, standard library over dependencies.
A feature MUST be rejectable if it requires npm install, a bundler, or any
non-trivial tooling beyond the browser's native capabilities. Vanilla HTML,
CSS, and JavaScript are the default stack. If a third-party library is
proposed, the author MUST justify why the standard library cannot suffice.

Rationale: Every build step, framework, and dependency adds cognitive load,
maintenance burden, and breakage risk. Starting from zero tooling keeps the
project perpetually approachable and instantly runnable.

### II. Local-First, Offline-Capable

Everything MUST run locally offline with zero configuration. The entire
application MUST function by simply opening a file in a browser — no server
process, no database, no environment variables, no API keys. All data MUST
be stored and served from the local filesystem or browser storage.

Rationale: Zero-setup eliminates onboarding friction, CI complexity, and
deployment surprises. Offline capability future-proofs the application and
guarantees it works in any environment.

### III. Readable Code

Code MUST be readable by a junior developer. This means:
- Descriptive variable and function names (no cryptic abbreviations)
- Short functions that do one thing
- Single-file organization preferred over deeply nested directories
- Comments used only when the "why" is not obvious from the code itself
- No metaprogramming, decorators, or implicit magic
- Avoid nesting beyond 3 levels — flatten with early returns

A reviewer MAY reject code on readability grounds even if it passes tests.

### IV. Browser-Demonstrable

Every feature MUST be demonstrable in the browser within seconds. This
means the feature produces a visible, interactive result that can be shown
by opening an HTML file. No compilation, bundling, or deploy step is
required to see the result of a change.

Rationale: Immediate visual feedback shortens iteration loops and makes
progress tangible. Features that cannot be demonstrated without a server
or build step violate the simplicity and local-first principles.

## Tech Stack & Constraints

- **Language**: Standard JavaScript (ES modules), HTML5, CSS3 — no TypeScript
  or preprocessors.
- **Storage**: LocalStorage, IndexedDB, or plain JSON files loaded via
  `<script>` tags. No server-side database.
- **Server**: None. Zero server-side code. All logic runs in the browser.
- **HTTP**: No external API calls unless the feature is demonstrably useless
  without them (e.g., fetching a public dataset), and even then the feature
  MUST have a meaningful offline fallback.
- **Testing**: Manual visual inspection in the browser is the default testing
  strategy. Automated tests may be added only when manual testing is
  insufficient.
- **Dependencies**: Zero runtime dependencies in the default path. No
  package.json, no node_modules for application code.

## Development Workflow

1. **Feature validation**: Before implementing, verify the feature can be
   demonstrated by opening a single HTML file in Chrome/Firefox/Safari.
2. **Implementation**: Write directly in `index.html` or a small set of
   `.html`/`.css`/`.js` files at the repository root. Flat structure
   preferred — use subdirectories only when a file exceeds ~500 lines.
3. **Review gates**: Each change MUST pass these checks:
   - Does it work when opened from the local filesystem via `file://`?
   - Can a junior developer understand the code in one pass?
   - Does it add any new dependency that wasn't absolutely required?
   - Can the feature be demonstrated without typing any command?
4. **No CI/CD**: Deployment is optional. The primary artifact is the source
   tree itself, viewed directly in a browser.

## Governance

This constitution is the governing document for the TeamHub project. All
decisions, feature proposals, and code reviews MUST comply with the four
core principles.

**Amendment procedure**:
1. A proposed amendment MUST document which principle(s) it affects.
2. Amendments that weaken or remove a principle require consensus from all
   active contributors (recorded in writing).
3. Amendments that add clarifying guidance require majority approval.
4. Each amendment MUST be accompanied by a rationale explaining why the
   existing principle is insufficient.

**Versioning policy**:
- MAJOR: Backward-incompatible governance changes — principle removal or
  redefinition.
- MINOR: New principle added or materially expanded guidance.
- PATCH: Clarifications, wording refinements, typo fixes.
- Version bumps MUST be recorded in the version line below.

**Compliance review**: Every feature spec and implementation plan MUST
include a Constitution Check section that explicitly evaluates the proposal
against each principle. Violations MUST be documented and justified in the
Complexity Tracking section of the plan.

**Version**: 1.0.0 | **Ratified**: 2026-07-15 | **Last Amended**: 2026-07-15
