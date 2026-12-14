import type { Metadata } from 'next';
import type { Locale } from '@/content/types';
import { profile, social, seoDescription } from '@/content/profile';
export function pageMetadata(
	locale: Locale,
	options: {
		title?: string;
		description?: string;
		paths?: Record<Locale, string>;
		article?: boolean;
	} = {}
): Metadata {
	const paths = options.paths ?? { 'pt-br': '/pt-br', 'en-us': '/en-us' };
	const title = options.title ?? `${profile.name} | ${profile.title[locale]}`;
	const description = options.description ?? seoDescription[locale];
	const url = `${profile.site}${paths[locale]}`;
	const image = {
		url: `${profile.site}/${locale}/opengraph-image`,
		width: 1200,
		height: 630,
		alt: `${profile.name} — ${profile.title[locale]}`,
	};
	return {
		title,
		description,
		alternates: {
			canonical: url,
			languages: {
				'pt-BR': `${profile.site}${paths['pt-br']}`,
				'en-US': `${profile.site}${paths['en-us']}`,
				'x-default': `${profile.site}${paths['pt-br']}`,
			},
		},
		openGraph: {
			title,
			description,
			url,
			siteName: 'Lucas Xavier',
			locale: locale === 'pt-br' ? 'pt_BR' : 'en_US',
			alternateLocale: locale === 'pt-br' ? 'en_US' : 'pt_BR',
			type: options.article ? 'article' : 'website',
			images: [image],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [image],
		},
	};
}
export function personSchema(locale: Locale) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Person',
		'@id': `${profile.site}/#person`,
		name: profile.name,
		jobTitle: profile.title[locale],
		description: seoDescription[locale],
		url: `${profile.site}/${locale}`,
		image: `${profile.site}${profile.photo}`,
		sameAs: [social.linkedin, social.github, social.company],
		worksFor: {
			'@type': 'Organization',
			name: 'XM CODE',
			url: social.company,
		},
		knowsAbout: [
			'AI Engineering',
			'Agentic AI',
			'Enterprise Software Architecture',
			'Intelligent Automation',
			'RAG & Vector Search',
			'System Design',
		],
	};
}
export const serializeSchema = (value: unknown) =>
	JSON.stringify(value).replace(/</g, '\\u003c');
