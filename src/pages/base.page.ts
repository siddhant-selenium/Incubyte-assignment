import { Page, Locator, expect } from '@playwright/test';
import { config } from '@config/env.config';
import { logger } from '@utils/logger';

/**
 * Abstract base class for all Page Objects.
 * Encapsulates common, reusable interactions with explicit (auto-) waits.
 * No hardcoded sleeps — Playwright's web-first assertions handle synchronisation.
 * (SOLID: shared behaviour inherited by every concrete page — DRY + Liskov.)
 */
export abstract class BasePage {
  protected constructor(protected readonly page: Page) {}

  /** Navigate to a path relative to the configured base URL. */
  protected async navigate(url: string = config.baseUrl): Promise<void> {
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: config.navigationTimeout,
    });
  }

  protected async click(locator: Locator, name: string): Promise<void> {
    logger.info(`Clicking element: ${name}`);
    await locator.waitFor({ state: 'visible', timeout: config.defaultTimeout });
    await locator.click();
  }

  protected async type(
    locator: Locator,
    value: string,
    name: string
  ): Promise<void> {
    logger.info(`Typing into '${name}': ${this.mask(name, value)}`);
    await locator.waitFor({ state: 'visible', timeout: config.defaultTimeout });
    await locator.fill(value);
  }

  protected async getText(locator: Locator, name: string): Promise<string> {
    await locator.waitFor({ state: 'visible', timeout: config.defaultTimeout });
    const text = (await locator.textContent())?.trim() ?? '';
    logger.info(`Read text from '${name}': ${text}`);
    return text;
  }

  protected async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  protected async expectVisible(locator: Locator, name: string): Promise<void> {
    logger.info(`Asserting visibility of: ${name}`);
    await expect(locator, `${name} should be visible`).toBeVisible({
      timeout: config.defaultTimeout,
    });
  }

  /** Mask secret values in logs. */
  private mask(name: string, value: string): string {
    return /password|ssn/i.test(name) ? '*'.repeat(value.length) : value;
  }

  public async getTitle(): Promise<string> {
    return this.page.title();
  }
}
