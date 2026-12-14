import type { ReactNode } from 'react';
export function Section({
	id,
	label,
	title,
	intro,
	children,
	className = '',
}: {
	id: string;
	label: string;
	title: string;
	intro?: string;
	children: ReactNode;
	className?: string;
}) {
	return (
		<section
			id={id}
			className={`section ${className}`}
			aria-labelledby={`${id}-title`}
		>
			<div className="wrap">
				<div className="section-heading">
					<p className="eyebrow">{label}</p>
					<h2 id={`${id}-title`}>{title}</h2>
					{intro && <p className="section-intro">{intro}</p>}
				</div>
				{children}
			</div>
		</section>
	);
}
export function Tags({ items }: { items: string[] }) {
	return (
		<ul className="tags">
			{items.map((item) => (
				<li key={item}>{item}</li>
			))}
		</ul>
	);
}
