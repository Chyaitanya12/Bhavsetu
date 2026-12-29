import { CalendarDays, CalendarRange, CirclePercent, Clock, Leaf, Scale } from 'lucide-react'
import { useI18n } from '../i18n/useI18n'
import type { PricingKpis } from '../lib/pricing'

export function KpiSummary({ kpis }: { kpis: PricingKpis }) {
  const { locale, t } = useI18n()
  const { averageMarkupPct, latestObservedDate } = kpis
  const average = averageMarkupPct === null ? t('common.unavailable') :
    (averageMarkupPct / 100).toLocaleString(locale, { style: 'percent', maximumFractionDigits: 2 })
  const latest = latestObservedDate ? (
    <time dateTime={latestObservedDate}>
      {new Date(latestObservedDate).toLocaleDateString(locale + '-IN', {
        timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric',
      })}
    </time>
  ) : t('common.unavailable')

  const metrics = [
    { label: t('rates.tracked'), value: kpis.totalCommodities, icon: Leaf, color: 'text-emerald-700' },
    { label: t('rates.pairs'), value: kpis.comparableCount, icon: Scale, color: 'text-blue-700' },
    { label: t('rates.averageMarkup'), value: average, icon: CirclePercent, color: 'text-violet-700' },
    { label: t('badges.stale'), value: kpis.staleCount, icon: Clock, color: 'text-amber-700' },
    { label: t('badges.dateMismatch'), value: kpis.dateMismatchCount, icon: CalendarRange, color: 'text-orange-700' },
    { label: t('rates.latest'), value: latest, icon: CalendarDays, color: 'text-emerald-700' },
  ]

  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 shadow-sm sm:grid-cols-3 lg:grid-cols-6">
      {metrics.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="flex flex-col justify-between bg-white px-3 py-2.5 sm:gap-1 sm:p-5 lg:px-4 xl:px-5">
          <dt className="flex items-start gap-2 text-[13px] leading-5 font-medium text-stone-600 sm:text-sm">
            <Icon aria-hidden className={`mt-px hidden size-[18px] shrink-0 min-[400px]:block ${color}`} />
            {label}
          </dt>
          <dd className="text-xl font-semibold tracking-tight text-stone-900 tabular-nums sm:text-2xl [&_time]:text-lg xl:[&_time]:text-xl">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
