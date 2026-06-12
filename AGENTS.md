# AGENTS.md

## Project Overview

MyTelPay Website v2 — a redesign of the MyTelPay homepage. Built with React, Vite, TypeScript, MUI (Material UI), Radix UI primitives, Tailwind CSS, and i18n.

- `src/app/` — application components and pages
- `src/i18n/` — internationalization
- `src/styles/` — global styles
- `vite.config.ts` — build config
- `tailwind.config.cjs` — Tailwind config

## OpenCode Skill System

This project uses the [agent-skills](https://github.com/addyosmani/agent-skills) pack under `.opencode/skills/`. Skills are production-grade engineering workflows that enforce discipline across the development lifecycle.

### Core Rules

- If a task matches a skill, you MUST invoke it using the `skill` tool
- Skills are located in `.opencode/skills/<skill-name>/SKILL.md`
- Never implement directly if a skill applies
- Always follow the skill instructions exactly

### Intent to Skill Mapping

- Feature / new functionality -> `spec-driven-development`, then `incremental-implementation`, `test-driven-development`
- Planning / breakdown -> `planning-and-task-breakdown`
- Bug / failure / unexpected behavior -> `debugging-and-error-recovery`
- Code review -> `code-review-and-quality`
- Refactoring / simplification -> `code-simplification`
- API or interface design -> `api-and-interface-design`
- UI work -> `frontend-ui-engineering`
- Security concerns -> `security-and-hardening`
- Performance -> `performance-optimization`
- SEO / search visibility -> `ai-seo`

### Lifecycle Mapping

- DEFINE -> `spec-driven-development`
- PLAN -> `planning-and-task-breakdown`
- BUILD -> `incremental-implementation` + `test-driven-development`
- VERIFY -> `debugging-and-error-recovery`
- REVIEW -> `code-review-and-quality`
- SHIP -> `shipping-and-launch`

### Execution Model

For every request:
1. Determine if any skill applies
2. Invoke the skill using the `skill` tool
3. Follow the skill workflow strictly
4. Only proceed after required steps (spec, plan, test, etc.) are complete

### Agents (Personas)

Located in `.opencode/agents/`:
- `code-reviewer.md` — Senior Staff Engineer perspective
- `test-engineer.md` — QA Specialist perspective
- `security-auditor.md` — Security Engineer perspective

### References

Located in `.opencode/references/`:
- `testing-patterns.md`, `security-checklist.md`, `performance-checklist.md`, `accessibility-checklist.md`

### Existing Project Skills (preserved)

- `ui-ux-pro-max` — UI/UX design intelligence
- `scan-risks` — risk scanning
