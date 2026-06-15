// Prepend the Astro base URL to a public-folder path.
// Required so links work both at /repo-name/ on GitHub Pages and at / with a custom domain.
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
