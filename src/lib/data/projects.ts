/**
 * Non-translatable project structure. The `id` maps to the translated
 * `description` in `src/lib/i18n/{es,en}.ts` under `projects.items`.
 */
export type Project = {
	id: string;
	name: string;
	stack: string[];
	repoUrl: string;
	liveUrl?: string;
	featured?: boolean;
};

export const projects: Project[] = [
	{
		id: 'mai-docs',
		name: 'mai-docs',
		stack: ['SvelteKit', 'TypeScript', 'PWA', 'AI'],
		repoUrl: 'https://github.com/FS-Frost/mai-docs',
		liveUrl: 'https://fs-frost.github.io/mai-docs/',
		featured: true
	},
	{
		id: 'vision',
		name: 'vision',
		stack: ['JavaScript', 'WebXR', 'WebGPU', '3D'],
		repoUrl: 'https://github.com/FS-Frost/vision',
		liveUrl: 'https://fs-frost.github.io/vision/',
		featured: true
	},
	{
		id: 'sensei',
		name: 'sensei',
		stack: ['SvelteKit', 'SQLite', 'WASM', 'AI'],
		repoUrl: 'https://github.com/FS-Frost/sensei',
		liveUrl: 'https://fs-frost.github.io/sensei/',
		featured: true
	},
	{
		id: 'mai-chat',
		name: 'mai-chat',
		stack: ['Svelte', 'TypeScript', 'WebGPU', 'AI'],
		repoUrl: 'https://github.com/FS-Frost/mai-chat',
		liveUrl: 'https://fs-frost.github.io/mai-chat/',
		featured: true
	},
	{
		id: 'pidief',
		name: 'pidief',
		stack: ['SvelteKit', 'TypeScript', 'PDF', 'WASM'],
		repoUrl: 'https://github.com/FS-Frost/pidief',
		liveUrl: 'https://fs-frost.github.io/pidief/',
		featured: true
	},
	{
		id: 'sql-playground',
		name: 'sql-playground',
		stack: ['Svelte', 'TypeScript', 'SQLite', 'WASM'],
		repoUrl: 'https://github.com/FS-Frost/sql-playground',
		liveUrl: 'https://fs-frost.github.io/sql-playground/',
		featured: true
	},
	{
		id: 'asu',
		name: 'asu',
		stack: ['Svelte', 'TypeScript', 'JSR', 'Subtitles'],
		repoUrl: 'https://github.com/FS-Frost/asu-web',
		liveUrl: 'https://fs-frost.github.io/asu-web/',
		featured: true
	},
	{
		id: 'skills',
		name: 'skills',
		stack: ['JavaScript', 'Node.js', 'AI agents'],
		repoUrl: 'https://github.com/FS-Frost/skills',
		featured: true
	}
];
