<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '~/components/ui/AppIcon.vue'
import { TRANSACTION_CURRENCIES } from '~/features/currencies/data/currencies.mock'
import ExchangeConfirmationModal from './ExchangeConfirmationModal.vue'
import { useExchangeCalculator } from '../composables/useExchangeCalculator'
import type { ExchangeRate } from '../types/exchange'

const props = withDefaults(
  defineProps<{
    isRateLoading?: boolean
    rate: ExchangeRate | null
    rateError?: string
  }>(),
  {
    isRateLoading: false,
    rateError: '',
  },
)

const {
  amountError,
  appliedRate,
  clearResult,
  canSubmit,
  form,
  formatAmountInput,
  formatReceivedAmountInput,
  handleAmountInput,
  handleReceivedAmountInput,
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
} = useExchangeCalculator(() => props.rate)

const isConfirmationOpen = ref(false)

function openConfirmation(): void {
  if (validate() && canSubmit.value) {
    isConfirmationOpen.value = true
  }
}

function confirmExchange(): void {
  void submit()
}
</script>

<template>
  <section class="exchange-calculator" aria-label="Calculadora de cambio de divisas">
    <div v-if="result" class="exchange-success" role="status">
      <div class="exchange-success-icon">
        <AppIcon name="check-circle" :size="28" />
      </div>
      <p class="exchange-success-eyebrow">Operación registrada</p>
      <h2>¡Cambio en proceso!</h2>
      <p>Hemos registrado tu solicitud con la tasa de cambio vigente.</p>

      <dl class="exchange-success-details">
        <div>
          <dt>Código de operación</dt>
          <dd>{{ result.operationCode }}</dd>
        </div>
        <div>
          <dt>Monto enviado</dt>
          <dd>
            {{ selectedFromCurrency?.symbol }} {{ result.sentAmount }} {{ result.sentCurrency }}
          </dd>
        </div>
        <div>
          <dt>Monto recibido</dt>
          <dd>
            {{ selectedToCurrency?.symbol }} {{ result.receivedAmount }}
            {{ result.receivedCurrency }}
          </dd>
        </div>
        <div>
          <dt>Tipo de cambio aplicado</dt>
          <dd>{{ result.appliedRate }}</dd>
        </div>
      </dl>

      <button class="exchange-submit" type="button" @click="clearResult">
        Entendido, continuar
      </button>
    </div>

    <form v-else class="exchange-form" @submit.prevent="openConfirmation">
      <div class="exchange-field-group">
        <label class="exchange-field-label" for="send-input">Tú envías</label>
        <div
          class="exchange-money-field"
          :class="{ 'has-error': amountError || receivedAmountError }"
        >
          <span class="exchange-currency-symbol" aria-hidden="true">{{
            selectedFromCurrency?.symbol
          }}</span>
          <input
            id="send-input"
            v-model="form.amount"
            class="exchange-amount-input"
            inputmode="decimal"
            type="text"
            autocomplete="off"
            placeholder="0.00"
            aria-describedby="exchange-error"
            :aria-invalid="Boolean(amountError || submissionError || receivedAmountError)"
            @input="handleAmountInput"
            @blur="formatAmountInput"
          />
          <div class="exchange-currency-select">
            <span class="exchange-currency-flag">{{ selectedFromCurrency?.flag }}</span>
            <select
              v-model="form.fromCurrency"
              aria-label="Moneda que envías"
              @change="recalculateAmounts"
            >
              <option
                v-for="currency in TRANSACTION_CURRENCIES"
                :key="currency.code"
                :value="currency.code"
              >
                {{ currency.code }}
              </option>
            </select>
            <AppIcon name="chevron-down" :size="18" />
          </div>
        </div>
      </div>

      <button
        class="exchange-swap"
        type="button"
        aria-label="Invertir monedas"
        @click="swapCurrencies"
      >
        <AppIcon name="swap" :size="22" />
      </button>

      <div class="exchange-field-group">
        <label class="exchange-field-label" for="receive-input">Tú recibes</label>
        <div class="exchange-money-field" :class="{ 'has-error': receivedAmountError }">
          <span class="exchange-currency-symbol" aria-hidden="true">{{
            selectedToCurrency?.symbol
          }}</span>
          <input
            id="receive-input"
            v-model="receivedAmount"
            class="exchange-amount-input"
            type="text"
            aria-label="Monto que recibes"
            inputmode="decimal"
            autocomplete="off"
            aria-describedby="exchange-error"
            :aria-invalid="Boolean(receivedAmountError || submissionError)"
            @input="handleReceivedAmountInput"
            @blur="formatReceivedAmountInput"
          />
          <div class="exchange-currency-select">
            <span class="exchange-currency-flag">{{ selectedToCurrency?.flag }}</span>
            <select
              v-model="form.toCurrency"
              aria-label="Moneda que recibes"
              @change="recalculateAmounts"
            >
              <option
                v-for="currency in TRANSACTION_CURRENCIES"
                :key="currency.code"
                :value="currency.code"
              >
                {{ currency.code }}
              </option>
            </select>
            <AppIcon name="chevron-down" :size="18" />
          </div>
        </div>
      </div>

      <p
        v-if="amountError || submissionError || rateError"
        id="exchange-error"
        class="exchange-error"
        role="alert"
      >
        <AppIcon name="error" :size="16" />
        {{ amountError || receivedAmountError || submissionError || rateError }}
      </p>

      <p v-else-if="isRateLoading" class="exchange-applied-rate">Consultando el tipo de cambio…</p>
      <p v-else class="exchange-applied-rate">
        Tipo de cambio aplicado: 1 {{ form.fromCurrency }} = {{ appliedRate }} {{ form.toCurrency }}
      </p>

      <button
        class="exchange-submit"
        type="submit"
        :disabled="isSubmitting || isRateLoading || !rate || !canSubmit"
      >
        <AppIcon v-if="isSubmitting" class="is-spinning" name="spinner" :size="20" />
        <AppIcon v-else name="currency-exchange" :size="20" />
        {{ isSubmitting ? 'Procesando…' : 'Realizar cambio' }}
      </button>
    </form>

    <ExchangeConfirmationModal
      v-if="isConfirmationOpen"
      :applied-rate="appliedRate"
      :from-amount="form.amount"
      :from-currency="form.fromCurrency"
      :is-submitting="isSubmitting"
      :received-amount="receivedAmount"
      :to-currency="form.toCurrency"
      @cancel="isConfirmationOpen = false"
      @confirm="confirmExchange"
    />
  </section>
</template>
