import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { experiences } from '../content/experience.ts';
import { projects } from '../content/projects.ts';
import { profile } from '../content/profile.ts';
import { certifications, courses, education } from '../content/education.ts';
import { expertise, aiCategories, skills } from '../content/expertise.ts';
import { ui } from '../content/ui.ts';
import {
	publishedCaseStudies,
	isPublishable,
} from '../content/case-studies.ts';
const json = async (file) =>
	JSON.parse(
		await readFile(
			new URL(`../content/private/${file}.json`, import.meta.url),
			'utf8'
		)
	);
test('preserves employment history with the owner-confirmed XM CODE founding date', async () => {
	const original = await json('original-experiences');
	assert.equal(experiences.length, original.length);
	for (const item of original) {
		const current = experiences.find((exp) => exp.company === item.company);
		assert.ok(current);
		assert.equal(current.title['pt-br'], item.title);
		// The original snapshot is historical; the owner corrected XM CODE to 2026.
		assert.equal(
			current.period['pt-br'],
			item.company === 'XM CODE' ? '2026 — PRESENTE' : item.period
		);
		if (item.company === 'XM CODE')
			assert.equal(current.period['en-us'], '2026 — PRESENT');
		assert.equal(current.url, item.url);
	}
});
test('preserves every credential identifier and verification link with professional/course separation', async () => {
	const original = await json('original-certifications');
	const all = [...certifications, ...courses];
	assert.equal(all.length, original.length);
	for (const item of original) {
		const current = all.find((cert) => cert.code === item.code);
		assert.equal(current?.url, item.verifyUrl);
		assert.equal(current?.title['pt-br'], item.title);
	}
	assert.equal(certifications.length, 1);
	assert.equal(
		certifications[0].title['pt-br'],
		'JSNSD: OpenJS Node.js Services Developer'
	);
});
test('localized content has nonempty parallel Portuguese and English values', () => {
	let count = 0;
	function walk(value) {
		if (!value || typeof value !== 'object') return;
		if ('pt-br' in value || 'en-us' in value) {
			assert.ok('pt-br' in value && 'en-us' in value);
			if (typeof value['pt-br'] === 'string') {
				assert.ok(value['pt-br'].trim());
				assert.ok(value['en-us'].trim());
			} else assert.equal(value['pt-br'].length, value['en-us'].length);
			count++;
		}
		for (const child of Object.values(value)) walk(child);
	}
	walk({
		profile,
		experiences,
		projects,
		expertise,
		aiCategories,
		skills,
		ui,
		education,
		certifications,
		courses,
	});
	assert.ok(count > 100);
});
test('private projects and draft articles never enter public content', async () => {
	const drafts = await json('case-study-drafts');
	assert.equal(drafts.length, 8);
	assert.equal(publishedCaseStudies.length, 0);
	assert.ok(drafts.every((article) => !isPublishable(article)));
	assert.ok(
		!isPublishable({
			...drafts[0],
			status: 'published',
			publishedAt: '2026-12-14',
		})
	);
	const complete = structuredClone(drafts[0]);
	complete.status = 'published';
	complete.publishedAt = '2026-12-14';
	complete.technologies = ['PostgreSQL'];
	for (const field of [
		'summary',
		'context',
		'challenge',
		'architecture',
		'results',
		'learnings',
	])
		complete[field] = {
			'pt-br': 'Conteúdo de teste',
			'en-us': 'Test content',
		};
	complete.seo.description = {
		'pt-br': 'Resumo de teste',
		'en-us': 'Test summary',
	};
	complete.decisions = {
		'pt-br': ['Decisão de teste'],
		'en-us': ['Test decision'],
	};
	complete.tradeOffs = {
		'pt-br': ['Limitação de teste'],
		'en-us': ['Test limitation'],
	};
	assert.ok(isPublishable(complete));
	assert.ok(
		!isPublishable({
			...complete,
			decisions: { 'pt-br': [' '], 'en-us': ['Test decision'] },
		})
	);
	assert.ok(!isPublishable({ ...complete, technologies: [' '] }));
	assert.ok(!isPublishable({ ...complete, slug: '../private' }));
	assert.ok(!projects.some((project) => /h[oó]rus/i.test(project.name)));
	async function scan(directory) {
		for (const item of await readdir(directory, { withFileTypes: true })) {
			const path = `${directory}/${item.name}`;
			if (item.isDirectory()) await scan(path);
			else if (/\.(ts|tsx)$/.test(path))
				assert.ok(
					!/from\s+['"][^'"]*private\//.test(
						await readFile(path, 'utf8')
					),
					`Private import in ${path}`
				);
		}
	}
	await scan('app');
	await scan('components');
});
test('project identifiers are unique; no invented metrics, status or links', () => {
	assert.equal(
		new Set(projects.map((project) => project.slug)).size,
		projects.length
	);
	assert.ok(projects.every((project) => /^[a-z0-9-]+$/.test(project.slug)));
	assert.ok(
		!/99[.,]9%|100%|26 mil|49\+|< 1s|Vibe Coding/.test(
			JSON.stringify({ profile, projects, experiences, skills })
		)
	);
	assert.ok(projects.every((project) => !project.status && !project.url));
	assert.ok(
		skills
			.find((item) => item.title['en-us'] === 'Backend Engineering')
			.items.includes('AdonisJS (Node.js)')
	);
});
