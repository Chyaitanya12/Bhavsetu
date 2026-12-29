import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import marketSeed from '../data/markets.json'
import rateSeed from '../data/rates-seed.json'
import { KpiSummary } from '../src/components/KpiSummary'
import { RateBoard } from '../src/components/RateBoard'
import { RateComparisonCard } from '../src/components/RateComparisonCard'
import { I18nProvider } from '../src/i18n/I18nContext'
import en from '../src/i18n/en.json'
import hi from '../src/i18n/hi.json'
import mr from '../src/i18n/mr.json'
import { aggregatePricingKpis, buildComparisonRows } from '../src/lib/pricing'
import { MarketsSeedSchema, RatesSeedSchema } from '../src/lib/schemas'

const referenceDate = '2026-12-29'
const { markets } = MarketsSeedSchema.parse(marketSeed)
const { commodities, rates } = RatesSeedSchema.parse(rateSeed)
const originalLang = document.documentElement.lang

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  window.localStorage.removeItem('bhavsetu:v1:locale')
  document.documentElement.lang = originalLang
})

function renderBoard() {
  return render(<RateBoard referenceDate={referenceDate} />, { wrapper: I18nProvider })
}

function selectMarket(id: string) {
  fireEvent.change(screen.getByRole('combobox'), { target: { value: id } })
}

function search(query: string) {
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: query } })
}

function expectMetric(label: string, value: string) {
  expect(screen.getByText(label, { selector: 'dt' }).nextElementSibling?.textContent).toBe(value)
}

describe('reference rate board', () => {
  it('shows all seven dated reference snapshots without claiming a live price or cross-market markup', () => {
    const { container } = renderBoard()
    expect(screen.getByRole('combobox', { name: en.market.select })).toHaveDisplayValue(en.market.all)
    expect(screen.getByText(en.app.demoNotice)).toBeVisible()
    expect(screen.getAllByRole('article')).toHaveLength(7)
    for (const commodity of commodities) {
      const card = within(screen.getByRole('article', { name: commodity.name.en }))
      expect(card.getByText(en.badges.reference)).toBeVisible()
      expect(card.getByText('Itwara Vegetable Market')).toBeVisible()
      expect(card.getByText('Hadgaon (Tamsa)')).toBeVisible()
      expect(card.getByText('2026-12-28')).toHaveAttribute('datetime', '2026-12-28')
      expect(card.getByText('2026-12-22')).toHaveAttribute('datetime', '2026-12-22')
      expect(card.getByText(en.rates.sources.seed_reference)).toBeVisible()
      expect(card.getByText(en.rates.sources.apmc)).toBeVisible()
      expect(card.getByText(/Different markets.*6-day gap/)).toBeVisible()
      expect(card.getByText(en.rates.markupLabel).nextElementSibling).toHaveTextContent('N/A')
      expect(card.getByText(en.rates.spread).nextElementSibling).toHaveTextContent('N/A')
    }
    expect(container).not.toHaveTextContent(/NaN|Infinity|{{/)
    expect(screen.queryAllByText(/\b(live|verified)\b/i)).toHaveLength(0)
    const onion = within(screen.getByRole('article', { name: 'Onion' }))
    expect(onion.getByText('₹85/kg')).toBeVisible()
    expect(onion.getByText('₹31.14/kg')).toBeVisible()
    expect(onion.getByText('₹3,114/quintal')).toBeVisible()
  })

  it('counts only available rows and comparable pairs and updates KPIs when filtered', () => {
    renderBoard()
    expectMetric(en.rates.tracked, '7')
    expectMetric(en.rates.pairs, '0')
    expectMetric(en.rates.averageMarkup, 'N/A')
    expectMetric(en.badges.dateMismatch, '7')
    expectMetric(en.badges.stale, '7')
    expect(screen.getByText(en.rates.latest).nextElementSibling?.querySelector('time'))
      .toHaveAttribute('datetime', '2026-12-28')
    search('pyaz')
    expectMetric(en.rates.tracked, '1')
    expectMetric(en.badges.dateMismatch, '1')
    selectMarket('itwara-bazar')
    expectMetric(en.badges.stale, '0')
    expectMetric(en.badges.dateMismatch, '0')
    selectMarket('apmc-mudkhed')
    expectMetric(en.rates.tracked, '0')
    expectMetric(en.rates.latest, 'N/A')
    expect(screen.getByText('No rates available for Mudkhed.')).toBeVisible()
  })

  it('uses the current Nanded calendar day by default even before UTC midnight', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-27T19:00:00Z'))
    render(<RateBoard />, { wrapper: I18nProvider })
    expect(screen.getByText('₹85/kg')).toBeVisible()
    expectMetric(en.badges.dateMismatch, '7')
  })

  it('shows an empty board before the first snapshot and excludes future prices', () => {
    render(<RateBoard referenceDate="2026-12-21" />, { wrapper: I18nProvider })
    expect(screen.getByText(en.rates.empty)).toBeVisible()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
    expectMetric(en.rates.tracked, '0')
    expectMetric(en.rates.averageMarkup, 'N/A')
    expectMetric(en.rates.latest, 'N/A')
  })

  it('groups all 23 localized markets by tier plus the unfiltered option', () => {
    renderBoard()
    const selector = within(screen.getByRole('combobox'))
    expect(selector.getAllByRole('option')).toHaveLength(24)
    const groups = selector.getAllByRole('group')
    expect(groups.map(group => within(group).getAllByRole('option').length)).toEqual([2, 6, 15])
    for (const market of markets) {
      const tier = selector.getByRole('group', { name: en.market.tiers[market.tier] })
      expect(within(tier).getByRole('option', { name: market.name.en })).toHaveValue(market.id)
    }
  })

  it('labels each city market schedule unverified and offers a way back from the empty state', () => {
    renderBoard()
    for (const market of markets.filter(m => m.tier === 'city_local')) {
      selectMarket(market.id)
      expect(screen.getByText(en.market.weeklyBazar)).toBeVisible()
      expect(screen.getByText(en.badges.unverified)).toBeVisible()
      expect(screen.getByText(en.market.noAuction)).toBeVisible()
      expect(screen.getByText('No rates available for ' + market.name.en + '.')).toBeVisible()
      expect(screen.queryByRole('article')).not.toBeInTheDocument()
    }
    fireEvent.click(screen.getByRole('button', { name: en.market.all }))
    expect(screen.getAllByRole('article')).toHaveLength(7)
    expect(screen.queryByText(en.badges.unverified)).not.toBeInTheDocument()
  })

  it.each([
    ['itwara-bazar', '₹85/kg', '₹31.14/kg', '2026-12-28'],
    ['apmc-hadgaon-tamsa', '₹31.14/kg', '₹85/kg', '2026-12-22'],
  ])('shows only the available side for %s', (id, available, absent, date) => {
    renderBoard()
    selectMarket(id)
    expect(screen.getByText(en.market.auction)).toBeVisible()
    expect(screen.getAllByRole('article')).toHaveLength(7)
    expect(screen.getAllByText(en.rates.noQuote)).toHaveLength(7)
    const card = within(screen.getByRole('article', { name: 'Onion' }))
    expect(card.getByText(available)).toBeVisible()
    expect(card.queryByText(absent)).not.toBeInTheDocument()
    expect(card.getByText(date)).toBeVisible()
    expect(card.getByText(en.rates.noPair)).toBeVisible()
    expect(screen.queryByText(/6-day gap/)).not.toBeInTheDocument()
    expectMetric(en.rates.pairs, '0')
  })

  it.each([
    ['  KanDa ', 'Onion'], ['pyaz', 'Onion'], ['batata', 'Potato'],
    ['प्याज', 'Onion'], ['कांदा', 'Onion'], ['Tomato', 'Tomato'],
  ])('finds just the matching commodity for %s', (query, expected) => {
    renderBoard()
    search(query)
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByRole('article', { name: expected })).toBeVisible()
  })

  it('clears an unsuccessful search, restoring results and focus without changing market', () => {
    renderBoard()
    selectMarket('itwara-bazar')
    search('unlisted')
    expect(screen.getByText(en.rates.noResults)).toBeVisible()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: en.common.clear }))
    expect(screen.getByRole('searchbox')).toHaveFocus()
    expect(screen.getByRole('searchbox')).toHaveValue('')
    expect(screen.getByRole('combobox')).toHaveValue('itwara-bazar')
    expect(screen.getAllByRole('article')).toHaveLength(7)
  })

  it('switches labels, market names, vegetable names and empty states without losing filters', () => {
    renderBoard()
    selectMarket('itwara-bazar')
    search('kanda')
    for (const [dictionary, language, name, market] of [
      [en, 'EN', 'Onion', 'Itwara Vegetable Market'],
      [hi, 'हिन्दी', 'प्याज', 'इतवारा सब्ज़ी मंडी'],
      [mr, 'मराठी', 'कांदा', 'इतवारा भाजी बाजार'],
    ] as const) {
      fireEvent.click(screen.getByRole('button', { name: language }))
      expect(screen.getByRole('combobox', { name: dictionary.market.select })).toHaveDisplayValue(market)
      expect(screen.getByRole('searchbox', { name: dictionary.rates.search })).toHaveValue('kanda')
      const card = within(screen.getByRole('article', { name }))
      expect(card.getByText(market)).toBeVisible()
      expect(card.getByText(dictionary.rates.retail)).toBeVisible()
      expect(card.getByText(dictionary.rates.noQuote)).toBeVisible()
      expect(card.getByText(dictionary.badges.reference)).toBeVisible()
    }
    search('unlisted')
    expect(screen.getByText(mr.rates.noResults)).toBeVisible()
  })

  it('renders actual markup and spread for a matching test pair', () => {
    const onion = commodities.filter(c => c.id === 'onion')
    const quotes = rates.filter(r => r.commodityId === 'onion').map(rate => {
      const price = rate.priceType === 'retail' ? 30 : 20
      return {
        ...rate, marketId: 'itwara-bazar', observedDate: referenceDate,
        minPrice: price, modalPrice: price, maxPrice: price,
        originalPrice: rate.originalUnit === 'quintal' ? price * 100 : price,
      }
    })
    const rows = buildComparisonRows(onion, quotes, referenceDate)
    render(
      <I18nProvider>
        <KpiSummary kpis={aggregatePricingKpis(rows)} />
        <RateComparisonCard row={rows[0]} markets={new Map(markets.map(m => [m.id, m]))} referenceDate={referenceDate} />
      </I18nProvider>,
    )
    expectMetric(en.rates.pairs, '1')
    expectMetric(en.rates.averageMarkup, '50%')
    expect(screen.getByText('+50%')).toBeVisible()
    expect(screen.getByText('₹10/kg')).toBeVisible()
    expect(screen.queryByText('N/A')).not.toBeInTheDocument()
  })
})
