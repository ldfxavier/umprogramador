import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';
const chrome =
	process.env.CHROME_PATH ||
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export default defineConfig({
	testDir: './tests',
	testMatch: '**/*.spec.ts',
	fullyParallel: false,
	workers: 1,
	reporter: [['list'], ['html', { open: 'never' }]],
	use: {
		baseURL: 'http://127.0.0.1:3100',
		headless: true,
		launchOptions: existsSync(chrome) ? { executablePath: chrome } : {},
		screenshot: 'only-on-failure',
		trace: 'retain-on-failure',
	},
	webServer: {
		command: 'npm run start -- --hostname 127.0.0.1 --port 3100',
		url: 'http://127.0.0.1:3100/pt-br',
		reuseExistingServer: !process.env.CI,
		timeout: 60000,
	},
});
