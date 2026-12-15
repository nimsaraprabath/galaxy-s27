import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageName, routes, stories } from '../../catalog';
import { ContentPage } from '../../components/pages';

type Props = {params: Promise<{slug: string}>};
const slugs = routes.filter(slug => slug !== 'home');
export const dynamicParams = false;

export function generateStaticParams() {
  return slugs.map(slug => ({slug}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  return {title: pageName(slug), description: stories[slug]?.[2] ?? `Explore ${pageName(slug)} in the independent Galaxy S27 launch concept.`};
}

export default async function Page({params}: Props) {
  const {slug} = await params;
  if (!slugs.includes(slug)) notFound();
  return <ContentPage slug={slug}/>;
}
