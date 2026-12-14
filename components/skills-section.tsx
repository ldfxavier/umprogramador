import { skills } from '@/content/expertise';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
import { Section, Tags } from './section';
export function SkillsSection({ locale }: { locale: Locale }) {
	return (
		<Section
			id="skills"
			label={ui.skillsLabel[locale]}
			title={ui.skills[locale]}
			className="surface"
		>
			<div className="skills-list">
				{skills.map((category) => (
					<div key={category.title[locale]} className="skill-row">
						<h3>{category.title[locale]}</h3>
						<Tags items={category.items} />
					</div>
				))}
			</div>
		</Section>
	);
}
