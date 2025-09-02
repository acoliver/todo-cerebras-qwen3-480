# Phase 16: Integration TDD

## Phase ID

`PLAN-20250901-TODOAI.P16`

## Prerequisites

- Required: Phase 15 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P15" src/backend/controllers/todoController.ts`
- Expected files from previous phase:
  - `src/backend/controllers/todoController.ts`
  - `src/frontend/App.tsx`
  - `src/backend/server.ts`

## Implementation Tasks

### Files to Create

- `src/backend/controllers/todoController.spec.ts` - Comprehensive behavioral tests for todo controller
  - MUST include: `@plan:PLAN-20250901-TODOAI.P16`
  - MUST include: `@requirement:REQ-001`

- `src/frontend/App.spec.tsx` - Behavioral tests for main application integration
  - MUST include: `@plan:PLAN-20250901-TODOAI.P16`
  - MUST include: `@requirement:REQ-001,REQ-002,REQ-003`

- `src/backend/server.spec.ts` - Behavioral tests for server startup and integration
  - MUST include: `@plan:PLAN-20250901-TODOAI.P16`
  - MUST include: `@requirement:REQ-004,REQ-005`

### Files to Modify

None in this phase

## Implementation Details

Write comprehensive BEHAVIORAL tests for integration components based on:
- specification.md requirements
- analysis/pseudocode components
- Example data from specification

MANDATORY RULES:
1. Test ACTUAL BEHAVIOR with real data flows
2. NEVER test for NotYetImplemented or stub behavior
3. Each test must transform INPUT → OUTPUT based on requirements
4. NO tests that just verify mocks were called
5. NO tests that only check object structure exists
6. NO reverse tests (expect().not.toThrow())
7. Each test must have Behavior-Driven comment:
   /**
    * @requirement REQ-001.1
    * @scenario User fetches todo list through API
    * @given { includeCompleted: true }
    * @when GET /api/todos is called
    * @then Returns array of TodoItem objects
    * @and Each item matches schema validation
    */

Create 15-20 BEHAVIORAL tests covering:
- Input → Output transformations for each requirement
- API endpoint behavior with real HTTP requests
- Application state changes and component interactions
- Server startup and configuration loading
- Error conditions with specific error types/messages
- Integration between frontend and backend
- Data flow between all components

Include 30% PROPERTY-BASED tests:
test.prop([fc.string(), fc.date()])('server handles any valid port and startup time', (port, time) => {
  const server = createServer({ port: parseInt(port) });
  expect(server).toBeInstanceOf(Server);
});

## Required Code Markers

Every test created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P16
 * @requirement REQ-001.1
 */
```

## Verification Commands

### Automated Checks

```bash
# Check for mock theater (sophisticated fraud)
find . -name "*.spec.ts*" -exec grep -l "toHaveBeenCalled\|toHaveBeenCalledWith" {} \; && echo "FAIL: Mock verification found"

# Check for reverse testing
find . -name "*.spec.ts*" -exec grep -l "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" {} \; && echo "FAIL: Reverse testing found"

# Check for structure-only testing
find . -name "*.spec.ts*" -exec grep -l "toHaveProperty\|toBeDefined\|toBeUndefined" {} \; | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"

# Verify behavioral assertions
for file in src/backend/controllers/todoController.spec.ts src/frontend/App.spec.tsx src/backend/server.spec.ts; do
  grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" "$file" > /dev/null || \
    echo "FAIL: $file has no behavioral assertions"
done

# Verify 30% property-based tests
TOTAL=$(find . -name "*.spec.ts*" -exec grep -c "it(" {} \; | awk '{s+=$1} END {print s}')
PROPERTY=$(find . -name "*.spec.ts*" -exec grep -c "test\.prop\(" {} \; | awk '{s+=$1} END {print s}')
PERCENTAGE=$((PROPERTY * 100 / TOTAL))
test $PERCENTAGE -lt 30 && echo "FAIL: Only $PERCENTAGE% property tests (need 30%)"

# Verify plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P16" src/backend/controllers/todoController.spec.ts | wc -l
# Expected: 5+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P16" src/frontend/App.spec.tsx | wc -l
# Expected: 1+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P16" src/backend/server.spec.ts | wc -l
# Expected: 1+ occurrences

# Verify requirement markers exist
grep -r "@requirement:REQ-00[1-5]" . | wc -l
# Expected: 30+ occurrences across all files
```

### Manual Verification Checklist

- [ ] TodoController test file created
- [ ] App test file created
- [ ] Server test file created
- [ ] 15-20 behavioral tests implemented across all files
- [ ] All components tested with real data flows
- [ ] No mocks used for verification
- [ ] No reverse testing patterns
- [ ] At least 30% property-based tests included
- [ ] All tests tagged with plan and requirement IDs
- [ ] Each test has Behavior-Driven comment format
- [ ] Error conditions tested with specific types/messages
- [ ] Integration between all components tested
- [ ] API endpoints properly tested with HTTP requests
- [ ] Frontend components properly tested with state flows

## Success Criteria

- Integration component tests comprehensively cover all requirements
- Tests verify real behavior, not mock interactions
- At least 30% of tests are property-based
- Tests naturally fail with "Cannot read property" or "is not a function" messages
- All tests properly tagged with plan and requirement IDs

## Failure Recovery

If this phase fails:

1. `git checkout -- src/backend/controllers/todoController.spec.ts`
2. `git checkout -- src/frontend/App.spec.tsx`
3. `git checkout -- src/backend/server.spec.ts`
4. Re-read specification and related pseudocode files
5. Re-create tests following correct behavioral patterns
6. Cannot proceed to Phase 17 until TDD phase passes verification

## Phase Completion Marker

Create: `project-plans/todo/.completed/P16.md`