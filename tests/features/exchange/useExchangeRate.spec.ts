import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getExchangeRate } from '../../../app/features/exchange-rates/services/exchange-rates.api'
import { useExchangeRate } from '../../../app/features/exchange-rates/composables/useExchangeRate'

vi.mock('../../../app/features/exchange-rates/services/exchange-rates.api', () => ({
  getExchangeRate: vi.fn(),
}))

const getExchangeRateMock = vi.mocked(getExchangeRate)

const exchangeRateResponse = {
  monedaOrigen: 'USD' as const,
  monedaDestino: 'PEN' as const,
  compra: 3.455,
  venta: 3.465,
  fuente: 'SUNAT',
  fechaEfectiva: '2026-11-28T00:00:00.000Z',
  consultadoEn: '2026-11-28T16:31:00.000Z',
}

beforeEach(() => {
  vi.useFakeTimers()
  getExchangeRateMock.mockResolvedValue(exchangeRateResponse)
})

afterEach(() => {
  vi.useRealTimers()
})

describe('useExchangeRate', () => {
  it('loads and maps the backend rate', async () => {
    const exchangeRate = useExchangeRate()

    await exchangeRate.loadRate()

    expect(exchangeRate.rate.value).toMatchObject({
      buy: '3.455',
      sell: '3.465',
      source: 'SUNAT',
    })
  })

  it('refreshes the rate every five minutes', async () => {
    const exchangeRate = useExchangeRate()

    await exchangeRate.loadRate()
    getExchangeRateMock.mockClear()
    exchangeRate.startAutoRefresh()

    await vi.advanceTimersByTimeAsync(5 * 60 * 1000)

    expect(getExchangeRateMock).toHaveBeenCalledTimes(1)
    exchangeRate.stopAutoRefresh()
  })
})
