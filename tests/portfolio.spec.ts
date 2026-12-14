import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projects } from '../content/projects';
import { profile } from '../content/profile';
for (const locale of ['pt-br', 'en-us'] as const) {
	test(`${locale}: content, SEO, private content, links, downloads and accessibility`, async ({
		page,
		request,
	}) => {
		const errors: string[] = [];
		page.on('pageerror', (error) => errors.push(error.message));
		await page.goto(`/${locale}`);
		await expect(page.locator('html')).toHaveAttribute(
			'lang',
			locale === 'pt-br' ? 'pt-BR' : 'en-US'
		);
		await expect(page.locator('h1')).toHaveText(profile.title[locale]);
		await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
			'href',
			`https://umprogramador.com.br/${locale}`
		);
		await expect(page.locator('link[hreflang="en-US"]')).toHaveCount(1);
		await expect(
			page.locator('meta[property="og:locale"]')
		).toHaveAttribute('content', locale === 'pt-br' ? 'pt_BR' : 'en_US');
		await expect(page.locator('#case-studies')).toHaveCount(0);
		await expect(page.locator('body')).not.toContainText(
			/HÓRUS|99\.9%|100%|Vibe Coding/
		);
		for (const id of [
			'about',
			'expertise',
			'ai',
			'projects',
			'experience',
			'skills',
			'education',
			'resume',
			'contact',
			'xmcode',
			'certifications',
		])
			await expect(page.locator(`#${id}`)).toHaveCount(1);
		const anchors = await page
			.locator('a[href*="#"]')
			.evaluateAll((nodes) =>
				nodes
					.map((node) => (node as HTMLAnchorElement).hash)
					.filter(Boolean)
			);
		for (const anchor of new Set(anchors))
			await expect(page.locator(anchor)).toHaveCount(1);
		const pdfs = await page
			.locator('#resume a[download]')
			.evaluateAll((nodes) =>
				nodes.map((node) => (node as HTMLAnchorElement).pathname)
			);
		expect(pdfs).toHaveLength(4);
		for (const pdf of pdfs) {
			const response = await request.get(pdf);
			expect(response.status()).toBe(200);
			expect((await response.body()).subarray(0, 5).toString()).toBe(
				'%PDF-'
			);
			expect(response.headers()['x-robots-tag']).toBe('noindex');
		}
		await page.locator('summary').click();
		expect(
			(
				await new AxeBuilder({ page })
					.withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
					.analyze()
			).violations
		).toEqual([]);
		await page.locator('summary').click();
		await page.evaluate(() => {
			(document.activeElement as HTMLElement)?.blur();
			window.scrollTo({ top: 0, behavior: 'instant' });
		});
		await page.screenshot({
			path: `test-results/${locale}-desktop.png`,
			fullPage: true,
		});
		expect(errors).toEqual([]);
	});
	test(`${locale}: all project and privacy routes`, async ({
		page,
		request,
	}) => {
		for (const project of projects) {
			const route = `/${locale}/${locale === 'pt-br' ? 'projetos' : 'projects'}/${project.slug}`;
			const response = await page.goto(route);
			expect(response?.status()).toBe(200);
			await expect(page.locator('h1')).toHaveText(project.name);
			await expect(
				page.locator('meta[name=description]')
			).toHaveAttribute('content', project.description[locale]);
			await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
				'href',
				`https://umprogramador.com.br${route}`
			);
			expect(
				(
					await new AxeBuilder({ page })
						.withTags(['wcag2a', 'wcag2aa'])
						.analyze()
				).violations
			).toEqual([]);
		}
		await page.goto(
			`/${locale}/${locale === 'pt-br' ? 'politica-de-privacidade' : 'privacy-policy'}`
		);
		await expect(page.locator('h1')).toHaveText(
			locale === 'pt-br' ? 'Política de Privacidade' : 'Privacy Policy'
		);
		expect(
			(
				await new AxeBuilder({ page })
					.withTags(['wcag2a', 'wcag2aa'])
					.analyze()
			).violations
		).toEqual([]);
		for (const path of [
			`/${locale}/projects/horus`,
			`/${locale}/estudos/rag-licitacoes`,
			`/${locale}/case-studies/rag-licitacoes`,
			`/${locale}/projetos/invalid`,
		])
			expect((await request.get(path)).status()).toBe(404);
	});
	test(`${locale}: mobile menu, keyboard and no horizontal overflow`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 375, height: 812 });
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.goto(`/${locale}`);
		await page.keyboard.press('Tab');
		await expect(page.locator('.skip-link')).toBeFocused();
		const toggle = page.locator('.menu-toggle');
		await toggle.click();
		await expect(toggle).toHaveAttribute('aria-expanded', 'true');
		await page.keyboard.press('Escape');
		await expect(toggle).toHaveAttribute('aria-expanded', 'false');
		await expect(toggle).toBeFocused();
		await toggle.click();
		await page.locator('#main-navigation a[href$="#projects"]').click();
		await expect(toggle).toHaveAttribute('aria-expanded', 'false');
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth
			)
		).toBe(true);
		expect(
			(
				await new AxeBuilder({ page })
					.withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
					.analyze()
			).violations
		).toEqual([]);
		await page.evaluate(() => {
			(document.activeElement as HTMLElement)?.blur();
			window.scrollTo({ top: 0, behavior: 'instant' });
		});
		await page.screenshot({
			path: `test-results/${locale}-mobile.png`,
			fullPage: true,
		});
		await page.setViewportSize({ width: 320, height: 700 });
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth
			)
		).toBe(true);
	});
}
test('language choice persists and maps project and privacy paths', async ({
	page,
	context,
}) => {
	await page.goto('/');
	await expect(page).toHaveURL(/\/pt-br$/);
	await page.locator('.language-switch a[lang="en-US"]').click();
	await expect(page).toHaveURL(/\/en-us$/);
	expect(
		(await context.cookies()).find((cookie) => cookie.name === 'locale')
			?.value
	).toBe('en-us');
	await page.goto('/');
	await expect(page).toHaveURL(/\/en-us$/);
	await page.goto('/en-us/projects/xm-licitacoes');
	await page.locator('.language-switch a[lang="pt-BR"]').click();
	await expect(page).toHaveURL('/pt-br/projetos/xm-licitacoes');
	await page.goto('/pt-br/politica-de-privacidade');
	await page.locator('.language-switch a[lang="en-US"]').click();
	await expect(page).toHaveURL('/en-us/privacy-policy');
});
test('sitemap, robots, social images, legacy redirect and invalid locale', async ({
	request,
}) => {
	const sitemap = await request.get('/sitemap.xml');
	expect(sitemap.status()).toBe(200);
	const xml = await sitemap.text();
	expect((xml.match(/<loc>/g) || []).length).toBe(14);
	expect(xml).not.toMatch(/horus|rag-licitacoes|case-studies/);
	expect((await request.get('/robots.txt')).status()).toBe(200);
	for (const locale of ['pt-br', 'en-us']) {
		const image = await request.get(`/${locale}/opengraph-image`);
		expect(image.status()).toBe(200);
		expect(image.headers()['content-type']).toContain('image/png');
	}
	const legacy = await request.get('/politica-de-privacidade', {
		maxRedirects: 0,
	});
	expect(legacy.status()).toBe(308);
	expect(legacy.headers().location).toBe('/pt-br/politica-de-privacidade');
	expect((await request.get('/fr')).status()).toBe(404);
});
test('main content works without JavaScript', async ({ browser }) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	const page = await context.newPage();
	await page.goto('http://127.0.0.1:3100/pt-br');
	await expect(page.locator('h1')).toBeVisible();
	await expect(page.locator('#experience')).toContainText('SAGA');
	await page.locator('summary').click();
	await expect(page.locator('.courses-grid')).toBeVisible();
	await context.close();
});

test('credential copy reports success and handles denied clipboard access', async ({
	page,
	context,
}) => {
	await context.grantPermissions(['clipboard-read', 'clipboard-write']);
	await page.goto('/pt-br');
	const credential = page.locator('#certifications .credential-code');
	await credential.getByRole('button', { name: 'Copiar código' }).click();
	await expect(credential.getByRole('status')).toHaveText('Código copiado');
	expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
		'd997504a-0e4a-4269-87c3-b163fc8a4559'
	);
	await page.evaluate(() => {
		Object.defineProperty(navigator.clipboard, 'writeText', {
			value: () => Promise.reject(new Error('Clipboard denied')),
			configurable: true,
		});
	});
	await credential.getByRole('button', { name: 'Copiar código' }).click();
	await expect(credential.getByRole('status')).toContainText(
		'Não foi possível copiar'
	);
});
