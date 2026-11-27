import type { CurrencyCode } from '~/features/currencies/types/currency'

export interface ExchangeRate {
  baseCurrency: Exclude<CurrencyCode, 'PEN'>
  quoteCurrency: 'PEN'
  buy: string
  sell: string
}

export interface ExchangeRequest {
  amount: string
  fromCurrency: CurrencyCode
  toCurrency: CurrencyCode
}

export interface ExchangeResult {
  operationCode: string
  sentAmount: string
  sentCurrency: CurrencyCode
  receivedAmount: string
  receivedCurrency: CurrencyCode
  appliedRate: string
}
