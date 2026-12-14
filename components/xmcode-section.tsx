import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { projects } from '@/content/projects';
import { social } from '@/content/profile';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
import { Section, Tags } from './section';
export function XMCodeSection({ locale }: { locale: Locale }) {
	return (
		<Section
			id="projects"
			label={ui.projectsLabel[locale]}
			title={ui.projects[locale]}
			intro={ui.projectsIntro[locale]}
			className="surface"
		>
			<div id="xmcode" className="company-line">
				<a
					href={social.company}
					target="_blank"
					rel="noopener noreferrer"
				>
					XM CODE <ArrowUpRight size={17} aria-hidden="true" />
				</a>
				<span>{profileFounder[locale]}</span>
			</div>
			<div className="projects-grid">
				{projects.map((project, index) => (
					<article
						key={project.slug}
						className={`project-card ${index === 0 ? 'featured-project' : ''}`}
					>
						<div className="project-topline">
							<p className="eyebrow">
								{project.category[locale]}
							</p>
							<span className="mono">0{index + 1}</span>
						</div>
						<h3>{project.name}</h3>
						<p>{project.description[locale]}</p>
						<div className="project-architecture">
							<span className="small-label">
								{ui.architecture[locale]}
							</span>
							<p>{project.architecture[locale]}</p>
						</div>
						<Tags items={project.stack.slice(0, 6)} />
						<Link
							className="text-link"
							href={`/${locale}/${locale === 'pt-br' ? 'projetos' : 'projects'}/${project.slug}`}
						>
							{ui.details[locale]}
							<ArrowRight size={17} aria-hidden="true" />
						</Link>
					</article>
				))}
			</div>
		</Section>
	);
}
const profileFounder = {
	'pt-br': 'Estratégia tecnológica, arquitetura e evolução de produtos.',
	'en-us': 'Technology strategy, architecture, and product development.',
};
