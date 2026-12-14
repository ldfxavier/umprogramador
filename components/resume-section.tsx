import { Download, FileText, BrainCircuit } from 'lucide-react';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
import { Section } from './section';
export function ResumeSection({ locale }: { locale: Locale }) {
	return (
		<Section
			id="resume"
			label={ui.resumeLabel[locale]}
			title={ui.resume[locale]}
			intro={ui.resumeIntro[locale]}
			className="surface"
		>
			<div className="resume-grid">
				{[
					{
						id: 'software-architect',
						title: ui.softwareResume,
						focus: ui.softwareFocus,
						Icon: FileText,
					},
					{
						id: 'ai-solutions-architect',
						title: ui.aiResume,
						focus: ui.aiFocus,
						Icon: BrainCircuit,
					},
				].map(({ id, title, focus, Icon }) => (
					<article className="resume-card" key={id}>
						<Icon size={28} aria-hidden="true" />
						<h3>{title[locale]}</h3>
						<p>{focus[locale]}</p>
						<div className="resume-links">
							{(['pt-br', 'en-us'] as const).map((lang) => (
								<a
									key={lang}
									className="button"
									href={`/resumes/lucas-xavier-${id}-${lang}.pdf`}
									download
									hrefLang={
										lang === 'pt-br' ? 'pt-BR' : 'en-US'
									}
									lang={lang === 'pt-br' ? 'pt-BR' : 'en-US'}
									aria-label={`${title[locale]} — ${lang === 'pt-br' ? 'Português' : 'English'} (PDF)`}
								>
									<Download size={16} aria-hidden="true" />
									{lang === 'pt-br'
										? 'Português'
										: 'English'}{' '}
									<span className="mono">PDF</span>
								</a>
							))}
						</div>
					</article>
				))}
			</div>
		</Section>
	);
}
