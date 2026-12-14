import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { isLocale, locales } from '@/content/types';
import { ui } from '@/content/ui';
import { publishedCaseStudies } from '@/content/case-studies';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import '../globals.css';
export const metadata: Metadata = {
	metadataBase: new URL('https://umprogramador.com.br'),
	icons: {
		icon: '/icon.svg',
		apple: '/apple-icon.png',
		shortcut: '/icon.svg',
	},
};
export function generateStaticParams() {
	return locales.map((locale) => ({ locale }));
}
export default async function LocaleLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	if (!isLocale(locale)) notFound();
	return (
		<html lang={locale === 'en-us' ? 'en-US' : 'pt-BR'} className="dark">
			<body>
				<a href="#content" className="skip-link">
					{ui.skip[locale]}
				</a>
				<Navigation
					locale={locale}
					hasCaseStudies={publishedCaseStudies.length > 0}
				/>
				<main id="content" tabIndex={-1}>
					{children}
				</main>
				<Footer locale={locale} />
				<Analytics />
			</body>
		</html>
	);
}
