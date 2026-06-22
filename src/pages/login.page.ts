import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { logger } from '@utils/logger';

/**
 * Page Object for the ParaBank login panel (present on the landing page).
 */
export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly logoutLink: Locator;
  private readonly errorPanel: Locator;

  public constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[value="Log In"]');
    this.logoutLink = page.locator('a[href*="logout.htm"]');
    this.errorPanel = page.locator('#rightPanel p.error');
  }

  public async open(): Promise<void> {
    await this.navigate();
  }

  public async login(username: string, password: string): Promise<void> {
    logger.info(`Logging in as: ${username}`);
    await this.type(this.usernameInput, username, 'Username');
    await this.type(this.passwordInput, password, 'Password');
    await this.click(this.loginButton, 'Log In button');
  }

  public async isLoggedIn(): Promise<boolean> {
    return this.isVisible(this.logoutLink);
  }

  public async getErrorText(): Promise<string> {
    return this.getText(this.errorPanel, 'Login error');
  }
}
