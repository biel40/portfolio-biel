export type CategoryId =
	| "lenguajes"
	| "frontend"
	| "backend"
	| "database"
	| "cloud"
	| "gamedev"
	| "mobile"
	| "testing"
	| "gestion"
	| "ia";

export interface Category {
	id: CategoryId;
	label: string;
	emoji: string;
	description: string;
}

export interface Technology {
	id: string;
	name: string;
	category: CategoryId;
	icon: string;
	darkIcon?: string;
	description: string;
	link: string;
	favorite?: boolean;
	usedIn?: string[];
}

export const categories: Category[] = [
	{
		id: "lenguajes",
		label: "Lenguajes",
		emoji: "💬",
		description: "Los lenguajes de programación y marcado que uso en el día a día.",
	},
	{
		id: "frontend",
		label: "Frontend",
		emoji: "🎨",
		description: "Frameworks y librerías para construir interfaces modernas, rápidas y accesibles.",
	},
	{
		id: "backend",
		label: "Backend",
		emoji: "⚙️",
		description: "APIs, servicios y comunicación en tiempo real del lado del servidor.",
	},
	{
		id: "database",
		label: "Bases de datos",
		emoji: "🗄️",
		description: "Motores relacionales, NoSQL y Backend as a Service.",
	},
	{
		id: "cloud",
		label: "Cloud y DevOps",
		emoji: "☁️",
		description: "Despliegue, contenedores, CI/CD y control de versiones.",
	},
	{
		id: "gamedev",
		label: "3D y videojuegos",
		emoji: "🎮",
		description: "Gráficos 3D y audio en el navegador, aplicados en mi videojuego Zeroed.",
	},
	{
		id: "mobile",
		label: "Mobile",
		emoji: "📱",
		description: "Llevar aplicaciones web al móvil como PWA o app nativa.",
	},
	{
		id: "testing",
		label: "Testing y build",
		emoji: "🧪",
		description: "Herramientas para probar, empaquetar y construir proyectos.",
	},
	{
		id: "gestion",
		label: "Gestión",
		emoji: "📋",
		description: "Herramientas de gestión de proyectos y colaboración en equipo.",
	},
	{
		id: "ia",
		label: "Inteligencia Artificial",
		emoji: "🤖",
		description: "Asistentes de IA que forman parte de mi flujo de trabajo diario.",
	},
];

export const technologies: Technology[] = [
	{
		id: "typescript",
		name: "TypeScript",
		category: "lenguajes",
		icon: "typescript",
		description:
			"Superconjunto de JavaScript con tipado estático. Es mi lenguaje favorito: lo uso tanto en frontend con Angular como en proyectos personales, como Zeroed, escrito íntegramente en TypeScript estricto.",
		link: "https://www.typescriptlang.org/",
		favorite: true,
		usedIn: ["Waka Solutions", "Zeroed", "Gaming Library", "Este portfolio"],
	},
	{
		id: "javascript",
		name: "JavaScript",
		category: "lenguajes",
		icon: "javascript",
		description:
			"El lenguaje de la web. La base sobre la que he construido gran parte de mi carrera, tanto en el navegador como en el servidor con Node.js.",
		link: "https://developer.mozilla.org/es/docs/Web/JavaScript",
		usedIn: ["Viajes El Corte Inglés", "Ok Mobility", "Hotelinking"],
	},
	{
		id: "csharp",
		name: "C#",
		category: "lenguajes",
		icon: "csharp",
		description:
			"Lenguaje orientado a objetos de Microsoft. Es el lenguaje con el que desarrollo el backend de la mayoría de mis proyectos profesionales sobre .NET.",
		link: "https://learn.microsoft.com/es-es/dotnet/csharp/",
		usedIn: ["Viajes El Corte Inglés", "Waka Solutions"],
	},
	{
		id: "java",
		name: "Java",
		category: "lenguajes",
		icon: "java",
		description:
			"Lenguaje de propósito general, robusto y orientado a objetos. He trabajado principalmente con Java 8 y Java 11 en entornos empresariales.",
		link: "https://www.java.com/",
		usedIn: ["Plexus Tech"],
	},
	{
		id: "php",
		name: "PHP",
		category: "lenguajes",
		icon: "php",
		description:
			"Lenguaje de servidor muy extendido en la web. Lo utilicé para el desarrollo de nuevas funcionalidades de una plataforma SaaS del sector hotelero.",
		link: "https://www.php.net/",
		usedIn: ["Hotelinking"],
	},
	{
		id: "html5",
		name: "HTML5",
		category: "lenguajes",
		icon: "html5",
		description:
			"Lenguaje de marcado para estructurar la web. Pongo especial atención en el HTML semántico y la accesibilidad.",
		link: "https://developer.mozilla.org/es/docs/Web/HTML",
	},
	{
		id: "css3",
		name: "CSS",
		category: "lenguajes",
		icon: "css3",
		description:
			"Lenguaje de estilos de la web. Diseño responsive con Flexbox, Grid, variables CSS y animaciones.",
		link: "https://developer.mozilla.org/es/docs/Web/CSS",
	},
	{
		id: "angular",
		name: "Angular",
		category: "frontend",
		icon: "angular",
		description:
			"Mi framework preferido para frontends complejos y escalables. Trabajo con sus últimas versiones, aprovechando Signals y el modo zoneless.",
		link: "https://angular.dev/",
		favorite: true,
		usedIn: ["Viajes El Corte Inglés", "Waka Solutions", "Gaming Library", "Rol: The Secrets Unfold"],
	},
	{
		id: "astro",
		name: "Astro",
		category: "frontend",
		icon: "astro",
		darkIcon: "astro-dark",
		description:
			"Framework para crear sitios web de alto rendimiento enviando el mínimo JavaScript posible. Mi opción favorita para webs más sencillas, ¡como esta misma!",
		link: "https://astro.build/",
		favorite: true,
		usedIn: ["Este portfolio"],
	},
	{
		id: "react",
		name: "React",
		category: "frontend",
		icon: "react",
		description:
			"Librería de JavaScript para construir interfaces basadas en componentes. La utilicé en el CRM y en la plataforma de gestión de flotas de vehículos.",
		link: "https://react.dev/",
		usedIn: ["Ok Mobility"],
	},
	{
		id: "vue",
		name: "Vue.js",
		category: "frontend",
		icon: "vue",
		description:
			"Framework progresivo para construir interfaces de usuario, sencillo de adoptar y muy productivo.",
		link: "https://vuejs.org/",
		usedIn: ["Hotelinking"],
	},
	{
		id: "sass",
		name: "Sass",
		category: "frontend",
		icon: "sass",
		description:
			"Preprocesador de CSS que permite escribir estilos más mantenibles con variables, mixins y una arquitectura modular.",
		link: "https://sass-lang.com/",
		usedIn: ["Gaming Library"],
	},
	{
		id: "bootstrap",
		name: "Bootstrap",
		category: "frontend",
		icon: "bootstrap",
		description:
			"Framework de CSS con un sistema de rejilla y componentes listos para usar, ideal para maquetar rápidamente interfaces responsive.",
		link: "https://getbootstrap.com/",
		usedIn: ["Hotelinking"],
	},
	{
		id: "dotnet",
		name: ".NET",
		category: "backend",
		icon: "dotnet",
		description:
			"Plataforma de desarrollo multiplataforma de Microsoft. Es mi framework de backend favorito y en el que tengo más experiencia, construyendo APIs REST con .NET 8.",
		link: "https://dotnet.microsoft.com/",
		favorite: true,
		usedIn: ["Viajes El Corte Inglés", "Waka Solutions"],
	},
	{
		id: "nodejs",
		name: "Node.js",
		category: "backend",
		icon: "nodejs",
		description:
			"Entorno de ejecución de JavaScript en el servidor. Lo uso para APIs, scripts de tooling y el servidor de salas multijugador de Zeroed.",
		link: "https://nodejs.org/",
		usedIn: ["Viajes El Corte Inglés", "Ok Mobility", "Zeroed"],
	},
	{
		id: "express",
		name: "Express",
		category: "backend",
		icon: "express",
		darkIcon: "express-dark",
		description:
			"Framework minimalista de Node.js para construir aplicaciones web y APIs REST de manera sencilla.",
		link: "https://expressjs.com/",
	},
	{
		id: "nestjs",
		name: "NestJS",
		category: "backend",
		icon: "nestjs",
		description:
			"Framework de Node.js con una arquitectura modular inspirada en Angular para construir APIs profesionales y escalables.",
		link: "https://nestjs.com/",
	},
	{
		id: "spring",
		name: "Spring Boot",
		category: "backend",
		icon: "spring",
		description:
			"Framework de Java para crear aplicaciones y microservicios listos para producción con mínima configuración.",
		link: "https://spring.io/projects/spring-boot",
		usedIn: ["Plexus Tech"],
	},
	{
		id: "laravel",
		name: "Laravel",
		category: "backend",
		icon: "laravel",
		description:
			"Framework de PHP con una sintaxis expresiva, ORM Eloquent y un ecosistema muy completo para aplicaciones web.",
		link: "https://laravel.com/",
		usedIn: ["Hotelinking"],
	},
	{
		id: "kafka",
		name: "Apache Kafka",
		category: "backend",
		icon: "kafka",
		darkIcon: "kafka-dark",
		description:
			"Plataforma distribuida de streaming de eventos para comunicar servicios de forma asíncrona y a gran escala.",
		link: "https://kafka.apache.org/",
		usedIn: ["Viajes El Corte Inglés"],
	},
	{
		id: "websockets",
		name: "WebSockets",
		category: "backend",
		icon: "websockets",
		description:
			"Comunicación bidireccional en tiempo real. La utilizo en el modo cooperativo de Zeroed, con un protocolo validado, interpolación y salas privadas.",
		link: "https://developer.mozilla.org/es/docs/Web/API/WebSockets_API",
		usedIn: ["Zeroed"],
	},
	{
		id: "sqlserver",
		name: "SQL Server",
		category: "database",
		icon: "sqlserver",
		description:
			"Sistema de gestión de bases de datos relacional de Microsoft, mi compañero habitual en los proyectos con .NET.",
		link: "https://www.microsoft.com/es-es/sql-server",
		favorite: true,
		usedIn: ["Viajes El Corte Inglés", "Waka Solutions"],
	},
	{
		id: "postgresql",
		name: "PostgreSQL",
		category: "database",
		icon: "postgresql",
		description:
			"Base de datos relacional open source avanzada, robusta y extensible.",
		link: "https://www.postgresql.org/",
		favorite: true,
		usedIn: ["Gaming Library"],
	},
	{
		id: "mysql",
		name: "MySQL",
		category: "database",
		icon: "mysql",
		description:
			"Uno de los sistemas de gestión de bases de datos relacionales más populares del mundo.",
		link: "https://www.mysql.com/",
		usedIn: ["Hotelinking"],
	},
	{
		id: "mongodb",
		name: "MongoDB",
		category: "database",
		icon: "mongodb",
		description:
			"Base de datos NoSQL orientada a documentos, flexible y pensada para escalar horizontalmente.",
		link: "https://www.mongodb.com/",
		usedIn: ["Ok Mobility"],
	},
	{
		id: "oracle",
		name: "Oracle Database",
		category: "database",
		icon: "oracle",
		description:
			"Sistema de base de datos relacional empresarial, muy presente en grandes organizaciones.",
		link: "https://www.oracle.com/database/",
		usedIn: ["Plexus Tech"],
	},
	{
		id: "supabase",
		name: "Supabase",
		category: "database",
		icon: "supabase",
		description:
			"Alternativa open source a Firebase sobre PostgreSQL. La uso como backend completo: base de datos, autenticación, storage y Edge Functions.",
		link: "https://supabase.com/",
		usedIn: ["Gaming Library"],
	},
	{
		id: "azure",
		name: "Microsoft Azure",
		category: "cloud",
		icon: "azure",
		description:
			"Plataforma de computación en la nube de Microsoft para crear, desplegar y administrar aplicaciones y servicios.",
		link: "https://azure.microsoft.com/",
	},
	{
		id: "docker",
		name: "Docker",
		category: "cloud",
		icon: "docker",
		description:
			"Plataforma de contenedores para empaquetar y desplegar aplicaciones de forma consistente en cualquier entorno.",
		link: "https://www.docker.com/",
		usedIn: ["Viajes El Corte Inglés", "Ok Mobility"],
	},
	{
		id: "kubernetes",
		name: "Kubernetes",
		category: "cloud",
		icon: "kubernetes",
		description:
			"Sistema open source para automatizar el despliegue, escalado y gestión de aplicaciones en contenedores.",
		link: "https://kubernetes.io/",
	},
	{
		id: "jenkins",
		name: "Jenkins",
		category: "cloud",
		icon: "jenkins",
		description:
			"Servidor de automatización open source para construir pipelines de integración y despliegue continuo.",
		link: "https://www.jenkins.io/",
	},
	{
		id: "cloudflareworkers",
		name: "Cloudflare Workers",
		category: "cloud",
		icon: "cloudflareworkers",
		description:
			"Plataforma serverless en el edge. En Zeroed despliego las salas del modo cooperativo con Workers y Durable Objects mediante Wrangler.",
		link: "https://workers.cloudflare.com/",
		usedIn: ["Zeroed"],
	},
	{
		id: "vercel",
		name: "Vercel",
		category: "cloud",
		icon: "vercel",
		darkIcon: "vercel-dark",
		description:
			"Plataforma de despliegue para aplicaciones frontend con previsualizaciones automáticas por rama y analíticas de rendimiento.",
		link: "https://vercel.com/",
		usedIn: ["Este portfolio", "Rol: The Secrets Unfold"],
	},
	{
		id: "git",
		name: "Git",
		category: "cloud",
		icon: "git",
		description:
			"Sistema de control de versiones distribuido. Trabajo con Git desde mis estudios en 2016.",
		link: "https://git-scm.com/",
	},
	{
		id: "github",
		name: "GitHub",
		category: "cloud",
		icon: "github",
		darkIcon: "github-dark",
		description:
			"Plataforma donde alojo mis proyectos personales y colaboro mediante pull requests y revisiones de código.",
		link: "https://github.com/biel40",
	},
	{
		id: "threejs",
		name: "Three.js",
		category: "gamedev",
		icon: "threejs",
		darkIcon: "threejs-dark",
		description:
			"Librería 3D sobre WebGL. Con ella he construido Zeroed desde cero: renderizado, mapas, armas en primera persona, enemigos animados y efectos, sin motor de juego.",
		link: "https://threejs.org/",
		usedIn: ["Zeroed"],
	},
	{
		id: "webaudio",
		name: "Web Audio API",
		category: "gamedev",
		icon: "webaudio",
		description:
			"API nativa del navegador para procesar y reproducir audio con baja latencia. Gestiona los disparos, enemigos y ambientación de Zeroed.",
		link: "https://developer.mozilla.org/es/docs/Web/API/Web_Audio_API",
		usedIn: ["Zeroed"],
	},
	{
		id: "capacitor",
		name: "Capacitor",
		category: "mobile",
		icon: "capacitor",
		description:
			"Runtime nativo multiplataforma para convertir aplicaciones web en apps de iOS y Android con acceso a APIs nativas.",
		link: "https://capacitorjs.com/",
		usedIn: ["Zeroed"],
	},
	{
		id: "android",
		name: "Android",
		category: "mobile",
		icon: "android",
		description:
			"Generación y depuración de builds Android con Gradle a partir de una aplicación web empaquetada con Capacitor.",
		link: "https://developer.android.com/",
		usedIn: ["Zeroed"],
	},
	{
		id: "pwa",
		name: "PWA",
		category: "mobile",
		icon: "pwa",
		description:
			"Progressive Web Apps instalables, con Service Worker, funcionamiento offline y gestión de actualizaciones.",
		link: "https://web.dev/explore/progressive-web-apps",
		usedIn: ["Zeroed"],
	},
	{
		id: "vite",
		name: "Vite",
		category: "testing",
		icon: "vite",
		description:
			"Herramienta de build y servidor de desarrollo ultrarrápido para proyectos web modernos.",
		link: "https://vite.dev/",
		usedIn: ["Zeroed"],
	},
	{
		id: "vitest",
		name: "Vitest",
		category: "testing",
		icon: "vitest",
		description:
			"Framework de testing nativo de Vite. Cubre la lógica determinista de Zeroed: armas, economía, rondas y protocolo de red.",
		link: "https://vitest.dev/",
		usedIn: ["Zeroed"],
	},
	{
		id: "jest",
		name: "Jest",
		category: "testing",
		icon: "jest",
		description:
			"Framework de pruebas de JavaScript centrado en la simplicidad, para tests unitarios y de integración.",
		link: "https://jestjs.io/",
	},
	{
		id: "maven",
		name: "Maven",
		category: "testing",
		icon: "maven",
		description:
			"Herramienta de gestión de dependencias y construcción de proyectos Java.",
		link: "https://maven.apache.org/",
		usedIn: ["Plexus Tech"],
	},
	{
		id: "jira",
		name: "Jira",
		category: "gestion",
		icon: "jira",
		description:
			"Herramienta de Atlassian para la gestión de proyectos ágiles y el seguimiento de incidencias.",
		link: "https://www.atlassian.com/software/jira",
	},
	{
		id: "confluence",
		name: "Confluence",
		category: "gestion",
		icon: "confluence",
		description:
			"Plataforma de Atlassian para la documentación y colaboración de equipos.",
		link: "https://www.atlassian.com/software/confluence",
	},
	{
		id: "bitbucket",
		name: "Bitbucket",
		category: "gestion",
		icon: "bitbucket",
		description:
			"Plataforma de repositorios Git de Atlassian, integrada con Jira y con pipelines de integración continua.",
		link: "https://bitbucket.org/",
	},
	{
		id: "copilot",
		name: "GitHub Copilot",
		category: "ia",
		icon: "githubcopilot",
		darkIcon: "githubcopilot-dark",
		description:
			"Mi asistente de programación con IA del día a día. Lo uso para acelerar el desarrollo, generar código, escribir tests y documentación.",
		link: "https://github.com/features/copilot",
		favorite: true,
	},
	{
		id: "claude",
		name: "Claude Code",
		category: "ia",
		icon: "claude",
		description:
			"Mi herramienta favorita para desarrollo asistido por IA. La utilizo para análisis de código complejo, refactorizaciones avanzadas, revisiones técnicas y tareas que requieren razonamiento profundo.",
		link: "https://claude.ai/",
		favorite: true,
	},
	{
		id: "codex",
		name: "Codex",
		category: "ia",
		icon: "codex",
		description:
			"Agente de programación de OpenAI que utilizo para delegar tareas de desarrollo, revisar repositorios y acelerar entregas complejas.",
		link: "https://openai.com/codex/",
		favorite: true,
	},
	{
		id: "t3code",
		name: "T3 Code",
		category: "ia",
		icon: "t3code",
		description:
			"Interfaz y orquestador de agentes de programación con IA para gestionar múltiples hilos, revisiones y flujos de desarrollo en paralelo.",
		link: "https://t3.codes/",
		favorite: true,
	},
	{
		id: "antigravity",
		name: "Antigravity",
		category: "ia",
		icon: "antigravity",
		description:
			"Entorno y agente de desarrollo asistido por IA de Google para planificar, editar, verificar y ejecutar tareas complejas de ingeniería de software.",
		link: "https://antigravity.google/",
		favorite: true,
	},
	{
		id: "chatgpt",
		name: "ChatGPT",
		category: "ia",
		icon: "openai",
		darkIcon: "openai-dark",
		description:
			"Modelo de lenguaje de OpenAI que utilizo para resolver problemas, generar ideas, revisar código y obtener explicaciones sobre conceptos técnicos.",
		link: "https://chatgpt.com/",
	},
];
