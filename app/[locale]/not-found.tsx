'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
export default function NotFound() {
	const { locale } = useParams();
	const en = locale === 'en-us';
	return (
		<div className="wrap prose">
			<h1>404</h1>
			<p>{en ? 'Page not found.' : 'Página não encontrada.'}</p>
			<Link href={en ? '/en-us' : '/pt-br'}>
				{en ? 'Home' : 'Página inicial'}
			</Link>
		</div>
	);
}
