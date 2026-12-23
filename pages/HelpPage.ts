import {type Locator, type Page} from '@playwright/test';

export class HelpPage {
  readonly page: Page;
  readonly helpButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.helpButton = page.locator('button[title="Help"]');
  }

  async navigateToHelp() {
    await this.helpButton.click();
}
}


