import { apiRequest } from '~/features/auth/services/api-client'
import type { ExchangeCurrencyCode } from '../types/exchange'

export interface ExchangeRateApiResponse {
  monedaOrigen: ExchangeCurrencyCode
  monedaDestino: ExchangeCurrencyCode
  compra: number
  venta: number
  fuente: string
  fechaEfectiva: string
  consultadoEn: string
}

export interface GetExchangeRateParams {
  fromCurrency: ExchangeCurrencyCode
  toCurrency: ExchangeCurrencyCode
}

export function getExchangeRate(params: GetExchangeRateParams): Promise<ExchangeRateApiResponse> {
  const query = new URLSearchParams({
    monedaOrigen: params.fromCurrency,
    monedaDestino: params.toCurrency,
  })

  return apiRequest<ExchangeRateApiResponse>(`/v1/exchange-rates?${query.toString()}`)
}
