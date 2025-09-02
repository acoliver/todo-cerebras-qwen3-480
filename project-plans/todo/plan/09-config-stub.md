# Phase 09: Configuration Stub

## Phase ID

`PLAN-20250901-TODOAI.P09`

## Prerequisites

- Required: Phase 08 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P08" src/backend/services/aiService.ts`
- Expected files from previous phase:
  - `src/backend/services/aiService.ts`
  - `src/backend/controllers/aiController.ts`

## Implementation Tasks

### Files to Create

- `src/backend/services/configService.ts` - Config service stub for reading API key file
  - MUST include: `@plan:PLAN-20250901-TODOAI.P09`
  - MUST include: `@requirement:REQ-004.1,REQ-004.2`
  
- `src/backend/middleware/configMiddleware.ts` - Express middleware for config loading
  - MUST include: `@plan:PLAN-20250901-TODOAI.P09`
  - MUST include: `@requirement:REQ-004`

### Files to Modify

None in this phase

## Implementation Details

Create minimal stub implementations for configuration service based on:

- specification.md section "Backend Configuration"
- analysis/pseudocode/config-service.md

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

Implement the following methods in configService.ts:
- readConfigFile(configPath: string): Config
- validateConfig(config: Config): boolean
- loadApiKey(): string

Implement the following methods in configMiddleware.ts:
- loadConfig(req, res, next): Promise<void>
- getConfig(req, res): Promise<void>

FORBIDDEN:
- Creating ServiceV2 or parallel versions
- TODO comments in production code

## Required Code Markers

Every function created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P09
 * @requirement REQ-004.1
 * @pseudocode lines X-Y from analysis/pseudocode/config-service.md
 */
```

## Verification Commands

### Automated Checks

```bash
# Check plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P09" src/backend/services/configService.ts | wc -l
# Expected: 3+ occurrences (one for each method)

grep -r "@plan:PLAN-20250901-TODOAI.P09" src/backend/middleware/configMiddleware.ts | wc -l
# Expected: 2+ occurrences (one for each method)

# Check requirements covered
grep -r "@requirement:REQ-004" src/backend/services/configService.ts | wc -l
# Expected: 3+ occurrences

grep -r "@requirement:REQ-004" src/backend/middleware/configMiddleware.ts | wc -l
# Expected: 2+ occurrences

# Verify TypeScript compiles
npx tsc --noEmit src/backend/services/configService.ts
npx tsc --noEmit src/backend/middleware/configMiddleware.ts
# Expected: No errors
```

### Manual Verification Checklist

- [ ] Config service file created
- [ ] Config middleware file created
- [ ] Config service methods implemented with empty returns or NotYetImplemented
- [ ] Config middleware methods implemented with empty returns or NotYetImplemented
- [ ] All methods tagged with plan and requirement IDs
- [ ] Config type defined in types.ts if needed
- [ ] No TODO comments in production code
- [ ] No duplicate versions created
- [ ] Maximum 100 lines total per file
- [ ] Code compiles with strict TypeScript

## Success Criteria

- Config service implements all required methods with stubs
- Config middleware implements all required methods with stubs
- All methods properly tagged with plan and requirement IDs
- Types are defined for configuration as needed
- Code compiles without errors in strict mode

## Failure Recovery

If this phase fails:

1. `git checkout -- src/backend/services/configService.ts`
2. `git checkout -- src/backend/middleware/configMiddleware.ts`
3. Re-read specification and pseudocode
4. Re-run Phase 09 with corrected implementation

## Phase Completion Marker

Create: `project-plans/todo/.completed/P09.md`