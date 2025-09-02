# Phase 13: UI Components TDD

## Phase ID

`PLAN-20250901-TODOAI.P13`

## Prerequisites

- Required: Phase 12 completed
- Verification: `find src/frontend/components -name "*.tsx" -exec grep -l "@plan:PLAN-20250901-TODOAI.P12" {} \; | wc -l`
- Expected files from previous phase:
  - `src/frontend/components/TodoList.tsx`
  - `src/frontend/components/TodoItem.tsx`
  - `src/frontend/components/ChatInterface.tsx`
  - `src/frontend/components/DotMatrixPaper.tsx`

## Implementation Tasks

### Files to Create

- `src/frontend/components/TodoList.spec.tsx` - Comprehensive behavioral tests for TodoList component
  - MUST include: `@plan:PLAN-20250901-TODOAI.P13`
  - MUST include: `@requirement:REQ-001.1,REQ-001.2,REQ-001.3,REQ-001.4`

- `src/frontend/components/TodoItem.spec.tsx` - Behavioral tests for TodoItem component
  - MUST include: `@plan:PLAN-20250901-TODOAI.P13`
  - MUST include: `@requirement:REQ-001.1,REQ-001.2,REQ-001.3,REQ-001.4`

- `src/frontend/components/ChatInterface.spec.tsx` - Behavioral tests for ChatInterface component
  - MUST include: `@plan:PLAN-20250901-TODOAI.P13`
  - MUST include: `@requirement:REQ-002.1,REQ-002.2,REQ-002.4,REQ-002.5`

- `src/frontend/components/DotMatrixPaper.spec.tsx` - Behavioral tests for DotMatrixPaper component
  - MUST include: `@plan:PLAN-20250901-TODOAI.P13`
  - MUST include: `@requirement:REQ-003.1,REQ-003.2,REQ-003.3`

### Files to Modify

None in this phase

## Implementation Details

Write comprehensive BEHAVIORAL tests for UI components based on:
- specification.md requirements [REQ-001, REQ-002, REQ-003]
- analysis/pseudocode/ui-components.md
- Example data from specification

MANDATORY RULES:
1. Test ACTUAL BEHAVIOR with real data flows
2. NEVER test for NotYetImplemented or stub behavior
3. Each test must transform INPUT → OUTPUT based on requirements
4. NO tests that just verify mocks were called
5. NO tests that only check object structure exists
6. NO reverse tests (expect().not.toThrow())
7. Each test must have Behavior-Driven comment:
   /**
    * @requirement REQ-001.1
    * @scenario User adds new todo item through UI
    * @given { text: 'Complete project plan', dueDate: '2025-09-15T14:00:00Z' }
    * @when Add button is clicked with valid input
    * @then TodoList displays new item with correct text and date
    * @and Backend API is called with item data
    */

Create 20-25 BEHAVIORAL tests covering:
- Input → UI Output transformations for each requirement
- State changes in UI components
- Error conditions with specific error types/messages
- Integration between UI components
- Responsive design behavior
- Drag and drop reordering
- Retro styling display properties

Include 30% PROPERTY-BASED tests:
test.prop([fc.string(), fc.boolean()])('handles any valid todo text and completion status', (text, completed) => {
  const item = render(<TodoItem text={text} completed={completed} />);
  expect(item).toBeInTheDocument();
});

## Required Code Markers

Every test created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P13
 * @requirement REQ-001.1
 */
```

## Verification Commands

### Automated Checks

```bash
# Check for mock theater (sophisticated fraud)
find src/frontend/components -name "*.spec.tsx" -exec grep -l "toHaveBeenCalled\|toHaveBeenCalledWith" {} \; && echo "FAIL: Mock verification found"

# Check for reverse testing
find src/frontend/components -name "*.spec.tsx" -exec grep -l "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" {} \; && echo "FAIL: Reverse testing found"

# Check for structure-only testing
find src/frontend/components -name "*.spec.tsx" -exec grep -l "toHaveProperty\|toBeDefined\|toBeUndefined" {} \; | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"

# Verify behavioral assertions
for file in src/frontend/components/*.spec.tsx; do
  grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" "$file" > /dev/null || \
    echo "FAIL: $file has no behavioral assertions"
done

# Verify 30% property-based tests
TOTAL=$(find src/frontend/components -name "*.spec.tsx" -exec grep -c "it(" {} \; | awk '{s+=$1} END {print s}')
PROPERTY=$(find src/frontend/components -name "*.spec.tsx" -exec grep -c "test\.prop\(" {} \; | awk '{s+=$1} END {print s}')
PERCENTAGE=$((PROPERTY * 100 / TOTAL))
test $PERCENTAGE -lt 30 && echo "FAIL: Only $PERCENTAGE% property tests (need 30%)"

# Verify plan markers exist
find src/frontend/components -name "*.spec.tsx" -exec grep -l "@plan:PLAN-20250901-TODOAI.P13" {} \; | wc -l
# Expected: 4 files

# Verify requirement markers exist
grep -r "@requirement:REQ-00[1-3]" src/frontend/components/ | wc -l
# Expected: 20+ occurrences
```

### Manual Verification Checklist

- [ ] TodoList test file created
- [ ] TodoItem test file created
- [ ] ChatInterface test file created
- [ ] DotMatrixPaper test file created
- [ ] 20-25 behavioral tests implemented across all files
- [ ] All components tested with real data flows
- [ ] No mocks used for verification
- [ ] No reverse testing patterns
- [ ] At least 30% property-based tests included
- [ ] All tests tagged with plan and requirement IDs
- [ ] Each test has Behavior-Driven comment format
- [ ] Error conditions tested with specific types/messages
- [ ] Integration between components tested
- [ ] Responsive behavior tested
- [ ] Retro styling properly tested

## Success Criteria

- UI component tests comprehensively cover all requirements
- Tests verify real behavior, not mock interactions
- At least 30% of tests are property-based
- Tests naturally fail with "Cannot read property" or "is not a function" messages
- All tests properly tagged with plan and requirement IDs

## Failure Recovery

If this phase fails:

1. `git checkout -- src/frontend/components/*.spec.tsx`
2. Re-read specification and pseudocode
3. Re-create tests following correct behavioral patterns
4. Cannot proceed to Phase 14 until TDD phase passes verification

## Phase Completion Marker

Create: `project-plans/todo/.completed/P13.md`