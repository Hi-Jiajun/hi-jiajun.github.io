import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../config';
import { buildRssItems, getPublishedPosts } from '../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts('ai');
  return rss({
    title: `${SITE.title} - 自动整理`,
    description: `${SITE.description}（依据仓库提交记录自动整理并经校对的文章）`,
    site: context.site ?? SITE.url,
    items: buildRssItems(posts),
    customData: '<language>zh-cn</language>',
  });
}
