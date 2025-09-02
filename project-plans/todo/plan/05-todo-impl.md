# Phase 05: Todo Service Implementation

## Phase ID

`PLAN-20250901-TODOAI.P05`

## Prerequisites

- Required: Phase 04 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P04" src/backend/services/todoService.spec.ts`
- Expected files from previous phase:
  - `src/backend/services/todoService.spec.ts`
  - `src/backend/services/todoService.ts` (stub from P03)
  - `src/backend/types.ts`

## Implementation Tasks

### Files to Modify

- `src/backend/services/todoService.ts`
  - Implement all methods to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P05`
  - Implements: `@requirement:REQ-001`

## Implementation Details

Implement todo service to make ALL tests pass.

UPDATE packages/core/src/backend/services/todoService.ts
(MODIFY existing file - do not create new)

MANDATORY: Follow pseudocode EXACTLY from analysis/pseudocode/todo-service.md:

Example implementation pattern:
- Line 10: VALIDATE input text is not empty
  → if (!text) throw new Error('Todo text cannot be empty')
- Line 15: CREATE new todo item with unique ID
  → const newItem = { id: uuid(), text, completed: false, ... }
- Line 20: ADD to internal todo list
  → this.todos.push(newItem)
- Line 25: PERSIST to localStorage
  → localStorage.setItem('todos', JSON.stringify(this.todos))

Requirements:
1. Do NOT modify any existing tests
2. UPDATE existing files (no new versions)
3. Implement EXACTLY what pseudocode specifies
4. Reference pseudocode line numbers in comments
5. All tests must pass
6. No console.log or debug code
7. No TODO comments

Run 'npm test src/backend/services/todoService.spec.ts' and ensure all pass.

## Required Code Markers

Every function implemented in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P05
 * @requirement REQ-001.1
 * @pseudocode lines 10-15 from analysis/pseudocode/todo-service.md
 */
```

## Verification Commands

### Automated Checks

```bash
# All tests should pass
npm test -- --grep "PLAN-20250901-TODOAI.P04" || exit 1

# No test modifications
git diff test/ | grep -E "^[+-]" | grep -v "^[+-]{3}" && echo "FAIL: Tests modified"

# Verify pseudocode was followed
claude --dangerously-skip-permissions -p "
Compare src/backend/services/todoService.ts with analysis/pseudocode/todo-service.md
Check every numbered line is implemented
Report missing steps to verification-report.txt
"

# No debug code
grep -r "console\.\|TODO\|FIXME\|XXX" src/backend/services/todoService.ts

# No duplicate files
find src -name "*V2*" -o -name "*Copy*" && echo "FAIL: Duplicate versions found"

# Check plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P05" src/backend/services/todoService.ts | wc -l
# Expected: 8+ occurrences (one for each method)

# Check requirement markers exist
grep -r "@requirement:REQ-001" src/backend/services/todoService.ts | wc -l
# Expected: 8+ occurrences
```

### Manual Verification Checklist

- [ ] Todo service implementation file updated (not duplicated)
- [ ] All methods properly implemented to pass tests
- [ ] All methods tagged with plan and requirement IDs
- [ ] Implementation follows pseudocode line-by-line
- [ ] No test files modified in this phase
- [ ] No debug code or TODO comments in service
- [ ] No duplicate version files created
- [ ] All tests for todo service now pass

## Success Criteria

- Todo service implementation makes all tests pass
- Implementation follows pseudocode exactly
- All methods properly tagged with plan markers
- All methods properly tagged with requirement markers
- No test modifications made
- No debug code or anti-patterns

## Failure Recovery

If this phase fails:

1. Revert changes to todoService.ts: `git checkout -- src/backend/services/todoService.ts`
2. Re-read specification and pseudocode
3. Re-implement todo service making sure to reference pseudocode line numbers
4. Cannot proceed to Phase 06 until implementation passes tests

## Phase Completion Marker

Create: `project-plans/todo/.completed/P05.md`