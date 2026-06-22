import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { logger } from '@utils/logger';

/**
 * Page Object for the "Accounts Overview" page shown after a successful login.
 * Responsible for reading the displayed account balance / total amount.
 */
export class AccountOverviewPage extends BasePage {
  private readonly pageHeading: Locator;
  private readonly accountTable: Locator;
  private readonly balanceCells: Locator;
  private readonly totalCell: Locator;
  private readonly welcomeUser: Locator;

  public constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('#rightPanel h1.title');
    this.accountTable = page.locator('#accountTable');
    this.balanceCells = page.locator('#accountTable tbody tr td:nth-child(2)');
    this.totalCell = page.locator('#accountTable tbody tr b').last();
    this.welcomeUser = page.locator('p.smallText b');
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.expectVisible(this.pageHeading, 'Accounts Overview heading');
    await this.expectVisible(this.accountTable, 'Account table');
  }

  public async getHeading(): Promise<string> {
    return this.getText(this.pageHeading, 'Page heading');
  }

  public async getWelcomeText(): Promise<string> {
    return this.getText(this.welcomeUser, 'Welcome banner');
  }

  /**
   * Returns the displayed total/balance amount as a raw string (e.g. "$520.00").
   * Logs the value so it appears in console + execution.log as required.
   */
  public async getDisplayedAmount(): Promise<string> {
    await this.waitUntilLoaded();
    const amount = await this.getText(this.totalCell, 'Total balance amount');
    logger.info(`==> POST-LOGIN DISPLAYED AMOUNT: ${amount}`);
    // eslint-disable-next-line no-console
    console.log(`\nPost-login displayed amount: ${amount}\n`);
    return amount;
  }

  /** Returns every individual account balance on the overview table. */
  public async getAllBalances(): Promise<string[]> {
    await this.waitUntilLoaded();
    const count = await this.balanceCells.count();
    const balances: string[] = [];
    for (let i = 0; i < count; i += 1) {
      const value = (await this.balanceCells.nth(i).textContent())?.trim();
      if (value) {
        balances.push(value);
      }
    }
    logger.info(`Found ${balances.length} account balance(s): ${balances.join(', ')}`);
    return balances;
  }
}
