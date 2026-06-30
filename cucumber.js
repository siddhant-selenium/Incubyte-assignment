const common = [
  '--require-module ts-node/register',
  '--require-module tsconfig-paths/register',
  '--require src/fixtures/**/*.ts',
  '--require features/step_definitions/**/*.ts',
  '--format json:reports/cucumber-report.json',
  '--format progress-bar',
  '--publish-quiet',
].join(' ');

module.exports = {
  default: `${common} features/**/*.feature`,
};
