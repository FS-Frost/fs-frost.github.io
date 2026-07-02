export type SkillGroup = {
	title: string;
	items: string[];
};

export const skills: SkillGroup[] = [
	{
		title: 'Languages',
		items: ['Go', 'TypeScript', 'C# / .NET', 'PHP', 'JavaScript', 'SQL']
	},
	{
		title: 'Frontend',
		items: ['Svelte / SvelteKit', 'Tailwind CSS', 'HTML & CSS', 'Vite']
	},
	{
		title: 'Backend',
		items: ['REST APIs', 'ASP.NET', 'Node.js', 'Relational DBs (SQLite, MySQL, PostgreSQL)']
	},
	{
		title: 'DevOps & Cloud',
		items: ['Docker', 'CI/CD', 'GitHub Actions', 'Linux']
	},
	{
		title: 'AI',
		items: ['LLM integration', 'Prompt engineering', 'AI-assisted tooling']
	}
];
