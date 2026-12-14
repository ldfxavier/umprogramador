import {
	BrainCircuit,
	Layers3,
	Workflow,
	Search,
	Cloud,
	ShieldCheck,
} from 'lucide-react';
import type { Locale } from '@/content/types';
import { expertise } from '@/content/expertise';
import { ui } from '@/content/ui';
import { Section } from './section';
const icons = [BrainCircuit, Layers3, Workflow, Search, Cloud, ShieldCheck];
export function ExpertiseSection({ locale }: { locale: Locale }) {
	return (
		<Section
			id="expertise"
			label={ui.expertiseLabel[locale]}
			title={ui.expertise[locale]}
			className="surface"
		>
			<div className="expertise-grid">
				{expertise.map((item, index) => {
					const Icon = icons[index];
					return (
						<article key={item.icon} className="expertise-card">
							<Icon
								size={25}
								strokeWidth={1.5}
								aria-hidden="true"
							/>
							<span className="card-index">0{index + 1}</span>
							<h3>{item.title[locale]}</h3>
							<p>{item.description[locale]}</p>
						</article>
					);
				})}
			</div>
		</Section>
	);
}
