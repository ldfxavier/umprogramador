import {
	ArrowUpRight,
	Github,
	Linkedin,
	Mail,
	MessageCircle,
} from 'lucide-react';
import { profile, social } from '@/content/profile';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
import { Section } from './section';
export function ContactSection({ locale }: { locale: Locale }) {
	return (
		<Section
			id="contact"
			label={ui.contactLabel[locale]}
			title={ui.contact[locale]}
			intro={ui.contactIntro[locale]}
		>
			<div className="contact-layout">
				<a className="contact-email" href={`mailto:${social.email}`}>
					{social.email}
					<ArrowUpRight aria-hidden="true" />
				</a>
				<div className="contact-links">
					<a
						href={social.whatsapp}
						target="_blank"
						rel="noopener noreferrer"
					>
						<MessageCircle size={18} aria-hidden="true" />
						WhatsApp
						<ArrowUpRight size={14} aria-hidden="true" />
					</a>
					<a
						href={social.linkedin}
						target="_blank"
						rel="noopener noreferrer"
					>
						<Linkedin size={18} aria-hidden="true" />
						LinkedIn
					</a>
					<a
						href={social.github}
						target="_blank"
						rel="noopener noreferrer"
					>
						<Github size={18} aria-hidden="true" />
						GitHub
					</a>
					<a href={`mailto:${social.personalEmail}`}>
						<Mail size={18} aria-hidden="true" />
						{ui.personalEmail[locale]}
					</a>
				</div>
				<p className="mono">{profile.location[locale]}</p>
			</div>
		</Section>
	);
}
