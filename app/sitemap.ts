import type { MetadataRoute } from 'next';
import { locales } from '@/content/types';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { publishedCaseStudies } from '@/content/case-studies';
export default function sitemap(): MetadataRoute.Sitemap {
	const paths = [
		{ 'pt-br': '/pt-br', 'en-us': '/en-us' },
		{
			'pt-br': '/pt-br/politica-de-privacidade',
			'en-us': '/en-us/privacy-policy',
		},
		...projects.map((project) => ({
			'pt-br': `/pt-br/projetos/${project.slug}`,
			'en-us': `/en-us/projects/${project.slug}`,
		})),
		...publishedCaseStudies.map((article) => ({
			'pt-br': `/pt-br/estudos/${article.slug}`,
			'en-us': `/en-us/case-studies/${article.slug}`,
		})),
	];
	return paths.flatMap((path) =>
		locales.map((locale) => ({
			url: `${profile.site}${path[locale]}`,
			alternates: {
				languages: {
					'pt-BR': `${profile.site}${path['pt-br']}`,
					'en-US': `${profile.site}${path['en-us']}`,
				},
			},
		}))
	);
}
