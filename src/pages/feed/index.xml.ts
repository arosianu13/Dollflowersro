// Feed RSS principal, la URL-ul WordPress /feed/
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticole, textScurt } from '../../lib/articole';

export async function GET(context: APIContext) {
  const articole = await getArticole();
  return rss({
    title: 'Dollflowers',
    description: 'Păpuși handmade, broșe și cadouri unicat, manufacturate în România.',
    site: context.site!,
    trailingSlash: true,
    items: articole.map((a) => ({
      title: a.title,
      link: a.path,
      pubDate: a.date,
      description: a.excerpt ?? textScurt(a.entry.body ?? '', 300),
      categories: a.categories,
    })),
  });
}
