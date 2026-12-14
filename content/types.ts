export const locales = ['pt-br', 'en-us'] as const;
export type Locale = (typeof locales)[number];
export type Localized<T = string> = Record<Locale, T>;
export const l = <T>(pt: T, en: T): Localized<T> => ({
	'pt-br': pt,
	'en-us': en,
});
export const isLocale = (value: string): value is Locale =>
	locales.some((locale) => locale === value);
export interface Experience {
	company: string;
	title: Localized;
	period: Localized;
	location: Localized;
	description: Localized;
	responsibilities: Localized<string[]>;
	skills: string[];
	url: string;
}
export interface Project {
	slug: string;
	name: string;
	category: Localized;
	description: Localized;
	problem: Localized;
	architecture: Localized;
	features: Localized<string[]>;
	stack: string[];
	status?: Localized;
	url?: string;
}
export interface CaseStudy {
	slug: string;
	status: 'draft' | 'published';
	title: Localized;
	summary: Localized;
	context: Localized;
	challenge: Localized;
	architecture: Localized;
	decisions: Localized<string[]>;
	tradeOffs: Localized<string[]>;
	technologies: string[];
	results: Localized;
	learnings: Localized;
	publishedAt: string | null;
	seo: { title: Localized; description: Localized };
}
