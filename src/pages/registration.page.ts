import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { UserData } from '@utils/data-generator';
import { logger } from '@utils/logger';

/**
 * Page Object for the ParaBank "Register" screen.
 * Exposes intent-revealing methods; all selectors live here only (SRP).
 */
export class RegistrationPage extends BasePage {
  private readonly registerLink: Locator;
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly address: Locator;
  private readonly city: Locator;
  private readonly state: Locator;
  private readonly zipCode: Locator;
  private readonly phone: Locator;
  private readonly ssn: Locator;
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly confirmPassword: Locator;
  private readonly registerButton: Locator;
  private readonly successHeading: Locator;
  private readonly welcomeMessage: Locator;
  private readonly errorMessages: Locator;

  public constructor(page: Page) {
    super(page);
    this.registerLink = page.locator('a[href*="register.htm"]');
    this.firstName = page.locator('#customer\\.firstName');
    this.lastName = page.locator('#customer\\.lastName');
    this.address = page.locator('#customer\\.address\\.street');
    this.city = page.locator('#customer\\.address\\.city');
    this.state = page.locator('#customer\\.address\\.state');
    this.zipCode = page.locator('#customer\\.address\\.zipCode');
    this.phone = page.locator('#customer\\.phoneNumber');
    this.ssn = page.locator('#customer\\.ssn');
    this.username = page.locator('#customer\\.username');
    this.password = page.locator('#customer\\.password');
    this.confirmPassword = page.locator('#repeatedPassword');
    this.registerButton = page.locator('input[value="Register"]');
    this.successHeading = page.locator('#rightPanel h1.title');
    this.welcomeMessage = page.locator('#rightPanel p');
    this.errorMessages = page.locator('span.error');
  }

  public async open(): Promise<void> {
    await this.navigate();
    await this.click(this.registerLink, 'Register link');
  }

  /** Fill every field of the registration form from a UserData object. */
  public async fillForm(user: UserData): Promise<void> {
    logger.info(`Filling registration form for user: ${user.username}`);
    await this.type(this.firstName, user.firstName, 'First Name');
    await this.type(this.lastName, user.lastName, 'Last Name');
    await this.type(this.address, user.address, 'Address');
    await this.type(this.city, user.city, 'City');
    await this.type(this.state, user.state, 'State');
    await this.type(this.zipCode, user.zipCode, 'Zip Code');
    await this.type(this.phone, user.phone, 'Phone');
    await this.type(this.ssn, user.ssn, 'SSN');
    await this.type(this.username, user.username, 'Username');
    await this.type(this.password, user.password, 'Password');
    await this.type(this.confirmPassword, user.password, 'Confirm Password');
  }

  public async submit(): Promise<void> {
    await this.click(this.registerButton, 'Register button');
  }

  /** Convenience flow: open → fill → submit. */
  public async register(user: UserData): Promise<void> {
    await this.open();
    await this.fillForm(user);
    await this.submit();
  }

  public async getSuccessHeading(): Promise<string> {
    return this.getText(this.successHeading, 'Success heading');
  }

  public async getWelcomeMessage(): Promise<string> {
    return this.getText(this.welcomeMessage, 'Welcome message');
  }

  public async getValidationErrors(): Promise<string[]> {
    const count = await this.errorMessages.count();
    const errors: string[] = [];
    for (let i = 0; i < count; i += 1) {
      const text = (await this.errorMessages.nth(i).textContent())?.trim();
      if (text) {
        errors.push(text);
      }
    }
    logger.info(`Captured ${errors.length} validation error(s)`);
    return errors;
  }
}
