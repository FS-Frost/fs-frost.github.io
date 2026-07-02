export type Project = {
	name: string;
	description: string;
	stack: string[];
	repoUrl: string;
	liveUrl?: string;
	featured?: boolean;
};

export const projects: Project[] = [
	{
		name: 'sql-playground',
		description:
			'In-browser SQL editor to write and test queries against SQLite, compiled to WebAssembly. No backend required.',
		stack: ['Svelte', 'TypeScript', 'SQLite', 'WASM'],
		repoUrl: 'https://github.com/FS-Frost/sql-playground',
		liveUrl: 'https://fs-frost.github.io/sql-playground/',
		featured: true
	},
	{
		name: 'mai-chat',
		description: 'A clean, AI-powered chat application for talking to language models from the browser.',
		stack: ['Svelte', 'TypeScript', 'AI'],
		repoUrl: 'https://github.com/FS-Frost/mai-chat',
		liveUrl: 'https://fs-frost.github.io/mai-chat/',
		featured: true
	},
	{
		name: 'mai-tools',
		description:
			'A growing collection of minimalist, single-purpose web utilities, built to be fast and dependency-free.',
		stack: ['SvelteKit', 'TypeScript', 'Tailwind'],
		repoUrl: 'https://github.com/FS-Frost/mai-tools',
		liveUrl: 'https://fs-frost.github.io/mai-tools/',
		featured: true
	},
	{
		name: 'json2openapi',
		description: 'Generates an OpenAPI specification from a raw JSON object, right in the browser.',
		stack: ['Svelte', 'TypeScript', 'OpenAPI'],
		repoUrl: 'https://github.com/FS-Frost/json2openapi',
		liveUrl: 'https://fs-frost.github.io/json2openapi/',
		featured: true
	},
	{
		name: 'dictionary',
		description: 'A fast, web-based dictionary tool for quick word lookups.',
		stack: ['Svelte', 'TypeScript'],
		repoUrl: 'https://github.com/FS-Frost/dictionary',
		liveUrl: 'https://fs-frost.github.io/dictionary/',
		featured: true
	},
	{
		name: 'asu-regex-js',
		description:
			'A parser for Advanced SubStation Alpha (ASS/SSA) subtitles, written in TypeScript for use in JS environments.',
		stack: ['TypeScript', 'Regex', 'Subtitles'],
		repoUrl: 'https://github.com/FS-Frost/asu-regex-js',
		featured: true
	},
	{
		name: 'gocker',
		description: 'A command-line helper for common Docker workflows, written in Go.',
		stack: ['Go', 'Docker', 'CLI'],
		repoUrl: 'https://github.com/FS-Frost/gocker'
	},
	{
		name: 'syncrajo-editor-plantillas',
		description: 'An HTML template editor built for the SyncRajo Fansub publishing workflow.',
		stack: ['Svelte', 'TypeScript'],
		repoUrl: 'https://github.com/FS-Frost/syncrajo-editor-plantillas'
	}
];
