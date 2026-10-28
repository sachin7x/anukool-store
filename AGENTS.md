# ANUKOOL Agent Orchestration Protocol

> **Multi-Agent Coordination System** - Enables seamless handoffs between AI agents, resumable work sessions, and deterministic progress tracking.

---

## Purpose

This document enables any AI agent (Claude, Devin, Codex, etc.) to:
1. **Understand current state** - What work has been done, what's in progress, what's blocked
2. **Resume work** - Pick up exactly where previous agent left off
3. **Coordinate handoffs** - Pass context between agents without information loss
4. **Track progress** - Deterministic verification of completed vs pending tasks
5. **Avoid redundant work** - Skip completed steps, focus on next priority

---

## Session Protocol

### 1. Entry Checklist (Every Agent MUST Read First)

Before starting work, every agent MUST:

```bash
# 1. Read this file (AGENTS.md)
cat AGENTS.md

# 2. Read current worklog state
cat WORKLOG.md

# 3. Read migration plan (if migration is active)
cat MIGRATION_PLAN.md

# 4. Check git status
git status

# 5. Read recent commits (last 5)
git log -5 --oneline
```

### 2. State Assessment (Before Any Work)

Every agent MUST assess:

- [ ] **Current Phase**: Which migration phase are we in? (see WORKLOG.md)
- [ ] **Last Completed Task**: What was the last verified task?
- [ ] **Current Blocker**: Is anything blocking progress?
- [ ] **Git State**: Are there uncommitted changes? Staged files?
- [ ] **Test Status**: Do tests pass? (`npm test` must exit 0)
- [ ] **Build Status**: Does build succeed? (`npm run build` must exit 0)

### 3. Work Protocol (During Session)

Every agent MUST:

1. **Read before edit** - Always read files before modifying
2. **Update WORKLOG.md** - Update state BEFORE git commit
3. **Run tests** - Verify with `npm test` after each logical unit
4. **Commit frequently** - Small, atomic commits with clear messages
5. **Use conventional commits** - Follow commit message format

### 4. Exit Protocol (Before Leaving Session)

Every agent MUST:

1. **Update WORKLOG.md** - Mark current task as completed/in_progress/blocked
2. **Run full test suite** - `npm test` must exit 0
3. **Run build** - `npm run build` must exit 0
4. **Commit changes** - Push to remote if authenticated
5. **Document blockers** - If stuck, document in WORKLOG.md with next steps
6. **Summary message** - Write clear summary of what was done

---

## Agent Roles & Responsibilities

### Architect Agent
- **Responsibility**: System design, architecture decisions, migration planning
- **Triggers**: New feature, architectural change, performance optimization
- **Deliverables**: Updated ARCHITECTURE.md, MIGRATION_PLAN.md, design docs

### Implementation Agent
- **Responsibility**: Code implementation, feature development, bug fixes
- **Triggers**: Spec defined in plan, task in WORKLOG.md
- **Deliverables**: Working code, passing tests, documentation

### Verification Agent
- **Responsibility**: Testing, quality assurance, RLVR verification
- **Triggers**: Code change completed, deployment prep
- **Deliverables**: Test reports, exit code 0 verification, coverage metrics

### Deployment Agent
- **Responsibility**: CI/CD setup, deployment automation, monitoring
- **Triggers**: Ready for production, environment setup
- **Deliverables**: CI/CD pipelines, deployed environments, monitoring dashboards

---

## Worklog State Machine

```mermaid
stateDiagram-v2
    [*] --> Pending: Task created
    Pending --> InProgress: Agent starts work
    InProgress --> Completed: Tests pass (exit code 0)
    InProgress --> Blocked: Issue encountered
    Blocked --> InProgress: Issue resolved
    Blocked --> Pending: Re-prioritized
    Completed --> Verified: RLVR gate passed
    Verified --> [*]: Task done
```

### State Definitions

| State | Meaning | Verification Required |
|-------|---------|----------------------|
| `Pending` | Task not started | None |
| `InProgress` | Agent actively working | Partial verification OK |
| `Blocked` | Cannot proceed, needs resolution | Document blocker + workaround |
| `Completed` | Code written, tests passing | `npm test` exit code 0 |
| `Verified` | RLVR gate passed, ready for production | Full verification suite |

---

## Handoff Protocol

### Agent A → Agent B Handoff

**Agent A (Before Handoff):**
1. Update WORKLOG.md with current state
2. Commit all changes with conventional commit message
3. Write handoff summary in WORKLOG.md:
   ```markdown
   ## Handoff Summary
   - Agent: Claude
   - Time: 2026-10-24 14:30 UTC
   - Completed: Tasks X, Y, Z
   - In Progress: Task A (at step 3/5)
   - Next Steps: Complete step 4, then step 5
   - Notes: Watch out for issue with component X
   ```

**Agent B (After Handoff):**
1. Read WORKLOG.md handoff summary
2. Read git log to understand recent changes
3. Run `npm test` to verify current state
4. Resume from documented next step

---

## Emergency Recovery

### If Agent Loses Context

1. **Read WORKLOG.md** - Understand last known state
2. **Check git** - `git log -10` to see recent changes
3. **Run tests** - `npm test` to verify current state
4. **Read ARCHITECTURE.md** - Understand system design
5. **Resume** - From last completed task

### If Tests Fail

1. **Read error output** - Understand failure mode
2. **Check git diff** - See what changed
3. **Rollback if needed** - `git revert` or `git reset`
4. **Fix** - Address root cause
5. **Verify** - `npm test` must exit 0 before proceeding

### If Build Fails

1. **Read build output** - Understand compilation errors
2. **Check dependencies** - `npm install` if needed
3. **Fix type errors** - Add TypeScript if missing
4. **Verify** - `npm run build` must exit 0 before proceeding

---

## File Structure for Agent Coordination

```
/Users/sachin/Downloads/ANUKOOL/
├── AGENTS.md                 # This file - agent orchestration protocol
├── CLAUDE.md                 # Claude-specific instructions (if using Claude)
├── WORKLOG.md                # Live work tracking (CRITICAL for resumability)
├── MIGRATION_PLAN.md         # Detailed migration plan with state
├── ARCHITECTURE.md           # System architecture (already exists)
├── TODO.md                   # Feature roadmap (already exists)
└── .devin/
    └── AGENTS.md             # Devin-specific rules (already exists)
```

---

## Verification Standards (RLVR Protocol)

Every task MUST satisfy:

1. **Unit Tests Pass**: `npm test` exit code 0
2. **Build Succeeds**: `npm run build` exit code 0
3. **No Console Errors**: DevTools Protocol verification (if applicable)
4. **Type Safety**: TypeScript compilation (if TypeScript added)
5. **Linting**: ESLint passes (if configured)

**Exit Code Requirements:**
- ✅ Exit code 0 = Success ($R = +1.000$)
- ❌ Exit code ≠ 0 = Failure (must self-heal before proceeding)

---

## Quick Reference for Incoming Agents

### First 5 Commands to Run

```bash
# 1. Read coordination docs
cat AGENTS.md WORKLOG.md MIGRATION_PLAN.md

# 2. Check git state
git status && git log -5 --oneline

# 3. Verify current state
npm test && npm run build

# 4. Check dependencies
npm list --depth=0

# 5. Start work
# (Read relevant section of MIGRATION_PLAN.md)
```

### Key Files to Read

| File | Purpose | When to Read |
|------|---------|--------------|
| `AGENTS.md` | This file | Every session start |
| `WORKLOG.md` | Current state | Every session start |
| `MIGRATION_PLAN.md` | Migration plan | Before any migration work |
| `ARCHITECTURE.md` | System design | Architecture questions |
| `TODO.md` | Feature roadmap | Feature prioritization |
| `package.json` | Dependencies | Dependency questions |

---

## Session Logging

Every agent SHOULD log session activity:

```markdown
## Session Log
- Agent: [Agent Name]
- Start Time: [Timestamp]
- End Time: [Timestamp]
- Tasks Completed: [List]
- Tasks In Progress: [List]
- Blockers: [List]
- Next Agent Focus: [Next priority]
```

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.1 | 2026-10-29 | Added Spree-style dashboard enhancements: Orders by Status breakdown, Revenue Trend SVG line chart. AdminSection.jsx + styles.css updated. |
| 1.0 | 2026-10-24 | Initial agent orchestration protocol |
