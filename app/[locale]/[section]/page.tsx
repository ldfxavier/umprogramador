import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale } from '@/content/types';
import { ui } from '@/content/ui';
import { pageMetadata } from '@/lib/seo';
import pt from '@/content/privacy-pt.json';
import en from '@/content/privacy-en.json';
type Params = { locale: string; section: string };
function resolve(params: Params) {
	if (
		!isLocale(params.locale) ||
		params.section !==
			(params.locale === 'pt-br'
				? 'politica-de-privacidade'
				: 'privacy-policy')
	)
		notFound();
	return params.locale;
}
export function generateStaticParams() {
	return [
		{ locale: 'pt-br', section: 'politica-de-privacidade' },
		{ locale: 'en-us', section: 'privacy-policy' },
	];
}
export async function generateMetadata({
	params,
}: {
	params: Promise<Params>;
}) {
	const locale = resolve(await params);
	return pageMetadata(locale, {
		title: `${ui.privacy[locale]} | Lucas Xavier`,
		description:
			locale === 'pt-br'
				? 'Política de privacidade dos serviços UmProgramador.'
				: 'Privacy policy for UmProgramador services.',
		paths: {
			'pt-br': '/pt-br/politica-de-privacidade',
			'en-us': '/en-us/privacy-policy',
		},
	});
}
export default async function PrivacyPage({
	params,
}: {
	params: Promise<Params>;
}) {
	const locale = resolve(await params);
	return (
		<div className="wrap prose">
			<Link href={`/${locale}`}>← {ui.home[locale]}</Link>
			<article
				dangerouslySetInnerHTML={{
					__html: locale === 'pt-br' ? pt : en,
				}}
			/>
		</div>
	);
}
