import { visit } from 'unist-util-visit';

const WIKILINK = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;

/**
 * Turns [[slug]] and [[slug|label]] into links to /notes/slug,
 * keeping the double-bracket look (it's part of the design).
 */
export default function remarkWikilinks() {
  return (tree) => {
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || typeof index !== 'number') return;
      const value = node.value;
      if (!WIKILINK.test(value)) return;
      WIKILINK.lastIndex = 0;

      const children = [];
      let last = 0;
      for (const match of value.matchAll(WIKILINK)) {
        const [raw, slug, label] = match;
        const start = match.index;
        if (start > last) children.push({ type: 'text', value: value.slice(last, start) });
        children.push({
          type: 'link',
          url: `/notes/${slug}/`,
          data: { hProperties: { className: ['wikilink'] } },
          children: [{ type: 'text', value: label ? label : `[[${slug}]]` }],
        });
        last = start + raw.length;
      }
      if (last < value.length) children.push({ type: 'text', value: value.slice(last) });
      parent.children.splice(index, 1, ...children);
      return index + children.length;
    });
  };
}
