import { locales, localeMeta, pathForLocale } from '#lib/i18n/config.ts';
import { siteUrl } from '#lib/seo.ts';

export const prerender = true;

export function GET() {
	const urls = locales.map((locale) => {
		const alternates = locales
			.map(
				(alternate) =>
					`\t\t<xhtml:link rel="alternate" hreflang="${localeMeta[alternate].hreflang}" href="${siteUrl}${pathForLocale(alternate)}" />`
			)
			.concat(`\t\t<xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/"`)
			.join('\n');

		return `\t<url>\n\t\t<loc>${siteUrl}${pathForLocale(locale)}</loc>\n${alternates}\n\t</url>`;
	});

	const body = `<?xml version="1.0" encoding="UTF-8" ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml'
		}
	});
}
