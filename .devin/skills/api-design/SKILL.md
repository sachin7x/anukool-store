---
name: api-design
description: Design clean, consistent REST or GraphQL APIs — define endpoints, schemas, error handling, and generate OpenAPI spec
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

# API Design

## Purpose

Design clean, consistent, and well-documented APIs. Covers REST and GraphQL, schema definition, error handling, pagination, authentication, and OpenAPI spec generation.

## Instructions

1. **Understand the requirements** — What resources need to be exposed? What operations are needed?
2. **Choose the API style** — REST (resource-oriented) or GraphQL (query-oriented)
3. **Define resources/types** — Identify the core entities and their relationships
4. **Design endpoints/operations:**
   - REST: `GET /resources`, `POST /resources`, `GET /resources/:id`, `PATCH /resources/:id`, `DELETE /resources/:id`
   - GraphQL: `Query.resources`, `Mutation.createResource`, etc.
5. **Define schemas** — Request bodies, response bodies, query params, path params
6. **Design error handling** — Consistent error envelope, HTTP status codes, error codes
7. **Design pagination** — Cursor-based (recommended) or offset-based
8. **Design authentication** — API keys, OAuth, JWT, etc.
9. **Generate OpenAPI spec** — For REST APIs, generate a complete `openapi.yaml`
10. **Write examples** — Request/response examples for each endpoint

## Context

### What to look for

- Consistent naming (camelCase for JSON fields, plural nouns for REST resources)
- Proper HTTP status codes (200, 201, 204, 400, 401, 403, 404, 409, 422, 500)
- Idempotency for PUT and DELETE
- Versioning strategy (URL path, header, or query param)
- Rate limiting headers
- Pagination metadata in responses

### What to avoid

- Mixing concerns (e.g., authentication logic in resource handlers)
- Inconsistent error formats between endpoints
- Exposing internal database IDs when UUIDs are more appropriate
- Missing validation on request bodies
- Over-fetching (returning more data than needed)

## Output Format

```
## API Design: <api name>

### Style
<REST / GraphQL>

### Resources
| Resource | Endpoints | Description |
|---|---|---|
| User | GET, POST, PATCH, DELETE | User management |

### Error Envelope
<JSON example of error response>

### Authentication
<strategy description>

### Pagination
<strategy description>

### OpenAPI Spec
<path to generated spec or inline YAML>

### Example Requests
<curl examples for key endpoints>
```

## Quality Checks

- [ ] All resources and operations defined
- [ ] Schemas include request and response bodies
- [ ] Error handling is consistent across all endpoints
- [ ] Pagination strategy defined for list endpoints
- [ ] Authentication strategy defined
- [ ] OpenAPI spec generated (for REST)
- [ ] Example requests/responses provided
- [ ] Naming conventions are consistent
