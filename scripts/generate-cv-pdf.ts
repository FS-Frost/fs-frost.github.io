import { mdToPdf } from 'md-to-pdf';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'cv.md');
const dest = resolve(root, 'static/cv.pdf');

const css = `
	* { box-sizing: border-box; }
	body {
		font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
		color: #1a1a1a;
		font-size: 11pt;
		line-height: 1.5;
	}
	h1 {
		font-size: 22pt;
		margin: 0 0 4px;
		letter-spacing: -0.01em;
	}
	h2 {
		font-size: 13pt;
		margin: 22px 0 8px;
		padding-bottom: 4px;
		border-bottom: 1px solid #e2e2e2;
	}
	h3 {
		font-size: 11.5pt;
		margin: 14px 0 2px;
	}
	p { margin: 6px 0; }
	ul { margin: 6px 0; padding-left: 20px; }
	li { margin: 3px 0; }
	a { color: #2563eb; text-decoration: none; }
	hr { display: none; }
	em { color: #555; }
	strong { color: #000; }
`;

const pdf = await mdToPdf(
	{ path: source },
	{
		css,
		pdf_options: {
			format: 'A4',
			margin: { top: '18mm', bottom: '18mm', left: '18mm', right: '18mm' },
			printBackground: true
		},
		launch_options: { args: ['--no-sandbox'] },
		dest
	}
);

if (!pdf) {
	console.error('Failed to generate CV PDF');
	process.exit(1);
}

console.log(`CV PDF generated at ${dest}`);
