import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Lucas Xavier — Software & AI Solutions Architect';
export default async function Image({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const lang = locale === 'en-us' ? 'en-us' : 'pt-br';
	return new ImageResponse(
		<div
			style={{
				width: '100%',
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				background: '#101718',
				color: '#eef3ef',
				padding: '65px 80px',
				justifyContent: 'space-between',
			}}
		>
			<div style={{ display: 'flex', color: '#a8dfc4', fontSize: 24 }}>
				LX. / XM CODE
			</div>
			<div style={{ display: 'flex', flexDirection: 'column' }}>
				<div style={{ fontSize: 30, marginBottom: 22 }}>
					Lucas Xavier
				</div>
				<div
					style={{
						fontSize: 59,
						letterSpacing: '-2px',
						lineHeight: 1.1,
					}}
				>
					{profile.title[lang]}
				</div>
			</div>
			<div
				style={{
					display: 'flex',
					borderTop: '1px solid #526a5c',
					paddingTop: 24,
					justifyContent: 'space-between',
					fontSize: 20,
					color: '#a8dfc4',
				}}
			>
				<span>
					{lang === 'pt-br'
						? 'Fundador e CTO da XM CODE'
						: 'Founder & CTO at XM CODE'}
				</span>
				<span>umprogramador.com.br</span>
			</div>
		</div>,
		size
	);
}
