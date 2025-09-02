# Phase 15a: Integration Stub Verification

## Phase ID

`PLAN-20250901-TODOAI.P15a`

## Prerequisites

- Required: Phase 15 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P15" src/backend/controllers/todoController.ts`
- Expected files from previous phase:
  - `src/backend/controllers/todoController.ts`
  - `src/frontend/App.tsx`
  - `src/backend/server.ts`

## Implementation Tasks

### Files to Modify

None - this is a verification phase

## Verification Requirements

This phase verifies that the integration stubs follow all rules:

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
npx tsc --noEmit src/backend/controllers/todoController.ts
npx tsc --noEmit src/frontend/App.tsx
npx tsc --noEmit src/backend/server.ts
# Expected: No errors

# Verify tests don't EXPECT NotYetImplemented (reverse testing)
grep -r "expect.*NotYetImplemented\|toThrow.*NotYetImplemented" test/
# Expected: No occurrences found

# Verify plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P15" src/backend/controllers/todoController.ts | wc -l
# Expected: 5+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P15" src/frontend/App.tsx | wc -l
# Expected: 1+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P15" src/backend/server.ts | wc -l
# Expected: 1+ occurrences

# Verify requirement markers exist
grep -r "@requirement:REQ-00[1-5]" . | wc -l
# Expected: 25+ occurrences across all files
```

### Manual Verification Checklist

- [ ] No TODO comments in src/backend/controllers/todoController.ts
- [ ] No TODO comments in src/frontend/App.tsx
- [ ] No TODO comments in src/backend/server.ts
- [ ] No duplicate versions of integration files
- [ ] todoController.ts compiles with strict TypeScript
- [ ] App.tsx compiles with strict TypeScript
- [ ] server.ts compiles with strict TypeScript
- [ ] All components have @plan markers
- [ ] All components have @requirement markers
- [ ] Components either throw Error('NotYetImplemented') or return appropriate empty values/JSX
- [ ] All API endpoints defined in todo controller
- [ ] App integrates todo list and chat components
- [ ] Server registers all middleware and routes

## Success Criteria

- Integration stubs pass all verification checks
- No TODO comments found in production code
- No duplicate versions found
- TypeScript compilation succeeds with strict mode for all integration files
- No reverse testing patterns detected
- All components properly tagged with plan markers
- All components properly tagged with requirement markers

## Failure Recovery

If this phase fails:

1. Review integration files for compliance issues
2. Fix any TODO comments or duplicate files
3. Ensure all components are properly tagged
4. Cannot proceed to Phase 16 until stubs pass verification

## Phase Completion Marker

Create: `project-plans/todo/.completed/P15a.md`