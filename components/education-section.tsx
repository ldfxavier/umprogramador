import { ArrowUpRight } from 'lucide-react';
import { education, courses } from '@/content/education';
import { development } from '@/content/expertise';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
import { Section, Tags } from './section';
import { CertificationsSection } from './certifications-section';
import { CopyCredential } from './copy-credential';
export function EducationSection({ locale }: { locale: Locale }) {
	return (
		<Section
			id="education"
			label={ui.educationLabel[locale]}
			title={ui.education[locale]}
		>
			<div className="education-grid">
				<div>
					<h3 className="subsection-title">{ui.academic[locale]}</h3>
					{education.map((item) => (
						<article
							key={item.institution}
							className="education-card"
						>
							<p className="mono">{item.period}</p>
							<h4>{item.title[locale]}</h4>
							<p className="institution">{item.institution}</p>
							<p>{item.note[locale]}</p>
						</article>
					))}
				</div>
				<CertificationsSection locale={locale} />
			</div>
			<div className="continuous">
				<h3>{ui.continuous[locale]}</h3>
				<p>{ui.developmentNote[locale]}</p>
				<Tags items={development} />
				<details className="courses">
					<summary>
						{ui.courses[locale]} <span>({courses.length})</span>
					</summary>
					<div className="courses-grid">
						{courses.map((course) => (
							<article key={course.code}>
								<p className="small-label">
									{course.issuer} · {course.date[locale]} ·{' '}
									{course.hours}
								</p>
								<h4>{course.title[locale]}</h4>
								<p>{course.topics[locale]}</p>
								<a
									className="text-link"
									href={course.url}
									target="_blank"
									rel="noopener noreferrer"
								>
									{ui.verify[locale]}
									<ArrowUpRight
										size={16}
										aria-hidden="true"
									/>
								</a>
								<CopyCredential
									code={course.code}
									locale={locale}
								/>
							</article>
						))}
					</div>
				</details>
			</div>
		</Section>
	);
}
