import { useId } from 'react'
import { BookOpen, CalendarDays, Clock, Info, Store, Warehouse } from 'lucide-react'
import { getLocalizedText } from '../i18n'
import { useI18n } from '../i18n/useI18n'
import { isRateStale, type PricingComparisonRow } from '../lib/pricing'
import type { Market, RateEntry } from '../types'
import { CommodityIcon } from './CommodityIcon'

interface RateContext {
  markets: ReadonlyMap<string, Market>
  referenceDate: string
}

interface RateSideProps extends RateContext {
  type: RateEntry['priceType']
  rate: RateEntry | null
}

function RateSide({ type, rate, markets, referenceDate }: RateSideProps) {
  const { t, locale } = useI18n()
  const retail = type === 'retail'
  const market = rate && markets.get(rate.marketId)
  const stale = isRateStale(rate?.observedDate, referenceDate)
  const DateIcon = stale ? Clock : CalendarDays
  const SideIcon = retail ? Store : Warehouse

  return (
    <div className={`row-span-6 grid min-w-0 grid-rows-subgrid ${retail ? 'pr-3' : 'border-l border-stone-200 pl-3 sm:pl-4'}`}>
      <h4 className={`flex items-center gap-1.5 text-sm font-semibold ${retail ? 'text-emerald-800' : 'text-blue-800'}`}>
        <SideIcon aria-hidden size={16} className="shrink-0" />
        {t(`rates.${type}`)}
      </h4>
      {rate ? (
        <>
          <p className="mt-1 text-xl font-bold tracking-tight text-stone-900 tabular-nums sm:text-2xl">
            {t('rates.perKg', { price: rate.modalPrice })}
          </p>
          <p className="text-xs leading-5 text-stone-600">
            {rate.originalUnit === 'quintal' &&
              t('rates.perQuintal', { price: rate.originalPrice.toLocaleString(locale + '-IN') })}
          </p>
          <p className="mt-2 text-sm leading-5 font-medium text-stone-800">
            {market ? getLocalizedText(market.name, locale) : t('common.unavailable')}
          </p>
          <time
            dateTime={rate.observedDate}
            title={t(stale ? 'rates.staleNotice' : 'rates.observedDate', { date: rate.observedDate })}
            className={`mt-1 flex items-center gap-1.5 text-[13px] tabular-nums ${stale ? 'text-amber-800' : 'text-stone-600'}`}
          >
            <DateIcon aria-hidden size={14} />
            {stale && <span className="sr-only">{t('badges.stale')}</span>}
            {rate.observedDate}
          </time>
          <span
            className="mt-2 w-fit rounded-md bg-stone-100 px-2 py-1 text-xs font-medium text-stone-700"
            title={t('rates.source', { source: t(`rates.sources.${rate.source}`) })}
          >
            {t(`rates.sources.${rate.source}`)}
          </span>
        </>
      ) : (
        <div className="row-span-5 mt-1 text-stone-600">
          <p className="text-xl font-semibold">{t('common.unavailable')}</p>
          <p className="mt-2 text-sm">{t('rates.noQuote')}</p>
        </div>
      )}
    </div>
  )
}

function Comparison({ row }: { row: PricingComparisonRow }) {
  const { t, locale } = useI18n()
  const { retail, wholesale, markupPct, spread, dateGapDays } = row
  const reasons = []
  if (retail && wholesale) {
    if (retail.marketId !== wholesale.marketId) reasons.push(t('rates.differentMarkets'))
    if (dateGapDays) reasons.push(t('rates.gap', { days: dateGapDays }))
    if (wholesale.modalPrice === 0) reasons.push(t('rates.zeroWholesale'))
  }
  if (markupPct === null && !reasons.length) reasons.push(t('rates.noPair'))

  return (
    <div className="mt-auto border-t border-stone-200 px-4 py-3 sm:px-5">
      <dl className="flex flex-wrap justify-between gap-2 text-sm text-stone-600">
        <div className="flex flex-wrap gap-x-2">
          <dt>{t('rates.markupLabel')}</dt>
          <dd className="font-semibold text-stone-900">
            {markupPct === null ? t('common.unavailable') :
              (markupPct / 100).toLocaleString(locale, { style: 'percent', maximumFractionDigits: 2, signDisplay: 'exceptZero' })}
          </dd>
        </div>
        <div className="flex flex-wrap gap-x-2">
          <dt>{t('rates.spread')}</dt>
          <dd className="font-semibold text-stone-900">
            {spread === null ? t('common.unavailable') : t('rates.perKg', { price: spread })}
          </dd>
        </div>
      </dl>
      {reasons.length > 0 && (
        <p className="mt-2.5 flex items-center gap-2 rounded-lg bg-amber-50 px-2.5 py-2 text-[13px] leading-5 font-medium text-amber-900">
          <Info aria-hidden size={15} className="shrink-0" />
          {reasons.join(' · ')}
        </p>
      )}
    </div>
  )
}

export function RateComparisonCard({ row, ...context }: RateContext & { row: PricingComparisonRow }) {
  const { locale, t } = useI18n()
  const heading = useId()
  const rate = row.retail ?? row.wholesale
  return (
    <article aria-labelledby={heading} className="flex min-w-0 flex-col rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-5">
        <h3 id={heading} className="flex items-center gap-2 text-xl font-bold tracking-tight text-stone-900">
          <CommodityIcon id={row.commodity.id} />
          {getLocalizedText(row.commodity.name, locale)}
        </h3>
        {rate && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-900">
            <BookOpen aria-hidden size={14} />
            {t(`badges.${rate.verificationStatus}`)}
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 px-4 pt-4 pb-5 sm:px-5">
        <RateSide type="retail" rate={row.retail} {...context} />
        <RateSide type="wholesale" rate={row.wholesale} {...context} />
      </div>
      <Comparison row={row} />
    </article>
  )
}
