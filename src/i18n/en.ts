import type { Translations } from "./translation";

export default {
	lang: "en",
	title: "Omar F. Kuri",

	header: 
	{
		heading: "Omar F. Kuri",
		description: "Full Stack Developer",
		email: "Email",

		sectionTitles: {
			about: "About",
			projects: "Projects",
			services: "Services",
		}
	},

	footer: 
	{
		content: "Omar F. Kuri | 2026"
	},

	main: 
	{
		about: 
		{
			title: "About",
			body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
				+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
				+ "itaque beatae ullam, nemo aperiam, molestias obcaecati! "
				+ "Odio nulla magnam maxime? Fuga optio, deserunt suscipit"
				+ "tempore ipsa voluptas corrupti voluptatem ducimus nam quo illo."
		},
		
		services: 
		{
			title: "Services",
			items: [
				{
					title: "UX/UI Design",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!"
				},
				{
					title: "Web Implementation",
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
					title: "API Design",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!"
				},
				{
					title: "Web Applications",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!"
				},
				{
					title: "Hosting",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!"
				},
			]
		},
		
		projects: 
		{
			title: "Projects",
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
					title: "Voxel Project",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!",
					images: [],
					links: {
						repo: "https://github.com/omarfkuri/planet-matter"
					}
				},
				{
					title: "Landing pages",
					body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. "
						+ "Ut, quaerat rerum, nesciunt totam maxime sint assumenda "
						+ "itaque beatae ullam, nemo aperiam, molestias obcaecati!",
					images: [],
					links: {
						repo: "https://github.com/omarfkuri"
					}
				},
				{
					title: "NPM Libraries",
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