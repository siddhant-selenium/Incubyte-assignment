import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from '@playwright/test';
import { RegistrationPage } from '@pages/registration.page';
import { LoginPage } from '@pages/login.page';
import { AccountOverviewPage } from '@pages/account-overview.page';
import { UserData } from '@utils/data-generator';

/**
 * Custom World — dependency container shared across steps within a scenario.
 * Holds browser/context/page and lazily-instantiated Page Objects, plus
 * scenario-scoped test state (the generated user, captured amount, etc.).
 */
export class CustomWorld extends World {
  public browser!: Browser;
  public context!: BrowserContext;
  public page!: Page;

  // Scenario state
  public user!: UserData;
  public capturedAmount?: string;

  private _registrationPage?: RegistrationPage;
  private _loginPage?: LoginPage;
  private _accountOverviewPage?: AccountOverviewPage;

  public constructor(options: IWorldOptions) {
    super(options);
  }

  public get registrationPage(): RegistrationPage {
    if (!this._registrationPage) {
      this._registrationPage = new RegistrationPage(this.page);
    }
    return this._registrationPage;
  }

  public get loginPage(): LoginPage {
    if (!this._loginPage) {
      this._loginPage = new LoginPage(this.page);
    }
    return this._loginPage;
  }

  public get accountOverviewPage(): AccountOverviewPage {
    if (!this._accountOverviewPage) {
      this._accountOverviewPage = new AccountOverviewPage(this.page);
    }
    return this._accountOverviewPage;
  }
}

setWorldConstructor(CustomWorld);
