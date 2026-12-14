import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { profile, social } from '@/content/profile';
import { ui } from '@/content/ui';
import type { Locale } from '@/content/types';
export function HeroSection({ locale }: { locale: Locale }) {
	return (
		<section className="hero" aria-labelledby="hero-title">
			<div className="wrap">
				<p className="eyebrow hero-eyebrow">{ui.eyebrow[locale]}</p>
				<div className="hero-grid">
					<div className="hero-copy">
						<p className="hero-name">{profile.name}</p>
						<h1 id="hero-title">{profile.title[locale]}</h1>
						<p className="hero-subtitle">
							{profile.subtitle[locale]}
						</p>
						<p className="hero-description">
							{profile.description[locale]}
						</p>
						<div className="hero-actions">
							<a className="button primary" href="#experience">
								{ui.experienceCta[locale]}
								<ArrowDown size={17} aria-hidden="true" />
							</a>
							<a className="button" href="#projects">
								{ui.projectsCta[locale]}
								<ArrowUpRight size={17} aria-hidden="true" />
							</a>
						</div>
						<div className="hero-secondary">
							<a href="#resume">
								<Download size={16} aria-hidden="true" />
								{ui.resumeCta[locale]}
							</a>
							<a href="#contact">
								{ui.contactCta[locale]}
								<ArrowUpRight size={16} aria-hidden="true" />
							</a>
						</div>
					</div>
					<div className="portrait-panel">
						<div className="portrait">
							<Image
								src={profile.photo}
								alt="Lucas Xavier"
								fill
								sizes="(max-width: 720px) 80vw, 360px"
								className="portrait-image"
								priority
							/>
						</div>
						<div className="portrait-caption">
							<span>Lucas Xavier</span>
							<a
								href={social.company}
								target="_blank"
								rel="noopener noreferrer"
							>
								XM CODE{' '}
								<ArrowUpRight size={14} aria-hidden="true" />
							</a>
						</div>
					</div>
				</div>
				<ul className="indicators">
					{ui.indicators[locale].map((item, index) => (
						<li key={item}>
							<span className="indicator-index">
								0{index + 1}
							</span>
							{item}
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
