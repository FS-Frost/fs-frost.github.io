import type { Messages } from './messages';

/** All English text. Edit this file to change English copy only. */
export const en: Messages = {
	a11y: {
		skipToContent: 'Skip to content',
		mainNav: 'Main navigation',
		sectionIndex: 'Section index',
		fontControls: 'Font size',
		fontSmaller: 'Decrease font size',
		fontReset: 'Reset font size',
		fontLarger: 'Increase font size'
	},
	langToggle: {
		switchTo: 'Cambiar a español',
		label: 'EN'
	},
	theme: {
		toLight: 'Switch to light theme',
		toDark: 'Switch to dark theme',
		toggle: 'Toggle theme'
	},
	nav: {
		about: 'About',
		projects: 'Projects',
		skills: 'Skills',
		experience: 'Experience'
	},
	hero: {
		viewProjects: 'View projects',
		downloadCv: 'Download CV',
		viewCv: 'View CV'
	},
	cv: {
		generating: 'Generating CV',
		ready: 'CV ready',
		close: 'Close',
		steps: ['Summary', 'Experience', 'Skills', 'Education', 'Languages']
	},
	profile: {
		role: 'Software Engineer (Full Stack)',
		tagline: 'Building practical web tools, automation, and AI-powered apps.',
		location: 'Santiago, Chile',
		bio: [
			'Software Engineer with a full-stack focus and a strong interest in DevOps and AI. I enjoy turning ideas into tailored, maintainable solutions that solve real problems.',
			'I work across Go, TypeScript, C#/.NET and PHP, and I ship most of my side projects as static web apps built with Svelte.'
		],
		socials: {
			github: 'GitHub',
			linkedin: 'LinkedIn',
			email: 'Email'
		}
	},
	projects: {
		heading: 'Projects',
		subtitle: "A selection of apps I've built.",
		allRepos: 'All repositories',
		moreTools: 'More tools',
		source: 'Source',
		liveDemo: 'Live demo',
		sourceAria: (name) => `${name} source on GitHub`,
		liveAria: (name) => `${name} live demo`,
		items: {
			'mai-docs': {
				description:
					'Office suite that runs in the browser: documents, spreadsheets with ~400 functions, presentations and a PDF viewer. Opens and saves .docx, .xlsx and .pptx, works offline and includes a Gemini assistant.'
			},
			vision: {
				description:
					'3D room scanner using the phone camera: builds a full-color mesh in a Web Worker that you can walk through in the browser and export to .glb.'
			},
			sensei: {
				description:
					'Platform to learn to read Japanese from Spanish: spaced repetition (FSRS), SQLite in WebAssembly stored in the browser, a Gemini tutor, and PC-to-phone sync over ultrasound.'
			},
			'mai-chat': {
				description:
					'Chat with language models that run entirely on your machine with WebGPU, no server: projects with knowledge files, up to 32k tokens of context, and voice.'
			},
			pidief: {
				description:
					'PDF tools that run in the browser: merge, split, compress, convert to Word and sign. Files never leave your device.'
			},
			'sql-playground': {
				description:
					'In-browser SQL editor to write and test queries against SQLite, compiled to WebAssembly. No backend required.'
			},
			asu: {
				description:
					"Tools to automate SubStation Alpha (ASS) subtitle processing, backed by a TypeScript library published on JSR as @fs-frost/asu. A project I've maintained since 2014, when it started in C#."
			},
			skills: {
				description:
					'Collection of skills for AI agents such as Claude Code, installable as a plugin marketplace.'
			}
		}
	},
	skills: {
		heading: 'Skills',
		subtitle: 'Tools and technologies I work with.',
		groups: [
			{
				title: 'Languages',
				items: ['Go', 'Java', 'TypeScript', 'C# / .NET', 'PHP', 'JavaScript', 'SQL']
			},
			{
				title: 'Frontend',
				items: ['Svelte / SvelteKit', 'Tailwind CSS', 'HTML & CSS', 'Vite']
			},
			{
				title: 'Backend',
				items: [
					'REST APIs',
					'Spring Boot',
					'Laravel',
					'ASP.NET',
					'Node.js',
					'Relational DBs (SQLite, MySQL, PostgreSQL)'
				]
			},
			{
				title: 'DevOps & Cloud',
				items: [
					'Docker',
					'CI/CD',
					'GitHub Actions',
					'GitLab CI/CD',
					'Kubernetes',
					'Google Cloud',
					'AWS',
					'Linux'
				]
			},
			{
				title: 'AI',
				items: [
					'LLM integration (Google Gemini)',
					'AI agents',
					'MCP servers',
					'AI coding tools (Claude Code)',
					'Prompt engineering',
					'Computer vision (OpenCV)',
					'Speech recognition (Deepgram)'
				]
			},
			{
				title: 'Methodologies',
				items: ['Scrum / Agile', 'Waterfall']
			}
		]
	},
	experience: {
		heading: 'Experience',
		subtitle: "Where I've been working.",
		cv: 'CV',
		view: 'View',
		highlightsLabel: 'Highlighted projects',
		items: [
			{
				role: 'Software Engineer',
				period: 'August 2019 – Present',
				summary:
					'I develop full-stack web applications: academic solutions used by more than 2,400 schools, their teachers, and administrators, along with tools to improve internal processes, with a focus on maintainable code, automation, and reliable deployments. I maintain the main web platforms in PHP (Laravel, CakePHP), integrated with SAP and Salesforce. I use Kubernetes to scale systems and migrate them between cloud providers (AWS and Google Cloud Platform).',
				highlights: [
					{
						name: 'Prueba en Línea',
						description:
							'Built the online assessment platform for the whole school network during the 2020 pandemic, with a high-traffic data backend on Google Bigtable validated with k6 load tests.'
					},
					{
						name: 'Aptus Corrector',
						description:
							'Built the answer-recognition engine with OpenCV and ported it to C++ compiled to WebAssembly to grade tests on-device, in an Android and iOS app.'
					},
					{
						name: 'Reading fluency platform',
						description:
							'Led the development of the Go backend, the Svelte frontend, and a validated mathematical model that computes reading metrics (words per minute, accuracy) from speech recognition with Deepgram.'
					},
					{
						name: 'Assessment processing',
						description:
							'Led the migration of score calculation from PHP to a concurrent Go service that scales with load, cutting processing time from minutes to seconds.'
					},
					{
						name: 'Results integration',
						description:
							'Built in Java with Spring Boot the integration microservice that shares assessment results with education platforms such as Alexia and Lirmi, with automated deployment through GitLab CI/CD pipelines.'
					},
					{
						name: 'Índice Aptus',
						description:
							'Designed and implemented the algorithm that compares schools adjusting for the School Vulnerability Index (IVE), and integrated it into the results platform.'
					},
					{
						name: 'Planning platform',
						description:
							'Built the pipeline that processes and ingests PDF class plans so teachers can access them digitally and track student progress, with content extraction using Google Gemini and an interactive AI agent for teachers.'
					},
					{
						name: 'Videoteca',
						description:
							'Built the educational video module of the teaching-materials portal (listing, playback, and management).'
					}
				]
			},
			{
				role: 'Process Engineer',
				period: '2016 – 2018',
				summary:
					'Improved internal processes through simulations and the automation of operational tasks.'
			}
		]
	},
	footer: {
		builtWith: 'Built with SvelteKit & Tailwind CSS.'
	}
};
