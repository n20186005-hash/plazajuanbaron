import { SITE } from '@/config/site';
import type { TopicContent } from '@/lib/topics';
import { getTopicList } from '@/lib/topics';

/**
 * Shared renderer for the long-tail topic guides (Spanish-first practical
 * content). Uses plain <a> tags with the locale prefix to avoid relying on
 * next-intl pathnames resolution for dynamic segments.
 */
export default function TopicPage({
  topic,
  locale,
}: {
  topic: TopicContent;
  locale: string;
}) {
  const others = getTopicList(locale).filter((t) => t.slug !== topic.slug);
  const homeUrl = `/${locale}`;
  const mapsUrl = SITE.mapsShareUrl;

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8 text-sm" style={{ color: 'var(--text-muted)' }}>
          <a href={homeUrl} className="hover:underline" style={{ color: 'var(--accent)' }}>
            Plaza Juan Barón
          </a>
          <span className="mx-2" aria-hidden="true">/</span>
          <span>{topic.h1}</span>
        </nav>

        <h1
          className="font-display text-3xl sm:text-4xl font-bold mb-4 leading-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          {topic.h1}
        </h1>
        <p className="text-base leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }}>
          {topic.intro}
        </p>

        {/* Sections */}
        <div className="space-y-10 mb-12">
          {topic.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2
                className="font-display text-xl sm:text-2xl font-semibold mb-3"
                style={{ color: 'var(--text-primary)' }}
              >
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-base leading-relaxed mb-3"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* FAQ */}
        <section id="faq" className="mb-12">
          <h2
            className="font-display text-xl sm:text-2xl font-semibold mb-5"
            style={{ color: 'var(--text-primary)' }}
          >
            FAQ
          </h2>
          <div className="space-y-4">
            {topic.faq.map((item, i) => (
              <details
                key={i}
                className="rounded-xl p-4"
                style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
              >
                <summary
                  className="font-medium cursor-pointer"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.q}
                </summary>
                <p className="text-sm leading-relaxed mt-3" style={{ color: 'var(--text-secondary)' }}>
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Related topics */}
        <section className="mb-12">
          <h2
            className="font-display text-xl sm:text-2xl font-semibold mb-5"
            style={{ color: 'var(--text-primary)' }}
          >
            {topic.slug === 'como-llegar'
              ? locale === 'es'
                ? 'Más guías prácticas'
                : locale === 'en'
                  ? 'More practical guides'
                  : '更多实用指南'
              : locale === 'es'
                ? 'Otras guías de la plaza'
                : locale === 'en'
                  ? 'Other guides to the plaza'
                  : '广场的其他指南'}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {others.map((other) => (
              <a
                key={other.slug}
                href={`/${locale}/${other.slug}`}
                className="block rounded-xl p-5 transition-shadow hover:shadow-md"
                style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
              >
                <p className="font-semibold mb-1" style={{ color: 'var(--accent)' }}>
                  {other.card.title}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {other.card.excerpt}
                </p>
              </a>
            ))}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl p-5 transition-shadow hover:shadow-md"
              style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
            >
              <p className="font-semibold mb-1" style={{ color: 'var(--accent)' }}>
                Google Maps
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {locale === 'es'
                  ? 'Ubicación, fotos y reseñas en la ficha oficial'
                  : locale === 'en'
                    ? 'Location, photos and reviews on the official listing'
                    : '在官方地图条目中查看位置、照片与评价'}
              </p>
            </a>
          </div>
        </section>

        {/* Back home */}
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          <a href={homeUrl} className="hover:underline" style={{ color: 'var(--accent)' }}>
            ← {locale === 'es' ? 'Volver a la guía principal' : locale === 'en' ? 'Back to the main guide' : '返回主指南'}
          </a>
        </p>
      </div>
    </div>
  );
}
