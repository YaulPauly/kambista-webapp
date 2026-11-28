import Decimal from 'decimal.js'

export function formatExchangeRate(value: Decimal.Value): string {
  return new Decimal(value)
    .toDecimalPlaces(4)
    .toFixed(4)
    .replace(/\.?0+$/, '')
}
