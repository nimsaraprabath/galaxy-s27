import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { heritage, routes, vision } from '../../catalog';
import { ContentPage } from '../../components/pages';
import { pageMetadata } from '../../metadata';

type Props = {params: Promise<{slug: string}>};
const slugs = routes.filter(slug => slug !== 'home');
export const dynamicParams = false;

export function generateStaticParams() {
  return slugs.map(slug => ({slug}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  if (slug === 'find-your-galaxy') {
    return pageMetadata(slug, 'Find a Galaxy concept based on your priorities and budget, then compare your shortlist.');
  }
  if (slug === 'one-ui' || slug === 'one-ui-lab') {
    return pageMetadata(slug, 'Try the live One UI Web OS simulator and explore the lock screen, apps and Quick Panel.');
  }
  if (slug === heritage.slug) {
    return pageMetadata(slug, 'Meet the independent Galaxy Heritage foldable concept and try its cover, inner Canvas and rear Glance displays.');
  }
  if (slug === vision.slug) {
    return pageMetadata(slug, 'Meet the independent Galaxy S27 Vision concept. Explore its Titanium Bronze design and try the two-stage Capture Key.');
  }
  return pageMetadata(slug);
}

export default async function Page({params}: Props) {
  const {slug} = await params;
  if (!slugs.includes(slug)) notFound();
  return <ContentPage slug={slug}/>;
}
