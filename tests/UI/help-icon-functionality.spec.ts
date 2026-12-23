import { test, expect } from '@playwright/test';
import { HelpPage } from '../../pages/HelpPage';
import { LoginPage } from '../../pages/LoginPage';

const VALID_USERNAME = 'Admin';
const VALID_PASSWORD = 'admin123';

 test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);
  });


test('Help Icon for PIM tab @UI @regression', async ({ page, context }) => {
  await page.getByRole('link', { name: 'PIM' }).click();
  const helpPage = new HelpPage(page);
  const newTabPromise = page.waitForEvent('popup');
  await helpPage.navigateToHelp();
  const helpTab = await newTabPromise;
  await helpTab.waitForLoadState();
  await expect(helpTab).toHaveURL(/\/articles\/.*How-to-Filter-the-Employee-List/);

  const yesButton = helpTab.getByRole('button', { name: 'This article was helpful' });
  await expect(yesButton).toBeVisible();
  await yesButton.click();

  const title = await helpTab.getByText('Sign in to OrangeHRM');
  await expect(title).toBeVisible();
  await helpTab.getByText('Request password').click();
  await expect (helpTab.getByRole('button', { name: 'Cancel' })).toBeVisible();
});

test('Help Icon for Admin tab @UI @regression', async ({ page, context }) => {
  await page.getByRole('link', { name: 'Admin' }).click();
  
  const helpPage = new HelpPage(page);  
  const newTabPromise = page.waitForEvent('popup');

  await helpPage.navigateToHelp();
  const helpTab = await newTabPromise;

  await helpTab.waitForLoadState();
  await expect(helpTab).toHaveURL(/\/articles\/.*How-to-Add-a-User-Account/);

});

test('Help Icon for Leave tab @UI @regression', async ({ page, context }) => {
  await page.getByRole('link', { name: 'Leave' }).click();
  
  const helpPage = new HelpPage(page);  
  const newTabPromise = page.waitForEvent('popup');

  await helpPage.navigateToHelp();
  const helpTab = await newTabPromise;

  await helpTab.waitForLoadState();
  await expect(helpTab).toHaveURL(/\/articles\/.*How-to-Approve-Leave-as-an-Admin-or-Supervisor/);

});

test('Help Icon for Time tab @UI', async ({ page, context }) => {
  await page.getByRole('link', { name: 'Time' }).click();

  const helpPage = new HelpPage(page);
  const newTabPromise = page.waitForEvent('popup');

  await helpPage.navigateToHelp();
  const helpTab = await newTabPromise;

  await helpTab.waitForLoadState();
  await expect(helpTab).toHaveURL(/\/articles\/.*How-to-Approve-or-Reject-Timesheets-of-Subordinates/);

  await helpTab
  .locator('#main-content')
  .getByRole('link', { name: 'Generating Time Reports', exact: true })
  .click();

  await expect(helpTab).toHaveURL(/\/articles\/.*Generating-Time-Reports/);
});

test('Help Icon for Recruitment tab @UI', async ({ page, context }) => {
  await page.getByRole('link', { name: 'Recruitment' }).click();
  const helpPage = new HelpPage(page);
  const newTabPromise = page.waitForEvent('popup');
  await helpPage.navigateToHelp();
  const helpTab = await newTabPromise;
  await helpTab.waitForLoadState();
  await expect(helpTab).toHaveURL(/\/articles\/.*Hiring-Process-of-a-Candidate/);

 const player = helpTab.frameLocator('iframe[src*="youtube"]');
 await player.getByTitle('Play').click();

});


