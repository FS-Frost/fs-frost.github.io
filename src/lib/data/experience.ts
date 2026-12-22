/**
 * Non-translatable experience structure. Translatable fields (role, period,
 * summary) live in `src/lib/i18n/{es,en}.ts` under `experience.items`, aligned
 * by array index with this list.
 */
export type ExperienceItem = {
	company: string;
	companyUrl?: string;
};

export const experience: ExperienceItem[] = [
	{ company: 'Aptus Chile', companyUrl: 'https://www.aptus.org/' },
	{
		company: 'Academia Nacional de Estudios Políticos y Estratégicos (ANEPE)',
		companyUrl: 'https://www.anepe.cl'
	}
];
