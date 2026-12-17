export const pages = [
  { title: 'Home', href: '/', primary: true },
  { title: 'About', href: '/about/', primary: true },
  { title: 'Projects', href: '/projects/', primary: true },
  { title: 'Writing', href: '/writing/', primary: true },
  { title: 'Resume', href: '/resume.pdf' },
  { title: 'Engineering notes', href: '/notes/' },
  { title: 'Colophon', href: '/colophon/' },
];

export const primaryPages = pages.filter(page => page.primary);

export function routeMatch(path: string, href: string) {
  if (path === href) return 'page';
  if (href !== '/' && path.startsWith(href)) return 'location';
}
