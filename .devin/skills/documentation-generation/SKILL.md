---
name: documentation-generation
description: Generate or update documentation for code — function docs, API docs, README sections, and architecture overviews
allowed-tools:
  - read_file
  - grep_search
  - find_by_name
  - run_command
  - edit
  - write
triggers:
  - user
  - model
---

# Documentation Generation

## Purpose

Generate or update documentation for code. This skill can produce function-level docs, API endpoint documentation, README sections, and architecture overviews. It reads the code and writes clear, accurate documentation that stays in sync with the implementation.

## Instructions

1. **Determine the documentation type**
   - **Function/method docs** — Doc comments above each function
   - **API docs** — Endpoint reference with request/response examples
   - **README section** — Setup, usage, or configuration guide
   - **Architecture overview** — High-level system description with component relationships

2. **Read and understand the code**
   - Read all relevant source files
   - Identify public APIs, exported functions, and key types
   - Note dependencies and integration points
   - Check for existing documentation to update (don't duplicate)

3. **Generate documentation**

   ### Function/Method Docs
   - Write doc comments following the language convention:
     - **Go:** `// FunctionName does X. It takes Y and returns Z.`
     - **TypeScript:** `/** Description, @param, @returns, @throws */`
     - **Python:** `"""Description, Args:, Returns:, Raises:"""`
   - Document the "why", not just the "what"
   - Include examples for non-trivial functions

   ### API Docs
   - For each endpoint, document:
     - HTTP method and path
     - Request parameters (path, query, body)
     - Response format and status codes
     - Authentication requirements
     - Example request and response
   - Group endpoints by resource

   ### README Sections
   - Write for a new user — assume no prior knowledge
   - Include: purpose, prerequisites, installation, usage, configuration
   - Add code examples that actually work

   ### Architecture Overview
   - Describe the system at a high level
   - List major components and their responsibilities
   - Describe data flow and key interactions
   - Note technology choices and constraints

4. **Verify accuracy**
   - Cross-check documentation against the actual code
   - Ensure code examples are runnable
   - Verify all referenced files/functions exist

5. **Place documentation correctly**
   - Doc comments go in the source files
   - API docs go in a dedicated docs file or inline (depending on project convention)
   - README sections go in README.md or appropriate docs/ file

## Output Format

```
## Documentation Generation Summary

**Type:** [function docs / API docs / README / architecture]
**Files documented:** N
**Files created/modified:** N

### Documentation Created
| File | Type | Description |
|---|---|---|
| `src/auth.ts` | Function docs | Added JSDoc to 8 exported functions |
| `docs/api.md` | API docs | Documented 12 endpoints across 3 resources |
| `README.md` | README section | Added "Configuration" section |

### Verification
- [ ] All documented functions exist in code
- [ ] Code examples are runnable
- [ ] No outdated information retained
```

## Quality Checks

- [ ] Documentation matches the actual code behavior
- [ ] Code examples are tested/runnable
- [ ] Follows existing documentation conventions in the project
- [ ] No placeholders or TODOs left in output
- [ ] All referenced files/functions/paths exist
