<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'
import type { OperationFilters } from '../types/operation'

const props = defineProps<{
  filters: OperationFilters
  isLoading: boolean
}>()

const emit = defineEmits<{
  clear: []
  search: []
  'update:filters': [filters: OperationFilters]
}>()

function updateField(field: keyof OperationFilters, event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:filters', { ...props.filters, [field]: target.value })
}
</script>

<template>
  <form class="history-filters" @submit.prevent="emit('search')">
    <div class="history-filter-field">
      <label for="filter-start-date">Fecha de inicio</label>
      <div class="history-input-shell">
        <AppIcon name="calendar" :size="20" />
        <input
          id="filter-start-date"
          type="date"
          :value="filters.startDate"
          @input="updateField('startDate', $event)"
        />
      </div>
    </div>

    <div class="history-filter-field">
      <label for="filter-end-date">Fecha de fin</label>
      <div class="history-input-shell">
        <AppIcon name="calendar" :size="20" />
        <input
          id="filter-end-date"
          type="date"
          :value="filters.endDate"
          @input="updateField('endDate', $event)"
        />
      </div>
    </div>

    <button class="history-search-button" type="submit" :disabled="isLoading">
      <AppIcon name="search" :size="20" />
      {{ isLoading ? 'Buscando…' : 'Buscar' }}
    </button>
    <button class="history-clear-button" type="button" :disabled="isLoading" @click="emit('clear')">
      <AppIcon name="refresh" :size="20" />
      Limpiar
    </button>
  </form>
</template>
