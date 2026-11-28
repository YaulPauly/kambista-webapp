<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'
import type { ExchangeRate } from '../types/exchange'

defineProps<{
  isLoading: boolean
  rate: ExchangeRate | null
  rateError: string
}>()

function formatFetchedAt(value: string | undefined): string {
  if (!value) {
    return ''
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return ''
  }

  return new Intl.DateTimeFormat('es-PE', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'America/Lima',
  }).format(date)
}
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
        <template v-if="isLoading">Consultando tipo de cambio…</template>
        <template v-else-if="rateError">Tipo de cambio no disponible</template>
        <template v-else>
          {{ rate?.source || 'Fuente no disponible' }} ·
          {{ formatFetchedAt(rate?.fetchedAt) || 'Fecha no disponible' }}
        </template>
      </span>
    </div>

    <div class="exchange-rate-values" aria-label="Tipo de cambio actual">
      <div class="exchange-rate-value">
        <span>Compra</span>
        <strong>{{ rate?.buy || '—' }} PEN</strong>
      </div>
      <div class="exchange-rate-value">
        <span>Venta</span>
        <strong>{{ rate?.sell || '—' }} PEN</strong>
      </div>
    </div>

    <p v-if="rateError" class="exchange-rate-error" role="alert">{{ rateError }}</p>
  </section>
</template>
