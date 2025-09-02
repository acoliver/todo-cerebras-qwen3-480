# Phase 23: Plan Evaluation

## Phase ID

`PLAN-20250901-TODOAI.P23`

## Prerequisites

- Required: Phase 22 completed
- Verification: `grep -r "@plan:PLAN-20250901-TODOAI.P22" src/backend/services/todoService.ts`
- Expected files from previous phase:
  - All implementation files

## Implementation Tasks

### Files to Create

- `project-plans/todo/plan-evaluation.json` - Evaluation of plan compliance with guidelines
  - MUST include: `@plan:PLAN-20250901-TODOAI.P23`

## Implementation Details

Evaluate the plan in project-plans/todo/ against PLAN.md requirements:

CRITICAL - Check integration FIRST (if this fails, reject entire plan):
1. Does plan list SPECIFIC existing files that will use the feature?
2. Does plan identify EXACT old code to be replaced/removed?
3. Does plan show how users will ACCESS the feature?
4. Does plan include integration phases (not just unit tests)?
5. Can feature be built in COMPLETE ISOLATION? (If yes, REJECT)

Then check implementation quality:
6. Pseudocode has line numbers and is referenced in implementation
7. No NotYetImplemented patterns in stubs
8. No reverse testing in TDD phases
9. Implementation phases reference pseudocode line numbers
10. Verification includes mutation testing (80% minimum)
11. Property-based testing requirement (30% minimum)
12. All files are UPDATED not created as new versions
13. Behavioral contract verification in place

Output evaluation to plan-evaluation.json with:
- compliant: true/false
- has_integration_plan: true/false
- builds_in_isolation: true/false (true = BAD = REJECT)
- violations: []
- specific_files_to_modify: []
- user_access_points: []
- old_code_to_remove: []
- pseudocode_used: true/false
- reverse_testing_found: true/false
- mutation_testing: true/false
- property_testing: true/false

If builds_in_isolation is true, IMMEDIATELY REJECT THE ENTIRE PLAN.
The feature is useless if it doesn't integrate with existing system.

## Required Code Markers

The evaluation process itself MUST include:
```json
{
  "plan": "PLAN-20250901-TODOAI.P23"
}
```

## Verification Commands

### Automated Checks

```bash
# Check that all plan markers are present in implementation files
find src -name "*.ts" -o -name "*.tsx" -not -path "*/node_modules/*" -exec grep -l "@plan:PLAN-20250901-TODOAI" {} \; | wc -l
# Expected: 10+ files

# Check that all requirement markers are present in implementation files
find src -name "*.ts" -o -name "*.tsx" -not -path "*/node_modules/*" -exec grep -l "@requirement:REQ-00" {} \; | wc -l
# Expected: 10+ files

# Verify integration points (files that connect components)
grep -r "@requirement:REQ-001.*REQ-002.*REQ-003.*REQ-004.*REQ-005" src/ | wc -l
# Expected: 5+ occurrences

# Verify pseudocode references
find src -name "*.ts" -o -name "*.tsx" -not -path "*/node_modules/*" -exec grep -l "pseudocode.*lines" {} \; | wc -l
# Expected: 10+ files
```

### Manual Verification Checklist

- [ ] Plan evaluation JSON file created
- [ ] All compliance criteria checked
- [ ] Integration plan thoroughly verified
- [ ] No isolated feature anti-pattern found
- [ ] Pseudocode references confirmed in all implementation phases
- [ ] No violations of TDD rules or reverse testing patterns
- [ ] All requirements properly mapped to implementation
- [ ] All components shown to be integrated

## Success Criteria

- Plan evaluation JSON file properly created
- All evaluation criteria addressed
- Plan shows proper integration between components
- No isolated feature patterns detected
- Pseudocode compliance verified
- Test-driven development approach confirmed
- Behavioral testing patterns verified

## Failure Recovery

If this phase fails:

1. Review entire plan for compliance issues
2. Create corrections in plan-evaluation.json file
3. Cannot proceed to completion until plan passes all evaluation criteria

## Phase Completion Marker

Create: `project-plans/todo/.completed/P23.md`