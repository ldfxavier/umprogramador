import { l, type Experience } from './types.ts';
export const experiences: Experience[] = [
	{
		company: 'XM CODE',
		title: l(
			'Fundador & CTO / Lead Software Architect',
			'Founder & CTO / Lead Software Architect'
		),
		period: l('2026 — PRESENTE', '2026 — PRESENT'),
		location: l('Brasília, DF', 'Brasília, Brazil'),
		url: 'https://xmcode.com.br',
		description: l(
			'Responsável pela estratégia tecnológica, arquitetura de soluções e evolução de produtos digitais da XM CODE, com atuação em plataformas corporativas, sistemas governamentais, automação inteligente e inteligência artificial aplicada.',
			'Responsible for technology strategy, solution architecture, and digital product development at XM CODE, spanning enterprise platforms, government systems, intelligent automation, and applied AI.'
		),
		responsibilities: l(
			[
				'Definição de arquitetura e estratégias tecnológicas; concepção e evolução de XM LEGIS e XM Gestão Pública.',
				'Integração de IA, agentes e RAG em aplicações corporativas; arquitetura distribuída e modular com DDD.',
				'Definição de padrões de engenharia, qualidade, segurança e confiabilidade; infraestrutura em nuvem e automação de deploy.',
				'Soluções legislativas com WebSockets e ICP-Brasil; gestão pública com biometria facial, previdência RPPS e compras públicas.',
			],
			[
				'Define software architecture and technology strategy; design and evolve XM LEGIS and XM Gestão Pública.',
				'Integrate AI, agents, and RAG into enterprise applications; design distributed, modular architectures with DDD.',
				'Set engineering, quality, security, and reliability standards; manage cloud infrastructure and deployment automation.',
				'Build legislative systems with WebSockets and ICP-Brasil; public administration systems with facial biometrics, public-sector pensions, and procurement.',
			]
		),
		skills: [
			'Next.js',
			'NestJS',
			'Node.js',
			'TypeScript',
			'AI SDK',
			'DDD',
			'WebSockets',
			'PostgreSQL',
			'ICP-Brasil',
		],
	},
	{
		company: 'G4F',
		title: l(
			'Desenvolvedor Full Stack Sênior',
			'Senior Full Stack Developer'
		),
		period: l('AGO 2023 — PRESENTE', 'AUG 2023 — PRESENT'),
		location: l('Brasília, DF', 'Brasília, Brazil'),
		url: 'https://www.g4f.com.br',
		description: l(
			'Atuação em projetos estratégicos de tecnologia para o Ministério das Relações Exteriores (Itamaraty), com foco na evolução, modernização e sustentação de sistemas governamentais de missão crítica.',
			'Contribute to strategic technology projects for Brazil’s Ministry of Foreign Affairs (Itamaraty), evolving, modernizing, and maintaining mission-critical government systems.'
		),
		responsibilities: l(
			[
				'Evolução de plataformas de gestão documental e tramitação eletrônica; integrações entre sistemas governamentais.',
				'Otimização de consultas PostgreSQL; implementação de regras de negócio, segurança, controle de acesso e assinatura digital.',
				'Modernização de sistemas legados e melhoria contínua da arquitetura; desenvolvimento web e mobile com React e React Native.',
				'Uso de IA no desenvolvimento, análise e validação de código; investigação de falhas complexas, qualidade e sustentação de ambientes críticos.',
			],
			[
				'Evolve document management and electronic workflow platforms; develop integrations between government systems.',
				'Optimize PostgreSQL queries; implement business rules, security, access control, and digital signatures.',
				'Modernize legacy systems and improve software architecture; develop web and mobile applications with React and React Native.',
				'Use AI to support development, analysis, and code validation; diagnose complex failures, improve quality, and maintain critical environments.',
			]
		),
		skills: [
			'PHP',
			'Laminas',
			'Zend Framework',
			'Doctrine ORM',
			'PostgreSQL',
			'Node.js',
			'React',
			'React Native',
			'Apache Solr',
			'RabbitMQ',
			'Docker',
			'CI/CD',
			'Clean Code',
		],
	},
	{
		company: 'Basis Tecnologia',
		title: l('Desenvolvedor Back End', 'Back End Developer'),
		period: l('MAI 2022 — NOV 2023', 'MAY 2022 — NOV 2023'),
		location: l('Brasília, DF', 'Brasília, Brazil'),
		url: 'https://www.basis.com.br',
		description: l(
			'Engenharia backend para clientes dos setores público e privado, com foco em disponibilidade, otimização de rotinas críticas e APIs corporativas.',
			'Built enterprise backend systems for public- and private-sector clients, focusing on availability, critical workflow optimization, and corporate APIs.'
		),
		responsibilities: l(
			[
				'Desenvolvimento de serviços PHP, Node.js e Laravel; integração por APIs REST e persistência em PostgreSQL.',
			],
			[
				'Developed PHP, Node.js, and Laravel services with REST integrations and PostgreSQL persistence.',
			]
		),
		skills: ['PHP', 'Node.js', 'Laravel', 'PostgreSQL', 'REST APIs'],
	},
	{
		company: 'CredPago',
		title: l('Desenvolvedor Back End', 'Back End Developer'),
		period: l('SET 2021 — JUL 2022', 'SEP 2021 — JUL 2022'),
		location: l('Joinville, SC (Remoto)', 'Joinville, Brazil (Remote)'),
		url: 'https://credpago.com.br',
		description: l(
			'Desenvolvimento de microsserviços e APIs para o ecossistema financeiro e de garantias imobiliárias, com transações críticas e integrações entre serviços.',
			'Developed microservices and APIs for financial and rental guarantee platforms, supporting critical transactions and service integrations.'
		),
		responsibilities: l(
			[
				'Implementação de serviços com PHP/Laravel e Node.js/AdonisJS, utilizando MySQL.',
			],
			[
				'Implemented PHP/Laravel and Node.js/AdonisJS services backed by MySQL.',
			]
		),
		skills: ['PHP', 'Node.js', 'Laravel', 'AdonisJS', 'MySQL'],
	},
	{
		company: 'Marktclub',
		title: l(
			'Programador Pleno / Web & Mobile',
			'Mid-level Developer / Web & Mobile'
		),
		period: l('JAN 2017 — OUT 2021', 'JAN 2017 — OCT 2021'),
		location: l('Brasília, DF', 'Brasília, Brazil'),
		url: 'https://youhuul.com.br',
		description: l(
			'Desenvolvimento de plataformas web e mobile para clubes de benefícios e redes de relacionamento de entidades associativas.',
			'Built web and mobile platforms for membership benefits clubs and association-based business networks.'
		),
		responsibilities: l(
			[
				'Aplicativos React Native e interfaces React integrados a serviços PHP/Laravel e APIs.',
			],
			[
				'Developed React Native apps and React interfaces integrated with PHP/Laravel services and APIs.',
			]
		),
		skills: ['React Native', 'React', 'PHP', 'Laravel', 'APIs'],
	},
	{
		company: 'SAGA',
		title: l(
			'Analista de Sistemas & Desenvolvedor Web',
			'Systems Analyst & Web Developer'
		),
		period: l('MAI 2011 — DEZ 2016', 'MAY 2011 — DEC 2016'),
		location: l('Brasília, DF', 'Brasília, Brazil'),
		url: 'https://saga.com.br',
		description: l(
			'Análise de requisitos, modelagem de bancos de dados e desenvolvimento de sistemas internos e portais web.',
			'Analyzed requirements, modeled databases, and developed internal systems and web portals.'
		),
		responsibilities: l(
			[
				'Desenvolvimento PHP, JavaScript e MySQL; gestão ágil com Jira e integração contínua com Bamboo.',
			],
			[
				'Developed PHP, JavaScript, and MySQL solutions; used Jira for agile delivery and Bamboo for continuous integration.',
			]
		),
		skills: ['PHP', 'JavaScript', 'MySQL', 'Jira', 'Bamboo', 'HTML/CSS'],
	},
];
