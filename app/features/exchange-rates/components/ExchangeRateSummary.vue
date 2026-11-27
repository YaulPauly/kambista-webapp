<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'
import type { ExchangeRate } from '../types/exchange'

defineProps<{
  rate: ExchangeRate
}>()
</script>

<template>
  <section class="exchange-rate-summary" aria-labelledby="exchange-rate-title">
    <div class="exchange-rate-heading">
      <div>
        <h2 id="exchange-rate-title">Cambia tus divisas</h2>
        <p>Consulta el tipo de cambio actual y realiza tus operaciones</p>
      </div>
      <span class="exchange-rate-status">
        <AppIcon name="schedule" :size="16" />
        Última actualización: hace 15 segundos
      </span>
    </div>

    <div class="exchange-rate-values" aria-label="Tipo de cambio actual">
      <div class="exchange-rate-value">
        <span>Compra</span>
        <strong>{{ rate.buy }} PEN</strong>
      </div>
      <div class="exchange-rate-value">
        <span>Venta</span>
        <strong>{{ rate.sell }} PEN</strong>
      </div>
    </div>
  </section>
</template>
