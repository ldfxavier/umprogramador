import { l } from './types.ts';
export const education = [
	{
		title: l(
			'Pós-graduação Lato Sensu em Engenharia de Software',
			'Postgraduate Specialization in Software Engineering'
		),
		institution: 'Faculdade Focus',
		period: '2026',
		note: l(
			'Arquitetura, padrões de projeto, microsserviços, qualidade e resiliência. Situação de conclusão a confirmar.',
			'Architecture, design patterns, microservices, quality, and resilience. Completion status to be confirmed.'
		),
	},
	{
		title: l(
			'Bacharel em Sistemas de Informação',
			'Bachelor’s Degree in Information Systems'
		),
		institution: 'Anhanguera Educacional',
		period: '2010 — 2014',
		note: l(
			'Algoritmos, estruturas de dados, engenharia de software, bancos relacionais e governança de TI.',
			'Algorithms, data structures, software engineering, relational databases, and IT governance.'
		),
	},
];
export const certifications = [
	{
		title: l(
			'JSNSD: OpenJS Node.js Services Developer',
			'JSNSD: OpenJS Node.js Services Developer'
		),
		issuer: 'The Linux Foundation',
		date: l('Fev 2025', 'Feb 2025'),
		code: 'd997504a-0e4a-4269-87c3-b163fc8a4559',
		url: 'https://www.credly.com/badges/d997504a-0e4a-4269-87c3-b163fc8a4559',
		topics: l(
			'Serviços Node.js, APIs REST, segurança, microsserviços, desempenho e depuração.',
			'Node.js services, REST APIs, security, microservices, performance, and debugging.'
		),
	},
];
export const courses = [
	{
		title: l(
			'NLW Operator — Fullstack & AI Agents',
			'NLW Operator — Fullstack & AI Agents'
		),
		issuer: 'Rocketseat',
		date: l('Mar 2026', 'Mar 2026'),
		hours: '5h',
		code: '6b116830-d770-423a-aa41-4b09dc71669b',
		topics: l(
			'AI SDK, agentes, Claude, MCP, Next.js, tRPC, Drizzle, TypeScript, Tailwind, Playwright e desenvolvimento orientado a especificações.',
			'AI SDK, agents, Claude, MCP, Next.js, tRPC, Drizzle, TypeScript, Tailwind, Playwright, and specification-driven development.'
		),
	},
	{
		title: l(
			'NestJS — Arquitetura de Microsserviços & APIs',
			'NestJS — Microservices Architecture & APIs'
		),
		issuer: 'Faculdade de Tecnologia Rocketseat',
		date: l('Jun 2024', 'Jun 2024'),
		hours: '12h',
		code: '97284fdd-d391-4e27-ba8a-e20e8c7de960',
		topics: l(
			'NestJS, injeção de dependência, controllers, serviços, Zod e Vitest.',
			'NestJS, dependency injection, controllers, services, Zod, and Vitest.'
		),
	},
	{
		title: l(
			'DDD no Node.js & Clean Architecture',
			'DDD in Node.js & Clean Architecture'
		),
		issuer: 'Faculdade de Tecnologia Rocketseat',
		date: l('Jun 2024', 'Jun 2024'),
		hours: '8h',
		code: '79c4de5a-70be-4777-87a5-cb6fb21d7906',
		topics: l(
			'DDD, Clean Architecture, entidades, objetos de valor, agregados, repositórios e casos de uso.',
			'DDD, Clean Architecture, entities, value objects, aggregates, repositories, and use cases.'
		),
	},
	{
		title: l(
			'NLW Pocket: Mobile — React Native',
			'NLW Pocket: Mobile — React Native'
		),
		issuer: 'Rocketseat',
		date: l('Dez 2024', 'Dec 2024'),
		hours: '5h',
		code: 'f836b165-9165-4031-938c-5a5a126f0a39',
		topics: l(
			'React Native, Expo, Expo Router, leitura de QR Code, geolocalização, mapas e APIs Node.js.',
			'React Native, Expo, Expo Router, QR code scanning, geolocation, maps, and Node.js APIs.'
		),
	},
	{
		title: l(
			'Conectar — Fundamentos de Computação & Programação',
			'Conectar — Computing & Programming Fundamentals'
		),
		issuer: 'Faculdade de Tecnologia Rocketseat',
		date: l('Set 2022', 'Sep 2022'),
		hours: '3h',
		code: '088fe52a-867d-4c04-8fbc-cb7dea721003',
		topics: l(
			'Programação, arquitetura de computadores, protocolos e funcionamento da internet.',
			'Programming, computer architecture, protocols, and internet fundamentals.'
		),
	},
].map((course) => ({
	...course,
	url: `https://app.rocketseat.com.br/certificates/${course.code}`,
}));
