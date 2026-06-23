import {
  Before,
  After,
  BeforeAll,
  AfterAll,
  Status,
  setDefaultTimeout,
  ITestCaseHookParameter,
} from '@cucumber/cucumber';
import { chromium, firefox, webkit, Browser } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { CustomWorld } from './world';
import { config } from '@config/env.config';
import { logger } from '@utils/logger';

setDefaultTimeout(config.defaultTimeout * 2);

const screenshotDir = path.resolve(process.cwd(), 'screenshots');
let browser: Browser;

const launchers = { chromium, firefox, webkit };

BeforeAll(async function () {
  logger.info(`Launching ${config.browser} (headless=${config.headless})`);
  browser = await launchers[config.browser].launch({
    headless: config.headless,
    slowMo: config.slowMo,
  });
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }
});

Before(async function (this: CustomWorld, scenario: ITestCaseHookParameter) {
  logger.info(`\n=== SCENARIO START: ${scenario.pickle.name} ===`);
  this.browser = browser;
  this.context = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    ignoreHTTPSErrors: true,
  });
  this.context.setDefaultTimeout(config.defaultTimeout);
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, scenario: ITestCaseHookParameter) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const safeName = scenario.pickle.name.replace(/[^a-z0-9]/gi, '_');
    const file = path.join(screenshotDir, `${safeName}_${Date.now()}.png`);
    const buffer = await this.page.screenshot({ path: file, fullPage: true });
    this.attach(buffer, 'image/png');
    logger.error(`Scenario FAILED — screenshot saved: ${file}`);
  }
  await this.page?.close();
  await this.context?.close();
  logger.info(`=== SCENARIO END: ${scenario.pickle.name} (${scenario.result?.status}) ===\n`);
});

AfterAll(async function () {
  await browser?.close();
  logger.info('Browser closed. Test run complete.');
});
