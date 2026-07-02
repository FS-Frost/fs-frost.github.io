import type { Component } from 'svelte';
import { Mail } from '@lucide/svelte';
import GithubIcon from '$lib/components/icons/GithubIcon.svelte';
import LinkedinIcon from '$lib/components/icons/LinkedinIcon.svelte';

export type SocialLink = {
	label: string;
	href: string;
	icon: Component<any>;
};

export type Profile = {
	name: string;
	alias: string;
	role: string;
	tagline: string;
	location: string;
	bio: string[];
	email: string;
	cvUrl: string;
	socials: SocialLink[];
};

export const profile: Profile = {
	name: 'Eduardo Hinojosa',
	alias: 'FS-Frost',
	role: 'Full Stack Developer',
	tagline: 'Building practical web tools, automation, and AI-powered apps.',
	location: 'Santiago, Chile',
	bio: [
		'Software Engineer with a full-stack focus and a strong interest in DevOps and AI. I enjoy turning ideas into fast, minimal, browser-based tools that solve real problems.',
		'I work across Go, TypeScript, C#/.NET and PHP, and I ship most of my side projects as static web apps built with Svelte. Outside work, I contribute to SyncRajo Fansub, mostly on subtitle automation.'
	],
	email: 'eduardo.hinojosa.segovia@gmail.com',
	cvUrl: '/cv.pdf',
	socials: [
		{ label: 'GitHub', href: 'https://github.com/FS-Frost', icon: GithubIcon },
		{
			label: 'LinkedIn',
			href: 'https://www.linkedin.com/in/eduardo-alberto-hinojosa-segovia-68343185',
			icon: LinkedinIcon
		},
		{ label: 'Email', href: 'mailto:eduardo.hinojosa.segovia@gmail.com', icon: Mail }
	]
};
