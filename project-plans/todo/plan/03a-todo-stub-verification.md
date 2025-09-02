# Phase 03a: Todo Service Stub Verification

## Phase ID

`PLAN-20250901-TODOAI.P03a`

## Prerequisites

- Required: Phase 03 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P03" src/backend/services/todoService.ts`
- Expected files from previous phase:
  - `src/backend/services/todoService.ts`
  - `src/backend/types.ts`

## Implementation Tasks

### Files to Modify

None - this is a verification phase

## Verification Requirements

This phase verifies that the todo service stub follows all rules:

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
npx tsc --noEmit src/backend/services/todoService.ts
# Expected: No errors

# Verify tests don't EXPECT NotYetImplemented (reverse testing)
grep -r "expect.*NotYetImplemented\|toThrow.*NotYetImplemented" test/
# Expected: No occurrences found

# Verify plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P03" src/backend/services/todoService.ts | wc -l
# Expected: 8+ occurrences

# Verify requirement markers exist
grep -r "@requirement:REQ-001" src/backend/services/todoService.ts | wc -l
# Expected: 8+ occurrences
```

### Manual Verification Checklist

- [ ] No TODO comments in src/backend/services/todoService.ts
- [ ] No duplicate versions of service files
- [ ] todoService.ts compiles with strict TypeScript
- [ ] All methods in todoService.ts have @plan markers
- [ ] All methods in todoService.ts have @requirement markers
- [ ] Methods either throw Error('NotYetImplemented') or return appropriate empty values
- [ ] TodoItem type defined in src/backend/types.ts
- [ ] todoService.ts contains 8 methods as required by specification

## Success Criteria

- Todo service stub passes all verification checks
- No TODO comments found in production code
- No duplicate versions found
- TypeScript compilation succeeds with strict mode
- No reverse testing patterns detected
- All methods properly tagged with plan markers
- All methods properly tagged with requirement markers

## Failure Recovery

If this phase fails:

1. Review todoService.ts and types.ts for compliance issues
2. Fix any TODO comments or duplicate files
3. Ensure all methods are properly tagged
4. Cannot proceed to Phase 04 until stub passes verification

## Phase Completion Marker

Create: `project-plans/todo/.completed/P03a.md`