# Phase 18a: Error Handler Stub Verification

## Phase ID

`PLAN-20250901-TODOAI.P18a`

## Prerequisites

- Required: Phase 18 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P18" src/backend/services/errorHandler.ts`
- Expected files from previous phase:
  - `src/backend/services/errorHandler.ts`
  - `src/frontend/components/ErrorDisplay.tsx`

## Implementation Tasks

### Files to Modify

None - this is a verification phase

## Verification Requirements

This phase verifies that the error handling stubs follow all rules:

- Stubs can throw NotYetImplemented OR return empty values
- Tests MUST NOT expect/catch NotYetImplemented (no reverse testing)
- Tests will fail naturally when stub throws or returns empty
- Files are UPDATED not created as new versions
- No TODO comments in production code
- No duplicate versions created
- Code compiles with strict TypeScript

## Verification Commands

```bash
# Check for TODO comments (NotYetImplemented is OK in stubs)
grep -r "TODO" src/
# Expected: No TODO comments found

# Check for version duplication
find src -name "*V2*" -o -name "*New*" -o -name "*Copy*"
# Expected: No duplicate versions found

# Verify TypeScript compiles
npx tsc --noEmit src/backend/services/errorHandler.ts
npx tsc --noEmit src/frontend/components/ErrorDisplay.tsx
# Expected: No errors

# Verify tests don't EXPECT NotYetImplemented (reverse testing)
grep -r "expect.*NotYetImplemented\|toThrow.*NotYetImplemented" test/
# Expected: No occurrences found

# Verify plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P18" src/backend/services/errorHandler.ts | wc -l
# Expected: 3+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P18" src/frontend/components/ErrorDisplay.tsx | wc -l
# Expected: 1+ occurrences

# Verify requirement markers exist
grep -r "@requirement:REQ-005" . | wc -l
# Expected: 5+ occurrences
```

### Manual Verification Checklist

- [ ] No TODO comments in src/backend/services/errorHandler.ts
- [ ] No TODO comments in src/frontend/components/ErrorDisplay.tsx
- [ ] No duplicate versions of error handling files
- [ ] errorHandler.ts compiles with strict TypeScript
- [ ] ErrorDisplay.tsx compiles with strict TypeScript
- [ ] All methods in errorHandler.ts have @plan markers
- [ ] ErrorDisplay component has @plan markers
- [ ] All methods in errorHandler.ts have @requirement markers
- [ ] ErrorDisplay component has @requirement markers
- [ ] Methods either throw Error('NotYetImplemented') or return appropriate empty values
- [ ] ErrorDisplay either throws NotYetImplemented or returns appropriate empty JSX

## Success Criteria

- Error handling stubs pass all verification checks
- No TODO comments found in production code
- No duplicate versions found
- TypeScript compilation succeeds with strict mode for both files
- No reverse testing patterns detected
- All methods properly tagged with plan markers
- All methods properly tagged with requirement markers

## Failure Recovery

If this phase fails:

1. Review errorHandler.ts and ErrorDisplay.tsx for compliance issues
2. Fix any TODO comments or duplicate files
3. Ensure all methods are properly tagged
4. Cannot proceed to Phase 19 until stubs pass verification

## Phase Completion Marker

Create: `project-plans/todo/.completed/P18a.md`