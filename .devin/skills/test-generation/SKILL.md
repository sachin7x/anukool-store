---
name: test-generation
description: Generate unit tests for existing functions, methods, or modules — covers happy path, edge cases, and error scenarios
allowed-tools:
  - read_file
  - grep_search
  - find_by_name
  - run_command
  - write
  - edit
triggers:
  - user
  - model
---

# Test Generation

## Purpose

Generate comprehensive unit tests for existing code. Covers happy path, edge cases, error scenarios, and boundary conditions. Follows the existing test patterns and conventions in the project.

## Instructions

1. **Identify the target**
   - If the user specified a file/function, focus on that
   - If no target specified, find untested code:
     - **Go:** `go test -cover ./...` then check files with low coverage
     - **TypeScript:** `npx jest --coverage` then check uncovered files
     - **Python:** `pytest --cov` then check uncovered files

2. **Study existing test patterns**
   - Find existing tests in the project: `find . -name "*_test.go"`, `find . -name "*.test.ts"`, `find . -name "test_*.py"`
   - Read 2-3 existing test files to understand:
     - Naming conventions (e.g., `TestFunctionName_Scenario`)
     - Test structure (table-driven, AAA, given-when-then)
     - Assertion library used
     - Mock/stub patterns
     - Test helper utilities

3. **Analyze the target code**
   - Read the target file completely
   - Identify all public functions/methods
   - For each function, determine:
     - Inputs and their types
     - Outputs and expected behavior
     - Side effects (file I/O, network, state mutation)
     - Error conditions

4. **Generate test cases**
   For each function, generate tests for:

   - **Happy path** — typical/expected inputs
   - **Edge cases** — empty input, single item, maximum size, boundary values
   - **Error scenarios** — invalid input, nil/null, type mismatches, missing dependencies
   - **Concurrency** — if the function handles shared state (if applicable)

5. **Write the tests**
   - Follow the existing test patterns exactly
   - Use the project's assertion library
   - Use table-driven tests where appropriate (especially in Go)
   - Name tests descriptively: `TestCalculateScore_EmptyInput_ReturnsZero`

6. **Run the tests**
   - Execute the new tests and ensure they pass
   - Run the full test suite to check for regressions

## Multi-Language Patterns

### Go
```go
func TestFunctionName_Scenario(t *testing.T) {
    tests := []struct {
        name     string
        input    InputType
        expected OutputType
    }{
        {name: "happy path", input: ..., expected: ...},
        {name: "empty input", input: ..., expected: ...},
        {name: "nil input", input: nil, expected: ...},
    }
    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got := FunctionName(tt.input)
            assert.Equal(t, tt.expected, got)
        })
    }
}
```

### TypeScript
```typescript
describe('functionName', () => {
  it('should handle happy path', () => {
    expect(functionName(validInput)).toBe(expectedOutput);
  });
  it('should handle empty input', () => {
    expect(functionName([])).toBe(0);
  });
  it('should throw on invalid input', () => {
    expect(() => functionName(null)).toThrow();
  });
});
```

### Python
```python
def test_function_name_happy_path():
    assert function_name(valid_input) == expected_output

def test_function_name_empty_input():
    assert function_name([]) == 0

def test_function_name_invalid_input():
    with pytest.raises(ValueError):
        function_name(None)
```

## Output Format

```
## Test Generation Summary

**Target:** [file or function]
**Tests generated:** N
**Tests passed:** N/N

### Test Files Created/Modified
- `path/to/test_file` — N tests

### Coverage
- **Before:** N%
- **After:** N%

### Test Cases
| Test Name | Scenario | Status |
|---|---|---|
| TestFunction_HappyPath | Normal input | PASS |
| TestFunction_EmptyInput | Empty array | PASS |
| TestFunction_NilInput | Nil pointer | PASS |
```

## Quality Checks

- [ ] Tests follow existing project patterns
- [ ] Happy path covered for all public functions
- [ ] Edge cases covered (empty, nil, boundary)
- [ ] Error scenarios covered
- [ ] All new tests pass
- [ ] Full test suite passes (no regressions)
- [ ] No hardcoded secrets or environment-specific values
