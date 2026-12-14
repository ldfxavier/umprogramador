import { existsSync } from 'node:fs';
export function browserOptions() {
	const local =
		'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
	const executablePath =
		process.env.CHROME_PATH || (existsSync(local) ? local : undefined);
	return { ...(executablePath ? { executablePath } : {}), headless: true };
}
