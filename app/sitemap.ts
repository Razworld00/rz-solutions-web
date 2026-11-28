import type { MetadataRoute } from 'next';
const base = 'https://raznet-solutions.vercel.app';
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/services', '/razcode', '/hub', '/industries', '/assessments', '/features', '/contact'];
  return routes.map((route) => ({ url: `${base}${route}`, changeFrequency: route === '' ? 'weekly' : 'monthly', priority: route === '' ? 1 : 0.7 }));
}
