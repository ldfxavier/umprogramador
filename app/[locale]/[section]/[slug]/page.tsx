import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, locales, type Locale } from '@/content/types';
import { projects } from '@/content/projects';
import { publishedCaseStudies } from '@/content/case-studies';
import { profile } from '@/content/profile';
import { ui } from '@/content/ui';
import { Tags } from '@/components/section';
import { pageMetadata, serializeSchema } from '@/lib/seo';
type Params = { locale: string; section: string; slug: string };
function resolve({ locale, section, slug }: Params) {
	if (!isLocale(locale)) notFound();
	const project =
		section === (locale === 'pt-br' ? 'projetos' : 'projects')
			? projects.find((item) => item.slug === slug)
			: undefined;
	const article =
		section === (locale === 'pt-br' ? 'estudos' : 'case-studies')
			? publishedCaseStudies.find((item) => item.slug === slug)
			: undefined;
	if (!project && !article) notFound();
	return { locale, project, article };
}
export function generateStaticParams() {
	return locales.flatMap((locale) => [
		...projects.map((item) => ({
			locale,
			section: locale === 'pt-br' ? 'projetos' : 'projects',
			slug: item.slug,
		})),
		...publishedCaseStudies.map((item) => ({
			locale,
			section: locale === 'pt-br' ? 'estudos' : 'case-studies',
			slug: item.slug,
		})),
	]);
}
export async function generateMetadata({
	params,
}: {
	params: Promise<Params>;
}) {
	const { locale, project, article } = resolve(await params);
	const slug = project?.slug ?? article!.slug;
	const paths: Record<Locale, string> = project
		? {
				'pt-br': `/pt-br/projetos/${slug}`,
				'en-us': `/en-us/projects/${slug}`,
			}
		: {
				'pt-br': `/pt-br/estudos/${slug}`,
				'en-us': `/en-us/case-studies/${slug}`,
			};
	return pageMetadata(locale, {
		title: `${project?.name ?? article!.seo.title[locale]} | Lucas Xavier`,
		description:
			project?.description[locale] ?? article!.seo.description[locale],
		paths,
		article: !!article,
	});
}
export default async function DetailPage({
	params,
}: {
	params: Promise<Params>;
}) {
	const { locale, project, article } = resolve(await params);
	if (project)
		return (
			<article className="wrap detail-page">
				<Link className="text-link" href={`/${locale}#projects`}>
					← {ui.back[locale]}
				</Link>
				<p className="eyebrow">{project.category[locale]}</p>
				<h1>{project.name}</h1>
				<p className="detail-intro">{project.description[locale]}</p>
				{project.status && <p>{project.status[locale]}</p>}
				<div className="detail-grid">
					<section>
						<h2>{ui.problem[locale]}</h2>
						<p>{project.problem[locale]}</p>
					</section>
					<section>
						<h2>{ui.architecture[locale]}</h2>
						<p>{project.architecture[locale]}</p>
					</section>
				</div>
				<h2>{ui.differences[locale]}</h2>
				<ul className="bullet-list">
					{project.features[locale].map((item) => (
						<li key={item}>{item}</li>
					))}
				</ul>
				{project.stack.length > 0 && (
					<>
						<h2>{ui.stack[locale]}</h2>
						<Tags items={project.stack} />
					</>
				)}
				{project.url && (
					<a
						href={project.url}
						className="text-link"
						target="_blank"
						rel="noopener noreferrer"
					>
						{ui.official[locale]} ↗
					</a>
				)}
			</article>
		);
	const study = article!;
	const fields =
		locale === 'pt-br'
			? [
					'Contexto',
					'Desafio técnico',
					'Arquitetura',
					'Decisões técnicas',
					'Trade-offs',
					'Resultados',
					'Aprendizados',
				]
			: [
					'Context',
					'Technical challenge',
					'Architecture',
					'Technical decisions',
					'Trade-offs',
					'Results',
					'Lessons learned',
				];
	return (
		<article className="wrap prose">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: serializeSchema({
						'@context': 'https://schema.org',
						'@type': 'TechArticle',
						headline: study.title[locale],
						description: study.summary[locale],
						datePublished: study.publishedAt,
						inLanguage: locale === 'pt-br' ? 'pt-BR' : 'en-US',
						author: {
							'@type': 'Person',
							name: profile.name,
							url: profile.site,
						},
						mainEntityOfPage: `${profile.site}/${locale}/${locale === 'pt-br' ? 'estudos' : 'case-studies'}/${study.slug}`,
					}),
				}}
			/>
			<Link href={`/${locale}#case-studies`}>
				← {ui.caseStudies[locale]}
			</Link>
			<h1>{study.title[locale]}</h1>
			<time dateTime={study.publishedAt!}>
				{new Intl.DateTimeFormat(locale, {
					dateStyle: 'long',
					timeZone: 'UTC',
				}).format(new Date(study.publishedAt!))}
			</time>
			<p>{study.summary[locale]}</p>
			{[
				study.context,
				study.challenge,
				study.architecture,
				study.decisions,
				study.tradeOffs,
				study.results,
				study.learnings,
			].map((field, index) => (
				<section key={index}>
					<h2>{fields[index]}</h2>
					{Array.isArray(field[locale]) ? (
						<ul>
							{(field[locale] as string[]).map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					) : (
						<p>{field[locale]}</p>
					)}
				</section>
			))}
			<Tags items={study.technologies} />
		</article>
	);
}
