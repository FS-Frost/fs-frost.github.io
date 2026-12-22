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
		font-size: 9.5pt;
		line-height: 1.2;
	}
	h1 {
		font-size: 17pt;
		margin: 0 0 2px;
		letter-spacing: -0.01em;
	}
	h2 {
		font-size: 11pt;
		margin: 8px 0 3px;
		padding-bottom: 2px;
		border-bottom: 1px solid #e2e2e2;
	}
	h3 {
		font-size: 10pt;
		margin: 6px 0 1px;
	}
	p { margin: 2px 0; }
	ul { margin: 2px 0; padding-left: 16px; }
	li { margin: 0.5px 0; }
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
			margin: { top: '7mm', bottom: '7mm', left: '10mm', right: '10mm' },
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
