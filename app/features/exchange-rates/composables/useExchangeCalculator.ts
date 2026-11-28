import Decimal from 'decimal.js'
import { computed, reactive, ref, toValue, watch, type MaybeRefOrGetter } from 'vue'
import { getApiErrorMessage } from '~/features/auth/services/api-client'
import { TRANSACTION_CURRENCIES } from '~/features/currencies/data/currencies.mock'
import { createTransaction } from '~/features/transactions/services/transactions.api'
import { EXCHANGE_RATES } from '../data/exchange-rates.mock'
import type { ExchangeRate, ExchangeRequest, ExchangeResult } from '../types/exchange'
import { formatExchangeRate } from '../utils/format-exchange-rate'

const MAX_DECIMAL_PLACES = 2

type AmountField = 'send' | 'receive'

function normalizeAmount(value: string): string {
  return value.replace(/,/g, '').trim()
}

function formatAmount(value: Decimal): string {
  return value.toDecimalPlaces(2).toFixed(2)
}

function isValidAmount(value: string): boolean {
  if (!value || !/^\d+(\.\d{0,2})?$/.test(value)) {
    return false
  }

  return new Decimal(value).greaterThan(0)
}

export function useExchangeCalculator(
  rate: MaybeRefOrGetter<ExchangeRate | null> = () => EXCHANGE_RATES[0]!,
) {
  const form = reactive<ExchangeRequest>({
    amount: '1000.00',
    fromCurrency: 'PEN',
    toCurrency: 'USD',
  })
  const amountError = ref('')
  const receivedAmountError = ref('')
  const submissionError = ref('')
  const isSubmitting = ref(false)
  const result = ref<ExchangeResult | null>(null)
  const receivedAmount = ref('')
  const lastEditedField = ref<AmountField>('send')

  const selectedFromCurrency = computed(() =>
    TRANSACTION_CURRENCIES.find((currency) => currency.code === form.fromCurrency),
  )
  const selectedToCurrency = computed(() =>
    TRANSACTION_CURRENCIES.find((currency) => currency.code === form.toCurrency),
  )
  const normalizedAmount = computed(() => normalizeAmount(form.amount))
  const normalizedReceivedAmount = computed(() => normalizeAmount(receivedAmount.value))
  const exchangeRate = computed(() => toValue(rate))
  const isAmountValid = computed(() => isValidAmount(normalizedAmount.value))
  const isReceivedAmountValid = computed(() => isValidAmount(normalizedReceivedAmount.value))
  const isCurrencyPairValid = computed(() => form.fromCurrency !== form.toCurrency)
  const isFormValid = computed(
    () => isAmountValid.value && isReceivedAmountValid.value && isCurrencyPairValid.value,
  )

  const currentRate = computed(() => {
    if (!isCurrencyPairValid.value || !exchangeRate.value) {
      return null
    }

    if (form.fromCurrency === 'PEN') {
      return new Decimal(1).dividedBy(exchangeRate.value.sell)
    }

    if (form.toCurrency === 'PEN') {
      return new Decimal(exchangeRate.value.buy)
    }

    return null
  })

  const appliedRate = computed(() =>
    currentRate.value ? formatExchangeRate(currentRate.value) : '',
  )
  const canSubmit = computed(() => isFormValid.value && Boolean(currentRate.value))

  function calculateReceivedAmount(value: string): string {
    if (!isValidAmount(value) || !currentRate.value) {
      return ''
    }

    return formatAmount(new Decimal(value).times(currentRate.value))
  }

  function calculateSentAmount(value: string): string {
    if (!isValidAmount(value) || !currentRate.value) {
      return ''
    }

    return formatAmount(new Decimal(value).dividedBy(currentRate.value))
  }

  function recalculateAmounts(): void {
    if (lastEditedField.value === 'receive') {
      form.amount = calculateSentAmount(normalizedReceivedAmount.value)
      return
    }

    receivedAmount.value = calculateReceivedAmount(normalizedAmount.value)
  }

  function handleAmountInput(): void {
    lastEditedField.value = 'send'
    receivedAmountError.value = ''
    receivedAmount.value = calculateReceivedAmount(normalizedAmount.value)
  }

  function handleReceivedAmountInput(): void {
    lastEditedField.value = 'receive'
    receivedAmountError.value = isReceivedAmountValid.value
      ? ''
      : `Ingresa un monto válido mayor a 0 con máximo ${MAX_DECIMAL_PLACES} decimales.`

    if (isReceivedAmountValid.value) {
      form.amount = calculateSentAmount(normalizedReceivedAmount.value)
    }
  }

  watch(
    [exchangeRate, () => form.fromCurrency, () => form.toCurrency],
    () => recalculateAmounts(),
    { immediate: true },
  )

  function validate(): boolean {
    amountError.value = ''
    receivedAmountError.value = ''

    if (!isAmountValid.value) {
      amountError.value = `Ingresa un monto válido mayor a 0 con máximo ${MAX_DECIMAL_PLACES} decimales.`
    } else if (!isReceivedAmountValid.value) {
      receivedAmountError.value = `Ingresa un monto recibido válido mayor a 0 con máximo ${MAX_DECIMAL_PLACES} decimales.`
    } else if (!isCurrencyPairValid.value) {
      amountError.value = 'Selecciona dos monedas diferentes.'
    }

    return canSubmit.value
  }

  function swapCurrencies(): void {
    const previousFromCurrency = form.fromCurrency
    form.fromCurrency = form.toCurrency
    form.toCurrency = previousFromCurrency
    lastEditedField.value = 'send'
    amountError.value = ''
    receivedAmountError.value = ''
    submissionError.value = ''
    result.value = null
    recalculateAmounts()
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
    handleAmountInput()
  }

  function formatReceivedAmountInput(): void {
    if (!isReceivedAmountValid.value) {
      return
    }

    const [integerPart = '0', decimalPart = '00'] = new Decimal(normalizedReceivedAmount.value)
      .toFixed(2)
      .split('.')
    const formattedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    receivedAmount.value = `${formattedIntegerPart}.${decimalPart}`
    handleReceivedAmountInput()
  }

  function clearResult(): void {
    result.value = null
  }

  async function submit(): Promise<void> {
    submissionError.value = ''

    if (!validate() || !currentRate.value) {
      return
    }

    isSubmitting.value = true

    try {
      const transaction = await createTransaction({
        monedaOrigen: form.fromCurrency,
        monedaDestino: form.toCurrency,
        monto: new Decimal(normalizedAmount.value).toNumber(),
      })

      result.value = {
        operationCode: transaction.id,
        sentAmount: formatAmount(new Decimal(transaction.monto)),
        sentCurrency: transaction.monedaOrigen,
        receivedAmount: formatAmount(new Decimal(transaction.montoCambiado)),
        receivedCurrency: transaction.monedaDestino,
        appliedRate: formatExchangeRate(transaction.tipoCambio),
      }
    } catch (error) {
      submissionError.value = getApiErrorMessage(
        error,
        'No se pudo registrar el cambio. Intenta nuevamente.',
      )
    } finally {
      isSubmitting.value = false
    }
  }

  return {
    amountError,
    appliedRate,
    canSubmit,
    clearResult,
    form,
    formatAmountInput,
    formatReceivedAmountInput,
    handleAmountInput,
    handleReceivedAmountInput,
    isAmountValid,
    isFormValid,
    isSubmitting,
    receivedAmount,
    receivedAmountError,
    recalculateAmounts,
    result,
    selectedFromCurrency,
    selectedToCurrency,
    submit,
    submissionError,
    swapCurrencies,
    validate,
  }
}
