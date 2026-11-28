import { ref } from 'vue'
import { getApiErrorMessage } from '~/features/auth/services/api-client'
import { getExchangeRate } from '../services/exchange-rates.api'
import type { ExchangeRate } from '../types/exchange'
import { formatExchangeRate } from '../utils/format-exchange-rate'

const RATE_REFRESH_INTERVAL_MS = 5 * 60 * 1000

function mapExchangeRate(response: Awaited<ReturnType<typeof getExchangeRate>>): ExchangeRate {
  return {
    baseCurrency: response.monedaOrigen === 'PEN' ? 'USD' : response.monedaOrigen,
    quoteCurrency: 'PEN',
    buy: formatExchangeRate(response.compra),
    sell: formatExchangeRate(response.venta),
    source: response.fuente,
    effectiveDate: response.fechaEfectiva,
    fetchedAt: response.consultadoEn,
  }
}

export function useExchangeRate() {
  const rate = ref<ExchangeRate | null>(null)
  const error = ref('')
  const isLoading = ref(false)
  let refreshTimer: ReturnType<typeof setInterval> | null = null

  async function loadRate(): Promise<void> {
    if (isLoading.value) {
      return
    }

    isLoading.value = true
    error.value = ''

    try {
      const response = await getExchangeRate({
        fromCurrency: 'USD',
        toCurrency: 'PEN',
      })

      rate.value = mapExchangeRate(response)
    } catch (requestError) {
      rate.value = null
      error.value = getApiErrorMessage(
        requestError,
        'No se pudo consultar el tipo de cambio. Intenta nuevamente.',
      )
    } finally {
      isLoading.value = false
    }
  }

  function startAutoRefresh(): void {
    if (refreshTimer) {
      return
    }

    refreshTimer = setInterval(() => {
      void loadRate()
    }, RATE_REFRESH_INTERVAL_MS)
  }

  function stopAutoRefresh(): void {
    if (!refreshTimer) {
      return
    }

    clearInterval(refreshTimer)
    refreshTimer = null
  }

  return {
    error,
    isLoading,
    loadRate,
    rate,
    startAutoRefresh,
    stopAutoRefresh,
  }
}
