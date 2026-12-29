import { useRef, useState } from 'react'
import { Info, Search, SearchX, Sprout, X } from 'lucide-react'
import marketSeed from '../../data/markets.json'
import rateSeed from '../../data/rates-seed.json'
import { getLocalizedText } from '../i18n'
import { useI18n } from '../i18n/useI18n'
import { aggregatePricingKpis, buildComparisonRows, filterCommoditiesByQuery } from '../lib/pricing'
import { MarketsSeedSchema, RatesSeedSchema } from '../lib/schemas'
import { KpiSummary } from './KpiSummary'
import { LanguageToggle } from './LanguageToggle'
import { MarketDetails, MarketSelector } from './MarketSelector'
import { RateComparisonCard } from './RateComparisonCard'

const { markets } = MarketsSeedSchema.parse(marketSeed)
const { commodities, rates } = RatesSeedSchema.parse(rateSeed)
const marketsById = new Map(markets.map(market => [market.id, market]))
const nandedCalendar = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
})

function BoardHeader() {
  const { t } = useI18n()
  return (
    <header className="relative isolate overflow-hidden bg-[#104a3c] text-white">
      <svg aria-hidden viewBox="0 0 640 180" className="absolute bottom-0 left-[35%] -z-10 hidden h-full mask-x-from-60% text-emerald-200/30 lg:block">
        <circle cx="345" cy="65" r="32" fill="#f7d883" opacity=".84" />
        <path d="M0 104Q120 38 245 95Q320 70 410 84T640 58V180H0Z" fill="#216351" />
        <path d="M0 93Q170 60 312 116Q460 50 640 100V180H0Z" fill="#185745" />
        <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M0 93Q170 60 312 116M70 135Q228 60 478 152M160 140Q280 69 515 170M250 143Q323 79 561 174M320 145Q361 85 620 169" />
          <path d="M312 116Q460 50 640 100M340 115Q493 62 640 110M390 111Q500 74 640 120M445 109Q514 90 640 130" />
          <path d="M254 40q8-2 13 6 4-9 13-10M211 55q6-1 10 5 2-6 9-7M400 30q6-1 10 5 2-6 9-7" />
        </g>
      </svg>
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-2 gap-y-2 px-4 pt-6 pb-16 sm:px-6 sm:pt-8 sm:pb-20 lg:px-8">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight sm:gap-3 sm:text-4xl">
          <Sprout aria-hidden className="size-8 shrink-0 text-lime-300 sm:size-10" strokeWidth={2.4} />
          {t('app.title')}
        </h1>
        <div className="w-40 text-sm sm:row-span-2 sm:w-56 sm:text-base">
          <LanguageToggle />
        </div>
        <p className="col-span-2 text-sm leading-relaxed text-emerald-50 sm:col-span-1 sm:text-lg">
          {t('app.subtitle')}
        </p>
      </div>
    </header>
  )
}

function VegetableSearch({ query, onChange }: { query: string, onChange: (value: string) => void }) {
  const { t } = useI18n()
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className="relative">
      <Search aria-hidden className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-stone-500" />
      <input
        ref={input}
        type="search"
        aria-label={t('rates.search')}
        placeholder={t('rates.search')}
        value={query}
        onChange={event => onChange(event.target.value)}
        className="h-12 w-full rounded-xl border border-stone-300 bg-white px-11 text-stone-900 shadow-xs placeholder-shown:pr-3 placeholder:text-stone-500 focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          aria-label={t('common.clear')}
          onClick={() => {
            onChange('')
            input.current?.focus()
          }}
          className="absolute top-0.5 right-0.5 grid size-11 cursor-pointer place-items-center rounded-lg text-stone-600 hover:bg-stone-100 focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          <X aria-hidden size={18} />
        </button>
      )}
    </div>
  )
}

export function RateBoard({ referenceDate = nandedCalendar.format() }: { referenceDate?: string }) {
  const { t, locale } = useI18n()
  const [marketId, setMarketId] = useState('')
  const [query, setQuery] = useState('')
  const selected = marketsById.get(marketId)
  const matches = filterCommoditiesByQuery(commodities, query)
  const rows = buildComparisonRows(matches, rates, referenceDate, selected?.id)
    .filter(row => row.retail || row.wholesale)
  const kpis = aggregatePricingKpis(rows)

  return (
    <div className="min-h-dvh bg-[#f6f8f5] text-stone-900">
      <BoardHeader />
      <main className="relative mx-auto -mt-10 max-w-7xl px-4 pb-12 sm:-mt-12 sm:px-6 lg:px-8">
        <KpiSummary kpis={kpis} />
        <p className="mt-4 flex items-start gap-2 text-sm leading-5 text-stone-600">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald-800" />
          {t('app.demoNotice')}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:grid-cols-[1fr_22rem_18rem] lg:items-center">
          <h2 className="flex items-center gap-3 text-2xl font-bold tracking-tight sm:col-span-2 lg:col-span-1">
            {t('rates.title')}
            <span aria-live="polite" className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-sm font-semibold text-emerald-900">
              <span aria-hidden>{rows.length}</span>
              <span className="sr-only">{t('rates.vegetableCount', { count: rows.length })}</span>
            </span>
          </h2>
          <VegetableSearch query={query} onChange={setQuery} />
          <MarketSelector markets={markets} selected={selected} onChange={setMarketId} />
        </div>
        {selected && <MarketDetails market={selected} />}

        {rows.length ? (
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 min-[1120px]:grid-cols-3">
            {rows.map(row => (
              <RateComparisonCard key={row.commodity.id} row={row} markets={marketsById} referenceDate={referenceDate} />
            ))}
          </div>
        ) : (
          <div role="status" className="mt-5 rounded-2xl border border-stone-200 bg-white px-5 py-12 text-center">
            <SearchX aria-hidden className="mx-auto mb-3 size-8 text-emerald-800" />
            <p className="text-lg font-semibold">
              {!matches.length ? t('rates.noResults') : selected
                ? t('market.noRates', { market: getLocalizedText(selected.name, locale) })
                : t('rates.empty')}
            </p>
            {selected && matches.length > 0 && (
              <button
                type="button"
                onClick={() => setMarketId('')}
                className="mt-4 min-h-11 cursor-pointer rounded-xl bg-emerald-800 px-4 font-medium text-white hover:bg-emerald-900 focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
              >
                {t('market.all')}
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
