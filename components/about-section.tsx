import type { Locale } from '@/content/types';
import { profile } from '@/content/profile';
import { ui } from '@/content/ui';
import { Section } from './section';
export function AboutSection({ locale }: { locale: Locale }) {
	return (
		<Section
			id="about"
			label={ui.aboutLabel[locale]}
			title={ui.about[locale]}
		>
			<div className="about-grid">
				{profile.about[locale].map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
			</div>
		</Section>
	);
}
