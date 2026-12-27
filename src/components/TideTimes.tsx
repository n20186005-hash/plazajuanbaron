import { useTranslations } from 'next-intl';

export default function TideTimes() {
  const t = useTranslations('officialForecasts');

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(165deg, #0d5a6e 0%, #0c4657 48%, #0a3245 100%)' }}
    >
      <div className="max-w-5xl mx-auto relative">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-2 text-white">{t('marineTitle')}</h2>
        <div className="w-12 h-0.5 mb-3" style={{ background: '#7fd4e2' }} />
        <p className="text-sm mb-5 leading-relaxed" style={{ color: 'rgba(255,255,255,0.85)' }}>
          {t('marineDescription')}
        </p>
        <a className="text-white underline underline-offset-4" href="https://forecast.weather.gov/product.php?site=NWS&amp;issuedby=NT3&amp;product=OFF&amp;format=CI&amp;version=1&amp;glossary=1" rel="noreferrer">
          {t('marineLink')}
        </a>
      </div>
    </section>
  );
}
