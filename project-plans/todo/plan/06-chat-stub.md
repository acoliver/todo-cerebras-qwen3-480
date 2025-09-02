# Phase 06: Chat Interface Stub

## Phase ID

`PLAN-20250901-TODOAI.P06`

## Prerequisites

- Required: Phase 05 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P05" src/backend/services/todoService.ts`
- Expected files from previous phase:
  - `src/backend/services/todoService.ts`
  - `src/backend/types.ts`

## Implementation Tasks

### Files to Create

- `src/backend/services/aiService.ts` - AI service stub for chat functionality
  - MUST include: `@plan:PLAN-20250901-TODOAI.P06`
  - MUST include: `@requirement:REQ-002.1,REQ-002.2,REQ-002.3,REQ-002.4,REQ-002.5`
  
- `src/backend/controllers/aiController.ts` - Express controller for chat API endpoints
  - MUST include: `@plan:PLAN-20250901-TODOAI.P06`
  - MUST include: `@requirement:REQ-002`

### Files to Modify

None in this phase

## Implementation Details

Create minimal stub implementations for AI service based on:

- specification.md section "AI Chat Interface"
- analysis/pseudocode/ai-service.md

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
4. Maximum 100 lines total per file
5. Must compile with strict TypeScript

Implement the following methods in aiService.ts:
- sendMessage(message: string): Promise<ChatMessage>
- processAIResponse(response: string): ChatMessage[]
- extractTodoItems(aiMessage: ChatMessage): TodoItem[]
- startNewConversation(): void
- getConversationHistory(): ChatMessage[]

Implement the following methods in aiController.ts:
- handleSendMessage(req, res): Promise<void>
- handleNewConversation(req, res): Promise<void>
- handleGetHistory(req, res): Promise<void>

FORBIDDEN:
- Creating ServiceV2 or parallel versions
- TODO comments in production code

## Required Code Markers

Every function created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P06
 * @requirement REQ-002.1
 * @pseudocode lines X-Y from analysis/pseudocode/ai-service.md
 */
```

## Verification Commands

### Automated Checks

```bash
# Check plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P06" src/backend/services/aiService.ts | wc -l
# Expected: 5+ occurrences (one for each method)

grep -r "@plan:PLAN-20250901-TODOAI.P06" src/backend/controllers/aiController.ts | wc -l
# Expected: 3+ occurrences (one for each method)

# Check requirements covered
grep -r "@requirement:REQ-002" src/backend/services/aiService.ts | wc -l
# Expected: 5+ occurrences

grep -r "@requirement:REQ-002" src/backend/controllers/aiController.ts | wc -l
# Expected: 3+ occurrences

# Verify TypeScript compiles
npx tsc --noEmit src/backend/services/aiService.ts
npx tsc --noEmit src/backend/controllers/aiController.ts
# Expected: No errors
```

### Manual Verification Checklist

- [ ] AI service file created
- [ ] AI controller file created
- [ ] AI service methods implemented with empty returns or NotYetImplemented
- [ ] AI controller methods implemented with empty returns or NotYetImplemented
- [ ] All methods tagged with plan and requirement IDs
- [ ] ChatMessage type defined in types.ts if needed
- [ ] No TODO comments in production code
- [ ] No duplicate versions created
- [ ] Maximum 100 lines total per file
- [ ] Code compiles with strict TypeScript

## Success Criteria

- AI service implements all required methods with stubs
- AI controller implements all required methods with stubs
- All methods properly tagged with plan and requirement IDs
- Types are defined for chat messages as needed
- Code compiles without errors in strict mode

## Failure Recovery

If this phase fails:

1. `git checkout -- src/backend/services/aiService.ts`
2. `git checkout -- src/backend/controllers/aiController.ts`
3. Re-read specification and pseudocode
4. Re-run Phase 06 with corrected implementation

## Phase Completion Marker

Create: `project-plans/todo/.completed/P06.md`