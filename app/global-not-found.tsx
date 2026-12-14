import Link from 'next/link';
import './globals.css';
export default function GlobalNotFound() {
	return (
		<html lang="pt-BR" className="dark">
			<body>
				<main className="wrap prose">
					<h1>404</h1>
					<p>Página não encontrada.</p>
					<Link href="/pt-br">Página inicial</Link>
				</main>
			</body>
		</html>
	);
}
