# Exercise 1 — TC Lifecycle with Skills, Run 1: Specify TC9

Date: 2026-11-30  
Mode: Create  
Application: DemoQA Book Store  
Feature: Book Store Login  

Update date: 2026-12-01. This reassessment preserves the TC9 ID and Run 1 scope.

## TC ID assignment

Repository evidence before creation showed automated IDs `TC1`, `TC2`, `TC3`, `TC4`, `TC5`, `TC6`, `TC7`, `TC02`, and `TC08`. Formal DemoQA documentation contained `TC02` and `TC08`. The repository-wide numeric sequence therefore reaches 8; `TC9` is the next unpadded number. `AGENTS.md` explicitly preserves existing padded `TC02` and `TC08` as a narrow exception, while `.agents/skills/spec-standards/SKILL.md` requires unpadded numbers for new IDs. `TC2` and `TC02` overlap numerically, and the project does not document whether numbering is global or site-scoped. The user resolved the allocation question by approving `TC9` before creation.

## Skill execution note

Read and applied `.agents/skills/spec-requirements-standard/SKILL.md` M1 Write and M0 Assess, `.agents/skills/spec-standards/SKILL.md` for ID/naming conventions, and `.agents/skills/spec-quality-lifecycle/SKILL.md` for Specify phase routing. The environment provides no separate Skill activation or transcript mechanism. No tool-generated Skill transcript is claimed; the M0 evaluation below is this run's direct application of the documented rules. `raw/spec-requirements-m0-after.txt` records that limitation rather than fabricating tool output.

## 1. Execution trace

| Stage | Skill + mode | Status | Input consumed | Key output/decision |
|---|---|---|---|---|
| 1a Create | `spec-requirements-standard` M1 Write | Complete; one TC created | User-supplied login intent; existing DemoQA login source, account fixture, docs, and spec conventions | Created TC9 only; AC1 is explicitly `[DERIVED]`; priority is user-provided. |
| 1b Assess | `spec-requirements-standard` M0 Assess | Complete; 100%, Ready | Updated TC9 document after classifying runtime checks correctly | Q1–Q13 pass; no unresolved specification TBDs remain. Execution evidence and CAPTCHA risk remain explicit. See Section 3 and M0 assessment record. |
| 1c M4 Handoff | `spec-requirements-standard` M4 | Complete; handoff prepared, Run 2 not started | Ready TC9, verified fixture/POM references | Appended the Skill contract and documented implementation task, stop condition, stability/regression/evidence checkpoints, and unavailable Gate B/L definitions. |
| 1d Feasibility | Read-only source inspection plus user-reported observation | Complete; Partial | DemoQA login/profile source, account fixture/API, config, read-only `/login` page request, and user report about account creation | Profile username locator exists at `#userName-value`; current component does not expose a comparison method. Login success and login-specific bot-protection behavior remain unverified. See `raw/feasibility.txt`. |

## 2. Requirement gaps

**Supplied intent:** verify that a registered user can authenticate through DemoQA Book Store Login using valid credentials.

**Updated derived AC:** AC1 now requires all three user-requested indicators: URL path `/profile`, visible Logout button, and visible profile username text exactly matching `{username}`. `ProfileElements.username` targets `#userName-value`, and `ProfileCollection.open()` waits for the element to be visible. The source comment describes this as the dynamic username label. However, no current code compares its text with the fixture value, so equality remains an expected derived behavior rather than verified implementation behavior. Nothing in this AC was live-tested.

**Missing information:** no formal requirement ID or product-owner-approved acceptance criteria were supplied. Priority is High based on the user's statement “Critical login functionality for the DemoQA Book Store application”; this is recorded as user-provided, not independently verified. The public-page read returned no readable content. Successful login and username equality remain pending Run 2 evidence, not missing expected results. The user reported that no CAPTCHA appeared during account creation; login-specific bot-protection behavior remains an execution risk. Invalid-credential behavior is not specified because no requirement or permitted observation supports an oracle.

**Conflicts:**

- Skill M0 normally discovers every test-case document; this exercise scopes M0 to the single new TC and prohibits editing existing cases. Assessment was limited to TC9.
- The prompt refers to `BASE_URL` and DemoQA configuration. Existing DemoQA specs use `DEMOQA_BASE_URL` for the application and project configuration still requires `BASE_URL` at startup. The TC documents both without exposing values from `.env`.
- The ID scope was undocumented and existing numeric IDs overlap across sites (`TC2`/`TC02`). The user explicitly approved `TC9`, resolving assignment before file creation.

## 3. Assessment

- **Score:** 100% (31/31 weighted points).
- **Score and status:** Ready, 100% (31/31 weighted points); no unresolved specification TBDs and no ERROR rules.
- **Q1–Q13:** all PASS. Live execution is not a Q-rule prerequisite: AC1 supplies exact expected values, fixture/data sources, and observable UI targets. CAPTCHA is an execution risk with an explicit stop condition, not a missing functional value.
- **Execution evidence pending:** Run 2 must verify `/profile`, visible Logout, and `#userName-value` text equal to `{username}`. This does not claim those outcomes have already occurred.
- **Changes in finalization:** reclassified both prior TBDs, retained user-provided High priority and exact AC1, documented the account-creation-only CAPTCHA observation, added the M4 contract, and preserved the username POM task.
- **Files modified:** `docs/test-cases/demoqa/book-store-login-test-cases.md`; this Run 1 report; `raw/spec-requirements-m0-after.txt`; `raw/feasibility.txt`. No new files were created; the handoff is appended to the TC document and reproduced in Section 5.
- No M0-before assessment was generated, as required for Create mode.

## 4. Feasibility & automation decision

**Classification: Partial.** Existing code provides the UI login form, a task that navigates to `/login` and signs in, and a per-test fixture that creates a unique user, verifies API authorization, and cleans up only that user. `LoginForm.signIn()` waits for `/profile` and visible Logout. `ProfileElements.username` provides the `#userName-value` locator, and `ProfileCollection.open()` waits for it to be visible; the fixture exposes the generated username through `UseBookStoreApi.user.username`. However, `ProfileCollection` keeps its elements private and does not provide a public username text assertion, and existing code does not compare the displayed value with the fixture username. A later implementation would need to expose the existing locator through the profile component or otherwise use the established POM boundary, then assert the exact text.

The public read-only request to `https://demoqa.com/login` returned no readable page text. No login form was submitted and no account was created during this update. The user reported, “No CAPTCHA appeared when creating a new user.” That observation applies only to account creation; CAPTCHA/bot-protection status during login and the actual successful-login result remain unknown. The workaround is to use the existing test-owned account fixture in an authorized later execution, expose the existing profile username locator through the POM contract, assert it against the fixture username, and stop/report if login bot protection blocks the flow; no bypass is permitted. Detailed evidence is in `raw/feasibility.txt`.

## 5. Handoff

**M4 prerequisites pass.** TC9 is Ready at 100%, with no unresolved specification TBDs and no ERROR rules. The M4 contract is appended to the TC document and reproduced here for the Run 1 evidence record. Live success/username assertions remain pending Run 2, and login bot-protection behavior remains an execution risk; neither is claimed verified.

```yaml
tc: TC9
title: Log in to the Book Store with a registered user
suite: smoke
tags: ['@smoke', '@mutates-data']
automation: partial
fixtures:
  identity: demoQaActor
  state: API-created unique user is authorized and has an empty collection; browser has no UI session
data:
  - name: username
    class: transactional
    source: demoQaActor fixture (pw_ + 8 random bytes encoded as hexadecimal)
  - name: password
    class: secret
    source: demoQaActor fixture (Aa1! + same suffix + x); never log or hardcode
  - name: expectedProfileUsername
    class: transactional
    source: username generated by demoQaActor
captured: [username, password]
steps:
  - action: open /login
    oracle: 'URL path = "/login"; textboxes named "UserName" and "Password" and button named "Login" are visible'
  - action: submit {username} and {password}
    oracle: 'URL path = "/profile"; button named "Logout" is visible; #userName-value text equals {username}'
postconditions:
  - demoQaActor deletes only its fixture-created user and disposes its API context; Playwright closes the per-test browser context
```

**Implementation dependency** — Expose the existing `ProfileElements.username` locator through a public `ProfileCollection` accessor. Keep the exact username comparison in the spec and compare it with the value supplied by `demoQaActor`.

**CAPTCHA stop condition** — If CAPTCHA or other bot protection appears during Book Store Login, stop the test and report the blocker. Do not bypass, disable, or attempt to circumvent the protection.

**Stability checkpoint** — Verify each execution uses a unique fixture-owned account, cleanup is scoped to that account, and repeated/parallel execution does not share account state.

**Regression checkpoint** — After the targeted Chromium case is stable, run only the regression scope authorized by Guide Prompt 2. Do not infer that scope from this handoff.

**Evidence checkpoint** — Preserve the test result and outcomes for URL path, Logout visibility, and username equality. Exclude generated passwords and other secrets.

**Gate B / Gate L dependency** — Guide Prompt 2 and its Gate B/Gate L definitions were not found in the repository. Obtain and apply those exact checkpoints before Run 2; no Gate B or Gate L pass is claimed here.

## 6. Missing variants

No additional test cases were created. Invalid credentials, locked/unknown users, and other negative variants are not proposed because no authoritative requirement or permitted observation supports their expected results.

## 7. Skill feedback

| Skill | Use and mode | Output/ambiguity/conflict | Manual intervention / recommendation |
|---|---|---|---|
| `spec-requirements-standard` | Read and applied M1 Write, then M0 Assess and reassessment. | Used the TC template and Q1–Q13. No executable Skill transcript mechanism was available. M0 repository-wide discovery was narrowed to TC9 by the exercise's one-case scope. | Priority was supplied by the user. Live behavior questions remain; no Skill change recommended. |
| `spec-standards` | Read and applied to inspect the unpadded format and existing IDs. | Existing `TC02`/`TC08` exception plus `TC2`/`TC02` numeric overlap made allocation scope unclear; user selected TC9 before creation. | No further intervention needed for this ID. Team should clarify global versus site-scoped numbering for future cases. |
| `spec-quality-lifecycle` | Read and applied its phase-1 Specify routing. | Correctly routes specification content to `spec-requirements-standard`; no competing rule found. | No additional Skill or code work was needed. |

## 8. Open questions

1. During Run 2, record whether `/profile`, visible Logout, and `#userName-value` text equal to `{username}` are observed; this is pending execution evidence, not a specification TBD.
2. If CAPTCHA or other bot protection appears during login, stop and report without bypassing it. The user reported no CAPTCHA during account creation only; login behavior is unknown.
3. Obtain Guide Prompt 2 before Run 2 to apply its exact Gate B, Gate L, and regression checkpoints; it was not found in the repository.

## Gate A

**PASSED.** TC9 scores 100%, Q1–Q13 pass, and no unresolved specification TBDs or ERROR rules remain. `ProfileCollection` still needs a public username accessor for the future exact assertion; this is included as an implementation task in M4. Runtime verification and login bot-protection status remain execution items. Run 2 remains unauthorized and was not started.
