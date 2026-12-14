import { ArrowUpRight } from 'lucide-react';
import { experiences } from '@/content/experience';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
import { Section, Tags } from './section';
export function ExperienceSection({ locale }: { locale: Locale }) {
	return (
		<Section
			id="experience"
			label={ui.experienceLabel[locale]}
			title={ui.experience[locale]}
		>
			<div className="timeline">
				{experiences.map((experience) => (
					<article key={experience.company} className="experience">
						<div className="experience-meta">
							<p className="mono">{experience.period[locale]}</p>
							<p>{experience.location[locale]}</p>
						</div>
						<div>
							<a
								className="company-link"
								href={experience.url}
								target="_blank"
								rel="noopener noreferrer"
							>
								{experience.company}
								<ArrowUpRight size={17} aria-hidden="true" />
							</a>
							<h3>{experience.title[locale]}</h3>
							<p>{experience.description[locale]}</p>
							<ul className="bullet-list">
								{experience.responsibilities[locale].map(
									(item) => (
										<li key={item}>{item}</li>
									)
								)}
							</ul>
							<Tags items={experience.skills} />
						</div>
					</article>
				))}
			</div>
		</Section>
	);
}
