# Phase 15: Integration Stub

## Phase ID

`PLAN-20250901-TODOAI.P15`

## Prerequisites

- Required: Phase 14 completed
- Verification: `find src/frontend/components -name "*.tsx" -not -name "*.spec.tsx" -exec grep -l "@plan:PLAN-20250901-TODOAI.P14" {} \; | wc -l`
- Expected files from previous phase:
  - `src/frontend/components/TodoList.tsx`
  - `src/frontend/components/TodoItem.tsx`
  - `src/frontend/components/ChatInterface.tsx`
  - `src/frontend/components/DotMatrixPaper.tsx`

## Implementation Tasks

### Files to Create

- `src/backend/controllers/todoController.ts` - Express controller for todo API endpoints
  - MUST include: `@plan:PLAN-20250901-TODOAI.P15`
  - MUST include: `@requirement:REQ-001`

- `src/frontend/App.tsx` - Main application component integrating todo list and chat interface
  - MUST include: `@plan:PLAN-20250901-TODOAI.P15`
  - MUST include: `@requirement:REQ-001,REQ-002,REQ-003`

- `src/backend/server.ts` - Node.js Express server entry point
  - MUST include: `@plan:PLAN-20250901-TODOAI.P15`
  - MUST include: `@requirement:REQ-004,REQ-005`

### Files to Modify

None in this phase

## Implementation Details

Create minimal stub implementations for integration components based on:

- specification.md section "Integration Points"
- analysis/pseudocode/ui-components.md (for App.tsx)
- analysis/pseudocode/todo-service.md (for todoController.ts)
- analysis/pseudocode/config-service.md (for server.ts)

Requirements:
1. UPDATE existing files (do not create new versions)
2. Components/methods can either:
   - Throw new Error('NotYetImplemented')
   - OR return empty values of correct type
3. Maximum 100 lines total per file
4. Must compile with strict TypeScript

Implement the following components:

todoController.ts:
- GET /api/todos endpoint
- POST /api/todos endpoint
- PUT /api/todos/:id endpoint
- DELETE /api/todos/:id endpoint
- PUT /api/todos/reorder endpoint

App.tsx:
- Integrate TodoList and ChatInterface components
- Wrap with DotMatrixPaper styling
- Handle state between components
- Connect to backend APIs

server.ts:
- Create Express app
- Register middleware (config, CORS, etc.)
- Register routes (todoController, aiController)
- Start server on configured port

FORBIDDEN:
- Creating ComponentV2 or parallel versions
- TODO comments in production code

## Required Code Markers

Every component/method created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P15
 * @requirement REQ-001.1
 */
```

## Verification Commands

### Automated Checks

```bash
# Check plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P15" src/backend/controllers/todoController.ts | wc -l
# Expected: 5+ occurrences (one for each endpoint)

grep -r "@plan:PLAN-20250901-TODOAI.P15" src/frontend/App.tsx | wc -l
# Expected: 1+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P15" src/backend/server.ts | wc -l
# Expected: 1+ occurrences

# Check requirements covered
grep -r "@requirement:REQ-00[1-5]" . | wc -l
# Expected: 25+ occurrences across all files

# Verify TypeScript compiles
npx tsc --noEmit src/backend/controllers/todoController.ts
npx txc --noEmit src/frontend/App.tsx
npx tsc --noEmit src/backend/server.ts
# Expected: No errors
```

### Manual Verification Checklist

- [ ] TodoController file created
- [ ] App component file created
- [ ] Server entry point file created
- [ ] All components/methods implemented with empty returns or NotYetImplemented
- [ ] All components tagged with plan and requirement IDs
- [ ] No TODO comments in production code
- [ ] No duplicate versions created
- [ ] Maximum 100 lines total per file
- [ ] Code compiles with strict TypeScript
- [ ] All API endpoints defined in todoController
- [ ] App integrates todo list and chat components
- [ ] Server registers all middleware and routes

## Success Criteria

- Integration components implement all required functionality with stubs
- All components properly tagged with plan and requirement IDs
- Code compiles without errors in strict mode
- Components follow basic patterns for their type (React, Express)

## Failure Recovery

If this phase fails:

1. `git checkout -- src/backend/controllers/todoController.ts`
2. `git checkout -- src/frontend/App.tsx`
3. `git checkout -- src/backend/server.ts`
4. Re-read specification and related pseudocode files
5. Re-run Phase 15 with corrected implementation

## Phase Completion Marker

Create: `project-plans/todo/.completed/P15.md`