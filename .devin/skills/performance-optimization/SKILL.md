---
name: performance-optimization
description: Identify and fix performance bottlenecks — analyze hot paths, reduce allocations, optimize queries, and measure improvements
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

# Performance Optimization

## Purpose

Systematically identify performance bottlenecks in a codebase, propose and implement optimizations, and measure the impact. Focus on data-driven analysis rather than premature optimization.

## Instructions

1. **Identify the performance concern** — Ask the user what's slow (page load, API response, build time, test suite, etc.)
2. **Profile or measure the current performance** — Use timing, profiling tools, or benchmarks to establish a baseline
3. **Identify hot paths** — Find the code that runs most frequently or takes the most time
4. **Analyze bottlenecks** — Categorize each bottleneck:
   - **Database** — N+1 queries, missing indexes, unnecessary joins
   - **Memory** — Unnecessary allocations, large object retention, memory leaks
   - **CPU** — Expensive computations, redundant work, inefficient algorithms
   - **I/O** — Blocking calls, missing async/await, sequential vs parallel
   - **Bundle** — Large imports, tree-shaking failures, missing code splitting
5. **Propose optimizations** — For each bottleneck, propose a specific fix with expected impact
6. **Implement the highest-impact fix first** — Make the change, then measure
7. **Verify improvement** — Re-run the benchmark and compare to baseline
8. **Repeat** — Move to the next bottleneck

## Context

### What to look for

- Database queries inside loops (N+1 problem)
- Synchronous I/O that could be async
- Unnecessary re-renders (React) or re-computations
- Missing database indexes on frequently queried columns
- Large dependencies imported when only a small part is used
- Missing pagination on list endpoints
- Unbounded caching (memory growth)
- Expensive operations in hot loops (string concatenation, regex compilation)

### What to avoid

- Optimizing code that isn't measurably slow
- Adding complexity for marginal gains
- Breaking existing tests or APIs
- Micro-optimizations at the expense of readability

## Output Format

```
## Performance Analysis

### Baseline
- Metric: <what was measured>
- Before: <value>

### Bottlenecks Found
| # | Location | Type | Impact | Fix |
|---|---|---|---|---|
| 1 | <file>:<line> | Database | High | Add index on `user_id` |
| 2 | <file>:<line> | Memory | Medium | Reuse buffer |

### Changes Made
- <file>: <what was changed and why>

### Results
- After: <value>
- Improvement: <percentage or factor>

### Remaining Bottlenecks
- <list of lower-priority items for future work>
```

## Quality Checks

- [ ] Baseline measurement taken before changes
- [ ] Bottlenecks categorized by type and impact
- [ ] Highest-impact fix implemented first
- [ ] Improvement measured after each change
- [ ] All tests still pass
- [ ] No readability regressions without justification
