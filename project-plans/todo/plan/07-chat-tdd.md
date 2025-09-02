# Phase 07: Chat Interface TDD

## Phase ID

`PLAN-20250901-TODOAI.P07`

## Prerequisites

- Required: Phase 06 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P06" src/backend/services/aiService.ts`
- Expected files from previous phase:
  - `src/backend/services/aiService.ts`
  - `src/backend/controllers/aiController.ts`

## Implementation Tasks

### Files to Create

- `src/backend/services/aiService.spec.ts` - Comprehensive behavioral tests for AI service
  - MUST include: `@plan:PLAN-20250901-TODOAI.P07`
  - MUST include: `@requirement:REQ-002.1,REQ-002.2,REQ-002.3,REQ-002.4,REQ-002.5`
  
- `src/backend/controllers/aiController.spec.ts` - Behavioral tests for AI controller endpoints
  - MUST include: `@plan:PLAN-20250901-TODOAI.P07`
  - MUST include: `@requirement:REQ-002`

### Files to Modify

None in this phase

## Implementation Details

Write comprehensive BEHAVIORAL tests for AI chat interface based on:
- specification.md requirements [REQ-002]
- analysis/pseudocode/ai-service.md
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
    * @requirement REQ-002.1
    * @scenario User sends message to AI
    * @given { content: 'I need to plan my project for next week' }
    * @when sendMessage() is called
    * @then Returns assistant ChatMessage with response
    * @and Conversation history is updated
    */

Create 15-20 BEHAVIORAL tests covering:
- Input → Output transformations for each requirement
- State changes and side effects (conversation history)
- Error conditions with specific error types/messages
- Integration between components (service and controller)
- Loading indicator behavior during AI processing

Include 30% PROPERTY-BASED tests:
test.prop([fc.string()])('handles any valid message text', (message) => {
  const result = aiService.sendMessage(message);
  expect(result).toBeInstanceOf(Promise);
});

## Required Code Markers

Every test created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P07
 * @requirement REQ-002.1
 */
```

## Verification Commands

### Automated Checks

```bash
# Check for mock theater (sophisticated fraud)
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" src/backend/services/aiService.spec.ts && echo "FAIL: Mock verification found"
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" src/backend/controllers/aiController.spec.ts && echo "FAIL: Mock verification found"

# Check for reverse testing
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" src/backend/services/aiService.spec.ts && echo "FAIL: Reverse testing found"
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" src/backend/controllers/aiController.spec.ts && echo "FAIL: Reverse testing found"

# Check for structure-only testing
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" src/backend/services/aiService.spec.ts | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" src/backend/controllers/aiController.spec.ts | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"

# Verify behavioral assertions
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" src/backend/services/aiService.spec.ts > /dev/null || \
    echo "FAIL: Tests have no behavioral assertions"
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" src/backend/controllers/aiController.spec.ts > /dev/null || \
    echo "FAIL: Tests have no behavioral assertions"

# Verify 30% property-based tests
TOTAL=$(($(grep -c "it(" src/backend/services/aiService.spec.ts) + $(grep -c "it(" src/backend/controllers/aiController.spec.ts)))
PROPERTY=$(($(grep -c "test\.prop\(" src/backend/services/aiService.spec.ts) + $(grep -c "test\.prop\(" src/backend/controllers/aiController.spec.ts)))
PERCENTAGE=$((PROPERTY * 100 / TOTAL))
test $PERCENTAGE -lt 30 && echo "FAIL: Only $PERCENTAGE% property tests (need 30%)"

# Verify plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P07" src/backend/services/aiService.spec.ts | wc -l
# Expected: 8+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P07" src/backend/controllers/aiController.spec.ts | wc -l
# Expected: 7+ occurrences

# Verify requirement markers exist
grep -r "@requirement:REQ-002" src/backend/services/aiService.spec.ts | wc -l
# Expected: 8+ occurrences

grep -r "@requirement:REQ-002" src/backend/controllers/aiController.spec.ts | wc -l
# Expected: 7+ occurrences
```

### Manual Verification Checklist

- [ ] AI service test file created
- [ ] AI controller test file created
- [ ] 15-20 behavioral tests implemented across both files
- [ ] All methods tested with real data flows
- [ ] No mocks used for verification
- [ ] No reverse testing patterns
- [ ] At least 30% property-based tests included
- [ ] All tests tagged with plan and requirement IDs
- [ ] Each test has Behavior-Driven comment format
- [ ] Error conditions tested with specific types/messages
- [ ] Integration between service and controller tested

## Success Criteria

- AI service and controller tests comprehensively cover all requirements
- Tests verify real behavior, not mock interactions
- At least 30% of tests are property-based
- Tests naturally fail with "Cannot read property" or "is not a function" messages
- All tests properly tagged with plan and requirement IDs

## Failure Recovery

If this phase fails:

1. `git checkout -- src/backend/services/aiService.spec.ts`
2. `git checkout -- src/backend/controllers/aiController.spec.ts`
3. Re-read specification and pseudocode
4. Re-create tests following correct behavioral patterns
5. Cannot proceed to Phase 08 until TDD phase passes verification

## Phase Completion Marker

Create: `project-plans/todo/.completed/P07.md`