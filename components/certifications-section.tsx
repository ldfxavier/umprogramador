import { Award, ArrowUpRight } from 'lucide-react';
import { certifications } from '@/content/education';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
import { CopyCredential } from './copy-credential';
export function CertificationsSection({ locale }: { locale: Locale }) {
	return (
		<div id="certifications">
			<h3 className="subsection-title">{ui.professional[locale]}</h3>
			{certifications.map((cert) => (
				<article className="certification-card" key={cert.code}>
					<Award size={30} aria-hidden="true" />
					<p className="small-label">
						{cert.issuer} · {cert.date[locale]}
					</p>
					<h4>{cert.title[locale]}</h4>
					<p>{cert.topics[locale]}</p>
					<a
						className="text-link"
						href={cert.url}
						target="_blank"
						rel="noopener noreferrer"
					>
						{ui.verify[locale]}
						<ArrowUpRight size={16} aria-hidden="true" />
					</a>
					<CopyCredential code={cert.code} locale={locale} />
				</article>
			))}
		</div>
	);
}
