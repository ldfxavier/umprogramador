import { l } from './types.ts';
export const resumeVariants = [
	{
		id: 'software-architect',
		title: l(
			'Arquiteto de Software / Staff Software Engineer',
			'Software Architect / Staff Software Engineer'
		),
		summary: l(
			'Engenheiro de Software e Arquiteto de Soluções com mais de 16 anos de experiência em plataformas corporativas e governamentais de missão crítica. Fundador e CTO da XM CODE, com atuação em arquitetura modular, DDD, integração de serviços, modernização de sistemas, liderança técnica, segurança e qualidade.',
			'Software Engineer and Solutions Architect with over 16 years of experience in mission-critical enterprise and government platforms. Founder and CTO of XM CODE, working across modular architecture, DDD, service integration, system modernization, technical leadership, security, and quality.'
		),
		projectSlugs: ['xm-gov', 'xm-legis', 'xm-licitacoes'],
		skillIndexes: [1, 2, 3, 4, 5, 6],
	},
	{
		id: 'ai-solutions-architect',
		title: l(
			'Arquiteto de Soluções de IA / Engenheiro de IA',
			'AI Solutions Architect / AI Engineer'
		),
		summary: l(
			'Engenheiro de Software e Arquiteto de Soluções com mais de 16 anos de experiência. Integro inteligência artificial a sistemas corporativos, com RAG, busca híbrida, agentes e visão computacional. Como fundador e CTO da XM CODE, conecto arquitetura de software, governança e engenharia de IA aplicada à evolução de produtos digitais.',
			'Software Engineer and Solutions Architect with over 16 years of experience. I integrate AI into enterprise systems through RAG, hybrid search, agents, and computer vision. As Founder and CTO of XM CODE, I connect software architecture, governance, and applied AI engineering to digital product development.'
		),
		projectSlugs: ['xm-licitacoes', 'sentinel', 'xm-legis'],
		skillIndexes: [0, 3, 1, 2, 6],
	},
];
