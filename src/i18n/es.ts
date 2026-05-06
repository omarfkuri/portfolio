import type { Translations } from "./translation";

export default {
	lang: "es",
	title: "Ómar F. Kuri",

	header:
	{
		heading: "Ómar F. Kuri",
		description: "Desarrollador Full Stack",
		email: "Correo",

		sectionTitles: {
			about: "Acerca de",
			projects: "Proyectos",
			services: "Servicios",
		}
	},

	footer: 
	{
		content: "Ómar F. Kuri | 2026"
	},

	main: 
	{
		about: 
		{
			title: "Acerca de",
			body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
				+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
				+ "itaque beatae ullam, nemo aperiam, molestias obcaecati! "
				+ "Odio nulla magnam maxime? Fuga optio, deserunt suscipit"
				+ "tempore ipsa voluptas corrupti voluptatem ducimus nam quo illo."
		},
		
		services: 
		{
			title: "Servicios",
			items: [
				{
					title: "Diseño UX/UI",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!"
				},
				{
					title: "Implementación Web",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!"
				},
				{
					title: "SEO",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!"
				},
				{
					title: "Diseño de API",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!"
				},
				{
					title: "Aplicaciones Web",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!"
				},
				{
					title: "Despliegue",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!"
				},
			]
		},
		
		projects: 
		{
			title: "Proyectos",
			items: [
				{
					title: "Butterfly social",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!",
					images: [],
					links: {
						repo: "https://github.com/omarfkuri/butterfly"
					}
				},
				{
					title: "Proyecto de Voxeles",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!",
					images: [],
					links: {
						repo: "https://github.com/omarfkuri/planet-matter"
					}
				},
				{
					title: "Páginas de aterrizaje",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!",
					images: [],
					links: {
						repo: "https://github.com/omarfkuri"
					}
				},
				{
					title: "Bibliotecas de NPM",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!",
					images: [],
					links: {
						repo: "https://github.com/omarfkuri"
					}
				},
			]
		},
	},

} satisfies Translations