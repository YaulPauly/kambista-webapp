<script setup lang="ts">
import AuthenticatedHeader from './AuthenticatedHeader.vue'
import ExchangeCalculator from './ExchangeCalculator.vue'
import ExchangeRateSummary from './ExchangeRateSummary.vue'
import { EXCHANGE_RATES } from '../data/exchange-rates.mock'

const defaultRate = EXCHANGE_RATES[0]!
</script>

<template>
  <div class="exchange-page">
    <AuthenticatedHeader />

    <main class="exchange-main">
      <ExchangeRateSummary :rate="defaultRate" />
      <ExchangeCalculator />
    </main>
  </div>
</template>
