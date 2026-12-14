import { resumeVariants } from '../content/resumes.ts';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { profile, social } from '../content/profile.ts';
import { experiences } from '../content/experience.ts';
import { projects } from '../content/projects.ts';
import { education, certifications, courses } from '../content/education.ts';
import { skills, development } from '../content/expertise.ts';
const digest = createHash('sha256')
	.update(
		JSON.stringify({
			profile,
			social,
			experiences,
			projects,
			education,
			certifications,
			courses,
			skills,
			development,
			resumeVariants,
		})
	)
	.digest('hex');
const folder = new URL('../public/resumes/', import.meta.url);
const manifest = JSON.parse(
	await readFile(new URL('manifest.json', folder), 'utf8')
);
assert.equal(
	manifest.contentSha256,
	digest,
	'Resume data changed. Run npm run resumes:generate.'
);
assert.equal(manifest.files.length, 4);
for (const filename of manifest.files) {
	const locale = filename.includes('pt-br') ? 'pt-br' : 'en-us';
	const bytes = new Uint8Array(await readFile(new URL(filename, folder)));
	const task = getDocument({ data: bytes, useSystemFonts: true });
	const pdf = await task.promise;
	assert.ok(
		pdf.numPages >= 2 && pdf.numPages <= 3,
		`${filename}: expected 2–3 pages, got ${pdf.numPages}`
	);
	let text = '',
		links = 0;
	for (let index = 1; index <= pdf.numPages; index++) {
		const page = await pdf.getPage(index);
		const content = await page.getTextContent();
		const pageText = content.items.map((item) => item.str || '').join(' ');
		assert.ok(pageText.length > 150, `Empty page ${index}`);
		text += pageText + '\n';
		links += (await page.getAnnotations()).filter(
			(annotation) => annotation.subtype === 'Link' && annotation.url
		).length;
	}
	const normalize = (value) => value.normalize('NFKC').replace(/\s+/g, ' ');
	for (const value of [
		profile.name,
		...experiences.flatMap((item) => [
			item.company,
			item.title[locale],
			item.period[locale],
		]),
		...certifications.map((item) => item.title[locale]),
		...education.map((item) => item.institution),
	])
		assert.ok(
			normalize(text).includes(normalize(value)),
			`${filename}: missing ${value}`
		);
	assert.ok(links >= 8, `${filename}: missing clickable links`);
	assert.ok(
		!/HÓRUS|99[.,]9%|100%|26 mil/i.test(text),
		'Unapproved content in PDF'
	);
	console.log(
		`${filename}: ${pdf.numPages} pages, ${text.length} extractable characters, ${links} clickable links; all employers, roles, dates and credentials found.`
	);
	await task.destroy();
}
