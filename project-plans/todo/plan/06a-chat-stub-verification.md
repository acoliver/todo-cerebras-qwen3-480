# Phase 06a: Chat Interface Stub Verification

## Phase ID

`PLAN-20250901-TODOAI.P06a`

## Prerequisites

- Required: Phase 06 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P06" src/backend/services/aiService.ts`
- Expected files from previous phase:
  - `src/backend/services/aiService.ts`
  - `src/backend/controllers/aiController.ts`

## Implementation Tasks

### Files to Modify

None - this is a verification phase

## Verification Requirements

This phase verifies that the AI service and controller stubs follow all rules:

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
npx tsc --noEmit src/backend/services/aiService.ts
npx tsc --noEmit src/backend/controllers/aiController.ts
# Expected: No errors

# Verify tests don't EXPECT NotYetImplemented (reverse testing)
grep -r "expect.*NotYetImplemented\|toThrow.*NotYetImplemented" test/
# Expected: No occurrences found

# Verify plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P06" src/backend/services/aiService.ts | wc -l
# Expected: 5+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P06" src/backend/controllers/aiController.ts | wc -l
# Expected: 3+ occurrences

# Verify requirement markers exist
grep -r "@requirement:REQ-002" src/backend/services/aiService.ts | wc -l
# Expected: 5+ occurrences

grep -r "@requirement:REQ-002" src/backend/controllers/aiController.ts | wc -l
# Expected: 3+ occurrences
```

### Manual Verification Checklist

- [ ] No TODO comments in src/backend/services/aiService.ts
- [ ] No TODO comments in src/backend/controllers/aiController.ts
- [ ] No duplicate versions of service or controller files
- [ ] aiService.ts compiles with strict TypeScript
- [ ] aiController.ts compiles with strict TypeScript
- [ ] All methods in aiService.ts have @plan markers
- [ ] All methods in aiController.ts have @plan markers
- [ ] All methods in aiService.ts have @requirement markers
- [ ] All methods in aiController.ts have @requirement markers
- [ ] Methods either throw Error('NotYetImplemented') or return appropriate empty values

## Success Criteria

- AI service and controller stubs pass all verification checks
- No TODO comments found in production code
- No duplicate versions found
- TypeScript compilation succeeds with strict mode for both files
- No reverse testing patterns detected
- All methods properly tagged with plan markers
- All methods properly tagged with requirement markers

## Failure Recovery

If this phase fails:

1. Review aiService.ts and aiController.ts for compliance issues
2. Fix any TODO comments or duplicate files
3. Ensure all methods are properly tagged
4. Cannot proceed to Phase 07 until stubs pass verification

## Phase Completion Marker

Create: `project-plans/todo/.completed/P06a.md`