/**
 * Cross-links from the homepage to the four long-tail topic guides.
 * Plain <a> tags with the locale prefix (no next-intl pathnames needed
 * for these dynamic segments).
 */
export default function TopicLinks({ locale }: { locale: string }) {
  const items = [
    {
      slug: 'como-llegar',
      title: locale === 'es' ? '¿Cómo llegar?' : locale === 'en' ? 'How to get there' : '怎么去',
      excerpt:
        locale === 'es'
          ? 'Dirección exacta, Plus Code, taxi, transporte público y aparcamiento.'
          : locale === 'en'
            ? 'Exact address, Plus Code, taxi, public transport and parking.'
            : '精确地址、Plus Code、出租车、公共交通与停车建议。',
    },
    {
      slug: 'horarios-y-entrada',
      title: locale === 'es' ? 'Horarios y entrada' : locale === 'en' ? 'Hours & entry' : '开放时间与门票',
      excerpt:
        locale === 'es'
          ? 'Entrada gratuita, sin horario fijo: cuándo ir y qué esperar de los puestos.'
          : locale === 'en'
            ? 'Free entry, no fixed hours: when to go and what to expect from the stalls.'
            : '免费开放、无固定入场时间：什么时候去、摊位何时营业。',
    },
    {
      slug: 'que-hacer',
      title: locale === 'es' ? 'Qué hacer' : locale === 'en' ? 'What to do' : '玩什么',
      excerpt:
        locale === 'es'
          ? 'Atardeceres, comida callejera dominicana, feria y paseo junto al mar.'
          : locale === 'en'
            ? 'Sunsets, Dominican street food, the fair and a seafront stroll.'
            : '加勒比海日落、多米尼加街头美食、游乐设施与海滨漫步。',
    },
    {
      slug: 'lugares-cercanos',
      title: locale === 'es' ? 'Lugares cercanos' : locale === 'en' ? 'Nearby places' : '周边景点',
      excerpt:
        locale === 'es'
          ? 'Obelisco Hembra, Plaza Güibia, el Malecón y la Ciudad Colonial.'
          : locale === 'en'
            ? 'Obelisco Hembra, Plaza Güibia, the Malecón and the Colonial City.'
            : 'Obelisco Hembra、Plaza Güibia、Malecón 与殖民老城。',
    },
  ];

  const heading =
    locale === 'es'
      ? 'Guías prácticas de la Plaza Juan Barón'
      : locale === 'en'
        ? 'Practical guides to Plaza Juan Barón'
        : 'Plaza Juan Barón 实用指南';

  return (
    <section className="section-padding">
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {heading}
        </h2>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {items.map((item) => (
            <a
              key={item.slug}
              href={`/${locale}/${item.slug}`}
              className="block rounded-xl p-5 sm:p-6 transition-shadow hover:shadow-md"
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--card-shadow)',
              }}
            >
              <p className="font-display text-lg font-semibold mb-1.5" style={{ color: 'var(--accent)' }}>
                {item.title}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {item.excerpt}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
