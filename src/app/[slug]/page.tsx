import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { heritage, pageName, routes, stories, vision } from '../../catalog';
import { ContentPage } from '../../components/pages';

type Props = {params: Promise<{slug: string}>};
const slugs = routes.filter(slug => slug !== 'home');
export const dynamicParams = false;

export function generateStaticParams() {
  return slugs.map(slug => ({slug}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  if (slug === 'find-your-galaxy') {
    return {title:pageName(slug), description:'Find a Galaxy concept based on your priorities and budget, then compare your shortlist.'};
  }
  if (slug === 'one-ui' || slug === 'one-ui-lab') {
    return {title:pageName(slug), description:'Try the live One UI Web OS simulator and explore the lock screen, apps and Quick Panel.'};
  }
  if (slug === heritage.slug) {
    return {title:heritage.name, description:'Meet the independent Samsung Galaxy Heritage foldable concept and try its cover, inner Canvas and rear Glance displays.'};
  }
  if (slug === vision.slug) {
    return {
      title:vision.name,
      description:'Meet the independent Samsung Galaxy S27 Vision concept. Explore its Titanium Bronze design and try the two-stage Capture Key.',
    };
  }
  return {title: pageName(slug), description: stories[slug]?.[2] ?? `Explore ${pageName(slug)} in the independent Galaxy S27 launch concept.`};
}

export default async function Page({params}: Props) {
  const {slug} = await params;
  if (!slugs.includes(slug)) notFound();
  return <ContentPage slug={slug}/>;
}
