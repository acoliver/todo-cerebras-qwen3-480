# Phase 17: Application Integration Implementation

## Phase ID

`PLAN-20250901-TODOAI.P17`

## Prerequisites

- Required: Phase 16 completed
- Verification: `find . -name "*.spec.ts*" -exec grep -l "@plan:PLAN-20250901-TODOAI.P16" {} \; | wc -l`
- Expected files from previous phase:
  - `src/backend/controllers/todoController.spec.ts`
  - `src/frontend/App.spec.tsx`
  - `src/backend/server.spec.ts`
  - `src/backend/controllers/todoController.ts` (stub from P15)
  - `src/frontend/App.tsx` (stub from P15)
  - `src/backend/server.ts` (stub from P15)

## Implementation Tasks

### Files to Modify

- `src/backend/controllers/todoController.ts`
  - Implement all methods to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P17`
  - Implements: `@requirement:REQ-001`

- `src/frontend/App.tsx`
  - Implement all UI functionality to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P17`
  - Implements: `@requirement:REQ-001,REQ-002,REQ-003`

- `src/backend/server.ts`
  - Implement server startup and integration to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P17`
  - Implements: `@requirement:REQ-004,REQ-005`

## Implementation Details

Implement integration components to make ALL tests pass.

UPDATE packages/core/src/backend/controllers/todoController.ts
UPDATE packages/core/src/frontend/App.tsx
UPDATE packages/core/src/backend/server.ts
(MODIFY existing files - do not create new versions)

MANDATORY: Follow pseudocode EXACTLY from analysis/pseudocode files:

Example implementation pattern for todoController:
- Line 10: GET ALL todos from todoService
  → const todos = todoService.getTodos(req.query.includeCompleted)
- Line 15: RETURN todos as JSON response
  → res.json(todos)

Example implementation pattern for App:
- Line 10: FETCH initial todo list state
  → useEffect(() => { fetchTodos() }, [])
- Line 15: RENDER TodoList and ChatInterface within DotMatrixPaper
  → return (<DotMatrixPaper><TodoList /><ChatInterface /></DotMatrixPaper>)

Example implementation pattern for server:
- Line 10: LOAD config
  → const config = configService.readConfigFile('./config.json')
- Line 15: CREATE express app
  → const app = express()
- Line 20: REGISTER middleware
  → app.use(configMiddleware)
- Line 25: REGISTER routes
  → app.use('/api/todos', todoController)
- Line 30: START server
  → app.listen(config.PORT)

Requirements:
1. Do NOT modify any existing tests
2. UPDATE existing files (no new versions)
3. Implement EXACTLY what pseudocode specifies
4. Reference pseudocode line numbers in comments
5. All tests must pass
6. No console.log or debug code
7. No TODO comments

Run 'npm test -- --grep "PLAN-20250901-TODOAI.P16"' and ensure all pass.

## Required Code Markers

Every function/component implemented in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-001.1
 * @pseudocode lines 10-15 from analysis/pseudocode/todo-service.md
 */
```

## Verification Commands

### Automated Checks

```bash
# All tests should pass
npm test -- --grep "PLAN-20250901-TODOAI.P16" || exit 1

# No test modifications
git diff test/ | grep -E "^[+-]" | grep -v "^[+-]{3}" && echo "FAIL: Tests modified"

# Verify pseudocode was followed
# This would normally be done with a subagent comparison

# No debug code
grep -r "console\.\|TODO\|FIXME\|XXX" src/backend/controllers/todoController.ts
grep -r "console\.\|TODO\|FIXME\|XXX" src/frontend/App.tsx
grep -r "console\.\|TODO\|FIXME\|XXX" src/backend/server.ts

# No duplicate files
find src -name "*V2*" -o -name "*Copy*" && echo "FAIL: Duplicate versions found"

# Check plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P17" src/backend/controllers/todoController.ts | wc -l
# Expected: 5+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P17" src/frontend/App.tsx | wc -l
# Expected: 1+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P17" src/backend/server.ts | wc -l
# Expected: 1+ occurrences

# Check requirement markers exist
grep -r "@requirement:REQ-00[1-5]" . | wc -l
# Expected: 30+ occurrences across all files
```

### Manual Verification Checklist

- [ ] TodoController implementation file updated (not duplicated)
- [ ] App implementation file updated (not duplicated)
- [ ] Server implementation file updated (not duplicated)
- [ ] All components properly implemented to pass tests
- [ ] All methods/components tagged with plan and requirement IDs
- [ ] Implementation follows pseudocode line-by-line
- [ ] No test files modified in this phase
- [ ] No debug code or TODO comments in components
- [ ] No duplicate version files created
- [ ] All tests for integration components now pass

## Success Criteria

- Integration components implementations make all tests pass
- Implementations follow pseudocode exactly
- All methods/components properly tagged with plan markers
- All methods/components properly tagged with requirement markers
- No test modifications made
- No debug code or anti-patterns

## Failure Recovery

If this phase fails:

1. Revert changes to integration components: `git checkout -- src/backend/controllers/todoController.ts src/frontend/App.tsx src/backend/server.ts`
2. Re-read specification and pseudocode
3. Re-implement integration components making sure to reference pseudocode line numbers
4. Cannot proceed to Phase 18 until implementation passes tests

## Phase Completion Marker

Create: `project-plans/todo/.completed/P17.md`