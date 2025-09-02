# Phase 18: Error Handler Stub

## Phase ID

`PLAN-20250901-TODOAI.P18`

## Prerequisites

- Required: Phase 17 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P17" src/backend/controllers/todoController.ts`
- Expected files from previous phase:
  - `src/backend/controllers/todoController.ts`
  - `src/frontend/App.tsx`
  - `src/backend/server.ts`

## Implementation Tasks

### Files to Create

- `src/backend/services/errorHandler.ts` - Error handling service stub
  - MUST include: `@plan:PLAN-20250901-TODOAI.P18`
  - MUST include: `@requirement:REQ-005.1,REQ-005.2`

- `src/frontend/components/ErrorDisplay.tsx` - Frontend error display component stub
  - MUST include: `@plan:PLAN-20250901-TODOAI.P18`
  - MUST include: `@requirement:REQ-005.1,REQ-005.2`

### Files to Modify

None in this phase

## Implementation Details

Create minimal stub implementations for error handling based on:

- specification.md section "Error Handling"
- analysis/pseudocode/error-handler.md

Requirements:
1. UPDATE existing files (do not create new versions)
2. Methods/components can either:
   - Throw new Error('NotYetImplemented')
   - OR return empty values of correct type
3. Maximum 100 lines total per file
4. Must compile with strict TypeScript

Implement the following components:

errorHandler.ts:
- handleAIError(error: Error): string
- handleConfigError(error: Error): string
- displayUserFriendlyError(message: string): void

ErrorDisplay.tsx:
- Displays error messages to user
- Provides guidance for fixing API key issues
- Shows appropriate error for AI service problems

FORBIDDEN:
- Creating ServiceV2 or parallel versions
- TODO comments in production code

## Required Code Markers

Every function/component created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P18
 * @requirement REQ-005.1
 * @pseudocode lines X-Y from analysis/pseudocode/error-handler.md
 */
```

## Verification Commands

### Automated Checks

```bash
# Check plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P18" src/backend/services/errorHandler.ts | wc -l
# Expected: 3+ occurrences (one for each method)

grep -r "@plan:PLAN-20250901-TODOAI.P18" src/frontend/components/ErrorDisplay.tsx | wc -l
# Expected: 1+ occurrences

# Check requirements covered
grep -r "@requirement:REQ-005" . | wc -l
# Expected: 5+ occurrences

# Verify TypeScript compiles
npx tsc --noEmit src/backend/services/errorHandler.ts
npx tsc --noEmit src/frontend/components/ErrorDisplay.tsx
# Expected: No errors
```

### Manual Verification Checklist

- [ ] ErrorHandler service file created
- [ ] ErrorDisplay component file created
- [ ] ErrorHandler methods implemented with empty returns or NotYetImplemented
- [ ] ErrorDisplay component implemented with empty returns or NotYetImplemented
- [ ] All methods/components tagged with plan and requirement IDs
- [ ] No TODO comments in production code
- [ ] No duplicate versions created
- [ ] Maximum 100 lines total per file
- [ ] Code compiles with strict TypeScript

## Success Criteria

- Error handling components implement all required functionality with stubs
- All methods/components properly tagged with plan and requirement IDs
- Code compiles without errors in strict mode
- Components follow basic patterns for their type (service, React component)

## Failure Recovery

If this phase fails:

1. `git checkout -- src/backend/services/errorHandler.ts`
2. `git checkout -- src/frontend/components/ErrorDisplay.tsx`
3. Re-read specification and pseudocode
4. Re-run Phase 18 with corrected implementation

## Phase Completion Marker

Create: `project-plans/todo/.completed/P18.md`