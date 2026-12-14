import { aiCategories } from '@/content/expertise';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
import { Section } from './section';
export function AISection({ locale }: { locale: Locale }) {
	return (
		<Section
			id="ai"
			label={ui.aiLabel[locale]}
			title={ui.ai[locale]}
			intro={ui.aiIntro[locale]}
		>
			<div className="ai-grid">
				{aiCategories.map((category, index) => (
					<article key={index} className="ai-card">
						<div className="ai-card-title">
							<span className="mono">0{index + 1}</span>
							<h3>{category.title[locale]}</h3>
						</div>
						<p className="small-label">{ui.applied[locale]}</p>
						<ul className="bullet-list">
							{category.applied[locale].map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
						<p className="evidence">
							{ui.reference[locale]}: {category.evidence[locale]}
						</p>
						{category.development[locale].length > 0 && (
							<div className="development">
								<p className="small-label">
									{ui.developing[locale]}
								</p>
								<p>
									{category.development[locale].join(' · ')}
								</p>
							</div>
						)}
					</article>
				))}
			</div>
		</Section>
	);
}
