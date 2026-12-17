import rss from '@astrojs/rss';
import { publishedPosts } from '../lib/collections';

export async function GET(context) {
  const posts = await publishedPosts();
  return rss({
    title: 'anshul — writing',
    description: 'posts about systems, the web, and whatever else needed writing down.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/writing/${post.id}/`,
    })),
  });
}
