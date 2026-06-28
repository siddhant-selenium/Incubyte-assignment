import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '@fixtures/world';
import { DataGenerator } from '@utils/data-generator';
import { logger } from '@utils/logger';

Given('I am on the ParaBank registration page', async function (this: CustomWorld) {
  this.user = DataGenerator.generateUser();
  await this.registrationPage.open();
});

When('I register with a newly generated unique user', async function (this: CustomWorld) {
  await this.registrationPage.fillForm(this.user);
  await this.registrationPage.submit();
});

When(
  'I submit the registration form without entering any details',
  async function (this: CustomWorld) {
    await this.registrationPage.submit();
  }
);

When(
  'I register with a user whose confirm-password does not match',
  async function (this: CustomWorld) {
    await this.registrationPage.fillForm(this.user);
    // Overwrite the confirm-password field with a mismatching value.
    await this.page
      .locator('#repeatedPassword')
      .fill(`${this.user.password}_DIFFERENT`);
    await this.registrationPage.submit();
  }
);

Given('I have already registered a unique user', async function (this: CustomWorld) {
  await this.registrationPage.fillForm(this.user);
  await this.registrationPage.submit();
  const heading = await this.registrationPage.getSuccessHeading();
  expect(heading).toContain('Welcome');
  logger.info(`Seed registration complete for ${this.user.username}`);
});

When(
  'I attempt to register again with the same username',
  async function (this: CustomWorld) {
    await this.registrationPage.open();
    await this.registrationPage.fillForm(this.user);
    await this.registrationPage.submit();
  }
);

When(
  'I register with a valid user but the {string} field is empty',
  async function (this: CustomWorld, field: keyof typeof this.user) {
    const userWithGap = { ...this.user, [field]: '' };
    await this.registrationPage.fillForm(userWithGap);
    await this.registrationPage.submit();
  }
);

When(
  'I register with single-character first and last names',
  async function (this: CustomWorld) {
    this.user = { ...this.user, firstName: 'A', lastName: 'B' };
    await this.registrationPage.fillForm(this.user);
    await this.registrationPage.submit();
  }
);

When(
  'I register with special characters in the name fields',
  async function (this: CustomWorld) {
    this.user = {
      ...this.user,
      firstName: "Renée-Anne",
      lastName: "O'Brien",
    };
    await this.registrationPage.fillForm(this.user);
    await this.registrationPage.submit();
  }
);

When(
  'I register with whitespace-only values in mandatory fields',
  async function (this: CustomWorld) {
    const blanked = {
      ...this.user,
      firstName: '   ',
      lastName: '   ',
      address: '   ',
    };
    await this.registrationPage.fillForm(blanked);
    await this.registrationPage.submit();
  }
);

Then('I should see a registration success message', async function (this: CustomWorld) {
  const heading = await this.registrationPage.getSuccessHeading();
  expect(heading).toContain(`Welcome ${this.user.username}`);
});

Then(
  'the welcome message should confirm my account is active',
  async function (this: CustomWorld) {
    const message = await this.registrationPage.getWelcomeMessage();
    expect(message.toLowerCase()).toContain('account was created successfully');
  }
);

Then(
  'I should see validation errors for the required fields',
  async function (this: CustomWorld) {
    const errors = await this.registrationPage.getValidationErrors();
    expect(errors.length).toBeGreaterThan(0);
  }
);

Then('I should see a password mismatch validation error', async function (this: CustomWorld) {
  const errors = await this.registrationPage.getValidationErrors();
  const joined = errors.join(' ').toLowerCase();
  expect(joined).toContain('passwords did not match');
});

Then('I should see a duplicate username error', async function (this: CustomWorld) {
  const errors = await this.registrationPage.getValidationErrors();
  const joined = errors.join(' ').toLowerCase();
  expect(joined).toContain('this username already exists');
});
