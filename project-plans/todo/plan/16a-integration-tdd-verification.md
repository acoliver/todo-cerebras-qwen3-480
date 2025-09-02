# Phase 16a: Integration TDD Verification

## Phase ID

`PLAN-20250901-TODOAI.P16a`

## Prerequisites

- Required: Phase 16 completed
- Verification: `find . -name "*.spec.ts*" -exec grep -l "@plan:PLAN-20250901-TODOAI.P16" {} \; | wc -l`
- Expected files from previous phase:
  - `src/backend/controllers/todoController.spec.ts`
  - `src/frontend/App.spec.tsx`
  - `src/backend/server.spec.ts`

## Implementation Tasks

### Files to Modify

None - this is a verification phase

## Verification Requirements

Verify that integration component tests follow all TDD rules:
- Tests expect REAL BEHAVIOR that doesn't exist yet
- NO testing for NotYetImplemented
- NO reverse tests (expect().not.toThrow())
- Tests naturally fail with "Cannot read property" or "is not a function"
- Tests verify actual behavior transformations
- Tests properly tagged with plan and requirement markers
- At least 30% of tests are property-based
- No mock theater or structure-only testing

## Verification Commands

```bash
# Check all integration test files exist
test -f src/backend/controllers/todoController.spec.ts || exit 1
test -f src/frontend/App.spec.tsx || exit 1
test -f src/backend/server.spec.ts || exit 1

# Check for mock theater (sophisticated fraud)
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" src/backend/controllers/todoController.spec.ts && echo "FAIL: Mock verification found"
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" src/frontend/App.spec.tsx && echo "FAIL: Mock verification found"
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" src/backend/server.spec.ts && echo "FAIL: Mock verification found"

# Check for reverse testing
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" src/backend/controllers/todoController.spec.ts && echo "FAIL: Reverse testing found"
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" src/frontend/App.spec.tsx && echo "FAIL: Reverse testing found"
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" src/backend/server.spec.ts && echo "FAIL: Reverse testing found"

# Check for structure-only testing
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" src/backend/controllers/todoController.spec.ts | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" src/frontend/App.spec.tsx | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" src/backend/server.spec.ts | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"

# Verify behavioral assertions exist
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" src/backend/controllers/todoController.spec.ts > /dev/null || \
    echo "FAIL: TodoController tests have no behavioral assertions"
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" src/frontend/App.spec.tsx > /dev/null || \
    echo "FAIL: App tests have no behavioral assertions"
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" src/backend/server.spec.ts > /dev/null || \
    echo "FAIL: Server tests have no behavioral assertions"

# Count total tests and property-based tests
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

# Run tests - should fail naturally
npm test -- --grep "PLAN-20250901-TODOAI.P16" 2>&1 | head -20
# Should see: "Cannot read property 'X' of undefined" or similar natural failures
# NOT: "Error: NotYetImplemented" or mock-related failures
```

### Manual Verification Checklist

- [ ] TodoController tests file exists
- [ ] App tests file exists
- [ ] Server tests file exists
- [ ] Tests verify real behavior transformations (not mocks)
- [ ] Tests fail naturally without NotYetImplemented patterns
- [ ] Tests properly tagged with plan markers
- [ ] Tests properly tagged with requirement markers
- [ ] At least 30% of tests are property-based
- [ ] No structure-only testing patterns detected
- [ ] No mock theater patterns detected
- [ ] No reverse testing patterns detected

## Success Criteria

- Integration component tests pass all verification checks
- Tests verify real behavior not mock interactions
- Tests naturally fail with meaningful errors
- Plan and requirement markers present in all tests
- Property-based testing threshold met (30%+)
- No anti-patterns detected

## Failure Recovery

If this phase fails:

1. Review all integration test files for mock theater, reverse testing, or structure-only patterns
2. Fix problematic tests to verify real behavior
3. Ensure proper plan and requirement tagging
4. Cannot proceed to Phase 17 until TDD verification passes

## Phase Completion Marker

Create: `project-plans/todo/.completed/P16a.md`