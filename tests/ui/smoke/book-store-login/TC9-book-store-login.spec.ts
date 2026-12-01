import { getEnvironment } from '@core/config/env';
import { UseBookStoreApi } from '@sites/demoqa/api/abilities/UseBookStoreApi';
import { LoginFormElements } from '@sites/demoqa/ui/elements/LoginFormElements';
import { UseDemoQaUi } from '@sites/demoqa/ui/abilities/UseDemoQaUi';
import { LogInToBookStore } from '@sites/demoqa/tasks/LogInToBookStore';
import { expect, test } from '@sites/demoqa/tests/fixtures';

test.describe('BookStoreLogin', () => {
  test.use({ baseURL: getEnvironment().DEMOQA_BASE_URL });

  test(
    'TC9: Log in to the Book Store with a registered user @smoke',
    { tag: ['@smoke', '@mutates-data'] },
    async ({ demoQaActor }) => {
      const api = demoQaActor.ability(UseBookStoreApi);
      const ui = demoQaActor.ability(UseDemoQaUi);
      const loginElements = new LoginFormElements(ui.browser.page);
      const expectedUsername = api.user.username;

      await test.step('Log in with the fixture-created user', async () => {
        await demoQaActor.attemptsTo(new LogInToBookStore());
      });

      await test.step('Verify the authenticated profile state', async () => {
        await expect(ui.browser.page).toHaveURL(url => url.pathname === '/profile');
        await expect(loginElements.logout).toBeVisible();
        await expect(ui.screen.profile.username).toBeVisible();
        await expect(ui.screen.profile.username).toHaveText(expectedUsername);
      });
    }
  );
});
