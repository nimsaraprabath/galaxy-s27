import type { Metadata } from 'next';
import { models, pageName, path, stories, ultra } from './catalog';

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined;

export const siteTitle = 'Galaxy S27 Series — Independent Launch Concept';
export const siteDescription = 'Explore six fictional Galaxy concepts, compare hardware, experiment with One UI and design your own configuration.';

export function pageMetadata(slug: string, description?: string): Metadata {
  const model = models.find(item => item.slug === slug);
  const title = slug === 'home' ? siteTitle : pageName(slug);
  const summary = description ?? (model
    ? `Explore the ${model.name} concept in ${model.finish}, with ${model.display}, ${model.camera} and ${model.battery}.`
    : stories[slug]?.[2] ?? `Explore ${pageName(slug)} in the independent Galaxy S27 launch concept.`);
  const image = model?.image ?? ultra.image;
  const url = siteUrl ? new URL(path(slug), siteUrl) : undefined;
  const images = siteUrl ? [{url:new URL('/assets/' + image + '.webp',siteUrl),alt:title}] : undefined;
  return {
    title:slug === 'home' ? {absolute: title} : title,
    description:summary,
    alternates:url ? {canonical:url} : undefined,
    openGraph:{type:'website',siteName:siteTitle,title,description:summary,url,images},
    twitter:{card:images ? 'summary_large_image' : 'summary',title,description:summary,images},
  };
}
