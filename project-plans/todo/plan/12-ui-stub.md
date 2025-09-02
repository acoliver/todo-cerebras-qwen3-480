# Phase 12: UI Components Stub

## Phase ID

`PLAN-20250901-TODOAI.P12`

## Prerequisites

- Required: Phase 11 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P11" src/backend/services/configService.ts`
- Expected files from previous phase:
  - `src/backend/services/configService.ts`
  - `src/backend/middleware/configMiddleware.ts`

## Implementation Tasks

### Files to Create

- `src/frontend/components/TodoList.tsx` - Todo list component stub
  - MUST include: `@plan:PLAN-20250901-TODOAI.P12`
  - MUST include: `@requirement:REQ-001,REQ-003`

- `src/frontend/components/TodoItem.tsx` - Todo item component stub
  - MUST include: `@plan:PLAN-20250901-TODOAI.P12`
  - MUST include: `@requirement:REQ-001,REQ-003`

- `src/frontend/components/ChatInterface.tsx` - Chat interface component stub
  - MUST include: `@plan:PLAN-20250901-TODOAI.P12`
  - MUST include: `@requirement:REQ-002,REQ-003`

- `src/frontend/components/DotMatrixPaper.tsx` - Retro paper style wrapper component stub
  - MUST include: `@plan:PLAN-20250901-TODOAI.P12`
  - MUST include: `@requirement:REQ-003`

### Files to Modify

None in this phase

## Implementation Details

Create minimal stub implementations for UI components based on:

- specification.md section "UI/UX Design"
- analysis/pseudocode/ui-components.md

Requirements:
1. UPDATE existing files (do not create new versions)
2. Components can either:
   - Throw new Error('NotYetImplemented')
   - OR return empty JSX elements
3. Maximum 100 lines total per component file
4. Must compile with strict TypeScript

Implement the following components:

TodoList.tsx:
- Displays list of TodoItem components
- Handles add/remove/edit operations
- Supports filtering completed items
- Connects to backend API

TodoItem.tsx:
- Displays single todo item
- Shows text, completed status, and due date
- Handles edit/remove operations
- Supports drag-and-drop reordering

ChatInterface.tsx:
- Displays chat history
- Provides input for user messages
- Shows loading indicators
- Connects to backend API

DotMatrixPaper.tsx:
- Provides retro dot matrix paper styling
- Yellow background with visible lines
- Responsive design container

FORBIDDEN:
- Creating ComponentV2 or parallel versions
- TODO comments in production code

## Required Code Markers

Every component created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P12
 * @requirement REQ-003.1
 * @pseudocode lines X-Y from analysis/pseudocode/ui-components.md
 */
```

## Verification Commands

### Automated Checks

```bash
# Check plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P12" src/frontend/components/TodoList.tsx | wc -l
# Expected: 1+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P12" src/frontend/components/TodoItem.tsx | wc -l
# Expected: 1+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P12" src/frontend/components/ChatInterface.tsx | wc -l
# Expected: 1+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P12" src/frontend/components/DotMatrixPaper.tsx | wc -l
# Expected: 1+ occurrences

# Check requirements covered
grep -r "@requirement:REQ-00[1-3]" src/frontend/components/ | wc -l
# Expected: 4+ occurrences

# Verify TypeScript compiles
npx tsc --noEmit src/frontend/components/TodoList.tsx
npx tsc --noEmit src/frontend/components/TodoItem.tsx
npx tsc --noEmit src/frontend/components/ChatInterface.tsx
npx tsc --noEmit src/frontend/components/DotMatrixPaper.tsx
# Expected: No errors
```

### Manual Verification Checklist

- [ ] TodoList component file created
- [ ] TodoItem component file created
- [ ] ChatInterface component file created
- [ ] DotMatrixPaper component file created
- [ ] All components implemented with empty returns or NotYetImplemented
- [ ] All components tagged with plan and requirement IDs
- [ ] No TODO comments in production code
- [ ] No duplicate versions created
- [ ] Maximum 100 lines total per file
- [ ] Code compiles with strict TypeScript

## Success Criteria

- UI components implements all required functionality with stubs
- All components properly tagged with plan and requirement IDs
- Code compiles without errors in strict mode
- Components follow basic React patterns

## Failure Recovery

If this phase fails:

1. `git checkout -- src/frontend/components/`
2. Re-read specification and pseudocode
3. Re-run Phase 12 with corrected implementation

## Phase Completion Marker

Create: `project-plans/todo/.completed/P12.md`