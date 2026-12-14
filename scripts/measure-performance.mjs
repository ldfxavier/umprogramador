import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { mkdir, writeFile } from 'node:fs/promises';
import { browserOptions } from './browser.mjs';
await mkdir('docs/qa', { recursive: true });
const results = [];
for (const locale of ['pt-br', 'en-us'])
	for (const device of ['mobile', 'desktop']) {
		const chrome = await launch({
			chromePath: browserOptions().executablePath,
			chromeFlags: ['--headless', '--no-sandbox'],
		});
		try {
			const result = await lighthouse(
				`http://127.0.0.1:3100/${locale}`,
				{
					port: chrome.port,
					output: ['html', 'json'],
					logLevel: 'error',
					onlyCategories: [
						'performance',
						'accessibility',
						'best-practices',
						'seo',
					],
				},
				device === 'desktop' ? desktopConfig : undefined
			);
			if (!result) throw new Error('Lighthouse did not return a report');
			await writeFile(
				`docs/qa/lighthouse-${locale}-${device}.html`,
				result.report[0]
			);
			await writeFile(
				`docs/qa/lighthouse-${locale}-${device}.json`,
				result.report[1]
			);
			const { lhr } = result;
			if (lhr.configSettings.formFactor !== device)
				throw new Error('Unexpected Lighthouse device profile');
			const summary = {
				locale,
				device,
				lighthouseVersion: lhr.lighthouseVersion,
				scores: Object.fromEntries(
					Object.entries(lhr.categories).map(([key, category]) => [
						key,
						Math.round(category.score * 100),
					])
				),
				metrics: Object.fromEntries(
					[
						'first-contentful-paint',
						'largest-contentful-paint',
						'cumulative-layout-shift',
						'total-blocking-time',
						'total-byte-weight',
					].map((key) => [key, lhr.audits[key].numericValue])
				),
			};
			results.push(summary);
			console.log(JSON.stringify(summary));
		} finally {
			await chrome.kill();
		}
	}
await writeFile(
	'docs/qa/performance-summary.json',
	JSON.stringify(results, null, 2) + '\n'
);
