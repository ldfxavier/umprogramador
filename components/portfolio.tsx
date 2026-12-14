import type { Locale } from '@/content/types';
import { HeroSection } from './hero-section';
import { AboutSection } from './about-section';
import { ExpertiseSection } from './expertise-section';
import { AISection } from './ai-section';
import { XMCodeSection } from './xmcode-section';
import { ExperienceSection } from './experience-section';
import { SkillsSection } from './skills-section';
import { EducationSection } from './education-section';
import { ResumeSection } from './resume-section';
import { ContactSection } from './contact-section';
import { CaseStudiesSection } from './case-studies-section';
export function Portfolio({ locale }: { locale: Locale }) {
	return (
		<>
			<HeroSection locale={locale} />
			<AboutSection locale={locale} />
			<ExpertiseSection locale={locale} />
			<AISection locale={locale} />
			<XMCodeSection locale={locale} />
			<ExperienceSection locale={locale} />
			<SkillsSection locale={locale} />
			<CaseStudiesSection locale={locale} />
			<EducationSection locale={locale} />
			<ResumeSection locale={locale} />
			<ContactSection locale={locale} />
		</>
	);
}
