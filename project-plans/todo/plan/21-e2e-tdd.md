# Phase 21: E2E Tests

## Phase ID

`PLAN-20250901-TODOAI.P21`

## Prerequisites

- Required: Phase 20 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P20" src/backend/services/errorHandler.ts`
- Expected files from previous phase:
  - `src/backend/services/errorHandler.ts`
  - `src/frontend/components/ErrorDisplay.tsx`

## Implementation Tasks

### Files to Create

- `test/e2e/todo-ai.e2e.spec.ts` - End-to-end tests covering full application flow
  - MUST include: `@plan:PLAN-20250901-TODOAI.P21`
  - MUST include: `@requirement:REQ-001,REQ-002,REQ-003,REQ-004,REQ-005`

### Files to Modify

None in this phase

## Implementation Details

Write comprehensive END-TO-END tests for the complete application flow based on:
- specification.md requirements
- analysis/pseudocode components
- Example data from specification

MANDATORY RULES:
1. Test COMPLETE USER FLOWS with real data
2. NEVER test for NotYetImplemented or stub behavior
3. Each test must transform USER ACTION → APPLICATION STATE based on requirements
4. NO tests that just verify mocks were called
5. NO tests that only check object structure exists
6. NO reverse tests (expect().not.toThrow())
7. Each test must have Behavior-Driven comment:
   /**
    * @requirement REQ-001.1, REQ-002.1
    * @scenario User adds todo item manually and through AI
    * @given User has access to both manual controls and AI chat
    * @when User adds item through UI and asks AI to add item
    * @then Application displays both items in todo list
    * @and Items are stored and persist between sessions
    */

Create 10-15 END-TO-END tests covering:
- Complete user flows from frontend to backend
- Todo item management through both manual and AI interfaces
- UI rendering with retro dot matrix paper styling
- Configuration loading from file
- Error handling in real user scenarios
- Data persistence between browser sessions
- Integration between all application components

Include 30% PROPERTY-BASED tests:
test.prop([fc.string(), fc.string()])('application handles any valid todo item and chat message', 
  async (todoText, chatMessage) => {
    // Simulate full application flow
    const app = await launchApp();
    await app.addTodoItem(todoText);
    await app.sendMessageToAI(chatMessage);
    const items = await app.getTodoItems();
    expect(items.length).toBeGreaterThan(0);
  }
);

## Required Code Markers

Every test created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P21
 * @requirement REQ-001.1
 */
```

## Verification Commands

### Automated Checks

```bash
# Check for mock theater (sophisticated fraud)
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" test/e2e/ && echo "FAIL: Mock verification found"

# Check for reverse testing
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" test/e2e/ && echo "FAIL: Reverse testing found"

# Check for structure-only testing
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" test/e2e/ | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"

# Verify behavioral assertions
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" test/e2e/todo-ai.e2e.spec.ts > /dev/null || \
    echo "FAIL: Tests have no behavioral assertions"

# Verify 30% property-based tests
TOTAL=$(grep -c "it(" test/e2e/todo-ai.e2e.spec.ts)
PROPERTY=$(grep -c "test\.prop\(" test/e2e/todo-ai.e2e.spec.ts)
PERCENTAGE=$((PROPERTY * 100 / TOTAL))
test $PERCENTAGE -lt 30 && echo "FAIL: Only $PERCENTAGE% property tests (need 30%)"

# Verify plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P21" test/e2e/todo-ai.e2e.spec.ts | wc -l
# Expected: 10+ occurrences

# Verify requirement markers exist
grep -r "@requirement:REQ-00[1-5]" test/e2e/todo-ai.e2e.spec.ts | wc -l
# Expected: 20+ occurrences
```

### Manual Verification Checklist

- [ ] E2E test file created
- [ ] 10-15 behavioral tests implemented
- [ ] All requirements covered in end-to-end flows
- [ ] No mocks used for verification
- [ ] No reverse testing patterns
- [ ] At least 30% property-based tests included
- [ ] All tests tagged with plan and requirement IDs
- [ ] Each test has Behavior-Driven comment format
- [ ] Error conditions tested in realistic scenarios
- [ ] Integration between all components tested
- [ ] User flows comprehensively covered

## Success Criteria

- E2E tests comprehensively cover all user flows
- Tests verify real behavior, not mock interactions
- At least 30% of tests are property-based
- Tests naturally fail with meaningful errors when components don't integrate
- All tests properly tagged with plan and requirement IDs

## Failure Recovery

If this phase fails:

1. `git checkout -- test/e2e/todo-ai.e2e.spec.ts`
2. Re-read specification and all pseudocode files
3. Re-create E2E tests following correct behavioral patterns
4. Cannot proceed to Phase 22 until E2E tests pass verification

## Phase Completion Marker

Create: `project-plans/todo/.completed/P21.md`