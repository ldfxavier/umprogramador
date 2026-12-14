import Link from 'next/link';
import { social } from '@/content/profile';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
export function Footer({ locale }: { locale: Locale }) {
	return (
		<footer className="site-footer">
			<div className="wrap">
				<span>
					© {new Date().getFullYear()} Lucas Xavier{' '}
					<span className="footer-dot">·</span>{' '}
					<a
						href={social.company}
						target="_blank"
						rel="noopener noreferrer"
					>
						XM CODE
					</a>
				</span>
				<Link
					href={`/${locale}/${locale === 'pt-br' ? 'politica-de-privacidade' : 'privacy-policy'}`}
				>
					{ui.privacy[locale]}
				</Link>
				<a href={`/${locale}#hero-title`}>↑ {ui.home[locale]}</a>
			</div>
		</footer>
	);
}
