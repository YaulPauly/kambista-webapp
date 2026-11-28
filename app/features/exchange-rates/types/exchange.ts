import type { CurrencyCode } from '~/features/currencies/types/currency'

export type ExchangeCurrencyCode = Extract<CurrencyCode, 'USD' | 'PEN'>

export interface ExchangeRate {
  baseCurrency: Exclude<CurrencyCode, 'PEN'>
  quoteCurrency: 'PEN'
  buy: string
  sell: string
  source: string
  effectiveDate: string
  fetchedAt: string
}

export interface ExchangeRequest {
  amount: string
  fromCurrency: ExchangeCurrencyCode
  toCurrency: ExchangeCurrencyCode
}

export interface ExchangeResult {
  operationCode: string
  sentAmount: string
  sentCurrency: ExchangeCurrencyCode
  receivedAmount: string
  receivedCurrency: ExchangeCurrencyCode
  appliedRate: string
}
