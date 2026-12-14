import { notFound } from 'next/navigation';
import { isLocale } from '@/content/types';
import { Portfolio } from '@/components/portfolio';
import { pageMetadata, personSchema, serializeSchema } from '@/lib/seo';
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	if (!isLocale(locale)) notFound();
	return pageMetadata(locale);
}
export default async function Home({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	if (!isLocale(locale)) notFound();
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: serializeSchema(personSchema(locale)),
				}}
			/>
			<Portfolio locale={locale} />
		</>
	);
}
