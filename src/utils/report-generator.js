const report = require('multiple-cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

const jsonDir = path.resolve(process.cwd(), 'reports');
const jsonFile = path.join(jsonDir, 'cucumber-report.json');

if (!fs.existsSync(jsonFile)) {
  console.warn('No cucumber-report.json found — skipping HTML report generation.');
  process.exit(0);
}

report.generate({
  jsonDir,
  reportPath: path.join(jsonDir, 'html'),
  reportName: 'ParaBank Automation — BDD Test Report',
  pageTitle: 'ParaBank Test Results',
  displayDuration: true,
  metadata: {
    browser: { name: process.env.BROWSER || 'chromium', version: 'latest' },
    device: 'CI / Local Runner',
    platform: { name: process.platform, version: process.version },
  },
  customData: {
    title: 'Run Info',
    data: [
      { label: 'Project', value: 'ParaBank QA Automation' },
      { label: 'Framework', value: 'Playwright + Cucumber + TypeScript (POM)' },
      { label: 'Execution Date', value: new Date().toISOString() },
    ],
  },
});
