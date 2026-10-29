---
name: architecture-audit
description: Comprehensive full-stack architecture, security, and code quality audit — reviews layering, dependencies, data flow, API design, performance, and maintainability
allowed-tools:
  - read_file
  - grep_search
  - find_by_name
  - run_command
triggers:
  - user
  - model
---

# Architecture Audit

## Purpose

Perform a comprehensive architecture audit of a codebase or service. Review layering, dependency direction, data flow, API design, separation of concerns, error handling patterns, security posture, performance characteristics, and maintainability. Produce a structured report with severity-ranked findings and actionable recommendations.

## Instructions

### Phase 1: Map the Architecture

1. Identify the project structure — list top-level directories, packages, modules
2. Identify the tech stack — languages, frameworks, libraries, databases, message queues
3. Map the dependency graph — which modules import which, identify circular dependencies
4. Identify the layering pattern (clean architecture, MVC, hexagonal, microservices, etc.)
5. Document the data flow — request entry points → business logic → data access → response

### Phase 2: Review Each Layer

#### Entry Points (API/HTTP/CLI)
- Are input validation and sanitization consistent?
- Are authentication and authorization enforced at the right level?
- Are error responses consistent and non-leaking?
- Is rate limiting / throttling in place where needed?
- Are API contracts versioned and documented?

#### Business Logic / Domain
- Is business logic separated from transport and data access layers?
- Are domain models cohesive and well-bounded?
- Are there god objects or services doing too much?
- Is error handling consistent — wrapped, propagated, not swallowed?
- Are there side effects in functions that should be pure?

#### Data Access
- Are queries parameterized (no SQL injection)?
- Are transactions used appropriately (not too broad, not too narrow)?
- Are N+1 query patterns present?
- Is caching used where appropriate?
- Are migrations versioned and reversible?

#### Cross-Cutting
- Is logging structured and consistent?
- Are secrets managed securely (env vars, vault — not hardcoded)?
- Is configuration externalized?
- Are observability hooks (metrics, tracing) in place?

### Phase 3: Security Review

1. **Injection** — SQL, command, XSS, template injection vectors
2. **Auth/Authz** — broken access control, missing checks, privilege escalation
3. **Secrets** — hardcoded keys, tokens in source, .env in git
4. **Dependencies** — known vulnerable packages, outdated versions
5. **Data exposure** — sensitive data in logs, responses, or error messages
6. **CSRF/CORS** — misconfigured cross-origin policies
7. **Rate limiting** — missing on auth endpoints, API endpoints

### Phase 4: Performance Review

1. Identify hot paths and critical user journeys
2. Look for N+1 queries, missing indexes, unnecessary JOINs
3. Check for synchronous I/O that could be async
4. Look for unbounded queries (no LIMIT, no pagination)
5. Check for memory leaks (unclosed resources, growing caches)
6. Review large payload handling (streaming vs buffering)

### Phase 5: Maintainability Review

1. **Cohesion** — are modules focused on a single responsibility?
2. **Coupling** — are modules loosely coupled? Any circular dependencies?
3. **Consistency** — naming, error handling, patterns consistent across codebase?
4. **Testability** — can units be tested in isolation? Are dependencies injectable?
5. **Documentation** — are public APIs documented? Are complex decisions captured in ADRs?
6. **Dead code** — unused functions, unreachable branches, commented-out code

### Phase 6: Produce the Report

Write a structured Markdown report with:

```markdown
# Architecture Audit — [Project Name]

## Executive Summary
- Overall health: [Healthy / Needs Attention / Critical]
- Key strengths: ...
- Top risks: ...

## Findings

### Critical
| # | Finding | Layer | Impact | Recommendation |
|---|---------|-------|--------|----------------|

### High
| # | Finding | Layer | Impact | Recommendation |
|---|---------|-------|--------|----------------|

### Medium
| # | Finding | Layer | Impact | Recommendation |
|---|---------|-------|--------|----------------|

### Low
| # | Finding | Layer | Impact | Recommendation |
|---|---------|-------|--------|----------------|

## Architecture Diagram (text)
[ASCII or Mermaid diagram of the system]

## Dependency Graph
[Key modules and their dependencies]

## Recommendations Roadmap
1. [Immediate fixes]
2. [Short-term improvements]
3. [Long-term architectural changes]
```

## Quality Checks

- [ ] Every finding includes a file path or module reference
- [ ] Severity ratings are justified with concrete impact descriptions
- [ ] Recommendations are actionable (not vague "improve X")
- [ ] The report covers all 6 review phases
- [ ] Dead code and unused dependencies are identified
- [ ] Security findings include specific attack vectors
