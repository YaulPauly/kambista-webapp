import type { ExchangeRate, ExchangeRequest, ExchangeResult } from '../types/exchange'

export const EXCHANGE_RATES: ExchangeRate[] = [
  {
    baseCurrency: 'USD',
    quoteCurrency: 'PEN',
    buy: '3.7380',
    sell: '3.7650',
  },
  {
    baseCurrency: 'EUR',
    quoteCurrency: 'PEN',
    buy: '4.0400',
    sell: '4.1200',
  },
]

export async function submitExchangeMock(
  request: ExchangeRequest,
  receivedAmount: string,
  appliedRate: string,
): Promise<ExchangeResult> {
  await new Promise((resolve) => setTimeout(resolve, 450))

  return {
    operationCode: 'OP-84920',
    sentAmount: request.amount,
    sentCurrency: request.fromCurrency,
    receivedAmount,
    receivedCurrency: request.toCurrency,
    appliedRate,
  }
}
