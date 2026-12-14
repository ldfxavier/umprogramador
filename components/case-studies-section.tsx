import Link from 'next/link';
import { publishedCaseStudies } from '@/content/case-studies';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
import { Section } from './section';
export function CaseStudiesSection({ locale }: { locale: Locale }) {
	if (!publishedCaseStudies.length) return null;
	return (
		<Section
			id="case-studies"
			label={ui.caseStudies[locale]}
			title={ui.caseStudies[locale]}
		>
			<div className="projects-grid">
				{publishedCaseStudies.map((article) => (
					<article key={article.slug} className="project-card">
						<h3>
							<Link
								href={`/${locale}/${locale === 'pt-br' ? 'estudos' : 'case-studies'}/${article.slug}`}
							>
								{article.title[locale]}
							</Link>
						</h3>
						<p>{article.summary[locale]}</p>
					</article>
				))}
			</div>
		</Section>
	);
}
