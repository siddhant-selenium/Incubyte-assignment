import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

/**
 * Centralised, strongly-typed environment configuration.
 * Single source of truth for all runtime settings (SOLID - SRP).
 */
export interface EnvironmentConfig {
  baseUrl: string;
  registerUrl: string;
  browser: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  defaultTimeout: number;
  navigationTimeout: number;
  slowMo: number;
  retries: number;
}

const toBool = (value: string | undefined, fallback: boolean): boolean =>
  value === undefined ? fallback : value.toLowerCase() === 'true';

const toNumber = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export const config: EnvironmentConfig = {
  baseUrl:
    process.env.BASE_URL ??
    'https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC',
  registerUrl:
    process.env.REGISTER_URL ??
    'https://parabank.parasoft.com/parabank/register.htm',
  browser: (process.env.BROWSER as EnvironmentConfig['browser']) ?? 'chromium',
  headless: toBool(process.env.HEADLESS, true),
  defaultTimeout: toNumber(process.env.DEFAULT_TIMEOUT, 30_000),
  navigationTimeout: toNumber(process.env.NAVIGATION_TIMEOUT, 45_000),
  slowMo: toNumber(process.env.SLOW_MO, 0),
  retries: toNumber(process.env.RETRIES, 1),
};
