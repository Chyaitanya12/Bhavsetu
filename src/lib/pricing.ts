import type { Commodity, RateEntry } from '../types'
import { RateEntrySchema } from './schemas'

function isPrice(value: number | null | undefined): value is number {
  return value != null && Number.isFinite(value) && value >= 0
}

export function calculateMarkupPct(retailModal?: number | null, wholesaleModal?: number | null): number | null {
  if (!isPrice(retailModal) || !isPrice(wholesaleModal) || wholesaleModal === 0) return null
  const percent = ((retailModal - wholesaleModal) / wholesaleModal) * 100
  return Number.isFinite(percent) ? percent : null
}

export function calculateSpread(retailModal?: number | null, wholesaleModal?: number | null): number | null {
  if (!isPrice(retailModal) || !isPrice(wholesaleModal)) return null
  const spread = retailModal - wholesaleModal
  const paise = Math.abs(spread) * 100
  if (paise >= Number.MAX_SAFE_INTEGER) return spread
  // Subtraction can lose a half-paise tie. Bound the error by the input prices.
  const tolerance = Number.EPSILON * Math.max(retailModal, wholesaleModal) * 100
  const rounded = Math.round(paise + (tolerance < 0.5 ? tolerance : 0))
  return rounded === 0 ? 0 : Math.sign(spread) * rounded / 100
}

export function quintalToKg(pricePerQuintal?: number | null): number | null {
  // One rupee per quintal is one paise per kilogram.
  return isPrice(pricePerQuintal) ? Math.round(pricePerQuintal) / 100 : null
}

type DateInput = string | null | undefined
const businessDate = RateEntrySchema.shape.observedDate

function utcMidnight(date: DateInput): number | null {
  if (!date) return null
  const parsed = businessDate.safeParse(date)
  return parsed.success ? Date.parse(parsed.data + 'T00:00:00Z') : null
}

/** Signed calendar days. A future observation has a negative age. */
export function daysBetweenDates(earlierDate: DateInput, laterDate: DateInput): number | null {
  const earlier = utcMidnight(earlierDate)
  const later = utcMidnight(laterDate)
  return earlier === null || later === null ? null : (later - earlier) / 86_400_000
}

export function isRateStale(observedDate: DateInput, referenceDate: DateInput, maxAgeDays = 2): boolean {
  const age = daysBetweenDates(observedDate, referenceDate)
  return age !== null && age > maxAgeDays
}

function compareDates(retailDate: DateInput, wholesaleDate: DateInput, maxGapDays = 2) {
  const days = daysBetweenDates(retailDate, wholesaleDate)
  const dateGapDays = days === null ? null : Math.abs(days)
  return { dateGapDays, hasDateMismatch: dateGapDays !== null && dateGapDays > maxGapDays }
}

export function hasDateMismatch(retailDate: DateInput, wholesaleDate: DateInput, maxGapDays?: number): boolean {
  return compareDates(retailDate, wholesaleDate, maxGapDays).hasDateMismatch
}

function normalize(text: string): string {
  return text.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase()
}

export function filterCommoditiesByQuery(commodities: Commodity[], query: string): Commodity[] {
  const search = normalize(query)
  if (!search) return commodities
  return commodities.filter(({ id, name, searchAliases }) =>
    [id, ...Object.values(name), ...searchAliases].some(text => normalize(text).includes(search)))
}

type RatePair = Record<RateEntry['priceType'], RateEntry | null>

// Index both sides in one pass. Equal dates retain the first valid input row.
function latestByCommodity(rates: readonly RateEntry[], marketId?: string, referenceDate?: string) {
  const latest = new Map<string, RatePair>()
  if (referenceDate !== undefined && !businessDate.safeParse(referenceDate).success) return latest

  for (const rate of rates) {
    const result = RateEntrySchema.safeParse(rate)
    if (!result.success) continue
    const { marketId: market, commodityId, priceType, observedDate } = result.data
    if (marketId !== undefined && market !== marketId) continue
    if (referenceDate !== undefined && observedDate > referenceDate) continue

    const pair = latest.get(commodityId) ?? { retail: null, wholesale: null }
    const current = pair[priceType]
    if (!current || observedDate > current.observedDate) {
      pair[priceType] = result.data
      latest.set(commodityId, pair)
    }
  }
  return latest
}

export function selectLatestRate(
  rates: readonly RateEntry[],
  commodityId: string,
  priceType: RateEntry['priceType'],
  marketId?: string,
  referenceDate?: string,
): RateEntry | null {
  return latestByCommodity(rates, marketId, referenceDate).get(commodityId)?.[priceType] ?? null
}

export interface PricingComparisonRow extends RatePair {
  commodity: Commodity
  markupPct: number | null
  spread: number | null
  dateGapDays: number | null
  hasDateMismatch: boolean
  isStale: boolean
}

/** Unscoped rows can show both observations even when their prices cannot be compared. */
export function buildComparisonRows(
  commodities: readonly Commodity[],
  rates: readonly RateEntry[],
  referenceDate: string,
  marketId?: string,
): PricingComparisonRow[] {
  const latest = latestByCommodity(rates, marketId, referenceDate)
  return commodities.map(commodity => {
    const { retail, wholesale } = latest.get(commodity.id) ?? { retail: null, wholesale: null }
    const dates = compareDates(retail?.observedDate, wholesale?.observedDate)
    // F1 requires an exact date match even below the warning threshold.
    const comparable = retail && wholesale && dates.dateGapDays === 0 &&
      retail.marketId === wholesale.marketId && retail.unit === wholesale.unit &&
      retail.grade === wholesale.grade && retail.variety === wholesale.variety

    return {
      commodity,
      retail,
      wholesale,
      markupPct: comparable ? calculateMarkupPct(retail.modalPrice, wholesale.modalPrice) : null,
      spread: comparable ? calculateSpread(retail.modalPrice, wholesale.modalPrice) : null,
      ...dates,
      isStale: isRateStale(retail?.observedDate, referenceDate) ||
        isRateStale(wholesale?.observedDate, referenceDate),
    }
  })
}

export interface PricingKpis {
  totalCommodities: number
  /** Both sides present, including observations from different markets or dates. */
  pairedCount: number
  /** F1 count and sample size for the mean markup. */
  comparableCount: number
  staleCount: number
  dateMismatchCount: number
  averageMarkupPct: number | null
  highestMarkupRow: PricingComparisonRow | null
  latestObservedDate: string | null
}

export function aggregatePricingKpis(rows: readonly PricingComparisonRow[]): PricingKpis {
  const kpis: PricingKpis = {
    totalCommodities: rows.length,
    pairedCount: 0,
    comparableCount: 0,
    staleCount: 0,
    dateMismatchCount: 0,
    averageMarkupPct: null,
    highestMarkupRow: null,
    latestObservedDate: null,
  }
  for (const row of rows) {
    if (row.retail && row.wholesale) kpis.pairedCount++
    if (row.isStale) kpis.staleCount++
    if (row.hasDateMismatch) kpis.dateMismatchCount++
    for (const rate of [row.retail, row.wholesale]) {
      if (rate && (!kpis.latestObservedDate || rate.observedDate > kpis.latestObservedDate)) {
        kpis.latestObservedDate = rate.observedDate
      }
    }

    const { markupPct } = row
    if (markupPct === null || !Number.isFinite(markupPct)) continue
    kpis.comparableCount++
    // A running mean avoids overflowing a sum of large finite percentages.
    const mean = kpis.averageMarkupPct ?? 0
    kpis.averageMarkupPct = mean + (markupPct - mean) / kpis.comparableCount
    if (markupPct > (kpis.highestMarkupRow?.markupPct ?? -Infinity)) {
      kpis.highestMarkupRow = row
    }
  }
  return kpis
}
