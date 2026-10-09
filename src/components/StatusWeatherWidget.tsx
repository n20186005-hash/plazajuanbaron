'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';

export type WeatherPill = {
  emoji: string;
  tempC: number;
  sunset: string | null;
};

/**
 * Shows the local clock in Santo Domingo next to the live weather.
 * The previous "Open now / Closed" toggle was removed (SEO audit P0): the
 * plaza is a free public space without a fixed admission schedule, so a
 * binary open/closed claim based on a hardcoded 16:00–00:00 window was
 * misleading.
 */
export default function StatusWeatherWidget({
  weather,
}: {
  weather: WeatherPill | null;
}) {
  const t = useTranslations('hero');
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-US', {
          timeZone: 'America/Santo_Domingo',
          hour: 'numeric',
          minute: 'numeric',
          hour12: false,
        })
      );
    };
    tick();
    const interval = setInterval(tick, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-4 mt-4">
      {/* Local time */}
      <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span className="text-white text-sm font-medium">{t('localTime')}</span>
        {timeStr && <span className="text-white/60 text-xs tabular-nums">{timeStr}</span>}
      </div>

      {/* Live current weather (rendered server-side from the weather feed) */}
      {weather && (
        <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2">
          <span className="text-lg leading-none">{weather.emoji}</span>
          <span className="text-white text-sm font-medium tabular-nums">
            {Math.round(weather.tempC)}°C
          </span>
          {weather.sunset && (
            <span className="text-white/80 text-sm">
              • {t('sunset')} {weather.sunset}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
