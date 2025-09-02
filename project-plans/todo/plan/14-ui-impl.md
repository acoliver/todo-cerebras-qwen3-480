# Phase 14: UI Components Implementation

## Phase ID

`PLAN-20250901-TODOAI.P14`

## Prerequisites

- Required: Phase 13 completed
- Verification: `find src/frontend/components -name "*.spec.tsx" -exec grep -l "@plan:PLAN-20250901-TODOAI.P13" {} \; | wc -l`
- Expected files from previous phase:
  - `src/frontend/components/TodoList.spec.tsx`
  - `src/frontend/components/TodoItem.spec.tsx`
  - `src/frontend/components/ChatInterface.spec.tsx`
  - `src/frontend/components/DotMatrixPaper.spec.tsx`
  - `src/frontend/components/TodoList.tsx` (stub from P12)
  - `src/frontend/components/TodoItem.tsx` (stub from P12)
  - `src/frontend/components/ChatInterface.tsx` (stub from P12)
  - `src/frontend/components/DotMatrixPaper.tsx` (stub from P12)

## Implementation Tasks

### Files to Modify

- `src/frontend/components/TodoList.tsx`
  - Implement all UI functionality to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P14`
  - Implements: `@requirement:REQ-001`

- `src/frontend/components/TodoItem.tsx`
  - Implement all UI functionality to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P14`
  - Implements: `@requirement:REQ-001`

- `src/frontend/components/ChatInterface.tsx`
  - Implement all UI functionality to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P14`
  - Implements: `@requirement:REQ-002`

- `src/frontend/components/DotMatrixPaper.tsx`
  - Implement all UI styling to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P14`
  - Implements: `@requirement:REQ-003`

## Implementation Details

Implement UI components to make ALL tests pass.

UPDATE packages/core/src/frontend/components/TodoList.tsx
UPDATE packages/core/src/frontend/components/TodoItem.tsx
UPDATE packages/core/src/frontend/components/ChatInterface.tsx
UPDATE packages/core/src/frontend/components/DotMatrixPaper.tsx
(MODIFY existing files - do not create new versions)

MANDATORY: Follow pseudocode EXACTLY from analysis/pseudocode/ui-components.md:

Example implementation pattern for TodoList:
- Line 10: FETCH todo items from backend API
  → const response = await fetch('/api/todos')
- Line 15: RENDER list of TodoItem components
  → return (<div>{items.map(item => <TodoItem key={item.id} item={item} />)}</div>)
- Line 20: HANDLE add item submit
  → const handleSubmit = async (text, dueDate) => { await fetch('/api/todos', { method: 'POST', body: JSON.stringify({ text, dueDate }) }) }
- Line 25: HANDLE filter toggle
  → const handleFilter = () => { setIncludeCompleted(!includeCompleted) }

Requirements:
1. Do NOT modify any existing tests
2. UPDATE existing files (no new versions)
3. Implement EXACTLY what pseudocode specifies
4. Reference pseudocode line numbers in comments
5. All tests must pass
6. No console.log or debug code
7. No TODO comments

Run 'npm test -- --grep "PLAN-20250901-TODOAI.P13"' and ensure all pass.

## Required Code Markers

Every function/component implemented in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P14
 * @requirement REQ-001.1
 * @pseudocode lines 10-15 from analysis/pseudocode/ui-components.md
 */
```

## Verification Commands

### Automated Checks

```bash
# All tests should pass
npm test -- --grep "PLAN-20250901-TODOAI.P13" || exit 1

# No test modifications
git diff test/ | grep -E "^[+-]" | grep -v "^[+-]{3}" && echo "FAIL: Tests modified"

# Verify pseudocode was followed
# This would normally be done with a subagent comparison

# No debug code
grep -r "console\.\|TODO\|FIXME\|XXX" src/frontend/components/

# No duplicate files
find src/frontend -name "*V2*" -o -name "*Copy*" && echo "FAIL: Duplicate versions found"

# Check plan markers exist
find src/frontend/components -name "*.tsx" -not -name "*.spec.tsx" -exec grep -l "@plan:PLAN-20250901-TODOAI.P14" {} \; | wc -l
# Expected: 4 files

# Check requirement markers exist
grep -r "@requirement:REQ-00[1-3]" src/frontend/components/ | wc -l
# Expected: 20+ occurrences
```

### Manual Verification Checklist

- [ ] TodoList implementation file updated (not duplicated)
- [ ] TodoItem implementation file updated (not duplicated)
- [ ] ChatInterface implementation file updated (not duplicated)
- [ ] DotMatrixPaper implementation file updated (not duplicated)
- [ ] All components properly implemented to pass tests
- [ ] All methods/components tagged with plan and requirement IDs
- [ ] Implementation follows pseudocode line-by-line
- [ ] No test files modified in this phase
- [ ] No debug code or TODO comments in components
- [ ] No duplicate version files created
- [ ] All tests for UI components now pass

## Success Criteria

- UI components implementations make all tests pass
- Implementations follow pseudocode exactly
- All methods/components properly tagged with plan markers
- All methods/components properly tagged with requirement markers
- No test modifications made
- No debug code or anti-patterns

## Failure Recovery

If this phase fails:

1. Revert changes to UI components: `git checkout -- src/frontend/components/`
2. Re-read specification and pseudocode
3. Re-implement UI components making sure to reference pseudocode line numbers
4. Cannot proceed to Phase 15 until implementation passes tests

## Phase Completion Marker

Create: `project-plans/todo/.completed/P14.md`