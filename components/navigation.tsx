'use client';
import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
export function Navigation({
	locale,
	hasCaseStudies = false,
}: {
	locale: Locale;
	hasCaseStudies?: boolean;
}) {
	const [open, setOpen] = useState(false);
	const toggle = useRef<HTMLButtonElement>(null);
	const pathname = usePathname();
	const links = ui.navIds.map((id, index) => ({
		id,
		label: ui.nav[locale][index],
	}));
	if (hasCaseStudies)
		links.splice(5, 0, {
			id: 'case-studies',
			label: ui.caseStudies[locale],
		});
	function languageHref(next: Locale) {
		return pathname
			.replace(/^\/(pt-br|en-us)/, `/${next}`)
			.replace(
				next === 'en-us'
					? '/politica-de-privacidade'
					: '/privacy-policy',
				next === 'en-us'
					? '/privacy-policy'
					: '/politica-de-privacidade'
			)
			.replace(
				next === 'en-us' ? '/projetos/' : '/projects/',
				next === 'en-us' ? '/projects/' : '/projetos/'
			)
			.replace(
				next === 'en-us' ? '/estudos/' : '/case-studies/',
				next === 'en-us' ? '/case-studies/' : '/estudos/'
			);
	}
	return (
		<header
			className="site-header"
			onKeyDown={(event) => {
				if (event.key === 'Escape') {
					setOpen(false);
					toggle.current?.focus();
				}
			}}
		>
			<div className="wrap header-inner">
				<a
					className="brand"
					href={`/${locale}`}
					aria-label={`Lucas Xavier — ${ui.home[locale]}`}
				>
					LX<span>.</span>
				</a>
				<nav
					id="main-navigation"
					aria-label={ui.menu[locale]}
					className={`main-nav ${open ? 'is-open' : ''}`}
				>
					{links.map((link) => (
						<a
							key={link.id}
							href={`/${locale}#${link.id}`}
							onClick={() => setOpen(false)}
						>
							{link.label}
						</a>
					))}
				</nav>
				<div className="header-actions">
					<nav
						className="language-switch"
						aria-label={ui.language[locale]}
					>
						{(['pt-br', 'en-us'] as const).map((lang) => (
							<a
								key={lang}
								href={languageHref(lang)}
								hrefLang={lang === 'pt-br' ? 'pt-BR' : 'en-US'}
								lang={lang === 'pt-br' ? 'pt-BR' : 'en-US'}
								aria-label={
									lang === 'pt-br'
										? 'Português brasileiro'
										: 'English (United States)'
								}
								aria-current={
									locale === lang ? 'true' : undefined
								}
								onClick={() => {
									document.cookie = `locale=${lang};path=/;max-age=31536000;SameSite=Lax${location.protocol === 'https:' ? ';Secure' : ''}`;
								}}
							>
								{lang === 'pt-br' ? 'PT' : 'EN'}
							</a>
						))}
					</nav>
					<button
						ref={toggle}
						type="button"
						className="menu-toggle"
						aria-controls="main-navigation"
						aria-expanded={open}
						aria-label={(open ? ui.closeMenu : ui.menu)[locale]}
						onClick={() => setOpen(!open)}
					>
						{open ? (
							<X aria-hidden="true" />
						) : (
							<Menu aria-hidden="true" />
						)}
					</button>
				</div>
			</div>
		</header>
	);
}
