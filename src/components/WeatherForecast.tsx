import { useTranslations } from 'next-intl';

export default function WeatherForecast() {
  const t = useTranslations('officialForecasts');

  return (
    <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-2">{t('weatherTitle')}</h2>
        <div className="w-12 h-0.5 mb-3" style={{ background: 'var(--accent)' }} />
        <p className="text-sm mb-5 leading-relaxed">{t('weatherDescription')}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          <a className="underline underline-offset-4" href="https://worldweather.wmo.int/en/country.html?countryCode=132&amp;prefix=P" rel="noreferrer">{t('wmoLink')}</a>
          <a className="underline underline-offset-4" href="https://onamet.gov.do/m/" rel="noreferrer">{t('onametLink')}</a>
        </div>
      </div>
    </section>
  );
}
