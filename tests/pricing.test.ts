import { describe, expect, it } from 'vitest'
import seed from '../data/rates-seed.json'
import {
  aggregatePricingKpis,
  buildComparisonRows,
  calculateMarkupPct,
  calculateSpread,
  daysBetweenDates,
  filterCommoditiesByQuery,
  hasDateMismatch,
  isRateStale,
  quintalToKg,
  selectLatestRate,
} from '../src/lib/pricing'
import { RatesSeedSchema } from '../src/lib/schemas'
import type { RateEntry } from '../src/types'

const { commodities, rates } = RatesSeedSchema.parse(seed)
const referenceDate = '2026-12-29'

// Independent test quotes for comparisons that the reference snapshot cannot provide.
function quote(priceType: RateEntry['priceType'], price: number, overrides: Partial<RateEntry> = {}): RateEntry {
  return {
    commodityId: 'onion',
    marketId: 'apmc-nanded',
    priceType,
    observedDate: '2026-12-28',
    variety: null,
    grade: null,
    originalPrice: price,
    originalUnit: 'kg',
    unit: 'kg',
    minPrice: price,
    modalPrice: price,
    maxPrice: price,
    source: 'seed_reference',
    sourceNote: 'Unit test fixture',
    verificationStatus: 'reference',
    isSyntheticDemo: false,
    ...overrides,
  }
}

describe('pricing math', () => {
  it('uses wholesale as the denominator and retains negative and zero markup', () => {
    expect(calculateMarkupPct(30, 20)).toBe(50)
    expect(calculateMarkupPct(15, 20)).toBe(-25)
    expect(calculateMarkupPct(20, 20)).toBe(0)
    expect(calculateMarkupPct(0, 20)).toBe(-100)
  })

  it('rejects missing inputs, zero denominators and overflowing percentages', () => {
    expect(calculateMarkupPct()).toBeNull()
    expect(calculateMarkupPct(30)).toBeNull()
    expect(calculateMarkupPct(30, 0)).toBeNull()
    expect(calculateMarkupPct(Number.MAX_VALUE, Number.MIN_VALUE)).toBeNull()
    expect(calculateSpread()).toBeNull()
    expect(quintalToKg()).toBeNull()
  })

  it.each([null, undefined, -1, NaN, Infinity, -Infinity])('rejects invalid price %s on either side', value => {
    expect(calculateMarkupPct(value, 20)).toBeNull()
    expect(calculateMarkupPct(20, value)).toBeNull()
    expect(calculateSpread(value, 20)).toBeNull()
    expect(calculateSpread(20, value)).toBeNull()
    expect(quintalToKg(value)).toBeNull()
  })

  it('rounds signed spreads to paise and permits a zero wholesale amount', () => {
    expect(calculateSpread(85, 31.14)).toBe(53.86)
    expect(calculateSpread(0.3, 0.1)).toBe(0.2)
    expect(calculateSpread(0.1, 0.3)).toBe(-0.2)
    expect(calculateSpread(1.005, 1)).toBe(0.01)
    expect(calculateSpread(1, 1.005)).toBe(-0.01)
    expect(calculateSpread(20, 0)).toBe(20)
    expect(calculateSpread(0, 0)).toBe(0)
  })

  it('converts quintals to kg once, rounded to paise', () => {
    expect(quintalToKg(3114)).toBe(31.14)
    expect(quintalToKg(2147)).toBe(21.47)
    expect(quintalToKg(100.5)).toBe(1.01)
    expect(quintalToKg(100.49)).toBe(1)
    expect(quintalToKg(0)).toBe(0)
  })
})

describe('calendar days', () => {
  it.each([2, 3, 6])('applies strict thresholds to a %i-day gap in either direction', gap => {
    const start = '2026-12-22'
    const end = '2026-12-' + (22 + gap)
    expect(daysBetweenDates(start, end)).toBe(gap)
    expect(daysBetweenDates(end, start)).toBe(-gap)
    expect(isRateStale(start, end)).toBe(gap > 2)
    expect(isRateStale(end, start)).toBe(false)
    expect(hasDateMismatch(start, end)).toBe(gap > 2)
    expect(hasDateMismatch(end, start)).toBe(gap > 2)
    expect(isRateStale(start, end, gap)).toBe(false)
    expect(hasDateMismatch(start, end, gap)).toBe(false)
  })

  it('handles leap days, year boundaries and daylight-saving transitions without local time', () => {
    expect(daysBetweenDates('2024-02-28', '2024-03-01')).toBe(2)
    expect(daysBetweenDates('2026-12-31', '2027-01-01')).toBe(1)
    expect(daysBetweenDates('2026-03-07', '2026-03-09')).toBe(2)
  })

  it('rejects missing, impossible or non-calendar dates without false warnings', () => {
    for (const date of [null, undefined, '', '2026-02-30', '2026-02-29', '2026-1-01', '2026-01-01T00:00:00Z']) {
      expect(daysBetweenDates(date, referenceDate)).toBeNull()
      expect(daysBetweenDates(referenceDate, date)).toBeNull()
      expect(isRateStale(date, referenceDate)).toBe(false)
      expect(hasDateMismatch(date, referenceDate)).toBe(false)
      expect(hasDateMismatch(referenceDate, date)).toBe(false)
    }
  })
})

describe('commodity search', () => {
  it('keeps the full list for blank queries and returns no rows for unknown text', () => {
    expect(filterCommoditiesByQuery(commodities, '')).toEqual(commodities)
    expect(filterCommoditiesByQuery(commodities, '  ')).toEqual(commodities)
    expect(filterCommoditiesByQuery(commodities, 'unlisted')).toEqual([])
  })

  it.each([
    ['  KaNdA ', 'onion'], ['pyaz', 'onion'], ['batata', 'potato'], ['patta   gobhi', 'cabbage'],
    ['प्याज', 'onion'], ['कांदा', 'onion'], ['भेंडी', 'bhindi'], ['auliFlo', 'cauliflower'],
  ])('matches %s across names and aliases', (query, id) => {
    expect(filterCommoditiesByQuery(commodities, query).map(c => c.id)).toEqual([id])
  })

  it('searches the commodity ID independently of the display name', () => {
    const item = { ...commodities[0], id: 'veg-001' }
    expect(filterCommoditiesByQuery([item], 'VEG-0')).toEqual([item])
  })
})

describe('rate selection', () => {
  it('keeps the first valid entry on a tie, ignoring invalid and future observations', () => {
    const first = quote('retail', 30)
    const entries = [
      quote('retail', 10, { observedDate: '2026-12-27' }),
      quote('retail', 20, { observedDate: '2026-12-29', minPrice: 21 }),
      quote('retail', 40, { observedDate: '2026-12-30' }),
      first,
      quote('retail', 32),
    ]
    expect(selectLatestRate(entries, 'onion', 'retail', undefined, referenceDate)).toEqual(first)
    expect(selectLatestRate(entries, 'onion', 'retail', undefined, '2026-02-30')).toBeNull()
    expect(selectLatestRate([quote('retail', 25, { observedDate: '2026-02-30' })], 'onion', 'retail')).toBeNull()
  })

  it('selects by commodity, price type and optional market without borrowing other quotes', () => {
    const wanted = quote('wholesale', 20, { marketId: 'cidco' })
    const newer = quote('wholesale', 22, { observedDate: referenceDate })
    const entries = [wanted, newer, quote('retail', 30), quote('wholesale', 25, { commodityId: 'potato' })]
    expect(selectLatestRate(entries, 'onion', 'wholesale')).toEqual(newer)
    expect(selectLatestRate(entries, 'onion', 'wholesale', 'cidco')).toEqual(wanted)
    expect(selectLatestRate(entries, 'onion', 'retail', 'cidco')).toBeNull()
    expect(selectLatestRate(entries, 'tomato', 'retail')).toBeNull()
  })
})

describe('comparison rows and pricing KPIs', () => {
  it('pairs all seven seed commodities for gap warnings but excludes incomparable prices from F1', () => {
    const rows = buildComparisonRows(commodities, rates, referenceDate)
    expect(rows).toHaveLength(7)
    for (const row of rows) {
      expect(row.retail?.commodityId).toBe(row.commodity.id)
      expect(row.wholesale?.commodityId).toBe(row.commodity.id)
      expect(row).toMatchObject({
        dateGapDays: 6, hasDateMismatch: true, isStale: true, markupPct: null, spread: null,
      })
    }
    const onion = rows.find(row => row.commodity.id === 'onion')
    expect(onion?.retail?.modalPrice).toBe(85)
    expect(onion?.wholesale?.modalPrice).toBe(31.14)
    expect(aggregatePricingKpis(rows)).toEqual({
      totalCommodities: 7, pairedCount: 7, comparableCount: 0, staleCount: 7, dateMismatchCount: 7,
      averageMarkupPct: null, highestMarkupRow: null, latestObservedDate: '2026-12-28',
    })
  })

  it('keeps only retail for Itwara and does not flag a missing wholesale date', () => {
    const rows = buildComparisonRows(commodities, rates, referenceDate, 'itwara-bazar')
    for (const row of rows) {
      expect(row.retail?.marketId).toBe('itwara-bazar')
      expect(row).toMatchObject({
        wholesale: null, spread: null, markupPct: null, dateGapDays: null, hasDateMismatch: false, isStale: false,
      })
    }
    expect(aggregatePricingKpis(rows)).toMatchObject({ pairedCount: 0, averageMarkupPct: null })
  })

  it('uses the supplied date to exclude future retail and age wholesale independently', () => {
    const rows = buildComparisonRows(commodities, rates, '2026-12-25')
    expect(rows.every(row => row.retail === null && row.isStale && !row.hasDateMismatch)).toBe(true)
    expect(aggregatePricingKpis(rows).latestObservedDate).toBe('2026-12-22')
  })

  it('requires matching market, grade, variety and exact date even without a warning', () => {
    for (const change of [{ marketId: 'cidco' }, { grade: 'A' }, { variety: 'red' }, { observedDate: '2026-12-27' }]) {
      const entries = [quote('retail', 30), quote('wholesale', 20, change)]
      const [row] = buildComparisonRows(filterCommoditiesByQuery(commodities, 'kanda'), entries, referenceDate)
      expect(row).toMatchObject({ markupPct: null, spread: null, hasDateMismatch: false, isStale: false })
    }
  })

  it('uses normalized units and averages only valid markups, including zero and negative values', () => {
    const entries = [
      quote('retail', 30), quote('wholesale', 20, { originalUnit: 'quintal', originalPrice: 2000 }),
      quote('retail', 15, { commodityId: 'potato' }), quote('wholesale', 20, { commodityId: 'potato' }),
      quote('retail', 20, { commodityId: 'tomato' }), quote('wholesale', 20, { commodityId: 'tomato' }),
      quote('retail', 12, { commodityId: 'bhindi' }), quote('wholesale', 0, { commodityId: 'bhindi' }),
    ]
    const rows = buildComparisonRows(commodities, entries, referenceDate)
    const onion = rows.find(row => row.commodity.id === 'onion')
    const potato = rows.find(row => row.commodity.id === 'potato')
    expect(onion).toMatchObject({ spread: 10, markupPct: 50, dateGapDays: 0 })
    expect(potato).toMatchObject({ spread: -5, markupPct: -25 })
    expect(rows.find(row => row.commodity.id === 'bhindi')).toMatchObject({ spread: 12, markupPct: null })
    const kpis = aggregatePricingKpis(rows)
    expect(kpis.pairedCount).toBe(4)
    expect(kpis.comparableCount).toBe(3)
    expect(kpis.averageMarkupPct).toBeCloseTo(25 / 3)
    expect(kpis.highestMarkupRow).toBe(onion)
    expect(aggregatePricingKpis(rows.filter(row => row.commodity.id === 'potato')).highestMarkupRow).toBe(potato)
  })

  it('returns zero counts and null summary values for an empty selection', () => {
    expect(aggregatePricingKpis([])).toEqual({
      totalCommodities: 0, pairedCount: 0, comparableCount: 0, staleCount: 0, dateMismatchCount: 0,
      averageMarkupPct: null, highestMarkupRow: null, latestObservedDate: null,
    })
  })
})
