/**
 * Shared message contract. `en.ts` and `es.ts` both implement `Messages`, so
 * the compiler flags any key that is missing from one language. This file holds
 * NO text — only the shape.
 */
export type Messages = {
	/** Accessibility strings: skip-link, landmark labels, font-size controls. */
	a11y: {
		skipToContent: string;
		mainNav: string;
		sectionIndex: string;
		fontControls: string;
		fontSmaller: string;
		fontReset: string;
		fontLarger: string;
	};
	/** Language toggle button (aria/title + short code shown on the button). */
	langToggle: { switchTo: string; label: string };
	/** Theme toggle button (aria/title). */
	theme: { toLight: string; toDark: string; toggle: string };
	/** Nav links. */
	nav: { about: string; projects: string; skills: string; experience: string };
	/** Hero call-to-action buttons. */
	hero: { viewProjects: string; downloadCv: string; viewCv: string };
	/** CV generation overlay: title, ready label, and animated step names. */
	cv: { generating: string; ready: string; close: string; steps: string[] };
	/** Profile prose + social labels (structure stays in data/profile.ts). */
	profile: {
		role: string;
		tagline: string;
		location: string;
		bio: string[];
		socials: { github: string; linkedin: string; email: string };
	};
	/** Projects section. `items` keyed by project id (data/projects.ts). */
	projects: {
		heading: string;
		subtitle: string;
		allRepos: string;
		/** Link to the mai-tools catalog, shown next to allRepos. */
		moreTools: string;
		source: string;
		liveDemo: string;
		sourceAria: (name: string) => string;
		liveAria: (name: string) => string;
		items: Record<string, { description: string }>;
	};
	/** Skills section — groups live fully here (all text). */
	skills: {
		heading: string;
		subtitle: string;
		groups: { title: string; items: string[] }[];
	};
	/** Experience section. `items` aligned by index with data/experience.ts. */
	experience: {
		heading: string;
		subtitle: string;
		cv: string;
		view: string;
		/** Label shown above an item's highlighted-projects list. */
		highlightsLabel: string;
		items: {
			role: string;
			period: string;
			summary: string;
			highlights?: { name: string; description: string }[];
		}[];
	};
	footer: { builtWith: string };
};
