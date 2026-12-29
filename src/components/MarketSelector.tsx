import { useId } from 'react'
import { ChevronDown, MapPin, Store } from 'lucide-react'
import { getLocalizedText } from '../i18n'
import { useI18n } from '../i18n/useI18n'
import { MarketSchema } from '../lib/schemas'
import type { Market } from '../types'

interface MarketSelectorProps {
  markets: readonly Market[]
  selected?: Market
  onChange: (id: string) => void
}

export function MarketSelector({ markets, selected, onChange }: MarketSelectorProps) {
  const { locale, t } = useI18n()
  const id = useId()

  return (
    <div className="min-w-0">
      <label className="sr-only" htmlFor={id}>{t('market.select')}</label>
      <div className="relative">
        <MapPin aria-hidden className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-emerald-800" />
        <select
          id={id}
          value={selected?.id ?? ''}
          onChange={event => onChange(event.target.value)}
          className="h-12 w-full cursor-pointer appearance-none truncate rounded-xl border border-stone-300 bg-white px-11 font-medium text-stone-900 shadow-xs focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <option value="">{t('market.all')}</option>
          {MarketSchema.shape.tier.options.map(tier => (
            <optgroup key={tier} label={t(`market.tiers.${tier}`)}>
              {markets.filter(market => market.tier === tier).map(market => (
                <option key={market.id} value={market.id}>
                  {getLocalizedText(market.name, locale)}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-3.5 right-3 size-5 text-stone-600" />
      </div>
    </div>
  )
}

export function MarketDetails({ market }: { market: Market }) {
  const { t } = useI18n()
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-medium" role="status">
      <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-100/70 px-2.5 py-1 text-emerald-900">
        <Store aria-hidden size={16} />
        {t(market.hasWholesaleAuction ? 'market.auction' : 'market.noAuction')}
      </span>
      {market.weeklyBazarStatus === 'unverified' ? (
        <span className="inline-flex flex-wrap gap-x-2 rounded-md bg-amber-100 px-2.5 py-1 text-amber-950">
          {t('market.weeklyBazar')}
          <strong>{t('badges.unverified')}</strong>
        </span>
      ) : (
        <span className="text-stone-600">{t('market.schedule.daily')}</span>
      )}
    </div>
  )
}
