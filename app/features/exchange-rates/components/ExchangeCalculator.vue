<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'
import { CURRENCIES } from '~/features/currencies/data/currencies.mock'
import { useExchangeCalculator } from '../composables/useExchangeCalculator'

const {
  amountError,
  appliedRate,
  clearResult,
  form,
  formatAmountInput,
  isSubmitting,
  receivedAmount,
  result,
  selectedFromCurrency,
  selectedToCurrency,
  submit,
  swapCurrencies,
} = useExchangeCalculator()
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

    <form v-else class="exchange-form" @submit.prevent="submit">
      <div class="exchange-field-group">
        <label class="exchange-field-label" for="send-input">Tú envías</label>
        <div class="exchange-money-field" :class="{ 'has-error': amountError }">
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
            :aria-invalid="Boolean(amountError)"
            @blur="formatAmountInput"
          />
          <div class="exchange-currency-select">
            <span class="exchange-currency-flag">{{ selectedFromCurrency?.flag }}</span>
            <select v-model="form.fromCurrency" aria-label="Moneda que envías">
              <option v-for="currency in CURRENCIES" :key="currency.code" :value="currency.code">
                {{ currency.code }} {{ currency.name }}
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
        <div class="exchange-money-field is-readonly">
          <span class="exchange-currency-symbol" aria-hidden="true">{{
            selectedToCurrency?.symbol
          }}</span>
          <input
            id="receive-input"
            class="exchange-amount-input"
            :value="receivedAmount"
            readonly
            type="text"
            aria-label="Monto que recibes"
          />
          <div class="exchange-currency-select">
            <span class="exchange-currency-flag">{{ selectedToCurrency?.flag }}</span>
            <select v-model="form.toCurrency" aria-label="Moneda que recibes">
              <option v-for="currency in CURRENCIES" :key="currency.code" :value="currency.code">
                {{ currency.code }} {{ currency.name }}
              </option>
            </select>
            <AppIcon name="chevron-down" :size="18" />
          </div>
        </div>
      </div>

      <p v-if="amountError" id="exchange-error" class="exchange-error" role="alert">
        <AppIcon name="error" :size="16" />
        {{ amountError }}
      </p>

      <p v-else class="exchange-applied-rate">
        Tipo de cambio aplicado: 1 {{ form.fromCurrency }} = {{ appliedRate }} {{ form.toCurrency }}
      </p>

      <button class="exchange-submit" type="submit" :disabled="isSubmitting">
        <AppIcon v-if="isSubmitting" class="is-spinning" name="spinner" :size="20" />
        <AppIcon v-else name="currency-exchange" :size="20" />
        {{ isSubmitting ? 'Procesando…' : 'Realizar cambio' }}
      </button>
    </form>
  </section>
</template>
