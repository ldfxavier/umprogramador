import type { CaseStudy } from './types.ts';
// Only editorially approved, complete articles belong here. Drafts are never imported by the app.
const articles: CaseStudy[] = [];
export function isPublishable(article: CaseStudy): boolean {
	const fields = [
		article.title,
		article.summary,
		article.context,
		article.challenge,
		article.architecture,
		article.results,
		article.learnings,
		article.seo.title,
		article.seo.description,
	];
	return (
		article.status === 'published' &&
		/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) &&
		!!article.publishedAt &&
		!Number.isNaN(Date.parse(article.publishedAt)) &&
		fields.every(
			(field) => field['pt-br'].trim() && field['en-us'].trim()
		) &&
		article.technologies.length > 0 &&
		article.technologies.every((technology) => technology.trim()) &&
		[article.decisions, article.tradeOffs].every((field) =>
			['pt-br', 'en-us'].every((locale) => {
				const items = field[locale as 'pt-br' | 'en-us'];
				return items.length > 0 && items.every((item) => item.trim());
			})
		)
	);
}
export const publishedCaseStudies = articles.filter(isPublishable);
