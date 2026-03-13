import { existsSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const envFile = path.join(projectRoot, '.env');
const environmentDir = path.join(projectRoot, 'src', 'environments');

if (existsSync(envFile)) {
  dotenv.config({ path: envFile });
}

const productionApiUrl =
  process.env.API_URL?.trim() ||
  '/api';

const developmentApiUrl =
  process.env.DEV_API_URL?.trim() ||
  process.env.API_URL?.trim() ||
  '/api';

function environmentSource(apiUrl) {
  return `export const environment = {\n  API_URL: ${JSON.stringify(apiUrl)}\n};\n`;
}

writeFileSync(
  path.join(environmentDir, 'environment.ts'),
  environmentSource(productionApiUrl)
);

writeFileSync(
  path.join(environmentDir, 'environment.development.ts'),
  environmentSource(developmentApiUrl)
);
