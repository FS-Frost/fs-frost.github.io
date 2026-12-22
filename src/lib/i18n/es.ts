import type { Messages } from './messages';

/**
 * Todo el texto en español. Edita este archivo para cambiar solo la copia en
 * español. Términos técnicos/de industria se dejan en inglés a propósito
 * (Frontend, Backend, Full Stack Developer, DevOps & Cloud, CV, AI, PWA, etc.).
 */
export const es: Messages = {
	a11y: {
		skipToContent: 'Saltar al contenido',
		mainNav: 'Navegación principal',
		sectionIndex: 'Índice de secciones',
		fontControls: 'Tamaño de fuente',
		fontSmaller: 'Reducir tamaño de fuente',
		fontReset: 'Restablecer tamaño de fuente',
		fontLarger: 'Aumentar tamaño de fuente'
	},
	langToggle: {
		switchTo: 'Switch to English',
		label: 'ES'
	},
	theme: {
		toLight: 'Cambiar a tema claro',
		toDark: 'Cambiar a tema oscuro',
		toggle: 'Cambiar tema'
	},
	nav: {
		about: 'Acerca de',
		projects: 'Proyectos',
		skills: 'Competencias',
		experience: 'Experiencia'
	},
	hero: {
		viewProjects: 'Ver proyectos',
		downloadCv: 'Descargar CV',
		viewCv: 'Ver CV'
	},
	cv: {
		generating: 'Generando CV',
		ready: 'CV listo',
		close: 'Cerrar',
		steps: ['Resumen', 'Experiencia', 'Habilidades', 'Educación', 'Idiomas']
	},
	profile: {
		role: 'Software Engineer (Full Stack)',
		tagline: 'Construyo herramientas web prácticas, automatización y apps impulsadas por AI.',
		location: 'Santiago, Chile',
		bio: [
			'Ingeniero de Software con enfoque full-stack y fuerte interés en DevOps y AI. Disfruto convertir ideas en soluciones a la medida y mantenibles que resuelven problemas reales.',
			'Trabajo con Go, TypeScript, C#/.NET y PHP, y publico la mayoría de mis proyectos personales como aplicaciones web estáticas hechas con Svelte.'
		],
		socials: {
			github: 'GitHub',
			linkedin: 'LinkedIn',
			email: 'Correo'
		}
	},
	projects: {
		heading: 'Proyectos',
		subtitle: 'Una selección de aplicaciones que he construido.',
		allRepos: 'Todos los repositorios',
		moreTools: 'Más herramientas',
		source: 'Código fuente',
		liveDemo: 'Demo en vivo',
		sourceAria: (name) => `Código fuente de ${name} en GitHub`,
		liveAria: (name) => `Demo en vivo de ${name}`,
		items: {
			'mai-docs': {
				description:
					'Suite ofimática que corre en el navegador: documentos, hojas de cálculo con ~400 funciones, presentaciones y visor de PDF. Abre y guarda .docx, .xlsx y .pptx, funciona sin conexión e incluye un asistente con Gemini.'
			},
			vision: {
				description:
					'Escáner 3D de habitaciones con la cámara del teléfono: construye una malla con color real en un Web Worker, que se puede recorrer en el navegador y exportar a .glb.'
			},
			sensei: {
				description:
					'Plataforma para aprender a leer japonés desde el español: repetición espaciada (FSRS), SQLite en WebAssembly guardado en el navegador, tutor con Gemini y sincronización entre PC y teléfono por ultrasonido.'
			},
			'mai-chat': {
				description:
					'Chat con modelos de lenguaje que corren completamente en tu equipo con WebGPU, sin servidor: proyectos con archivos de conocimiento, contexto de hasta 32k tokens y voz.'
			},
			pidief: {
				description:
					'Herramientas PDF que corren en el navegador: unir, separar, comprimir, convertir a Word y firmar. Los archivos nunca salen del dispositivo.'
			},
			'sql-playground': {
				description:
					'Editor SQL en el navegador para escribir y probar consultas contra SQLite, compilado a WebAssembly. No requiere backend.'
			},
			asu: {
				description:
					'Herramientas para automatizar subtítulos SubStation Alpha (ASS), con su librería en TypeScript publicada en JSR como @fs-frost/asu. Un proyecto que mantengo desde 2014, cuando empezó en C#.'
			},
			skills: {
				description:
					'Colección de skills para agentes de IA como Claude Code, instalable como marketplace de plugins.'
			}
		}
	},
	skills: {
		heading: 'Competencias',
		subtitle: 'Herramientas y tecnologías con las que trabajo.',
		groups: [
			{
				title: 'Lenguajes',
				items: ['Go', 'Java', 'TypeScript', 'C# / .NET', 'PHP', 'JavaScript', 'SQL']
			},
			{
				title: 'Frontend',
				items: ['Svelte / SvelteKit', 'Tailwind CSS', 'HTML & CSS', 'Vite']
			},
			{
				title: 'Backend',
				items: [
					'REST APIs',
					'Spring Boot',
					'Laravel',
					'ASP.NET',
					'Node.js',
					'Bases de datos relacionales (SQLite, MySQL, PostgreSQL)'
				]
			},
			{
				title: 'DevOps & Cloud',
				items: [
					'Docker',
					'CI/CD',
					'GitHub Actions',
					'GitLab CI/CD',
					'Kubernetes',
					'Google Cloud',
					'AWS',
					'Linux'
				]
			},
			{
				title: 'AI',
				items: [
					'Integración de LLM (Google Gemini)',
					'Agentes de AI',
					'Servidores MCP',
					'Herramientas de IA para programación (Claude Code)',
					'Prompt engineering',
					'Visión por computador (OpenCV)',
					'Reconocimiento de voz (Deepgram)'
				]
			},
			{
				title: 'Metodologías',
				items: ['Scrum / ágil', 'Cascada']
			}
		]
	},
	experience: {
		heading: 'Experiencia',
		subtitle: 'Dónde he trabajado.',
		cv: 'CV',
		view: 'Ver',
		highlightsLabel: 'Proyectos destacados',
		items: [
			{
				role: 'Ingeniero de Software',
				period: 'Agosto 2019 – Actualidad',
				summary:
					'Desarrollo aplicaciones web full-stack: soluciones académicas usadas por más de 2400 colegios, docentes y directivos, y herramientas para la mejora de procesos internos, con foco en código mantenible, automatización y despliegues confiables. Mantengo las plataformas web principales en PHP (Laravel, CakePHP), integradas con SAP y Salesforce. Uso Kubernetes para escalar sistemas y migrarlos entre proveedores de nube (AWS y Google Cloud Platform).',
				highlights: [
					{
						name: 'Prueba en Línea',
						description:
							'Desarrollé la plataforma de evaluaciones en línea para toda la red de colegios durante la pandemia de 2020, con un backend de datos de alto tráfico sobre Google Bigtable validado con pruebas de carga en k6.'
					},
					{
						name: 'Aptus Corrector',
						description:
							'Desarrollé el motor de reconocimiento de respuestas con OpenCV y lo porté a C++ compilado a WebAssembly para corregir evaluaciones en el dispositivo, en una app de Android e iOS.'
					},
					{
						name: 'Plataforma de Fluidez Lectora',
						description:
							'Lideré el desarrollo del backend en Go, frontend en Svelte y modelo matemático validado que calcula métricas de lectura (palabras por minuto, precisión) a partir de reconocimiento de voz con Deepgram.'
					},
					{
						name: 'Procesamiento de evaluaciones',
						description:
							'Lideré la migración del cálculo de resultados desde PHP a un servicio concurrente en Go que escala según la carga, reduciendo el tiempo de procesamiento de minutos a segundos.'
					},
					{
						name: 'Integración de resultados',
						description:
							'Desarrollé en Java con Spring Boot el microservicio de integración que comparte los resultados de las evaluaciones con plataformas educativas como Alexia y Lirmi, con despliegue automatizado mediante pipelines de CI/CD en GitLab.'
					},
					{
						name: 'Índice Aptus',
						description:
							'Diseñé e implementé el algoritmo que compara colegios ajustando por el Índice de Vulnerabilidad Escolar (IVE) y lo integré a la plataforma de resultados.'
					},
					{
						name: 'Plataforma de Planificaciones',
						description:
							'Desarrollé el pipeline que procesa e ingesta las planificaciones de clase en PDF para que los docentes accedan a ellas en forma digital y sigan el progreso de sus estudiantes, con extracción de contenido mediante Google Gemini y un agente interactivo de AI para docentes.'
					},
					{
						name: 'Videoteca',
						description:
							'Desarrollé el módulo de videos educativos del portal de materiales pedagógicos (listado, reproducción y gestión).'
					}
				]
			},
			{
				role: 'Ingeniero de Procesos',
				period: '2016 – 2018',
				summary:
					'Mejoré procesos internos mediante simulaciones y la automatización de tareas operativas.'
			}
		]
	},
	footer: {
		builtWith: 'Hecho con SvelteKit y Tailwind CSS.'
	}
};
