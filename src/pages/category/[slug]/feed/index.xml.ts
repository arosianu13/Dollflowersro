// Feed RSS per categorie, la URL-ul WordPress /category/<slug>/feed/
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { CATEGORII } from '../../../../data/categorii';
import { getArticole, textScurt } from '../../../../lib/articole';

export function getStaticPaths() {
  return CATEGORII.map((c) => ({ params: { slug: c.slug }, props: { cat: c } }));
}

export async function GET(context: APIContext) {
  const cat = context.props.cat as (typeof CATEGORII)[number];
  const articole = (await getArticole()).filter((a) => a.categories.includes(cat.slug));
  return rss({
    title: `${cat.label} – Dollflowers`,
    description: textScurt(cat.descriere) || `${cat.label} handmade de la Dollflowers.`,
    site: context.site!,
    trailingSlash: true,
    items: articole.map((a) => ({
      title: a.title,
      link: a.path,
      pubDate: a.date,
      description: a.excerpt ?? textScurt(a.entry.body ?? '', 300),
    })),
  });
}
