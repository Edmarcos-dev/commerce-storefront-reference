export const SITE_BASE_URL = (
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  'https://ironworksauto.example'
).replace(/\/+$/, '');

export const HOME_SEO = {
  title: 'Ironworks Auto Care LLC | Denver Auto Repair & Diagnostics',
  description:
    'ASE-certified auto repair in Denver, CO for SUVs, trucks, and AWD/4WD vehicles. Transparent estimates, same-day diagnostics, and a 24-month warranty.',
  ogImagePath: '/src/assets/images/hero_4runner_open_1798483471940.webp',
  path: '/',
} as const;

export function buildAbsoluteUrl(routePath: string): string {
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${SITE_BASE_URL}${normalized === '/' ? '/' : normalized}`;
}

export function resolveRoutePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}
