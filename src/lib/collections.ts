import { getCollection, type CollectionEntry } from 'astro:content';

export async function publishedPosts() {
  return (await getCollection('writing', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function tendedNotes() {
  return (await getCollection('notes'))
    .sort((a, b) => b.data.tended.valueOf() - a.data.tended.valueOf());
}

export function tagsFor(posts: CollectionEntry<'writing'>[]) {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of new Set(post.data.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]);
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function readingTime(body = '') {
  return Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 220)) + ' min read';
}
