/**
 * Build-time backlink graph for the notes garden.
 * Scans raw note files for [[wikilinks]] once; nothing ships to the client.
 */
const rawNotes = import.meta.glob<string>('../content/notes/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const WIKILINK = /\[\[([a-z0-9-]+)(?:\|[^\]]+)?\]\]/g;

function slugOf(path: string): string {
  return path.split('/').pop()!.replace(/\.md$/, '');
}

/** slug -> set of slugs it links to */
export const outgoing = new Map<string, Set<string>>();
/** slug -> set of slugs that link to it */
export const incoming = new Map<string, Set<string>>();

for (const [path, raw] of Object.entries(rawNotes)) {
  const from = slugOf(path);
  const targets = new Set<string>();
  for (const m of raw.matchAll(WIKILINK)) targets.add(m[1]);
  outgoing.set(from, targets);
  for (const to of targets) {
    if (!incoming.has(to)) incoming.set(to, new Set());
    incoming.get(to)!.add(from);
  }
}

export function backlinksFor(slug: string): string[] {
  return [...(incoming.get(slug) ?? [])].sort();
}

export function backlinkCount(slug: string): number {
  return incoming.get(slug)?.size ?? 0;
}
