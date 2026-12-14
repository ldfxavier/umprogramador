import { l, type Project } from './types.ts';
export const projects: Project[] = [
	{
		slug: 'xm-licitacoes',
		name: 'XM Licitações',
		category: l(
			'Inteligência em licitações com IA',
			'AI-Powered Procurement Intelligence'
		),
		description: l(
			'Plataforma inteligente de pesquisa, análise e descoberta de oportunidades em licitações públicas, utilizando IA, recuperação contextual e mecanismos avançados de busca.',
			'An intelligent platform for researching, analyzing, and discovering public procurement opportunities through AI, contextual retrieval, and advanced search.'
		),
		problem: l(
			'Conectar perguntas de negócio a oportunidades relevantes em informações de licitações distribuídas por diferentes fontes.',
			'Connect business questions to relevant procurement opportunities across fragmented information sources.'
		),
		architecture: l(
			'Arquitetura RAG com PostgreSQL e pgvector, embeddings e modelos Gemini. A busca híbrida combina resultados com Reciprocal Rank Fusion e ranking explicável, alimentando um copiloto conversacional.',
			'RAG architecture with PostgreSQL, pgvector, embeddings, and Gemini models. Hybrid search combines results through Reciprocal Rank Fusion and explainable ranking to power a conversational copilot.'
		),
		features: l(
			[
				'Recuperação contextual e busca híbrida',
				'Copiloto conversacional e descoberta de fontes externas',
				'Controle de custos de IA e mecanismos de fallback',
			],
			[
				'Contextual retrieval and hybrid search',
				'Conversational copilot and external source discovery',
				'AI cost controls and fallback mechanisms',
			]
		),
		stack: [
			'PostgreSQL',
			'pgvector',
			'Gemini',
			'Embeddings',
			'RAG',
			'Reciprocal Rank Fusion',
		],
	},
	{
		slug: 'xm-gov',
		name: 'XM GOV / XM Gestão Pública',
		category: l(
			'Arquitetura corporativa para gestão pública',
			'Enterprise GovTech Architecture'
		),
		description: l(
			'Ecossistema modular para administração municipal, autarquias e previdência própria, conectando processos administrativos e serviços ao cidadão.',
			'A modular ecosystem for municipal administration, public agencies, and public-sector pension systems, connecting administrative processes and citizen services.'
		),
		problem: l(
			'Organizar regras de negócio governamentais complexas e a interoperabilidade entre domínios de gestão pública.',
			'Manage complex government business rules and interoperability across public administration domains.'
		),
		architecture: l(
			'Modelagem de domínios com DDD e arquitetura modular. Integrações com tribunais de contas, geração de arquivos em layouts oficiais e validação automatizada, com CI/CD, múltiplos ambientes, versionamento e rollback.',
			'Domain modeling with DDD and modular architecture. Integrations with audit courts, official-format file generation, and automated validation supported by CI/CD, multiple environments, versioning, and rollback.'
		),
		features: l(
			[
				'Biometria facial e prova de vida digital',
				'Compras públicas e assistência à elaboração de documentos',
				'Previdência RPPS, CTC e compensação previdenciária',
				'Contabilidade pública, planejamento orçamentário e relatórios executivos',
			],
			[
				'Facial biometrics and digital proof of life',
				'Public procurement and document drafting assistance',
				'Public-sector pensions, contribution records, and pension compensation',
				'Public accounting, budget planning, and executive reporting',
			]
		),
		stack: [
			'NestJS',
			'Next.js',
			'TypeScript',
			'PostgreSQL',
			'Prisma',
			'Drizzle ORM',
			'Redis',
			'Docker',
			'Coolify',
		],
	},
	{
		slug: 'xm-legis',
		name: 'XM LEGIS',
		category: l(
			'Arquitetura de processos legislativos',
			'Legislative Systems Architecture'
		),
		description: l(
			'Plataforma de digitalização de processos legislativos para câmaras municipais, com assistência de IA, votação eletrônica e gestão documental.',
			'A legislative workflow platform for city councils, combining AI assistance, electronic voting, and document management.'
		),
		problem: l(
			'Integrar produção legislativa, tramitação de documentos e sessões em uma arquitetura coerente e auditável.',
			'Bring legislative drafting, document workflows, and council sessions into a coherent, auditable architecture.'
		),
		architecture: l(
			'Domínios legislativos organizados em módulos, serviços de IA para redação e resumos, comunicação em tempo real via WebSockets e assinatura digital ICP-Brasil (PAdES).',
			'Legislative domains organized into modules, AI services for drafting and summaries, real-time WebSocket communication, and ICP-Brasil digital signatures (PAdES).'
		),
		features: l(
			[
				'Assistente de redação legislativa e resumos em linguagem cidadã',
				'Votação, quórum e presença em tempo real',
				'Certificados A1/A3, protocolo eletrônico e OCR',
				'Tramitação documental e portal de transparência',
			],
			[
				'Legislative drafting assistant and plain-language summaries',
				'Real-time voting, quorum, and attendance',
				'A1/A3 certificates, electronic protocols, and OCR',
				'Document workflows and transparency portal',
			]
		),
		stack: [
			'Next.js',
			'Node.js',
			'NestJS',
			'TypeScript',
			'WebSockets',
			'AI SDK',
			'PostgreSQL',
			'Prisma',
			'Docker',
			'Coolify',
			'ICP-Brasil',
			'Tailwind CSS',
		],
	},
	{
		slug: 'xm-educacao',
		name: 'XM Educação',
		category: l(
			'Plataforma de gestão educacional',
			'Education Management Platform'
		),
		description: l(
			'Plataforma modular voltada à digitalização e automação de processos administrativos, acadêmicos e operacionais de instituições de ensino.',
			'A modular platform for digitizing and automating administrative, academic, and operational workflows in educational institutions.'
		),
		problem: l(
			'Organizar processos acadêmicos e administrativos com regras de negócio próprias do domínio educacional.',
			'Organize academic and administrative workflows around education-specific business rules.'
		),
		architecture: l(
			'Arquitetura modular com modelagem de domínios complexos, gestão acadêmica, automação administrativa, controle de acesso e relatórios gerenciais.',
			'Modular architecture with complex domain modeling, academic management, administrative automation, access control, and management reporting.'
		),
		features: l(
			[
				'Gestão acadêmica e automação administrativa',
				'Controle de acesso e relatórios gerenciais',
				'Requisitos governamentais considerados na modelagem; integrações não declaradas como concluídas',
			],
			[
				'Academic management and administrative automation',
				'Access control and management reporting',
				'Government requirements inform domain modeling; integrations are not represented as completed',
			]
		),
		stack: [],
	},
	{
		slug: 'sentinel',
		name: 'Sentinel',
		category: l(
			'IA aplicada e visão computacional',
			'Applied AI & Computer Vision'
		),
		description: l(
			'Solução de inteligência artificial aplicada à visão computacional, reconhecimento facial e controle de acesso.',
			'An applied AI solution for computer vision, facial recognition, and access control.'
		),
		problem: l(
			'Conectar processamento visual e identificação biométrica aos fluxos de controle de acesso.',
			'Connect visual processing and biometric identification to access control workflows.'
		),
		architecture: l(
			'Arquitetura de serviços com Python e Flask, processamento de imagens com YOLO e OpenCV, embeddings faciais e comparação de similaridade, com registro de eventos em PostgreSQL.',
			'A Python and Flask service architecture using YOLO and OpenCV for image processing, facial embeddings and similarity matching, with PostgreSQL event storage.'
		),
		features: l(
			[
				'Processamento de imagens e detecção facial',
				'Embeddings faciais e comparação de similaridade',
				'Integração com câmeras e registro de eventos',
			],
			[
				'Image processing and face detection',
				'Facial embeddings and similarity matching',
				'Camera integration and event logging',
			]
		),
		stack: ['Python', 'Flask', 'YOLO', 'OpenCV', 'PostgreSQL'],
	},
];
