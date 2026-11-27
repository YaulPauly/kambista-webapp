import Decimal from 'decimal.js'
import { computed, reactive, ref } from 'vue'
import { CURRENCIES } from '~/features/currencies/data/currencies.mock'
import { EXCHANGE_RATES, submitExchangeMock } from '../data/exchange-rates.mock'
import type { ExchangeRequest, ExchangeResult } from '../types/exchange'

const MAX_DECIMAL_PLACES = 2

function normalizeAmount(value: string): string {
  return value.replace(/,/g, '').trim()
}

function formatAmount(value: Decimal): string {
  return value.toDecimalPlaces(2).toFixed(2)
}

function formatRate(value: Decimal): string {
  return value.toDecimalPlaces(4).toFixed(4)
}

export function useExchangeCalculator() {
  const form = reactive<ExchangeRequest>({
    amount: '1000.00',
    fromCurrency: 'PEN',
    toCurrency: 'USD',
  })
  const amountError = ref('')
  const isSubmitting = ref(false)
  const result = ref<ExchangeResult | null>(null)

  const selectedFromCurrency = computed(() =>
    CURRENCIES.find((currency) => currency.code === form.fromCurrency),
  )
  const selectedToCurrency = computed(() =>
    CURRENCIES.find((currency) => currency.code === form.toCurrency),
  )
  const normalizedAmount = computed(() => normalizeAmount(form.amount))
  const isAmountValid = computed(() => {
    if (!normalizedAmount.value || !/^\d+(\.\d{0,2})?$/.test(normalizedAmount.value)) {
      return false
    }

    return new Decimal(normalizedAmount.value).greaterThan(0)
  })
  const isCurrencyPairValid = computed(() => form.fromCurrency !== form.toCurrency)
  const isFormValid = computed(() => isAmountValid.value && isCurrencyPairValid.value)

  const currentRate = computed(() => {
    if (!isCurrencyPairValid.value) {
      return null
    }

    if (form.fromCurrency === 'PEN') {
      const targetRate = EXCHANGE_RATES.find((rate) => rate.baseCurrency === form.toCurrency)
      return targetRate ? new Decimal(1).dividedBy(targetRate.sell) : null
    }

    if (form.toCurrency === 'PEN') {
      const sourceRate = EXCHANGE_RATES.find((rate) => rate.baseCurrency === form.fromCurrency)
      return sourceRate ? new Decimal(sourceRate.buy) : null
    }

    const sourceRate = EXCHANGE_RATES.find((rate) => rate.baseCurrency === form.fromCurrency)
    const targetRate = EXCHANGE_RATES.find((rate) => rate.baseCurrency === form.toCurrency)

    return sourceRate && targetRate ? new Decimal(sourceRate.buy).dividedBy(targetRate.sell) : null
  })

  const receivedAmount = computed(() => {
    if (!isAmountValid.value || !currentRate.value) {
      return ''
    }

    return formatAmount(new Decimal(normalizedAmount.value).times(currentRate.value))
  })
  const appliedRate = computed(() => (currentRate.value ? formatRate(currentRate.value) : ''))

  function validate(): boolean {
    if (!isAmountValid.value) {
      amountError.value = `Ingresa un monto válido mayor a 0 con máximo ${MAX_DECIMAL_PLACES} decimales.`
    } else if (!isCurrencyPairValid.value) {
      amountError.value = 'Selecciona dos monedas diferentes.'
    } else {
      amountError.value = ''
    }

    return isFormValid.value
  }

  function swapCurrencies(): void {
    const previousFromCurrency = form.fromCurrency
    form.fromCurrency = form.toCurrency
    form.toCurrency = previousFromCurrency
    amountError.value = ''
    result.value = null
  }

  function formatAmountInput(): void {
    if (!isAmountValid.value) {
      return
    }

    const [integerPart = '0', decimalPart = '00'] = new Decimal(normalizedAmount.value)
      .toFixed(2)
      .split('.')
    const formattedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    form.amount = `${formattedIntegerPart}.${decimalPart}`
  }

  function clearResult(): void {
    result.value = null
  }

  async function submit(): Promise<void> {
    if (!validate() || !currentRate.value) {
      return
    }

    isSubmitting.value = true

    try {
      result.value = await submitExchangeMock(
        { ...form, amount: normalizedAmount.value },
        receivedAmount.value,
        appliedRate.value,
      )
    } finally {
      isSubmitting.value = false
    }
  }

  return {
    appliedRate,
    amountError,
    clearResult,
    form,
    formatAmountInput,
    isAmountValid,
    isFormValid,
    isSubmitting,
    receivedAmount,
    result,
    selectedFromCurrency,
    selectedToCurrency,
    submit,
    swapCurrencies,
  }
}
