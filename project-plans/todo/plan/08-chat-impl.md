# Phase 08: Chat Interface Implementation

## Phase ID

`PLAN-20250901-TODOAI.P08`

## Prerequisites

- Required: Phase 07 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P07" src/backend/services/aiService.spec.ts`
- Expected files from previous phase:
  - `src/backend/services/aiService.spec.ts`
  - `src/backend/controllers/aiController.spec.ts`
  - `src/backend/services/aiService.ts` (stub from P06)
  - `src/backend/controllers/aiController.ts` (stub from P06)

## Implementation Tasks

### Files to Modify

- `src/backend/services/aiService.ts`
  - Implement all methods to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P08`
  - Implements: `@requirement:REQ-002`
  
- `src/backend/controllers/aiController.ts`
  - Implement all methods to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P08`
  - Implements: `@requirement:REQ-002`

## Implementation Details

Implement AI service and controller to make ALL tests pass.

UPDATE packages/core/src/backend/services/aiService.ts
UPDATE packages/core/src/backend/controllers/aiController.ts
(MODIFY existing files - do not create new versions)

MANDATORY: Follow pseudocode EXACTLY from analysis/pseudocode/ai-service.md:

Example implementation pattern for aiService:
- Line 10: VALIDATE input message is not empty
  → if (!message) throw new Error('Message cannot be empty')
- Line 15: ADD user message to conversation history
  → this.history.push({ role: 'user', content: message, timestamp: new Date() })
- Line 20: CALL Cerebras API with OpenAI SDK
  → const response = await openai.chat.completions.create(config)
- Line 25: PROCESS response and extract todo items
  → const items = this.extractTodoItems(response)
- Line 30: ADD assistant message to conversation history
  → this.history.push({ role: 'assistant', content: response, timestamp: new Date() })
- Line 35: RETURN assistant message
  → return { role: 'assistant', content: response, timestamp: new Date() }

Requirements:
1. Do NOT modify any existing tests
2. UPDATE existing files (no new versions)
3. Implement EXACTLY what pseudocode specifies
4. Reference pseudocode line numbers in comments
5. All tests must pass
6. No console.log or debug code
7. No TODO comments

Run 'npm test -- --grep "PLAN-20250901-TODOAI.P07"' and ensure all pass.

## Required Code Markers

Every function implemented in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P08
 * @requirement REQ-002.1
 * @pseudocode lines 10-15 from analysis/pseudocode/ai-service.md
 */
```

## Verification Commands

### Automated Checks

```bash
# All tests should pass
npm test -- --grep "PLAN-20250901-TODOAI.P07" || exit 1

# No test modifications
git diff test/ | grep -E "^[+-]" | grep -v "^[+-]{3}" && echo "FAIL: Tests modified"

# Verify pseudocode was followed
# This would normally be done with a subagent comparison

# No debug code
grep -r "console\.\|TODO\|FIXME\|XXX" src/backend/services/aiService.ts
grep -r "console\.\|TODO\|FIXME\|XXX" src/backend/controllers/aiController.ts

# No duplicate files
find src -name "*V2*" -o -name "*Copy*" && echo "FAIL: Duplicate versions found"

# Check plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P08" src/backend/services/aiService.ts | wc -l
# Expected: 5+ occurrences (one for each method)

grep -r "@plan:PLAN-20250901-TODOAI.P08" src/backend/controllers/aiController.ts | wc -l
# Expected: 3+ occurrences (one for each method)

# Check requirement markers exist
grep -r "@requirement:REQ-002" src/backend/services/aiService.ts | wc -l
# Expected: 5+ occurrences

grep -r "@requirement:REQ-002" src/backend/controllers/aiController.ts | wc -l
# Expected: 3+ occurrences
```

### Manual Verification Checklist

- [ ] AI service implementation file updated (not duplicated)
- [ ] AI controller implementation file updated (not duplicated)
- [ ] All methods properly implemented to pass tests
- [ ] All methods tagged with plan and requirement IDs
- [ ] Implementation follows pseudocode line-by-line
- [ ] No test files modified in this phase
- [ ] No debug code or TODO comments in service or controller
- [ ] No duplicate version files created
- [ ] All tests for AI service and controller now pass

## Success Criteria

- AI service and controller implementations make all tests pass
- Implementations follow pseudocode exactly
- All methods properly tagged with plan markers
- All methods properly tagged with requirement markers
- No test modifications made
- No debug code or anti-patterns

## Failure Recovery

If this phase fails:

1. Revert changes to aiService.ts: `git checkout -- src/backend/services/aiService.ts`
2. Revert changes to aiController.ts: `git checkout -- src/backend/controllers/aiController.ts`
3. Re-read specification and pseudocode
4. Re-implement AI service and controller making sure to reference pseudocode line numbers
5. Cannot proceed to Phase 09 until implementation passes tests

## Phase Completion Marker

Create: `project-plans/todo/.completed/P08.md`