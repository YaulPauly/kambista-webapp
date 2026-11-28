import type { Currency, CurrencyCode } from '../types/currency'

export const CURRENCIES: Currency[] = [
  { code: 'USD', name: 'Dólar', symbol: '$', flag: '🇺🇸' },
  { code: 'PEN', name: 'Soles', symbol: 'S/', flag: '🇵🇪' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
]

export const TRANSACTION_CURRENCIES: Currency[] = CURRENCIES.filter(
  (currency) => currency.code === 'USD' || currency.code === 'PEN',
)

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: '$',
  PEN: 'S/',
  EUR: '€',
}
