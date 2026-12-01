# DemoQA Book Store Login test cases

### TC9: Log in to the Book Store with a registered user

| Field | Value |
|---|---|
| Requirement / AC | `REQ-ID: NONE — No formal requirement supplied; AC1 is [DERIVED] from the provided TC intent and existing project login contract.` |
| Objective | Verify that a registered DemoQA Book Store user can authenticate through the Login interface and reach the authenticated profile state. |
| Priority | High — user-provided justification: “Critical login functionality for the DemoQA Book Store application.” |
| Suite | smoke (critical-path classification, consistent with existing DemoQA Book Store cases) |
| Type | positive |
| Tags | `@smoke`, `@mutates-data` (fixture creates and deletes a test-owned account) |
| Automation | Automated and targeted-validated. The TC9 spec implements AC1–AC3. Stage 5B recorded one controlled Chromium execution (1/1 passed) and five stability repetitions (5/5 passed with four workers and zero retries). This is targeted TC9 evidence only; full regression was not run. |

**Acceptance criteria**

| ID | Criterion |
|---|---|
| AC1 | `[DERIVED]` Given a fixture-created, API-authorized user, after submitting that user's valid credentials through Book Store Login: (a) the browser URL path is `/profile`; (b) the accessible `Logout` button is visible; and (c) the visible profile username element `#userName-value` has text exactly equal to `{username}`. The route and Logout outcome are stated by `LoginForm.signIn()` and existing DemoQA case documentation. `ProfileElements.username` identifies `#userName-value`; `ProfileCollection` exposes the username locator, and the TC9 spec compares its text with the fixture username. Stage 5B recorded all three assertions passing in one controlled run and five repetitions. |

**Preconditions**

| # | State | Provisioned by | Scope |
|---|---|---|---|
| P1 | A unique DemoQA user exists, is authorized, and has an empty Book Store collection. | Existing `demoQaActor` fixture creates the user through `AccountController`, verifies authorization, and verifies the empty profile. | This test only; the fixture-created account is per test. |
| P2 | The browser starts without a UI-authenticated session for the fixture-created user. | Playwright's per-test `page` fixture; the DemoQA actor fixture creates API authentication but does not perform UI login. | This test only. |
| P3 | DemoQA UI navigation and API setup use the configured DemoQA environment. | Existing DemoQA spec convention uses `getEnvironment().DEMOQA_BASE_URL`; project configuration also requires `BASE_URL` at startup. | Test run/environment. |

**Test data**

| Item | Value or generation rule | Class | Source |
|---|---|---|---|
| Username | `pw_` + 8 random bytes encoded as hexadecimal. Capture as `{username}`. | Transactional | `demoQaActor` fixture in `src/sites/demoqa/tests/fixtures.ts`. |
| Password | `Aa1!` + the same random suffix + `x`. Capture as `{password}`; do not print or store as a fixed credential. | Secret | `demoQaActor` fixture in `src/sites/demoqa/tests/fixtures.ts`. |
| DemoQA base URL | `DEMOQA_BASE_URL` when set; otherwise the configured default `https://demoqa.com`. | Environment | `getEnvironment()` in `src/core/config/env.ts`; existing DemoQA specs set Playwright `baseURL` from this property. |
| Required Playwright base URL | `BASE_URL` from the execution environment; required during config loading, value intentionally unspecified here. | Environment | `getEnvironment()` in `src/core/config/env.ts` and `.env` loading in `playwright.config.ts`. |

**Steps**

| # | Action | Expected result (oracle) |
|---|---|---|
| 1 | Open the Book Store Login route `/login`. | The browser URL path is `/login`; the textboxes named exactly `UserName` and `Password` and button named exactly `Login` are visible. These accessible names were confirmed during the earlier read-only live DOM inspection and are used by `LoginFormElements`. |
| 2 | Submit `{username}` and `{password}` through the Login form. | `[DERIVED]` The browser URL path is `/profile`; the button named exactly `Logout` is visible; and the visible element `#userName-value` has text exactly equal to `{username}`. The TC9 spec asserts these outcomes; all passed in the documented Stage 5B executions. |

**Postconditions**

| State after the test | Cleanup | Scope |
|---|---|---|
| The UI login attempt is complete; if AC1 succeeds, the browser is authenticated for the fixture-created user during the test. | The existing `demoQaActor` fixture deletes only the account it created and disposes its API request context during teardown. The per-test browser context is disposed by Playwright after the test. | The fixture-created user and this test's browser context only. No existing user or shared account is used. |

**Execution evidence — targeted TC9 validation completed:** Stage 5B.1 ran `npx.cmd playwright test tests/ui/smoke/book-store-login/TC9-book-store-login.spec.ts --project=chromium --workers=1 --retries=0` and passed 1/1 in 19.6 seconds. Stage 5B.2 ran the same spec with `--repeat-each=5 --workers=4 --retries=0` and passed 5/5 in 44.6 seconds. AC1–AC3 passed in all six reported executions. Raw outputs are `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/run2-stage5b-single.txt` and `docs/course/evidence/2026-11-30-demoqa-book-store-login/raw/run2-stage5b-stability.txt`. Full regression was not run; TC02 and TC08 remained excluded from this exercise.

**Execution risk and stop condition** — The user reported: “No CAPTCHA appeared when creating a new user.” This applies only to account creation and does not establish whether CAPTCHA or other bot protection appears during login. If CAPTCHA or other bot protection appears during Book Store Login, stop the test and report the blocker. Do not bypass, disable, or attempt to circumvent the protection. Invalid-credential behavior is out of scope because no requirement or permitted observation supports an oracle.

The Stage 5B results provide runtime evidence for the specified profile route, Logout visibility, and username equality in the reported executions. The fixture creates and cleans up a test-owned account for each invocation. These results are limited to targeted TC9 runs; no full regression result is claimed. No credentials, generated passwords, or account identifiers are included here.

**Change log**

- Q1 — Set priority to High using the user-provided justification; no product-owner verification is claimed.
- Q6/Q8 — The original change record added the requested username equality oracle and noted that implementation/live verification were pending at that time. Stage 5B later verified the implemented comparison in the reported targeted runs.
- Q12 — The original specification recorded automation as Partial while the profile locator exposure and execution were pending; that was accurate at the time.
- M0/M4 — The original handoff recorded live verification as pending and CAPTCHA as an execution risk with a stop condition; neither was a missing specification value. The later Run 2 implementation and Stage 5B evidence now complete targeted TC9 automation and validation, without claiming full regression.

## M4 Automation Readiness Handoff

```yaml
tc: TC9
title: Log in to the Book Store with a registered user
suite: smoke
tags: ['@smoke', '@mutates-data']
automation: automated
validation: targeted TC9 only; Stage 5B individual execution 1/1 passed and stability repetitions 5/5 passed; full regression not run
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

**Implementation status** — The TC9 implementation exposes a public username locator/accessor through `ProfileCollection`, delegating to `ProfileElements.username` (`#userName-value`). The test specification keeps the assertion and compares its text exactly with `demoQaActor`'s generated username. Stage 5B passed this assertion in the individual and five repeated executions.

**Execution control** — If CAPTCHA or other bot protection appears during Book Store Login, stop the test and report the blocker. Do not bypass, disable, or attempt to circumvent the protection.

**Stability and regression status** — Stage 5B exercised one controlled Chromium run and five repetitions with four workers and zero retries; no shared-account collision or test failure was observed in that sample. The fixture source creates an invocation-specific user and cleans up the captured fixture-owned account. Full regression was not run; TC02 and TC08 remained excluded from this exercise.

**Evidence checkpoint** — Preserve the Run 2 test result and the exact assertion outcomes for URL path, Logout visibility, and username equality. Do not include generated passwords or other secrets in reports.

**Gate B / Gate L record** — The Run 2 evidence records Gate B and Gate L as approved before implementation and locator implementation, respectively. This test-case document records specification and targeted execution evidence; Gate C remains pending, and no publication approval is implied.
