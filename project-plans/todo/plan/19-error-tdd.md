# Phase 19: Error Handler TDD

## Phase ID

`PLAN-20250901-TODOAI.P19`

## Prerequisites

- Required: Phase 18 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P18" src/backend/services/errorHandler.ts`
- Expected files from previous phase:
  - `src/backend/services/errorHandler.ts`
  - `src/frontend/components/ErrorDisplay.tsx`

## Implementation Tasks

### Files to Create

- `src/backend/services/errorHandler.spec.ts` - Comprehensive behavioral tests for error handler service
  - MUST include: `@plan:PLAN-20250901-TODOAI.P19`
  - MUST include: `@requirement:REQ-005.1,REQ-005.2`

- `src/frontend/components/ErrorDisplay.spec.tsx` - Behavioral tests for error display component
  - MUST include: `@plan:PLAN-20250901-TODOAI.P19`
  - MUST include: `@requirement:REQ-005.1,REQ-005.2`

### Files to Modify

None in this phase

## Implementation Details

Write comprehensive BEHAVIORAL tests for error handling components based on:
- specification.md requirements [REQ-005]
- analysis/pseudocode/error-handler.md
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
    * @requirement REQ-005.1
    * @scenario AI service returns error
    * @given { error: new Error('Service unavailable') }
    * @when handleAIError() is called
    * @then Returns user-friendly error message
    * @and Message contains guidance for retrying
    */

Create 10-15 BEHAVIORAL tests covering:
- Input → Output transformations for error handling requirements
- Error message formatting and user guidance
- Different error types from AI service
- Different error types from config service
- Error display component behavior
- Integration between error service and display component

Include 30% PROPERTY-BASED tests:
test.prop([fc.string()])('error handler processes any valid error message', (errorMessage) => {
  const result = errorHandler.handleAIError(new Error(errorMessage));
  expect(typeof result).toBe('string');
});

## Required Code Markers

Every test created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P19
 * @requirement REQ-005.1
 */
```

## Verification Commands

### Automated Checks

```bash
# Check for mock theater (sophisticated fraud)
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" src/backend/services/errorHandler.spec.ts && echo "FAIL: Mock verification found"
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" src/frontend/components/ErrorDisplay.spec.tsx && echo "FAIL: Mock verification found"

# Check for reverse testing
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" src/backend/services/errorHandler.spec.ts && echo "FAIL: Reverse testing found"
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" src/frontend/components/ErrorDisplay.spec.tsx && echo "FAIL: Reverse testing found"

# Check for structure-only testing
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" src/backend/services/errorHandler.spec.ts | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" src/frontend/components/ErrorDisplay.spec.tsx | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"

# Verify behavioral assertions
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" src/backend/services/errorHandler.spec.ts > /dev/null || \
    echo "FAIL: Tests have no behavioral assertions"
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" src/frontend/components/ErrorDisplay.spec.tsx > /dev/null || \
    echo "FAIL: Tests have no behavioral assertions"

# Verify 30% property-based tests
TOTAL=$(($(grep -c "it(" src/backend/services/errorHandler.spec.ts) + $(grep -c "it(" src/frontend/components/ErrorDisplay.spec.tsx)))
PROPERTY=$(($(grep -c "test\.prop\(" src/backend/services/errorHandler.spec.ts) + $(grep -c "test\.prop\(" src/frontend/components/ErrorDisplay.spec.tsx)))
PERCENTAGE=$((PROPERTY * 100 / TOTAL))
test $PERCENTAGE -lt 30 && echo "FAIL: Only $PERCENTAGE% property tests (need 30%)"

# Verify plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P19" src/backend/services/errorHandler.spec.ts | wc -l
# Expected: 3+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P19" src/frontend/components/ErrorDisplay.spec.tsx | wc -l
# Expected: 2+ occurrences

# Verify requirement markers exist
grep -r "@requirement:REQ-005" . | wc -l
# Expected: 10+ occurrences
```

### Manual Verification Checklist

- [ ] ErrorHandler test file created
- [ ] ErrorDisplay test file created
- [ ] 10-15 behavioral tests implemented across both files
- [ ] All methods tested with real data flows
- [ ] No mocks used for verification
- [ ] No reverse testing patterns
- [ ] At least 30% property-based tests included
- [ ] All tests tagged with plan and requirement IDs
- [ ] Each test has Behavior-Driven comment format
- [ ] Error conditions tested with specific types/messages
- [ ] Integration between service and component tested

## Success Criteria

- Error handling tests comprehensively cover all requirements
- Tests verify real behavior, not mock interactions
- At least 30% of tests are property-based
- Tests naturally fail with "Cannot read property" or "is not a function" messages
- All tests properly tagged with plan and requirement IDs

## Failure Recovery

If this phase fails:

1. `git checkout -- src/backend/services/errorHandler.spec.ts`
2. `git checkout -- src/frontend/components/ErrorDisplay.spec.tsx`
3. Re-read specification and pseudocode
4. Re-create tests following correct behavioral patterns
5. Cannot proceed to Phase 20 until TDD phase passes verification

## Phase Completion Marker

Create: `project-plans/todo/.completed/P19.md`