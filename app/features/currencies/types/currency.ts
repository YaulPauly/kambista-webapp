export type CurrencyCode = 'USD' | 'PEN' | 'EUR'

export interface Currency {
  code: CurrencyCode
  name: string
  symbol: string
  flag: string
}
