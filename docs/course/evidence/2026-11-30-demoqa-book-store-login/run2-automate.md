# Run 2 — TC9 Automation: Baseline, Specify and Arrange

Date: 2026-12-01 (America/La_Paz)
Target: DemoQA Book Store login, TC9
Boundary: Stages 0–2 reviewed; stop at Gate B. No TC9 automation, browser login, account creation, or Git mutation was performed.

## Stage 0 — Repository and baseline

- Project instructions: `AGENTS.md`; automation overview: `README.md` and `docs/ai-automation-sdlc.md`.
- Runner: `playwright.config.ts`; package scripts and pinned dependency ranges: `package.json`; TypeScript settings: `tsconfig.json`.
- Current branch: `module6/playwright-qa-delivery`; tracking shown locally as `origin/module6/playwright-qa-delivery`. Latest local commit: `b732e88 feat(qa-delivery): add Playwright standards and verification evidence`. These are local Git facts; remote was not contacted.
- Working tree was already dirty before this run, including user changes in DemoQA fixture/POM and TC02/TC08 files, plus untracked `docs/course/`. These were preserved. No Git write command was issued.
- `npm run typecheck` was blocked by PowerShell policy when it selected `npm.ps1`; `npm.cmd run typecheck` succeeded (`tsc --noEmit`, exit 0). Exact output is retained in `raw/run-baseline.txt`.
- Playwright baseline was not run. The only DemoQA specs found are TC02 and TC08 under `tests/ui/smoke/books/`; both are expressly excluded from this exercise and have existing user modifications. There are no safe in-scope DemoQA baseline specs.

## Stage 1 — TC9 and M4 reassessment

TC9 is documented at `docs/test-cases/demoqa/book-store-login-test-cases.md`. Its AC1 remains the exact success contract: after submitting the fixture user's valid credentials, path `/profile`, accessible Logout visible, and visible `#userName-value` text exactly equal to `{username}`. The existing M4 handoff remains present and consistent with that AC. It describes per-test fixture identity, username/password classification, steps, exact oracles, cleanup ownership, and the future profile-component accessor dependency. No TC9 document edit was made in Run 2.

The earlier M0 record reports Q1–Q13 PASS, 100%, no unresolved specification TBDs, and Gate A passed. Runtime success remains unverified by design. Login bot protection remains an explicit stop condition; do not bypass it.

## Stage 2 — Arrange/data and API review

Project paths resolved: configuration `src/core/config/env.ts`; runner `playwright.config.ts`; DemoQA fixture `src/sites/demoqa/tests/fixtures.ts`; API client/controllers under `src/sites/demoqa/api/`; site data `src/sites/demoqa/data/`; TC documents `docs/test-cases/demoqa/`; specs `tests/ui/smoke/`.

### Data assessment (spec-data-standard M0–M3)

- Identity/credentials: `demoQaActor` creates a unique per-test DemoQA user through the account controller; username is generated with `pw_` plus random hex, and password is a generated secret. The fixture checks authorization and initial empty collection, exposes actor abilities, and owns cleanup for the account it created. Cleanup is scoped to that owned identity and guarded for destructive cleanup policy.
- Environment: the DemoQA fixture uses configured `DEMOQA_BASE_URL`; Playwright startup also resolves required `BASE_URL` from the project config. Specs should continue using the established config contract and relative routes.
- Test data: no separate login dataset is needed; fixture-generated credentials are the controlled values. Expected username must be compared against `demoQaActor`'s generated username, never a hardcoded identity.
- Isolation assessment: the existing per-test identity is suitable for parallel execution in principle; no new execution verification was done. DemoQA maturity is assessed as Level 3 (Isolated) for this workflow based on per-test API provisioning, unique identity, and owned cleanup. Level 4 is not claimed because TC9 has not been executed and the full lifecycle has not been demonstrated for this case.
- Environment readiness: E1/E2/E3/E5/E7/E8 are supported by the inspected configuration/fixture/spec contract; E4 secrets stay environment/runtime generated; E6 is not needed for this login workflow; E9 data-impact tags should follow the current native syntax when the spec is implemented; E10 is unknown from this bounded inspection and is not required to start local automation. Portability across multiple environments is unverified.

### API architecture review (api-setup-teardown Review)

Existing components are sufficient; no API infrastructure change is proposed. `AccountController` owns account API operations, `ApiClient` centralizes requests, and the per-test fixture creates/authorizes/cleans the test-owned user with teardown. The actor's API ability refreshes authentication before relevant API operations; cleanup re-authenticates as needed after UI login may affect session state. API setup/teardown remains outside the spec body. No API request or account creation was executed in this review.

The requested “Add” mode is not an available mode in `.agents/skills/api-setup-teardown/SKILL.md`; that Skill defines Review (read-only) and Implement (explicit implementation). Since no API additions are needed for TC9, Review was applied and no conflict requiring code changes was found.

## Proposed Gate B file plan (not yet executed)

1. Create `tests/ui/smoke/book-store-login/TC9-book-store-login.spec.ts` using the existing DemoQA actor fixture and login task; keep assertions in the spec and use the fixture username as the exact expected value.
2. Modify `src/sites/demoqa/ui/components/ProfileCollection.ts` only to expose the existing `ProfileElements.username` locator through the POM boundary. This file is already modified in the working tree; any later edit must preserve the user's current diff.
3. No fixture, API, config, dataset, TC9 specification, TC02, or TC08 change is currently required.

The proposed new spec should use the configured Chromium project and DemoQA base URL. A later explicitly authorized execution should run TC9 only, with one worker and zero retries as required by the exercise, and stop/report if login bot protection blocks the flow. Gate B is not approved or claimed passed in this record.

## Skill and execution limitations

Relevant actual project Skills include `spec-data-standard`, `api-setup-teardown`, `spec-requirements-standard`, `spec-quality-lifecycle`, `spec-standards`, `pom-architect`, `test-standards`, and `ui-locator-wait-standard`. The data Skill says the API Skill's mode is `Implement`, not `Add`; API Skill Review is the applicable read-only mode. Skill files were inspected as repository instructions; no separate Skill activation transcript mechanism was available, so no transcript is claimed.

## Gate B decision

**Recommendation: safe to proceed to Gate B approval for the two-file plan above**, with caution that `ProfileCollection.ts` has an existing user diff. No files outside the permitted evidence folder were modified; no browser login, account creation, TC9 test, or Playwright suite was run. Stop here pending explicit approval to implement the proposed spec and POM accessor.

## Stage 3a — Locator discovery and Gate L

The user explicitly approved Gate B in the Run 2 follow-up prompt. This stage performed locator discovery only and stops at Gate L. No spec or Page Object implementation was created.

### Instructions and Skills checked

- Read `AGENTS.md`, `.agents/skills/spec-standards/SKILL.md`, `.agents/skills/ui-locator-wait-standard/SKILL.md`, `.agents/skills/pom-architect/SKILL.md`, `.agents/skills/test-standards/SKILL.md`, and `.agents/skills/automation-architect/SKILL.md`.
- `spec-standards` confirms the proposed path `tests/ui/smoke/book-store-login/TC9-book-store-login.spec.ts`: the hierarchy is `tests/ui/{suite}/{feature}`, `smoke` fits the documented critical-path classification, `TC9` is the unpadded ID already assigned in the TC, and `book-store-login` is a valid three-word kebab description. Its describe name should be `BookStoreLogin`, and a future test title must begin `TC9: `. No matching TC9 spec exists. The path is validated; the file was not created in this locator-discovery stage.
- `ui-locator-wait-standard` is present at `.agents/skills/ui-locator-wait-standard/SKILL.md`, but its header says it is locally prepared and pending ADR-004 approval and Hub registration; it explicitly says it is not an active project Skill until then. Its M0 was inspected as reference guidance, but this report does not claim it was activated or applied as an active Skill.
- The remaining listed Skills were inspected as project guidance. No separate Skill activation transcript mechanism was available.

### Source inspection and live observation

Source inspection on 2026-12-01 found the login getters in `src/sites/demoqa/ui/elements/LoginFormElements.ts`, login success waits in `src/sites/demoqa/ui/components/LoginForm.ts`, profile navigation and username visibility wait in `src/sites/demoqa/ui/components/ProfileCollection.ts`, and the existing username CSS selector in `src/sites/demoqa/ui/elements/ProfileElements.ts`. The site component already has a `private readonly elements` instance, so the proposed public accessor can delegate to `this.elements.username`; no new selector is needed. Existing comments at `ProfileElements.ts` explain the choice of `#userName-value` over semantic text locators. If that CSS selector is later introduced or changed, its justification must remain explicit (`// locator:` rationale) because no live DOM confirmation was obtained here.

Read-only page opens were attempted for [DemoQA Login](https://demoqa.com/login) and [DemoQA Profile](https://demoqa.com/profile) on 2026-12-01. Both returned no readable page lines. This is not DOM evidence: no accessible names, element visibility, uniqueness, match counts, profile state, or CAPTCHA status were independently observed. No page interaction or form submission occurred.

### Gate L locator inventory

All match counts are `TBD` because neither page yielded readable DOM and no browser inspection was performed. Source-backed getters are not treated as proof of live uniqueness.

| Step | Page | Element | Existing getter (reuse) or NEEDED | Proposed locator | Hierarchy level | Evidence (observed date) | Unique? (match count) | Wait / terminal state |
|---|---|---|---|---|---|---|---|---|
| 2 | Profile | Profile username | **NEEDED:** public `ProfileCollection.username` accessor delegating to `this.elements.username`; no new selector | Existing `ProfileElements.username` → `page.locator('#userName-value')` | CSS, tier 8 fallback | Source only: `src/sites/demoqa/ui/elements/ProfileElements.ts:6-11` (2026-12-01); page open returned no readable lines | TBD | After `/profile`, wait/assert visible; terminal value oracle is exact text equal to fixture-generated `demoQaActor` username |
| 1 | Login | Username textbox | Reuse `LoginFormElements.username` | `getByRole('textbox', { name: 'UserName', exact: true })` | Role, tier 1 | Live DOM/accessibility on 2026-12-01: `input#userName[type=text][placeholder=UserName]`, no associated label or ARIA attributes; Playwright snapshot `textbox "UserName"` | 1; visible and enabled | Wait for visible/actionable before future `fill`; not interacted with during inspection |
| 1 | Login | Password field | Existing `LoginFormElements.password` | `getByRole('textbox', { name: 'Password', exact: true })` | Role, tier 1; confirmed by live Playwright accessibility snapshot | Live DOM/accessibility on 2026-12-01: `input#password[type=password][placeholder=Password]`, no associated label or ARIA attributes; snapshot `textbox "Password"` | Role locator: 1, visible and enabled. `getByLabel('Password', { exact: true })`: 0 | Wait for visible/actionable before future `fill`; not interacted with during inspection |
| 1–2 | Login | Login button | Reuse `LoginFormElements.submit` | `getByRole('button', { name: 'Login', exact: true })` | Role, tier 1 | Live DOM/accessibility on 2026-12-01: `<button id=login type=button>` with text `Login`, no explicit ARIA attributes; snapshot `button "Login"` | 1; visible and enabled | Visible/actionable before a future click; no click during inspection |
| 2 | Authenticated profile | Profile URL | Reuse current `LoginForm.signIn()` wait, `page.waitForURL('**/profile')` | Relative path `/profile`; no element locator | URL condition (not a locator hierarchy tier) | Source only: `src/sites/demoqa/ui/components/LoginForm.ts:15-17` and TC9 AC1 (2026-12-01); authenticated profile cannot be observed without login | N/A | Wait for URL path `/profile` after submit |
| 2 | Authenticated profile | Logout button | Reuse `LoginFormElements.logout` | `getByRole('button', { name: 'Logout', exact: true })` | Role, tier 1 | Source only: `src/sites/demoqa/ui/elements/LoginFormElements.ts:18-20` and `LoginForm.signIn()` wait (2026-12-01); authenticated profile cannot be observed without login | TBD | Visible after successful login; `LoginForm.signIn()` already waits for visibility |

The NEEDED accessor is justified by the M4 handoff and the existing component boundary. The underlying CSS selector is already present and has a source comment explaining why semantic role/text locators were not selected; its live uniqueness and selector evidence remain unverified. Approval is required for the NEEDED accessor before any implementation. No locator is approved by this report.

### Stage 3a outcome

- Spec organization/path: **confirmed** by `spec-standards`; spec file not created.
- Locator sources: **identified from source**; live DOM confirmation and all counts remain **TBD**.
- Existing user changes: preserved, including current modifications to `ProfileCollection.ts`, fixture files, and TC02/TC08.
- Execution: no credentials entered, no login submitted, no account created, no test run, and no Page Object or TC9 implementation performed. No Git operation was issued.
- Gate L: **not passed**. Stop pending the user's review and explicit approval of the NEEDED accessor.

## Gate L follow-up — Password locator verification

This narrowly scoped, read-only check was performed on 2026-12-01. Before inspection, `git status --short` and the relevant current diffs were reviewed. Existing user modifications were left intact.

### Exact existing getter

The current implementation in `src/sites/demoqa/ui/elements/LoginFormElements.ts` is:

```typescript
get password(): Locator {
  return this.page.getByRole('textbox', { name: 'Password', exact: true });
}
```

The working-tree diff shows the getter changed from `this.page.locator('#password')` to the role locator above. Thus, the previous Gate L proposed locator and the current getter are textually identical; textual identity does not establish that it matches the actual DemoQA markup.

### Locator semantics and remaining evidence gap

Playwright's official locator guide demonstrates `getByLabel('Password')` for a labeled `<input type="password">` and recommends label locators for form fields: [Playwright locator guide](https://playwright.dev/docs/locators). The W3C HTML Accessibility API Mappings specifies that an HTML password input has no corresponding WAI-ARIA role by default: [W3C HTML-AAM password mapping](https://www.w3.org/TR/html-aam-1.0/#el-input-password). Therefore `getByRole('textbox', { name: 'Password', exact: true })` is not a semantically reliable default locator for a standard password input. It could still match if actual markup exposes an explicit role or a different control, but that has not been established.

At the time of this earlier follow-up, the repository contained no source markup for the live DemoQA login form and the public page had returned no readable DOM. The Password label association, input attributes, and locator uniqueness were therefore TBD at that point; `getByLabel('Password', { exact: true })` was recorded as a conditional proposal only. The subsequent live inspection recorded below supersedes that uncertainty: it observed a placeholder, no associated label/ARIA attributes, and a single visible/enabled role-locator match. No locator code was changed.

### Corrected Gate L Password row

| Step | Page | Element | Existing getter (reuse) or NEEDED | Proposed locator | Hierarchy level | Evidence (observed date) | Unique? (match count) | Wait / terminal state |
|---|---|---|---|---|---|---|---|---|
| 1 | Login | Password field | Existing `LoginFormElements.password` | `getByRole('textbox', { name: 'Password', exact: true })` | Role, tier 1; live Playwright snapshot confirms role/name | Live DOM on 2026-12-01 shows `input#password[type=password][placeholder=Password]`, no label/ARIA attributes; role snapshot `textbox "Password"` | Role locator: 1, visible and enabled. Label locator count: 0 | Wait for visible/actionable before future fill; not interacted with |

Gate L remains pending. This follow-up did not modify application code, tests, fixtures, API infrastructure, configuration, test data, test specifications, or Page Objects. Only this evidence report was updated; no test or login flow was executed.

## Live DOM inspection — Gate L finalization evidence

Date: 2026-12-01 (America/La_Paz). Browser: Chromium `156.0.8078.4`, headless, fresh temporary context. Exact URL: `https://demoqa.com/login` (HTTP 200). The sandbox initially denied outbound access; after approved escalation the read-only inspection loaded the requested page. A security-challenge check found no CAPTCHA, access-denied page, or other detected challenge. No form controls were used.

### Username

- **DOM:** `<input id="userName" type="text" placeholder="UserName">`; no `name`, `aria-label`, `aria-labelledby`, or explicit `role` attribute; no associated `<label>` (`input.labels` was empty).
- **Accessibility evidence:** Playwright locator accessibility snapshot was `textbox "UserName"`.
- **Playwright results:** `getByRole('textbox', { name: 'UserName', exact: true })` count 1, visible true, enabled true. Diagnostic `getByLabel('UserName', { exact: true })` count 0.
- **Recommendation:** Reuse the existing role locator. Its live match and accessible snapshot are confirmed for this page state.

### Password

- **DOM:** `<input id="password" type="password" placeholder="Password">`; no `name`, `aria-label`, `aria-labelledby`, or explicit `role` attribute; no associated `<label>` (`input.labels` was empty).
- **Accessibility evidence:** In this actual Chromium/Playwright inspection, locator snapshot was `textbox "Password"`.
- **Playwright results:** `getByRole('textbox', { name: 'Password', exact: true })` count 1, visible true, enabled true. `getByLabel('Password', { exact: true })` count 0.
- **Recommendation:** Reuse the existing role locator. The role locator is empirically supported by the live Playwright result despite the generic W3C mapping note recorded in the previous follow-up; `getByLabel` is not supported by this page's actual markup because no associated label exists.

### Login button

- **DOM:** `<button id="login" type="button">Login</button>`; no explicit `aria-label`, `aria-labelledby`, or `role` attribute.
- **Accessibility evidence:** Playwright snapshot was `button "Login"`.
- **Playwright results:** `getByRole('button', { name: 'Login', exact: true })` count 1, visible true, enabled true.
- **Recommendation:** Reuse the existing role locator.

### Authenticated profile and limits

`/profile` authenticated terminal state, Logout visibility/count, and `#userName-value` visibility/count remain **TBD**. No authentication attempt was made. The evidence describes only the current public login page; it does not establish post-login behavior or uniqueness under another page state. No cookies, credentials, tokens, or unrelated personal data were saved. The temporary inspection script and browser context were removed/closed.

This live observation superseded the earlier Login page DOM-unavailable statements and conditional Password `getByLabel` proposal. At the time of this evidence update Gate L was pending; the subsequent Run 2 prompt explicitly approved it for implementation.

## Stage 3b — Act: Page Object implementation

The user-approved Gate L design was implemented after reviewing the existing working-tree diff. `src/sites/demoqa/ui/components/ProfileCollection.ts` now exposes `get username(): Locator`, returning the existing `this.elements.username`. It adds no selector and preserves the existing user-modified navigation, wait, and deletion methods.

The implementation reuses `LogInToBookStore`, `LoginFormElements`' Logout getter, `ProfileCollection`, the `demoQaActor` fixture, and the `UseBookStoreApi` / `UseDemoQaUi` abilities. No fixture, API, environment, or test-data implementation changed.

## Stage 4 — Assert: TC9 automation

Created `tests/ui/smoke/book-store-login/TC9-book-store-login.spec.ts` following the validated feature hierarchy, `BookStoreLogin` describe name, `TC9: ` title prefix, existing smoke/data-mutation tags, and meaningful `test.step()` phases. It sets the site `baseURL` through `getEnvironment().DEMOQA_BASE_URL`, then uses `LogInToBookStore` to perform the existing login task. Assertions remain in the spec.

| Acceptance criterion | Implementation in the spec |
|---|---|
| AC1 — successful navigation | `expect(ui.browser.page).toHaveURL(url => url.pathname === '/profile')` |
| AC2 — authenticated session | `expect(loginElements.logout).toBeVisible()` using the existing `LoginFormElements.logout` getter |
| AC3 — correct identity | Assert `ui.screen.profile.username` visible, then `toHaveText(expectedUsername)` where `expectedUsername` is `api.user.username` from the fixture-owned `demoQaActor` ability |

### Files changed in this implementation

- Modified `src/sites/demoqa/ui/components/ProfileCollection.ts` — added only the public username locator getter; retained existing user changes.
- Created `tests/ui/smoke/book-store-login/TC9-book-store-login.spec.ts` — TC9 login scenario and AC1–AC3 assertions.
- Updated `docs/course/evidence/2026-11-30-demoqa-book-store-login/run2-automate.md` — Stage 3b/4 record.
- Created `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/run2-typecheck-stage4.txt` — raw typecheck output.

### Static validation and stop point

`npm.cmd run typecheck` completed with exit code 0. Raw output is saved at `raw/run2-typecheck-stage4.txt`. The changed files and diff were reviewed. No Playwright test was run; no account was created by the fixture, no login credentials were submitted, and no Git write operation occurred. Stage 5, including TC9 execution, stability checks, and regression execution, remains unauthorized and unperformed.

Limitations: TC9 runtime behavior and login-specific bot-protection behavior remain unverified. The public login-page locator observations from Gate L do not verify the authenticated profile assertions. Stage 4 implementation is complete; stop pending explicit user approval for Stage 5.

## Stage 5 — Run: TC9 execution and determinism

The Stage 5 user prompt authorized TC9 execution only. Pre-execution status and the TC9/ProfileCollection diffs were reviewed. The spec implements AC1–AC3 as recorded above; the existing fixture provisions and cleans up its test-owned account. No material safety blocker was found.

### M5 — Data and lifecycle verification

- **Unique identity source:** `src/sites/demoqa/tests/fixtures.ts` generates an 8-byte random hexadecimal nonce per fixture invocation and creates `pw_<nonce>` credentials. No account data is hardcoded in the spec.
- **Authorization and initial state:** Before yielding `demoQaActor`, the fixture generates an API token, verifies authorization, and checks the API profile belongs to the created user and has an empty collection. The Playwright `page` is a per-test browser context with no UI login performed by the fixture; the login task is the first UI authentication action.
- **Cleanup ownership:** Fixture cleanup is in `finally`, deletes only the captured fixture-created user ID, refreshes authentication before deletion, disposes the API request context, and reports cleanup errors. Optional collection-wide cleanup is guarded by `allowDestructiveCleanup` and is unnecessary for this TC's flow.
- **Observed lifecycle:** The network-enabled passing run completed fixture setup, the UI scenario, and fixture teardown without an error reported by Playwright. The generated username was not logged or stored. The sandbox-denied attempt failed while connecting to the account-create endpoint, before any account response or browser login; no fixture-owned account was established by that attempt.
- **Isolation conclusion:** The fixture code provides a new random identity for every invocation and does not use a shared account. Parallel isolation was not experimentally evaluated because the stability matrix was not run.

### M6 reference review — TC9 only

- Username, password, and Login use the live-observed `LoginFormElements` role locators; the Gate L inspection found one visible/enabled match for each on the public login page.
- Logout reuses the existing role getter and is checked by a web-first `toBeVisible()` assertion after the existing login task's visibility wait.
- The Profile username getter delegates to the existing `#userName-value` locator; the test asserts visibility and exact text against the fixture's username.
- Navigation uses the existing `waitForURL('**/profile')` action wait and an explicit spec assertion that the URL pathname is exactly `/profile`. The profile visibility/text assertions are terminal UI state checks. No fixed waits, sleeps, new retries, or timeout increases were introduced.
- Runtime passing evidence now confirms the authenticated URL, Logout, and profile username assertions for one successful invocation. No previous M6 suite was resumed or altered.

### First execution attempts

**Attempt 1 — sandboxed invocation**

- Command: `npx.cmd playwright test tests/ui/smoke/book-store-login/TC9-book-store-login.spec.ts --project=chromium --workers=1 --retries=0`
- Result: exit code 1; one test failed during fixture setup after 2.7 seconds. API account creation failed with `connect EACCES` to `https://demoqa.com/Account/v1/User`. The test did not reach the browser login or any AC assertion. This was an execution-environment network restriction, not a TC assertion failure. Raw output: `raw/run2-tc9-first.txt`.

**Attempt 2 — same command with approved network access**

- Command: `npx.cmd playwright test tests/ui/smoke/book-store-login/TC9-book-store-login.spec.ts --project=chromium --workers=1 --retries=0`
- Result: exit code 0; `1 passed` in 23.5 seconds (test body 19.5 seconds) on Chromium project `chromium`. This is a separate manual invocation, with Playwright retries still set to zero. Raw output: `raw/run2-tc9-first-retry-network.txt`.
- Environment: existing configured DemoQA URL via `.env`/`getEnvironment()`; no environment values or credentials are included in this evidence.
- Start/end timestamps were not emitted by the runner; elapsed duration is recorded above.
- **AC1 PASS:** pathname assertion `/profile` passed.
- **AC2 PASS:** existing Logout locator visibility assertion passed.
- **AC3 PASS:** profile username visibility and exact equality with the fixture-generated username passed.
- **Setup/teardown PASS for this invocation:** test completion with exit 0 means fixture setup and `finally` cleanup completed without a fixture error. No username/password was captured in runner output.
- No CAPTCHA, bot-protection, access-denied, or security challenge appeared in the successful run. The runner output reported no browser console errors or failed browser requests; no separate console/request event listener was installed. The first attempt's API connection denial is recorded above.

### Stability, regression, and final Stage 5 status

**At the close of the original Stage 5, stability had NOT been executed.** The first invocation failed. The Stage 5 instructions said not to run stability if the first execution failed, so no `--repeat-each=5 --workers=4` command was launched during that stage, even though the subsequent network-enabled invocation passed. This is the historical Stage 5 state; Stage 5B later performed the five-run parallel validation recorded below.

**Regression NOT EXECUTED.** The only other DemoQA specs identified in the repository are TC02 and TC08 under `tests/ui/smoke/books/`, both explicitly excluded. No safe in-scope DemoQA regression candidate was identified; excluded specs were not run.

Raw outputs are stored separately at `raw/run2-tc9-first.txt` and `raw/run2-tc9-first-retry-network.txt`. The run produced the normal Playwright failure attachments under ignored `test-results/` for the sandbox-blocked attempt; these were not inspected or modified. No test, fixture, API, application, or configuration files were changed during Stage 5. No Git write operation occurred.

**Original Stage 5 status: PARTIAL at that stage's close.** TC9 passed once with network access and all three ACs passed, but stability evidence was then absent because the first invocation failed. Regression was not run because only excluded candidates were found. This historical status remains unchanged; the later Stage 5B validation is recorded separately below.

## Stage 6 — Documentation, Git review, and Gate C preparation

### Documentation synchronization

The M4 handoff is for the per-test `demoQaActor`: username is transactional and generated by the fixture, password is secret and generated there, and expected profile username comes from the same fixture identity. Its flow opens `/login`, submits those credentials, and expects `/profile`, visible Logout, and the profile username to equal the generated username; teardown deletes only the fixture-owned account and closes the browser context. The historical gate decisions are retained: Gate A passed in Run 1; Gate B was explicitly approved before implementation; Gate L was explicitly approved before Stage 3b. At the original Stage 5 close, Stage 5 was **PARTIAL** and stability/parallel isolation had not been run. Stage 5B subsequently passed one controlled execution and five parallel repetitions; this did not recast the initial sandbox failure as a pass. Full regression was not run, and excluded TC02/TC08 were not run.

Updated `README.md`'s repository tree and Test Organization section to include the existing TC9 spec folder, TC9 case document, and course evidence path. This is a concise repository-map update; no test catalog, README command, framework interface, environment setting, or configuration changed. The TC9 specification remains at `docs/test-cases/demoqa/book-store-login-test-cases.md`; its M4 handoff is also described in Run 1/Run 2 evidence. No other documentation destination was identified as maintained for a TC index.

### Read-only Git state — Stage 6 snapshot before later remote synchronization

- Current local branch: `module6/playwright-qa-delivery`; local upstream: `origin/module6/playwright-qa-delivery`.
- Configured remote: `origin` → `https://github.com/emi-sep/MyFirstAutomation.git`.
- Local symbolic ref `origin/HEAD` points to `origin/main`; local `origin/main` and local `main` point to `96d4560afc817431642d4c1ca7976739dbbac4d9`.
- The latest read-only `git ls-remote origin refs/heads/main` query returned remote `main` at `722eade336761a5c1d9ee0fbaa4d6fe9d56487e1`. The local `origin/main` tracking reference is stale. No fetch was performed, so ancestry of the latest remote `main` relative to the current branch is **not verified**.
- Local branch tip: `b732e88 feat(qa-delivery): add Playwright standards and verification evidence`. Any local comparison against `origin/main` uses the stale tracking reference and is not authoritative for the current remote base.
- The current branch name does not match the `git-standards` feature-branch pattern `(test|fix)/<kebab-case-scope>`. It is an existing `module6/...` branch; it was not renamed or switched.
- No files are staged. No commit, push, merge, reset, branch switch, or other Git write operation was performed.

### Change classification for a future TC9 publication

“Present at Stage 6 start” refers to the state before this Stage 6 request. All pre-existing entries below were left untouched. No delete or rename status was found.

#### TC9 publication candidates

| Path | Current status | TC9-related? | Present at Stage 6 start? | Future commit plan |
|---|---|---:|---:|---|
| `tests/ui/smoke/book-store-login/TC9-book-store-login.spec.ts` | Untracked | Yes | Yes | Include in feature commit |
| `docs/test-cases/demoqa/book-store-login-test-cases.md` | Untracked | Yes | Yes | Include with the TC9 feature/specification |
| `src/sites/demoqa/ui/components/ProfileCollection.ts` | Modified, mixed diff | Partly | Yes | Include only the `Locator` type import and TC9 `username` getter hunk. Exclude existing `requestDeleteBook` / `confirmDeleteBook` changes. Review the staged hunk diff before any future commit. |
| `README.md` | Modified in Stage 6 | Yes, documentation sync | No (the file existed but was clean) | Include in the evidence/documentation commit |
| `docs/course/evidence/2026-11-30-demoqa-book-store-login/run1-specify.md` | Untracked | Yes, historical TC9 | Yes | Include in evidence commit; preserve as historical Run 1 record |
| `docs/course/evidence/2026-11-30-demoqa-book-store-login/run2-automate.md` | Untracked, updated in Stage 6 | Yes | Yes | Include in evidence commit |
| `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/feasibility.txt` | Untracked | Yes | Yes | Include in evidence commit |
| `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/run-baseline.txt` | Untracked | Yes | Yes | Include in evidence commit |
| `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/spec-requirements-m0-after.txt` | Untracked | Yes | Yes | Include in evidence commit |
| `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/run2-typecheck-stage4.txt` | Untracked | Yes | Yes | Include in evidence commit |
| `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/run2-stage5b-single.txt`; `raw/run2-stage5b-stability.txt` | Untracked | Yes | Added during Stage 5B | Include in evidence commit; records the successful controlled run and five-run stability check |
| `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/run2-tc9-first.txt` | Untracked | Yes | Yes | Include in evidence commit; records the sandbox EACCES failure |
| `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/run2-tc9-first-retry-network.txt` | Untracked | Yes | Yes | Include in evidence commit; records the passing network-enabled invocation |

The original Stage 5 passing run used the current working-tree `LoginFormElements` role locators. Its pre-existing diff is excluded below. The verified `origin/main` baseline instead uses `#userName` and `#password` IDs; the login task does use these getters, so the original run alone did not validate the committed-baseline composition. The subsequent isolated pre-publication validation below exercised TC9 against those baseline ID locators without modifying `LoginFormElements.ts`.

#### Pre-existing changes and unrelated files to exclude

| Path(s) | Current status | TC9-related? | Present at Stage 6 start? | Future TC9 commit |
|---|---|---:|---:|---|
| `docs/test-cases/demoqa/book-store-crud-test-cases.md` | Modified | No; TC02/TC08 docs | Yes | Exclude |
| `src/sites/demoqa/tasks/AddBookToCollection.ts`; `src/sites/demoqa/tasks/DeleteBookFromCollection.ts`; `src/sites/demoqa/ui/components/BookDetails.ts` | Modified | No; prior DemoQA book CRUD work | Yes | Exclude |
| `src/sites/demoqa/tests/fixtures.ts` | Modified | Shared fixture, but its diff predates TC9; TC9 consumes the existing fixture without changing it | Yes | Exclude its existing diff |
| `src/sites/demoqa/ui/elements/LoginFormElements.ts`; `src/sites/demoqa/ui/elements/ProfileElements.ts` | Modified | Shared POMs consumed by TC9; diffs predate this TC9 implementation and belong to prior locator/POM work | Yes | Exclude their existing diffs |
| `tests/ui/smoke/books/TC02-add-book-to-collection.spec.ts`; `tests/ui/smoke/books/TC08-delete-specific-book-from-collection.spec.ts` | Modified | Explicitly excluded | Yes | Exclude |
| `src/sites/demoqa/tasks/ConfirmBookDeletion.ts` | Untracked | No; prior TC08 work | Yes | Exclude |
| `.agents/skills/ui-locator-wait-standard/SKILL.md` | Untracked | No; project Skill work | Yes | Exclude |
| `docs/course/evidence/2026-11-30-tc7-cart/run1-specify.md`; `docs/course/evidence/2026-11-30-tc7-cart/raw/spec-requirements-m0-before.txt`; `docs/course/evidence/2026-11-30-tc7-cart/raw/spec-requirements-m0-after.txt`; `docs/course/evidence/2026-11-30-tc7-cart/raw/feasibility.txt` | Untracked | No; prior SauceDemo TC7 artifacts | Yes | Exclude |
| `docs/test-cases/saucedemo/cart-test-cases.md` | Untracked | No; prior SauceDemo TC7 case | Yes | Exclude |
| `docs/evidence/git-publication/pre-publication-audit.md`; `docs/evidence/prompt-iteration/execution-prompt-iteration.md` | Untracked | No | Yes | Exclude |
| `docs/evidence/skill-execution/assignment-gap-closure-report.md`; `execution-report.md`; `manual-dom-evidence-guide.md`; `ui-locator-wait-standard-approved-dom-inspection.md`; `ui-locator-wait-standard-automated-dom-inspection.md`; `ui-locator-wait-standard-dom-verification.md`; `ui-locator-wait-standard-local-dom-inspection.md`; `ui-locator-wait-standard-m6-preflight.md`; `ui-locator-wait-standard-m6-verification.md`; `ui-locator-wait-standard-profile-local-inspection.md`; `ui-locator-wait-standard-r2-remediation-final.md`; `ui-locator-wait-standard-remediation.md`; `ui-locator-wait-standard-verification.md` | Untracked | No; existing Skill/M6 evidence | Yes | Exclude |
| `tools/diagnostics/inspect-demoqa-locators.cjs`; `tools/diagnostics/validate-r2-locators.cjs` | Untracked | No; pre-existing diagnostics | Yes | Exclude |
| `{console.error('INSPECTION_BLOCKED'` | Untracked, unusual path | No; pre-existing unexplained path | Yes | Exclude and preserve; do not rename/delete |
| `test-results/ui-smoke-book-store-login--10bd3-ith-a-registered-user-smoke-chromium/test-failed-1.png`; `video.webm`; `error-context.md` | Ignored generated files from the failed first invocation | Run artifact only | No (generated during Stage 5) | Exclude; left untouched |

No other tracked/untracked working-tree entry was identified as a TC9 implementation change. In particular, the current modifications to TC02/TC08 and shared book-store fixture/POM files remain outside the proposed package.

### Gate C package proposal

**Diff summary:** publish the TC9 specification, its single scenario, and only the profile username accessor/import hunks; publish the Run 1/Run 2 TC9 specification and execution evidence, including Stage 5B's 1/1 controlled execution and 5/5 stability run; update the README repository map. Original Stage 5 remains historically **PARTIAL**; Stage 5B subsequently completed targeted execution and stability. Full regression was not run.

**Proposed Conventional Commits:**

1. `feat(tc9): add demoqa book store login coverage` — TC9 case document, TC9 spec, and only the `ProfileCollection` accessor/import hunks.
2. `docs(tc9): record demoqa login automation evidence` — README update and the TC9 evidence directory contents listed above.

No files are staged. These messages and file selections are proposals only; future staging must be path-specific and the `ProfileCollection` diff must be staged by hunk to exclude existing CRUD changes.

**Branch/PR plan at the Stage 6 review:** User-required target was `main`; `test/tc9-demoqa-book-store-login` was a proposal pending remote-base verification and explicit authorization. The subsequent remote synchronization and branch creation are recorded below.

**Proposed PR title:** `Add DemoQA Book Store login coverage (TC9)`

**Proposed PR description:**

```markdown
## Summary
- Add the TC9 specification and Chromium smoke test for DemoQA Book Store login.
- Verify `/profile`, visible Logout, and exact profile username equality against the fixture-created user.
- Expose the existing profile username locator through `ProfileCollection` and record lifecycle evidence.

## Validation
- `npm.cmd run typecheck` — passed.
- TC9 first invocation — blocked during fixture setup by sandbox network EACCES.
- TC9 network-enabled invocation — 1 passed; AC1, AC2, and AC3 passed.
- Stage 5B individual execution — 1/1 passed on Chromium with one worker and zero retries; AC1–AC3 passed.
- Stage 5B stability — 5/5 passed on Chromium with four workers and zero retries; AC1–AC3 passed in all repetitions.
- Regression — not run; TC02 and TC08 remained excluded from this exercise.

## Limitations
Original Stage 5 remains historically partial. Stage 5B subsequently passed the targeted individual run and five-run parallel stability check. No full regression coverage is claimed; TC02 and TC08 remained excluded. These targeted results do not establish universal determinism across runs or environments.
```

Merge requires explicit user approval after PR review. No commit, push, PR creation, or merge occurred in this stage.

## Stage 5B — Controlled TC9 Stability Revalidation

This is a separate follow-up to the original Stage 5 record. The original Stage 5 history above remains unchanged: its first attempt was blocked by sandbox `EACCES`, its network-enabled retry passed once, and stability/regression were then incomplete. Stage 5B fills the targeted TC9 execution and repeatability gap; it does not rewrite that historical status or claim a full regression run.

### Stage 5B.1 — Single controlled run

Command:

```powershell
npx.cmd playwright test tests/ui/smoke/book-store-login/TC9-book-store-login.spec.ts --project=chromium --workers=1 --retries=0
```

Result: **PASS**, exit code 0; 1 test passed in 19.6 seconds (test body 17.6 seconds). Raw runner output: `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/run2-stage5b-single.txt`.

### Stage 5B.2 — Five-run parallel stability check

After Stage 5B.1 passed, command:

```powershell
npx.cmd playwright test tests/ui/smoke/book-store-login/TC9-book-store-login.spec.ts --project=chromium --repeat-each=5 --workers=4 --retries=0
```

Result: **PASS**, exit code 0; 5 of 5 passed in 44.6 seconds, using four workers and zero retries. Per-test durations reported were 21.3, 27.8, 29.8, 30.4, and 20.0 seconds. Raw runner output: `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/run2-stage5b-stability.txt`.

All five repetitions passed the TC9 assertions for the `/profile` terminal URL, visible Logout control, and profile username equality. The fixture source creates a username with a fresh random suffix for each invocation, provisions it through the API, and deletes the captured fixture-owned user in `finally`. The successful runs provide evidence that fixture setup and cleanup completed without a reported test error in these six executions. No account identifiers were logged. No shared-account collision or parallel-state failure was observed in this five-run sample; this is observed test evidence, not a guarantee against all collisions or environments. The runner output contains no CAPTCHA or security-challenge indication. Browser console and network events were not separately instrumented, so no broader claim about them is made.

### AC and execution status

| Acceptance criterion | Stage 5B result |
|---|---|
| AC1 — login reaches the authenticated profile route | PASS in single run and all five repetitions |
| AC2 — Logout is visible | PASS in single run and all five repetitions |
| AC3 — profile username equals the fixture user | PASS in single run and all five repetitions |

**Stage 5B targeted execution and stability: COMPLETE.** The earlier Stage 5 section remains a historical record of a partial run at that time. No broader regression suite was run; TC02 and TC08 remain excluded, and this evidence must not be read as a regression pass.

### CI scope review

Read-only review of `.github/workflows/playwright.yml` found that `pull_request` targets both `main` and `master`, then runs `npx playwright test` without a test path, `--grep`, or other scope filter. The workflow therefore discovers and runs the full Playwright suite for a PR to `main`, including TC9, TC02, TC08, and the SauceDemo tests (TC1–TC7), rather than limiting execution to TC9. The workflow also runs typecheck and installs Chromium. No workflow change was made.

**User decision — Option A approved:** Preserve the existing full-suite CI workflow unchanged. The user accepts that a PR to `main` runs the unfiltered suite, including TC9, TC02, TC08, and SauceDemo TC1–TC7, even though TC02, TC08, and the SauceDemo cases were excluded from the targeted TC9 exercise. Do not filter the workflow or modify unrelated tests to make CI green as part of TC9 publication. If unrelated tests fail in CI, retain their actual evidence and report those as unrelated CI failures, separately from TC9's individual result. Do not claim a failing CI check passed, and do not bypass required checks or branch protection. TC9's targeted Stage 5B results remain independently documented above. No workflow change or Git write operation was made.

### Stage 5B limits and artifacts

- The browser project was Chromium. The test runs used the repository's configured `baseURL` and environment; no environment values or credentials are reproduced here.
- Runner output does not disclose fixture account IDs, so cleanup is supported by fixture source and successful completion rather than direct per-account deletion logs.
- Only the two raw runner outputs above were added for this revalidation. Playwright-generated report/test artifacts, if present, were left untouched.
- At the close of Stage 5B, Gate C remained **PENDING**. Targeted TC9 execution and stability passed, and the user approved preserving unrestricted full-suite CI (Option A). No full regression pass was claimed. Remote ancestry and publication authorization were subsequently resolved in part as documented below; no full regression is claimed.

### Git-standards validation summary

- At the Stage 6 snapshot, branch naming and remote-base validation were incomplete; the later branch and synchronization results are recorded below.

## Subsequent remote synchronization and pre-publication validation

This section records events after the historical Stage 5/Stage 5B and Stage 6 snapshots. Earlier results and gate decisions above remain historical and are not rewritten.

### Verified remote synchronization

- Before the authorized fetch, local `origin/main` was `96d4560afc817431642d4c1ca7976739dbbac4d9`; a read-only query had reported remote `main` as `722eade336761a5c1d9ee0fbaa4d6fe9d56487e1`.
- The authorized fetch of `refs/heads/main` updated `origin/main` to `722eade336761a5c1d9ee0fbaa4d6fe9d56487e1`.
- Verified tree: `f96c3210f5e1a6cc071df409195abf37f4a97274`.
- The former working branch tip `b732e88938a47902a7b363ba271af321310d6b78` is an ancestor of updated `origin/main`; the merge base is that same tip. Both commits have the same tree hash. No fetch or ref update was performed in the isolated validation worktree.

### Pre-publication validation against the exact main baseline

Validation used a detached worktree at `722eade336761a5c1d9ee0fbaa4d6fe9d56487e1`, tree `f96c3210f5e1a6cc071df409195abf37f4a97274`, at the isolated temporary worktree. Only the TC9 spec, TC9 case document, and `ProfileCollection.ts` `Locator` import/`username` getter were applied. No `LoginFormElements.ts`, `ProfileElements.ts`, fixture, CRUD, or unrelated changes were applied.

The inherited `LoginFormElements.ts` locators `#userName` and `#password` were checked on `https://demoqa.com/login` in a read-only browser inspection. Each ID matched one visible, enabled input; the Username input had type `text`, and Password had type `password`. Both also matched their named textbox roles. The Login button matched once and was visible/enabled. No CAPTCHA or security challenge appeared; the inspection did not enter data or submit the form. The subsequent authorized TC9 test used the fixture-owned account and completed login.

- `npm ci` — passed in the isolated worktree.
- `npm run typecheck` — passed (exit 0).
- Targeted Chromium TC9, one worker, zero retries — **1/1 passed** (17.0 seconds total).
- Chromium stability run, five repetitions, four workers, zero retries — **5/5 passed** (52.8 seconds total).
- The fixture completed setup/cleanup without a reported error. No generated account data or credentials were recorded.
- No TC02, TC08, or full regression suite was run. These results validate the proposed source composition on the verified main baseline; they do not claim a full regression pass.

### Local publication preparation

- Created `test/tc9-demoqa-book-store-login` in the isolated worktree from verified `origin/main`.
- Commit 1: `4a4ac77` — `feat(tc9): add demoqa book store login coverage`; contains only the TC9 spec, TC9 case document, and the approved `ProfileCollection.ts` import/getter hunks.
- Commit 2 contains the README TC9 additions and the TC9 evidence files listed in the Gate C package proposal, including this remote synchronization and pre-publication validation record.
- The two commits are local only. No push, Pull Request, or merge was performed. Option A remains in effect: full-suite PR CI is unchanged; preserve actual unrelated failures separately from TC9 results and do not bypass required checks or branch protection.
