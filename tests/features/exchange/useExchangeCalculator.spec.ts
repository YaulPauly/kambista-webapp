import { describe, expect, it } from 'vitest'
import { useExchangeCalculator } from '../../../app/features/exchange-rates/composables/useExchangeCalculator'

describe('useExchangeCalculator', () => {
  it('calculates PEN to USD using the sell rate with decimal precision', () => {
    const calculator = useExchangeCalculator()

    expect(calculator.receivedAmount.value).toBe('265.60')
    expect(calculator.appliedRate.value).toBe('0.2656')
  })

  it('swaps currencies and recalculates the received amount', () => {
    const calculator = useExchangeCalculator()

    calculator.swapCurrencies()

    expect(calculator.form.fromCurrency).toBe('USD')
    expect(calculator.form.toCurrency).toBe('PEN')
    expect(calculator.receivedAmount.value).toBe('3738.00')
    expect(calculator.appliedRate.value).toBe('3.738')
  })

  it('recalculates the amount to send when the received amount is edited', () => {
    const calculator = useExchangeCalculator()

    calculator.receivedAmount.value = '350'
    calculator.handleReceivedAmountInput()

    expect(calculator.form.amount).toBe('1317.75')
    expect(calculator.receivedAmount.value).toBe('350')
  })

  it('recalculates the amount to receive when the sent amount is edited', () => {
    const calculator = useExchangeCalculator()

    calculator.form.amount = '200'
    calculator.handleAmountInput()

    expect(calculator.receivedAmount.value).toBe('53.12')
  })

  it('rejects amounts with more than two decimal places', async () => {
    const calculator = useExchangeCalculator()
    calculator.form.amount = '100.999'

    await calculator.submit()

    expect(calculator.amountError.value).toContain('máximo 2 decimales')
    expect(calculator.result.value).toBeNull()
  })
})
