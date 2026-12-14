import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
export default async function Home() {
	const locale = (await cookies()).get('locale')?.value;
	redirect(locale === 'en-us' ? '/en-us' : '/pt-br');
}
