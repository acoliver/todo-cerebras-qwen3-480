# Phase 10: Configuration TDD

## Phase ID

`PLAN-20250901-TODOAI.P10`

## Prerequisites

- Required: Phase 09 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P09" src/backend/services/configService.ts`
- Expected files from previous phase:
  - `src/backend/services/configService.ts`
  - `src/backend/middleware/configMiddleware.ts`

## Implementation Tasks

### Files to Create

- `src/backend/services/configService.spec.ts` - Comprehensive behavioral tests for config service
  - MUST include: `@plan:PLAN-20250901-TODOAI.P10`
  - MUST include: `@requirement:REQ-004.1,REQ-004.2`
  
- `src/backend/middleware/configMiddleware.spec.ts` - Behavioral tests for config middleware
  - MUST include: `@plan:PLAN-20250901-TODOAI.P10`
  - MUST include: `@requirement:REQ-004`

### Files to Modify

None in this phase

## Implementation Details

Write comprehensive BEHAVIORAL tests for configuration handling based on:
- specification.md requirements [REQ-004]
- analysis/pseudocode/config-service.md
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
    * @requirement REQ-004.1
    * @scenario Config file is read successfully
    * @given { configPath: '~/.myconfig' }
    * @when readConfigFile() is called
    * @then Returns Config object with API_KEY_FILE and PORT
    * @and Config object matches schema validation
    */

Create 10-15 BEHAVIORAL tests covering:
- Input → Output transformations for each requirement
- State changes (config loaded into service)
- Error conditions with specific error types/messages
- Integration between config middleware and service
- File reading behavior with different path formats

Include 30% PROPERTY-BASED tests:
test.prop([fc.string()])('handles any valid config file path', (configPath) => {
  const result = configService.readConfigFile(configPath);
  expect(typeof result).toBe('object');
});

## Required Code Markers

Every test created in this phase MUST include:
```typescript
/**
 * @plan PLAN-20250901-TODOAI.P10
 * @requirement REQ-004.1
 */
```

## Verification Commands

### Automated Checks

```bash
# Check for mock theater (sophisticated fraud)
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" src/backend/services/configService.spec.ts && echo "FAIL: Mock verification found"
grep -r "toHaveBeenCalled\|toHaveBeenCalledWith" src/backend/middleware/configMiddleware.spec.ts && echo "FAIL: Mock verification found"

# Check for reverse testing
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" src/backend/services/configService.spec.ts && echo "FAIL: Reverse testing found"
grep -r "toThrow('NotYetImplemented')\|expect.*not\.toThrow()" src/backend/middleware/configMiddleware.spec.ts && echo "FAIL: Reverse testing found"

# Check for structure-only testing
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" src/backend/services/configService.spec.ts | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"
grep -r "toHaveProperty\|toBeDefined\|toBeUndefined" src/backend/middleware/configMiddleware.spec.ts | \
  grep -v "with specific value" && echo "FAIL: Structure-only test found"

# Verify behavioral assertions
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" src/backend/services/configService.spec.ts > /dev/null || \
    echo "FAIL: Tests have no behavioral assertions"
grep -E "toBe\(|toEqual\(|toMatch\(|toContain\(" src/backend/middleware/configMiddleware.spec.ts > /dev/null || \
    echo "FAIL: Tests have no behavioral assertions"

# Verify 30% property-based tests
TOTAL=$(($(grep -c "it(" src/backend/services/configService.spec.ts) + $(grep -c "it(" src/backend/middleware/configMiddleware.spec.ts)))
PROPERTY=$(($(grep -c "test\.prop\(" src/backend/services/configService.spec.ts) + $(grep -c "test\.prop\(" src/backend/middleware/configMiddleware.spec.ts)))
PERCENTAGE=$((PROPERTY * 100 / TOTAL))
test $PERCENTAGE -lt 30 && echo "FAIL: Only $PERCENTAGE% property tests (need 30%)"

# Verify plan markers exist
grep -r "@plan:PLAN-20250901-TODOAI.P10" src/backend/services/configService.spec.ts | wc -l
# Expected: 5+ occurrences

grep -r "@plan:PLAN-20250901-TODOAI.P10" src/backend/middleware/configMiddleware.spec.ts | wc -l
# Expected: 5+ occurrences

# Verify requirement markers exist
grep -r "@requirement:REQ-004" src/backend/services/configService.spec.ts | wc -l
# Expected: 5+ occurrences

grep -r "@requirement:REQ-004" src/backend/middleware/configMiddleware.spec.ts | wc -l
# Expected: 5+ occurrences
```

### Manual Verification Checklist

- [ ] Config service test file created
- [ ] Config middleware test file created
- [ ] 10-15 behavioral tests implemented across both files
- [ ] All methods tested with real data flows
- [ ] No mocks used for verification
- [ ] No reverse testing patterns
- [ ] At least 30% property-based tests included
- [ ] All tests tagged with plan and requirement IDs
- [ ] Each test has Behavior-Driven comment format
- [ ] Error conditions tested with specific types/messages
- [ ] Integration between service and middleware tested

## Success Criteria

- Config service and middleware tests comprehensively cover all requirements
- Tests verify real behavior, not mock interactions
- At least 30% of tests are property-based
- Tests naturally fail with "Cannot read property" or "is not a function" messages
- All tests properly tagged with plan and requirement IDs

## Failure Recovery

If this phase fails:

1. `git checkout -- src/backend/services/configService.spec.ts`
2. `git checkout -- src/backend/middleware/configMiddleware.spec.ts`
3. Re-read specification and pseudocode
4. Re-create tests following correct behavioral patterns
5. Cannot proceed to Phase 11 until TDD phase passes verification

## Phase Completion Marker

Create: `project-plans/todo/.completed/P10.md`