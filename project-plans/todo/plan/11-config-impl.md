# Phase 11: Configuration Implementation

## Phase ID

`PLAN-20250901-TODOAI.P11`

## Prerequisites

- Required: Phase 10 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P10" src/backend/services/configService.spec.ts`
- Expected files from previous phase:
  - `src/backend/services/configService.spec.ts`
  - `src/backend/middleware/configMiddleware.spec.ts`
  - `src/backend/services/configService.ts` (stub from P09)
  - `src/backend/middleware/configMiddleware.ts` (stub from P09)

## Implementation Tasks

### Files to Modify

- `src/backend/services/configService.ts`
  - Implement all methods to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P11`
  - Implements: `@requirement:REQ-004`
  
- `src/backend/middleware/configMiddleware.ts`
  - Implement all methods to make tests pass
  - ADD comment: `@plan:PLAN-20250901-TODOAI.P11`
  - Implements: `@requirement:REQ-004`

## Implementation Details

Implement config service and middleware to make ALL tests pass.

UPDATE packages/core/src/backend/services/configService.ts
UPDATE packages/core/src/backend/middleware/configMiddleware.ts
(MODIFY existing files - do not create new versions)

MANDATORY: Follow pseudocode EXACTLY from analysis/pseudocode/config-service.md:

Example implementation pattern for configService:
- Line 10: READ config file from specified path
  → const configContent = fs.readFileSync(configPath, 'utf-8')
- Line 15: PARSE JSON content
  → const config = JSON.parse(configContent)
- Line 20: VALIDATE against ConfigSchema
  → ConfigSchema.parse(config)
- Line 25: RETURN validated config object
  → return config

Example implementation pattern for configMiddleware:
- Line 10: LOAD config when middleware is called
  → const config = configService.readConfigFile(defaultConfigPath)
- Line 15: ATTACH config to request object
  → req.config = config
- Line 20: CALL next() to continue middleware chain
  → next()

Requirements:
1. Do NOT modify any existing tests
2. UPDATE existing files (no new versions)
3. Implement EXACTLY what pseudocode specifies
4. Reference pseudocode line numbers in comments
5. All tests must pass
6. No console.log or debug code
7. No TODO comments

Run 'npm test -- --grep "PLAN-20250901-TODOAI.P10"' and ensure all pass.

## Required Code Markers

Every function implemented in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P11
 * @requirement REQ-004.1
 * @pseudocode lines 10-15 from analysis/pseudocode/config-service.md
 */
```

## Verification Commands

### Automated Checks

```bash
# All tests should pass
npm test -- --grep "PLAN-20250901-TODOAI.P10" || exit 1

# No test modifications
git diff test/ | grep -E "^[+-]" | grep -v "^[+-]{3}" && echo "FAIL: Tests modified"

# Verify pseudocode was followed
# This would normally be done with a subagent comparison

# No debug code
grep -r "console\.\|TODO\|FIXME\|XXX" src/backend/services/configService.ts
grep -r "console\.\|TODO\|FIXME\|XXX" src/backend/middleware/configMiddleware.ts

# No duplicate files
find src -name "*V2*" -o -name "*Copy*" && echo "FAIL: Duplicate versions found"

# Check plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P11" src/backend/services/configService.ts | wc -l
# Expected: 3+ occurrences (one for each method)

grep -r "@plan:PLAN-20250901-TODOAI.P11" src/backend/middleware/configMiddleware.ts | wc -l
# Expected: 2+ occurrences (one for each method)

# Check requirement markers exist
grep -r "@requirement:REQ-004" src/backend/services/configService.ts | wc -l
# Expected: 3+ occurrences

grep -r "@requirement:REQ-004" src/backend/middleware/configMiddleware.ts | wc -l
# Expected: 2+ occurrences
```

### Manual Verification Checklist

- [ ] Config service implementation file updated (not duplicated)
- [ ] Config middleware implementation file updated (not duplicated)
- [ ] All methods properly implemented to pass tests
- [ ] All methods tagged with plan and requirement IDs
- [ ] Implementation follows pseudocode line-by-line
- [ ] No test files modified in this phase
- [ ] No debug code or TODO comments in service or middleware
- [ ] No duplicate version files created
- [ ] All tests for config service and middleware now pass

## Success Criteria

- Config service and middleware implementations make all tests pass
- Implementations follow pseudocode exactly
- All methods properly tagged with plan markers
- All methods properly tagged with requirement markers
- No test modifications made
- No debug code or anti-patterns

## Failure Recovery

If this phase fails:

1. Revert changes to configService.ts: `git checkout -- src/backend/services/configService.ts`
2. Revert changes to configMiddleware.ts: `git checkout -- src/backend/middleware/configMiddleware.ts`
3. Re-read specification and pseudocode
4. Re-implement config service and middleware making sure to reference pseudocode line numbers
5. Cannot proceed to Phase 12 until implementation passes tests

## Phase Completion Marker

Create: `project-plans/todo/.completed/P11.md`