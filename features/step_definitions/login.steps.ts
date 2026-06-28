import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '@fixtures/world';
import { DataGenerator } from '@utils/data-generator';
import { logger } from '@utils/logger';

Given('I have registered a new ParaBank account', async function (this: CustomWorld) {
  this.user = DataGenerator.generateUser();
  await this.registrationPage.register(this.user);
  const heading = await this.registrationPage.getSuccessHeading();
  expect(heading).toContain('Welcome');
  logger.info(`Account ready for login: ${this.user.username}`);
});

Given('I am on the ParaBank login page', async function (this: CustomWorld) {
  await this.loginPage.open();
});

When('I log in with the newly created account', async function (this: CustomWorld) {
  // ParaBank auto-logs-in post registration; log out first for a clean login flow.
  await this.loginPage.open();
  await this.loginPage.login(this.user.username, this.user.password);
});

When('I log in with an incorrect password', async function (this: CustomWorld) {
  await this.loginPage.open();
  await this.loginPage.login(this.user.username, 'definitely-wrong-pass');
});

When('I log in with my username and a blank password', async function (this: CustomWorld) {
  await this.loginPage.open();
  await this.loginPage.login(this.user.username, '');
});

When('I log in using my username in uppercase', async function (this: CustomWorld) {
  await this.loginPage.open();
  await this.loginPage.login(this.user.username.toUpperCase(), this.user.password);
});

When('I log in with my username padded with spaces', async function (this: CustomWorld) {
  await this.loginPage.open();
  await this.loginPage.login(`  ${this.user.username}  `, this.user.password);
});

When(
  'I attempt to log in with username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await this.loginPage.login(username, password);
  }
);

Then('I should be logged in successfully', async function (this: CustomWorld) {
  expect(await this.loginPage.isLoggedIn()).toBe(true);
});

Then('the accounts overview page should be displayed', async function (this: CustomWorld) {
  const heading = await this.accountOverviewPage.getHeading();
  expect(heading).toContain('Accounts Overview');
});

Then('the post-login displayed amount should be logged', async function (this: CustomWorld) {
  const amount = await this.accountOverviewPage.getDisplayedAmount();
  this.capturedAmount = amount;
  expect(amount).toMatch(/\$?-?[\d,]+\.\d{2}/);
  logger.info(`Captured post-login amount asserted: ${amount}`);
});

Then('I should see a login error message', async function (this: CustomWorld) {
  const error = await this.loginPage.getErrorText();
  expect(error.length).toBeGreaterThan(0);
});

Then('I should not be logged in', async function (this: CustomWorld) {
  expect(await this.loginPage.isLoggedIn()).toBe(false);
});
