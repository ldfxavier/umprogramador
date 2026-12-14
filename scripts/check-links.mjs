import { writeFile, mkdir } from 'node:fs/promises';
import { social } from '../content/profile.ts';
import { experiences } from '../content/experience.ts';
import { certifications, courses } from '../content/education.ts';
const urls = [
	...new Set([
		...Object.values(social).filter((value) =>
			value.startsWith('https://')
		),
		...experiences.map((item) => item.url),
		...certifications.map((item) => item.url),
		...courses.map((item) => item.url),
	]),
];
const results = [];
for (const url of urls) {
	try {
		const response = await fetch(url, {
			method: 'GET',
			signal: AbortSignal.timeout(15000),
			redirect: 'follow',
		});
		results.push({ url, status: response.status, finalUrl: response.url });
		await response.body?.cancel();
	} catch (error) {
		results.push({ url, error: error.message });
	}
}
await mkdir('docs/qa', { recursive: true });
await writeFile(
	'docs/qa/external-links.json',
	JSON.stringify(results, null, 2) + '\n'
);
console.log(JSON.stringify(results, null, 2));
