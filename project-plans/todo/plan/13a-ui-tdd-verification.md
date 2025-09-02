# Phase 13a: UI Components TDD Verification

## Phase ID

`PLAN-20250901-TODOAI.P13a`

## Prerequisites

- Required: Phase 13 completed
- Verification: `find src/frontend/components -name "*.spec.tsx" -exec grep -l "@plan:PLAN-20250901-TODOAI.P13" {} \; | wc -l`
- Expected files from previous phase:
  - `src/frontend/components/TodoList.spec.tsx`
  - `src/frontend/components/TodoItem.spec.tsx`
  - `src/frontend/components/ChatInterface.spec.tsx`
  - `src/frontend/components/DotMatrixPaper.spec.tsx`

## Implementation Tasks

### Files to Modify

None - this is a verification phase

## Verification Requirements

Verify that UI component tests follow all TDD rules:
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
# Check all UI test files exist
test -f src/frontend/components/TodoList.spec.tsx || exit 1
test -f src/frontend/components/TodoItem.spec.tsx || exit 1
test -f src/frontend/components/ChatInterface.spec.tsx || exit 1
test -f src/frontend/components/DotMatrixPaper.spec.tsx || exit 1

# Check for mock theater (sophisticated fraud)
find src/frontend/components -name "*.spec.tsx" -exec grep -l "toHaveBeenCalled\|toHaveBeenCalledWith" {} \; && echo "FAIL: Mock verification found"

# Check for reverse testing
find src/frontend/components -name "*.spec.tsx" -exec grep -l "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" {} \; && echo "FAIL: Reverse testing found"

# Check for structure-only testing
find src/frontend/components -name "*.spec.tsx" -exec grep -l "toHaveProperty\|toBeDefined\|toBeUndefined" {} \; | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"

# Verify behavioral assertions exist
for file in src/frontend/components/*.spec.tsx; do
  grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" "$file" > /dev/null || \
    echo "FAIL: $file has no behavioral assertions"
done

# Count total tests and property-based tests
TOTAL=$(find src/frontend/components -name "*.spec.tsx" -exec grep -c "it(" {} \; | awk '{s+=$1} END {print s}')
PROPERTY=$(find src/frontend/components -name "*.spec.tsx" -exec grep -c "test\.prop\(" {} \; | awk '{s+=$1} END {print s}')
PERCENTAGE=$((PROPERTY * 100 / TOTAL))
test $PERCENTAGE -lt 30 && echo "FAIL: Only $PERCENTAGE% property tests (need 30%)"

# Verify plan markers exist
find src/frontend/components -name "*.spec.tsx" -exec grep -l "@plan:PLAN-20250901-TODOAI.P13" {} \; | wc -l
# Expected: 4 files

# Verify requirement markers exist
grep -r "@requirement:REQ-00[1-3]" src/frontend/components/ | wc -l
# Expected: 20+ occurrences

# Run tests - should fail naturally
npm test -- --grep "PLAN-20250901-TODOAI.P13" 2>&1 | head -20
# Should see: "Cannot read property 'X' of undefined" or similar natural failures
# NOT: "Error: NotYetImplemented" or mock-related failures
```

### Manual Verification Checklist

- [ ] TodoList tests file exists
- [ ] TodoItem tests file exists
- [ ] ChatInterface tests file exists
- [ ] DotMatrixPaper tests file exists
- [ ] Tests verify real behavior transformations (not mocks)
- [ ] Tests fail naturally without NotYetImplemented patterns
- [ ] Tests properly tagged with plan markers
- [ ] Tests properly tagged with requirement markers
- [ ] At least 30% of tests are property-based
- [ ] No structure-only testing patterns detected
- [ ] No mock theater patterns detected
- [ ] No reverse testing patterns detected
- [ ] All four component test files present

## Success Criteria

- UI component tests pass all verification checks
- Tests verify real behavior not mock interactions
- Tests naturally fail with meaningful errors
- Plan and requirement markers present in all tests
- Property-based testing threshold met (30%+)
- No anti-patterns detected

## Failure Recovery

If this phase fails:

1. Review all UI test files for mock theater, reverse testing, or structure-only patterns
2. Fix problematic tests to verify real behavior
3. Ensure proper plan and requirement tagging
4. Cannot proceed to Phase 14 until TDD verification passes

## Phase Completion Marker

Create: `project-plans/todo/.completed/P13a.md`