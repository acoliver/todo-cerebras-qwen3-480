# Phase 04: Todo Service TDD

## Phase ID

`PLAN-20250901-TODOAI.P04`

## Prerequisites

- Required: Phase 03 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P03" src/backend/services/todoService.ts`
- Expected files from previous phase:
  - `src/backend/services/todoService.ts`
  - `src/backend/types.ts`

## Implementation Tasks

### Files to Create

- `src/backend/services/todoService.spec.ts` - Comprehensive behavioral tests for todo service
  - MUST include: `@plan:PLAN-20250901-TODOAI.P04`
  - MUST include: `@requirement:REQ-001.1,REQ-001.2,REQ-001.3,REQ-001.4,REQ-001.5`
  
### Files to Modify

None in this phase

## Implementation Details

Write comprehensive BEHAVIORAL tests for todo service based on:
- specification.md requirements [REQ-001]
- analysis/pseudocode/todo-service.md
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
    * @scenario User adds new todo item
    * @given { text: 'Complete project plan' }
    * @when addTodo() is called
    * @then Returns new TodoItem with correct properties
    * @and Item is stored in service
    */

Create 15-20 BEHAVIORAL tests covering:
- Input → Output transformations for each requirement
- State changes and side effects
- Error conditions with specific error types/messages
- Integration between components (real, not mocked)
- Persistence behavior for localStorage

Include 30% PROPERTY-BASED tests:
test.prop([fc.string(), fc.boolean()])('handles any valid todo text', (text, includeCompleted) => {
  const result = todoService.getTodos(includeCompleted);
  expect(Array.isArray(result)).toBe(true);
});

## Required Code Markers

Every test created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P04
 * @requirement REQ-001.1
 */
```

## Verification Commands

### Automated Checks

```bash
# Check for mock theater (sophisticated fraud)
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" src/backend/services/todoService.spec.ts && echo "FAIL: Mock verification found"

# Check for reverse testing
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" src/backend/services/todoService.spec.ts && echo "FAIL: Reverse testing found"

# Check for structure-only testing
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" src/backend/services/todoService.spec.ts | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"

# Verify behavioral assertions
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" src/backend/services/todoService.spec.ts > /dev/null || \
    echo "FAIL: Tests have no behavioral assertions"

# Verify 30% property-based tests
TOTAL=$(grep -c "it(" src/backend/services/todoService.spec.ts)
PROPERTY=$(grep -c "test\.prop\(" src/backend/services/todoService.spec.ts)
PERCENTAGE=$((PROPERTY * 100 / TOTAL))
test $PERCENTAGE -lt 30 && echo "FAIL: Only $PERCENTAGE% property tests (need 30%)"

# Verify plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P04" src/backend/services/todoService.spec.ts | wc -l
# Expected: 15+ occurrences

# Verify requirement markers exist
grep -r "@requirement:REQ-001" src/backend/services/todoService.spec.ts | wc -l
# Expected: 15+ occurrences
```

### Manual Verification Checklist

- [ ] Todo service test file created
- [ ] 15-20 behavioral tests implemented
- [ ] All methods tested with real data flows
- [ ] No mocks used for verification
- [ ] No reverse testing patterns
- [ ] At least 30% property-based tests included
- [ ] All tests tagged with plan and requirement IDs
- [ ] Each test has Behavior-Driven comment format
- [ ] Error conditions tested with specific types/messages
- [ ] Persistence behavior tested with localStorage

## Success Criteria

- Todo service tests comprehensively cover all requirements
- Tests verify real behavior, not mock interactions
- At least 30% of tests are property-based
- Tests naturally fail with "Cannot read property" or "is not a function" messages
- All tests properly tagged with plan and requirement IDs

## Failure Recovery

If this phase fails:

1. `git checkout -- src/backend/services/todoService.spec.ts`
2. Re-read specification and pseudocode
3. Re-create tests following correct behavioral patterns
4. Cannot proceed to Phase 05 until TDD phase passes verification

## Phase Completion Marker

Create: `project-plans/todo/.completed/P04.md`