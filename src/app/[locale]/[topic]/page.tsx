import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { SITE, OG_IMAGE_URL } from '@/config/site';
import { TOPIC_SLUGS, getTopic } from '@/lib/topics';
import TopicPage from '@/components/TopicPage';

type Props = {
  params: Promise<{ locale: string; topic: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    TOPIC_SLUGS.map((topic) => ({ locale, topic }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, topic: slug } = await params;
  const topic = getTopic(locale, slug);
  if (!topic) return {};

  const baseUrl = SITE.baseUrl;
  const selfUrl = `${baseUrl}/${locale}/${slug}`;
  const languages: Record<string, string> = { 'x-default': `${baseUrl}/es/${slug}` };
  for (const l of routing.locales) {
    languages[l === 'zh' ? 'zh-Hans' : l] = `${baseUrl}/${l}/${slug}`;
  }

  return {
    metadataBase: new URL(baseUrl),
    title: topic.title,
    description: topic.description,
    alternates: {
      canonical: selfUrl,
      languages,
    },
    openGraph: {
      title: topic.title,
      description: topic.description,
      url: selfUrl,
      siteName: SITE.fullName,
      type: 'article',
      images: [{ url: OG_IMAGE_URL, alt: `${SITE.fullName} in ${SITE.city}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: topic.title,
      description: topic.description,
      images: [OG_IMAGE_URL],
    },
  };
}

export default async function TopicRoute({ params }: Props) {
  const { locale, topic: slug } = await params;
  if (!routing.locales.includes(locale as any)) notFound();
  const topic = getTopic(locale, slug);
  if (!topic) notFound();
  setRequestLocale(locale);

  const selfUrl = `${SITE.baseUrl}/${locale}/${slug}`;
  const homeUrl = `${SITE.baseUrl}/${locale}`;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE.fullName, item: homeUrl },
      { '@type': 'ListItem', position: 2, name: topic.h1, item: selfUrl },
    ],
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: topic.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const webPageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${selfUrl}#webpage`,
    url: selfUrl,
    name: topic.title,
    description: topic.description,
    isPartOf: { '@id': `${homeUrl}#website` },
    about: { '@id': `${homeUrl}#attraction` },
    inLanguage: locale === 'zh' ? 'zh-Hans' : locale,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }} />
      <TopicPage topic={topic} locale={locale} />
    </>
  );
}
