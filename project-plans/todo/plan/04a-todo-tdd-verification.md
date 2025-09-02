# Phase 04a: Todo Service TDD Verification

## Phase ID

`PLAN-20250901-TODOAI.P04a`

## Prerequisites

- Required: Phase 04 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P04" src/backend/services/todoService.spec.ts`
- Expected files from previous phase:
  - `src/backend/services/todoService.spec.ts`

## Implementation Tasks

### Files to Modify

None - this is a verification phase

## Verification Requirements

Verify that todo service tests follow all TDD rules:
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
# Check todo service test file exists
test -f src/backend/services/todoService.spec.ts || exit 1

# Check for mock theater (sophisticated fraud)
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" src/backend/services/todoService.spec.ts && echo "FAIL: Mock verification found"

# Check for reverse testing
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" src/backend/services/todoService.spec.ts && echo "FAIL: Reverse testing found"

# Check for structure-only testing
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" src/backend/services/todoService.spec.ts | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"

# Verify behavioral assertions exist
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" src/backend/services/todoService.spec.ts > /dev/null || \
    echo "FAIL: Tests have no behavioral assertions"

# Count total tests and property-based tests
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

# Run tests - should fail naturally
npm test -- --grep "PLAN-20250901-TODOAI.P04" 2>&1 | head -20
# Should see: "Cannot read property 'X' of undefined" or similar natural failures
# NOT: "Error: NotYetImplemented" or mock-related failures
```

### Manual Verification Checklist

- [ ] Todo service tests file exists
- [ ] Tests verify real behavior transformations (not mocks)
- [ ] Tests fail naturally without NotYetImplemented patterns
- [ ] Tests properly tagged with plan markers
- [ ] Tests properly tagged with requirement markers
- [ ] At least 30% of tests are property-based
- [ ] No structure-only testing patterns detected
- [ ] No mock theater patterns detected
- [ ] No reverse testing patterns detected

## Success Criteria

- Todo service tests pass all verification checks
- Tests verify real behavior not mock interactions
- Tests naturally fail with meaningful errors
- Plan and requirement markers present in all tests
- Property-based testing threshold met (30%+)
- No anti-patterns detected

## Failure Recovery

If this phase fails:

1. Review todoService.spec.ts for mock theater, reverse testing, or structure-only patterns
2. Fix problematic tests to verify real behavior
3. Ensure proper plan and requirement tagging
4. Cannot proceed to Phase 05 until TDD verification passes

## Phase Completion Marker

Create: `project-plans/todo/.completed/P04a.md`