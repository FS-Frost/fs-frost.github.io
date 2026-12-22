import type { Component } from 'svelte';
import { Mail } from '@lucide/svelte';
import GithubIcon from '$lib/components/icons/GithubIcon.svelte';
import LinkedinIcon from '$lib/components/icons/LinkedinIcon.svelte';

/** Keys map to translated labels in `i18n/*.ts` under `profile.socials`. */
export type SocialKey = 'github' | 'linkedin' | 'email';

export type SocialLink = {
	key: SocialKey;
	href: string;
	icon: Component<any>;
};

/**
 * Non-translatable profile structure. Translatable text (role, tagline, bio,
 * location, social labels) lives in `src/lib/i18n/{es,en}.ts`.
 */
export type Profile = {
	name: string;
	alias: string;
	email: string;
	cvUrl: string;
	socials: SocialLink[];
};

export const profile: Profile = {
	name: 'Eduardo Hinojosa',
	alias: 'FS-Frost',
	email: 'eduardo.hinojosa.segovia@gmail.com',
	cvUrl: '/cv.pdf',
	socials: [
		{ key: 'github', href: 'https://github.com/FS-Frost', icon: GithubIcon },
		{
			key: 'linkedin',
			href: 'https://www.linkedin.com/in/eduardo-alberto-hinojosa-segovia-68343185',
			icon: LinkedinIcon
		},
		{ key: 'email', href: 'mailto:eduardo.hinojosa.segovia@gmail.com', icon: Mail }
	]
};
