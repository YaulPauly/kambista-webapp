<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import AuthenticatedHeader from '~/components/layout/AuthenticatedHeader.vue'
import ExchangeCalculator from './ExchangeCalculator.vue'
import ExchangeRateSummary from './ExchangeRateSummary.vue'
import { useExchangeRate } from '../composables/useExchangeRate'

const { error, isLoading, loadRate, rate, startAutoRefresh, stopAutoRefresh } = useExchangeRate()

onMounted(() => {
  void loadRate()
  startAutoRefresh()
})

onUnmounted(() => {
  stopAutoRefresh()
})
</script>

<template>
  <div class="exchange-page">
    <AuthenticatedHeader active="exchange" />

    <main class="exchange-main">
      <ExchangeRateSummary :is-loading="isLoading" :rate="rate" :rate-error="error" />
      <ExchangeCalculator :is-rate-loading="isLoading" :rate="rate" :rate-error="error" />
    </main>
  </div>
</template>
