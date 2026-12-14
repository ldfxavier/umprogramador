import { l } from './types.ts';
export const expertise = [
	{
		icon: 'brain',
		title: l('Engenharia de IA', 'AI Engineering'),
		description: l(
			'Integração de modelos de linguagem, engenharia de contexto, recuperação de informações e aplicações inteligentes.',
			'Language model integration, context engineering, information retrieval, and intelligent applications.'
		),
	},
	{
		icon: 'layers',
		title: l(
			'Arquitetura de software e sistemas corporativos',
			'Software & Enterprise Architecture'
		),
		description: l(
			'Modelagem de domínios, integração de serviços, escalabilidade e modernização de sistemas complexos.',
			'Domain modeling, service integration, scalability, and modernization of complex systems.'
		),
	},
	{
		icon: 'workflow',
		title: l(
			'IA agêntica e automação inteligente',
			'Agentic AI & Intelligent Automation'
		),
		description: l(
			'Sistemas orientados a agentes, integração de ferramentas, automação de processos e orquestração de tarefas.',
			'Agent-based systems, tool integration, process automation, and task orchestration.'
		),
	},
	{
		icon: 'search',
		title: l(
			'RAG e recuperação de conhecimento',
			'RAG & Knowledge Retrieval'
		),
		description: l(
			'Embeddings, bancos vetoriais, busca semântica e híbrida, recuperação contextual e ranking.',
			'Embeddings, vector databases, semantic and hybrid search, contextual retrieval, and ranking.'
		),
	},
	{
		icon: 'cloud',
		title: l(
			'Engenharia de plataformas e nuvem',
			'Cloud & Platform Engineering'
		),
		description: l(
			'Infraestrutura em nuvem, containers, automação de deploy, CI/CD e operação de sistemas corporativos.',
			'Cloud infrastructure, containers, deployment automation, CI/CD, and enterprise operations.'
		),
	},
	{
		icon: 'shield',
		title: l(
			'Engenharia de segurança e qualidade',
			'Security & Quality Engineering'
		),
		description: l(
			'Controle de acesso, auditoria, testes automatizados, proteção de dados e mecanismos de governança.',
			'Access control, auditing, automated testing, data protection, and governance mechanisms.'
		),
	},
];
export const aiCategories = [
	{
		title: l('Engenharia de LLMs', 'LLM Engineering'),
		applied: l(
			[
				'Integração de LLMs e modelos Gemini',
				'Engenharia de prompt e contexto',
				'Recuperação contextual e estratégias de fallback',
			],
			[
				'LLM and Gemini model integration',
				'Prompt & Context Engineering',
				'Contextual retrieval and fallback strategies',
			]
		),
		development: l(
			['Respostas estruturadas', 'Chamada de ferramentas'],
			['Structured outputs', 'Tool calling']
		),
		evidence: l('XM Licitações e XM LEGIS', 'XM Licitações and XM LEGIS'),
	},
	{
		title: l('RAG e busca vetorial', 'RAG & Vector Search'),
		applied: l(
			[
				'RAG, embeddings, PostgreSQL e pgvector',
				'Busca semântica e híbrida',
				'Reciprocal Rank Fusion e ranking explicável',
			],
			[
				'RAG, embeddings, PostgreSQL, and pgvector',
				'Semantic and hybrid search',
				'Reciprocal Rank Fusion and explainable ranking',
			]
		),
		development: l(
			['Busca textual integrada à recuperação vetorial'],
			['Full-text search integrated with vector retrieval']
		),
		evidence: l('XM Licitações', 'XM Licitações'),
	},
	{
		title: l('IA agêntica', 'Agentic AI'),
		applied: l(
			[
				'Agentes de IA e integração de ferramentas',
				'Model Context Protocol (MCP)',
				'Automação de tarefas e fluxos assistidos por agentes',
			],
			[
				'AI agents and tool integration',
				'Model Context Protocol (MCP)',
				'Task automation and agent-assisted workflows',
			]
		),
		development: l(
			['Orquestração e avaliação de agentes em cenários complexos'],
			['Agent orchestration and evaluation in complex scenarios']
		),
		evidence: l(
			'XM CODE e formação NLW Operator',
			'XM CODE and NLW Operator training'
		),
	},
	{
		title: l('Visão computacional', 'Computer Vision'),
		applied: l(
			[
				'Processamento de imagens, YOLO e OpenCV',
				'Reconhecimento facial e embeddings faciais',
				'Integração biométrica e controle de acesso',
			],
			[
				'Image processing, YOLO, and OpenCV',
				'Facial recognition and facial embeddings',
				'Biometric integration and access control',
			]
		),
		development: l([], []),
		evidence: l(
			'Sentinel e XM Gestão Pública',
			'Sentinel and XM Gestão Pública'
		),
	},
	{
		title: l(
			'Governança e confiabilidade de IA',
			'AI Governance & Reliability'
		),
		applied: l(
			[
				'Controle de custos e mecanismos de fallback',
				'Segurança de integrações e controle de permissões',
				'Auditoria de sistemas corporativos',
			],
			[
				'Cost controls and fallback mechanisms',
				'Integration security and permission controls',
				'Enterprise system auditing',
			]
		),
		development: l(
			[
				'Avaliação sistemática de modelos',
				'Validação de respostas e segurança de IA',
			],
			[
				'Systematic model evaluation',
				'Response validation and AI security',
			]
		),
		evidence: l(
			'XM Licitações e sistemas corporativos',
			'XM Licitações and enterprise systems'
		),
	},
	{
		title: l(
			'Engenharia de software orientada por IA',
			'AI-Driven Software Engineering'
		),
		applied: l(
			[
				'Desenvolvimento assistido por agentes',
				'Desenvolvimento orientado a especificações',
				'Revisão de código e testes automatizados',
			],
			[
				'Agent-assisted development',
				'Spec-Driven Development',
				'Code review and automated testing',
			]
		),
		development: l(
			[
				'Validação arquitetural automatizada',
				'Critérios de qualidade para fluxos de agentes',
			],
			[
				'Automated architecture validation',
				'Quality gates for agent workflows',
			]
		),
		evidence: l(
			'G4F, XM CODE e formação NLW Operator',
			'G4F, XM CODE, and NLW Operator training'
		),
	},
];
export const skills = [
	{
		title: l(
			'Inteligência artificial e agentes',
			'Artificial Intelligence & Agentic Systems'
		),
		items: [
			'LLM Integration',
			'RAG',
			'Embeddings',
			'pgvector',
			'MCP',
			'Hybrid Search',
			'Reciprocal Rank Fusion',
			'AI Agents',
			'Computer Vision',
			'Prompt & Context Engineering',
			'AI SDK',
			'OCR',
			'Gemini',
		],
	},
	{
		title: l('Arquitetura de software', 'Software Architecture'),
		items: [
			'System Design',
			'DDD',
			'Clean Architecture',
			'SOLID',
			'Microservices',
			'Domain Modeling',
			'REST APIs',
			'WebSockets',
			'Design Patterns',
		],
	},
	{
		title: l('Engenharia backend', 'Backend Engineering'),
		items: [
			'Node.js',
			'TypeScript',
			'JavaScript',
			'NestJS',
			'PHP',
			'Laravel',
			'Laminas',
			'Zend Framework',
			'AdonisJS (Node.js)',
			'Python',
			'Flask',
			'RabbitMQ',
		],
	},
	{
		title: l('Engenharia de dados', 'Data Engineering'),
		items: [
			'PostgreSQL',
			'MySQL',
			'Redis',
			'Apache Solr',
			'Prisma',
			'Doctrine ORM',
			'Drizzle ORM',
			'Query Optimization',
			'Data Modeling',
		],
	},
	{
		title: l('Nuvem e DevOps', 'Cloud & DevOps'),
		items: [
			'Docker',
			'Coolify',
			'CI/CD',
			'Git',
			'GitHub CLI',
			'Bamboo',
			'Jira',
		],
	},
	{
		title: l('Frontend e mobile', 'Frontend & Mobile'),
		items: [
			'React',
			'Next.js',
			'React Native',
			'Expo',
			'Tailwind CSS',
			'HTML/CSS',
			'Radix UI',
			'Base UI',
			'Server Components',
			'Suspense',
			'tRPC',
		],
	},
	{
		title: l('Segurança e qualidade', 'Security & Quality Engineering'),
		items: [
			'Authentication & Authorization',
			'ICP-Brasil (PAdES)',
			'Automated Testing',
			'Audit Trails',
			'Code Review',
			'Playwright',
			'Vitest',
			'Zod',
		],
	},
];
export const development = [
	'AI Engineering',
	'Agentic AI',
	'Advanced RAG',
	'LLMOps',
	'AI Security',
	'AI Solutions Architecture',
	'Model Evaluation',
];
