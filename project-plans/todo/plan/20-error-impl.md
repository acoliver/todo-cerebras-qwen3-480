# Phase 20: Error Handler Implementation

## Phase ID

`PLAN-20250901-TODOAI.P20`

## Prerequisites

- Required: Phase 19 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P19" src/backend/services/errorHandler.spec.ts`
- Expected files from previous phase:
  - `src/backend/services/errorHandler.spec.ts`
  - `src/frontend/components/ErrorDisplay.spec.tsx`
  - `src/backend/services/errorHandler.ts` (stub from P18)
  - `src/frontend/components/ErrorDisplay.tsx` (stub from P18)

## Implementation Tasks

### Files to Modify

- `src/backend/services/errorHandler.ts`
  - Implement all methods to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P20`
  - Implements: `@requirement:REQ-005`

- `src/frontend/components/ErrorDisplay.tsx`
  - Implement all UI functionality to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P20`
  - Implements: `@requirement:REQ-005`

## Implementation Details

Implement error handler service and component to make ALL tests pass.

UPDATE packages/core/src/backend/services/errorHandler.ts
UPDATE packages/core/src/frontend/components/ErrorDisplay.tsx
(MODIFY existing files - do not create new versions)

MANDATORY: Follow pseudocode EXACTLY from analysis/pseudocode/error-handler.md:

Example implementation pattern for errorHandler:
- Line 10: CHECK error type for AI error
  → if (error.message.includes('AI') || error.name === 'AIError')
- Line 15: FORMAT user-friendly message
  → return `AI service is currently unavailable. Please try again later.`
- Line 20: HANDLE config errors specifically
  → if (error.message.includes('config') || error.name === 'ConfigError')
- Line 25: PROVIDE specific guidance for API key issues
  → return `API key file not found. Please check your config.json API_KEY_FILE path points to a valid file.`

Requirements:
1. Do NOT modify any existing tests
2. UPDATE existing files (no new versions)
3. Implement EXACTLY what pseudocode specifies
4. Reference pseudocode line numbers in comments
5. All tests must pass
6. No console.log or debug code
7. No TODO comments

Run 'npm test -- --grep "PLAN-20250901-TODOAI.P19"' and ensure all pass.

## Required Code Markers

Every function/component implemented in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P20
 * @requirement REQ-005.1
 * @pseudocode lines 10-15 from analysis/pseudocode/error-handler.md
 */
```

## Verification Commands

### Automated Checks

```bash
# All tests should pass
npm test -- --grep "PLAN-20250901-TODOAI.P19" || exit 1

# No test modifications
git diff test/ | grep -E "^[+-]" | grep -v "^[+-]{3}" && echo "FAIL: Tests modified"

# Verify pseudocode was followed
# This would normally be done with a subagent comparison

# No debug code
grep -r "console\.\|TODO\|FIXME\|XXX" src/backend/services/errorHandler.ts
grep -r "console\.\|TODO\|FIXME\|XXX" src/frontend/components/ErrorDisplay.tsx

# No duplicate files
find src -name "*V2*" -o -name "*Copy*" && echo "FAIL: Duplicate versions found"

# Check plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P20" src/backend/services/errorHandler.ts | wc -l
# Expected: 3+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P20" src/frontend/components/ErrorDisplay.tsx | wc -l
# Expected: 1+ occurrences

# Check requirement markers exist
grep -r "@requirement:REQ-005" . | wc -l
# Expected: 10+ occurrences
```

### Manual Verification Checklist

- [ ] ErrorHandler implementation file updated (not duplicated)
- [ ] ErrorDisplay implementation file updated (not duplicated)
- [ ] All methods properly implemented to pass tests
- [ ] All methods/components tagged with plan and requirement IDs
- [ ] Implementation follows pseudocode line-by-line
- [ ] No test files modified in this phase
- [ ] No debug code or TODO comments in service or component
- [ ] No duplicate version files created
- [ ] All tests for error handling now pass

## Success Criteria

- Error handling implementations make all tests pass
- Implementations follow pseudocode exactly
- All methods properly tagged with plan markers
- All methods properly tagged with requirement markers
- No test modifications made
- No debug code or anti-patterns

## Failure Recovery

If this phase fails:

1. Revert changes to errorHandler.ts: `git checkout -- src/backend/services/errorHandler.ts`
2. Revert changes to ErrorDisplay.tsx: `git checkout -- src/frontend/components/ErrorDisplay.tsx`
3. Re-read specification and pseudocode
4. Re-implement error handling making sure to reference pseudocode line numbers
5. Cannot proceed to Phase 21 until implementation passes tests

## Phase Completion Marker

Create: `project-plans/todo/.completed/P20.md`