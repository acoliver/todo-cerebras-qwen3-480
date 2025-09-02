# Phase 03: Todo Service Stub

## Phase ID

`PLAN-20250901-TODOAI.P03`

## Prerequisites

- Required: Phase 02 completed
- Verification: `find project-plans/todo/analysis/pseudocode -name "*.md" -exec grep -r "@plan:PLAN-20250901-TODOAI.P02" {} \; | wc -l` 
- Expected files from previous phase:
  - `project-plans/todo/analysis/pseudocode/todo-service.md`

## Implementation Tasks

### Files to Create

- `src/backend/services/todoService.ts` - Todo service stub implementing basic operations
  - MUST include: `@plan:PLAN-20250901-TODOAI.P03`
  - MUST include: `@requirement:REQ-001.1,REQ-001.2,REQ-001.3,REQ-001.4,REQ-001.5`
  
- `src/backend/types.ts` - Type definitions for todo items
  - MUST include: `@plan:PLAN-20250901-TODOAI.P03`
  - MUST include: `@requirement:REQ-001`

### Files to Modify

None in this phase

## Implementation Details

Create a minimal todo service implementation based on:

- specification.md section "Todo List Management"
- analysis/pseudocode/todo-service.md

Requirements:
1. UPDATE existing files (do not create new versions)
2. Methods can either:
   - Throw new Error('NotYetImplemented')
   - OR return empty values of correct type
3. If returning empty values:
   - Objects: return {} as any
   - Arrays: return []
   - Promises: return Promise.resolve()
   - Strings: return ''
   - Numbers: return 0
4. Maximum 100 lines total
5. Must compile with strict TypeScript

Implement the following methods in todoService.ts:
- addTodo(text: string, dueDate?: string): TodoItem
- removeTodo(id: string): void
- editTodo(id: string, text: string, dueDate?: string): TodoItem
- toggleTodo(id: string): TodoItem
- getTodos(includeCompleted: boolean): TodoItem[]
- reorderTodos(ids: string[]): void
- persistTodos(): void
- loadTodos(): TodoItem[]

FORBIDDEN:
- Creating ServiceV2 or parallel versions
- TODO comments in production code

## Required Code Markers

Every function created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P03
 * @requirement REQ-001.1
 * @pseudocode lines X-Y from analysis/pseudocode/todo-service.md
 */
```

## Verification Commands

### Automated Checks

```bash
# Check plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P03" src/backend/services/todoService.ts | wc -l
# Expected: 8+ occurrences (one for each method)

# Check requirements covered
grep -r "@requirement:REQ-001" src/backend/services/todoService.ts | wc -l
# Expected: 8+ occurrences

# Verify TypeScript compiles
npx tsc --noEmit src/backend/services/todoService.ts
# Expected: No errors
```

### Manual Verification Checklist

- [ ] Todo service file created
- [ ] Todo service methods implemented with empty returns or NotYetImplemented
- [ ] All methods tagged with plan and requirement IDs
- [ ] TodoItem type defined in types.ts
- [ ] No TODO comments in production code
- [ ] No duplicate versions created
- [ ] Maximum 100 lines total
- [ ] Code compiles with strict TypeScript

## Success Criteria

- Todo service implements all required methods with stubs
- All methods properly tagged with plan and requirement IDs
- Types are defined for todo items
- Code compiles without errors in strict mode

## Failure Recovery

If this phase fails:

1. `git checkout -- src/backend/services/todoService.ts`
2. `git checkout -- src/backend/types.ts`
3. Re-read specification and pseudocode
4. Re-run Phase 03 with corrected implementation

## Phase Completion Marker

Create: `project-plans/todo/.completed/P03.md`