import type { Metadata } from 'next';
import '../globals.css';
export const metadata: Metadata = {
	title: 'Lucas Xavier | Software & AI Solutions Architect',
	icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
};
export default function EntryLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="pt-BR" className="dark">
			<body>{children}</body>
		</html>
	);
}
