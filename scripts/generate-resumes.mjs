import { resumeVariants } from '../content/resumes.ts';
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { browserOptions } from './browser.mjs';
import { profile, social } from '../content/profile.ts';
import { experiences } from '../content/experience.ts';
import { projects } from '../content/projects.ts';
import { education, certifications, courses } from '../content/education.ts';
import { skills, development } from '../content/expertise.ts';
import { locales } from '../content/types.ts';
const esc = (value) =>
	String(value)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;');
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
const output = new URL('../public/resumes/', import.meta.url);
await mkdir(output, { recursive: true });
const browser = await chromium.launch(browserOptions());
const manifest = { contentSha256: digest, files: [] };
try {
	for (const locale of locales)
		for (const variant of resumeVariants) {
			const focus = variant.id;
			const pt = locale === 'pt-br',
				ai = focus === 'ai-solutions-architect';
			const title = variant.title[locale];
			const heading = (ptText, enText) =>
				`<h2>${pt ? ptText : enText}</h2>`;
			const link = (url, text) =>
				`<a href="${esc(url)}">${esc(text)}</a>`;
			const list = (items) =>
				`<ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;
			const exp = (item) =>
				`<article class="job"><h3>${esc(item.company)} | ${esc(item.title[locale])}</h3><p class="meta">${esc(item.period[locale])} · ${esc(item.location[locale])}</p><p>${esc(item.description[locale])}</p>${list(item.responsibilities[locale])}<p class="tech">${esc(item.skills.join(' · '))}</p></article>`;
			const selected = variant.projectSlugs.map((slug) =>
				projects.find((project) => project.slug === slug)
			);
			const selectedSkills = variant.skillIndexes.map(
				(index) => skills[index]
			);
			const summary = variant.summary[locale];
			const html = `<!doctype html><html lang="${pt ? 'pt-BR' : 'en-US'}"><head><meta charset="utf-8"><title>Lucas Xavier — ${esc(title)}</title><style>
      @page{size:A4;margin:13mm 15mm 14mm}*{box-sizing:border-box}body{font-family:Arial,Helvetica,sans-serif;color:#15251e;font-size:9.3pt;line-height:1.37;margin:0}h1{font-size:25pt;letter-spacing:-.5pt;margin:0 0 3pt}h2{font-size:11pt;margin:13pt 0 7pt;padding-bottom:4pt;border-bottom:1px solid #aabbb1;color:#204b36}h3{font-size:10pt;margin:0 0 3pt}p{margin:4pt 0}a{color:#204b36;text-decoration:none}ul{margin:5pt 0;padding-left:13pt}li{margin:2pt 0}.page{break-after:page}.page:last-child{break-after:auto}.role{font-size:13pt;margin-bottom:5pt}.subtitle{font-size:9pt}.contact{font-size:8.5pt;margin-top:7pt;line-height:1.6}.meta{font-size:8pt;color:#42574c}.tech{font-size:8pt;color:#42574c}.job{margin-bottom:12pt;break-inside:avoid}.project{margin-bottom:10pt;break-inside:avoid}.school{margin:6pt 0}.course{font-size:8pt;line-height:1.4;margin:4pt 0}.skills p{margin-bottom:5pt}.small{font-size:8pt;color:#42574c}
    </style></head><body>
    <section class="page"><h1>${profile.name}</h1><p class="role">${esc(title)}</p><p class="subtitle">${esc(profile.subtitle[locale])}</p><p class="contact">${esc(profile.location[locale])} | ${link(`mailto:${social.email}`, social.email)}<br>${link(profile.site, 'umprogramador.com.br')} | ${link(social.linkedin, 'LinkedIn: lucas-xavier-209b8999')} | ${link(social.github, 'GitHub: ldfxavier')} | ${link(social.company, 'XM CODE')}</p>
    ${heading('Perfil profissional', 'Professional summary')}<p>${esc(summary)}</p>
    ${heading('Competências selecionadas', 'Selected expertise')}<div class="skills">${selectedSkills.map((item) => `<p><strong>${esc(item.title[locale])}:</strong> ${esc(item.items.join(', '))}.</p>`).join('')}</div>
    ${heading('Projetos selecionados — XM CODE', 'Selected projects — XM CODE')}${selected.map((item) => `<article class="project"><h3>${link(`${profile.site}/${locale}/${pt ? 'projetos' : 'projects'}/${item.slug}`, item.name)} | ${esc(item.category[locale])}</h3><p>${esc(item.architecture[locale])}</p><p class="tech">${esc(item.stack.join(' · '))}</p></article>`).join('')}
    ${ai ? `<p class="small">${pt ? 'Aprofundamento profissional, sem alegação de certificação:' : 'Ongoing professional development, not claimed as certifications:'} ${development.join(', ')}.</p>` : ''}</section>
    <section class="page">${heading('Experiência profissional', 'Professional experience')}${experiences.slice(0, 3).map(exp).join('')}</section>
    <section class="page">${heading('Experiência profissional — continuação', 'Professional experience — continued')}${experiences.slice(3).map(exp).join('')}
    ${heading('Formação acadêmica', 'Education')}${education.map((item) => `<div class="school"><h3>${esc(item.title[locale])}</h3><p>${esc(item.institution)} | ${esc(item.period)}</p>${item.period === '2026' ? `<p class="small">${esc(item.note[locale])}</p>` : ''}</div>`).join('')}
    ${heading('Certificação profissional', 'Professional certification')}${certifications.map((item) => `<p><strong>${link(item.url, item.title[locale])}</strong><br>${esc(item.issuer)} | ${esc(item.date[locale])}<br><span class="small">ID: ${item.code}</span></p>`).join('')}
    ${heading('Formação complementar', 'Additional training')}${courses.map((item) => `<p class="course">${link(item.url, item.title[locale])} — ${esc(item.issuer)} | ${esc(item.date[locale])} | ${item.hours}</p>`).join('')}
    </section></body></html>`;
			const page = await browser.newPage();
			await page.setContent(html, { waitUntil: 'load' });
			await page.emulateMedia({ media: 'print' });
			const filename = `lucas-xavier-${focus}-${locale}.pdf`;
			await page.pdf({
				path: new URL(filename, output).pathname,
				preferCSSPageSize: true,
				printBackground: true,
				tagged: true,
				displayHeaderFooter: true,
				headerTemplate: '<div></div>',
				footerTemplate:
					'<div style="width:100%;text-align:center;font-size:8px;color:#58655e;font-family:Arial">Lucas Xavier · <span class="pageNumber"></span> / <span class="totalPages"></span></div>',
			});
			if (process.env.RESUME_PREVIEW_DIR) {
				await mkdir(process.env.RESUME_PREVIEW_DIR, {
					recursive: true,
				});
				await writeFile(
					`${process.env.RESUME_PREVIEW_DIR}/${filename}.html`,
					html
				);
			}
			manifest.files.push(filename);
			console.log(`Generated ${filename}`);
			await page.close();
		}
	await writeFile(
		new URL('manifest.json', output),
		`${JSON.stringify(manifest, null, 2)}\n`
	);
} finally {
	await browser.close();
}
