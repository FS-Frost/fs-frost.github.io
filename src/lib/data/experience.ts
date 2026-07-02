export type ExperienceItem = {
	role: string;
	company: string;
	companyUrl?: string;
	period: string;
	summary: string;
};

// NOTE: periods and summaries are placeholders — edit with your real dates/details.
export const experience: ExperienceItem[] = [
	{
		role: 'Software Engineer',
		company: 'Aptus Chile',
		period: 'Present',
		summary:
			'Full-stack development of internal and client-facing web applications, with a focus on maintainable code, automation, and reliable deployments.'
	},
	{
		role: 'Contributor',
		company: 'SyncRajo Fansub',
		companyUrl: 'https://www.syncrajo.net',
		period: 'Ongoing',
		summary:
			'Build and maintain subtitle-automation tooling and internal utilities for the fansub publishing pipeline.'
	}
];
