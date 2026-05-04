export type HeaderTranslations =
{
	heading: string
	description: string
	email: string

	sectionTitles: {
		about: string
		projects: string
		services: string
	}
}

export type AboutTranslations =
{
	title: string
	body: string
}

export type Service =
{
	title: string
	body: string
}

export type ServicesTranslations =
{
	title: string
	items: Service[]
}

export type ProjectLinks =
{
	[kind in "repo" | "site" | "file"]?: string
}

export type Project =
{
	title: string
	body: string
	images: string[]
	links: ProjectLinks
}

export type ProjectsTranslations =
{
	title: string
	items: Project[]
}

export type FooterTranslations =
{
	content: string
}

export type Lang = "en" | "es";

export type Translations =
{
	lang: Lang
	title: string

	header: HeaderTranslations
	footer: FooterTranslations
	main:
	{
		about: AboutTranslations
		services: ServicesTranslations
		projects: ProjectsTranslations
	}
}