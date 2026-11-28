<script setup lang="ts">
import { onMounted } from 'vue'
import AuthenticatedHeader from '~/components/layout/AuthenticatedHeader.vue'
import HistoryFilters from './HistoryFilters.vue'
import HistoryPagination from './HistoryPagination.vue'
import OperationTable from './OperationTable.vue'
import { useOperationHistory } from '../composables/useOperationHistory'

const {
  applyFilters,
  clearFilters,
  currentPage,
  draftFilters,
  error,
  goToPage,
  isAdmin,
  isLoading,
  loadHistory,
  paginatedOperations,
  rangeEnd,
  rangeStart,
  totalItems,
  totalPages,
} = useOperationHistory()

onMounted(() => {
  void loadHistory()
})

function updateFilters(filters: typeof draftFilters): void {
  Object.assign(draftFilters, filters)
}
</script>

<template>
  <div class="history-page">
    <AuthenticatedHeader active="history" />

    <main class="history-main">
      <header class="history-heading">
        <h1>Historial de operaciones</h1>
        <p v-if="isAdmin">Consulta las operaciones de todos los usuarios</p>
        <p v-else>Consulta y filtra tus operaciones de cambio de divisas</p>
      </header>

      <HistoryFilters
        :filters="draftFilters"
        :is-loading="isLoading"
        @clear="clearFilters"
        @search="applyFilters"
        @update:filters="updateFilters"
      />

      <section class="history-table-card" aria-label="Operaciones realizadas">
        <p v-if="error" class="history-feedback" role="alert">{{ error }}</p>
        <p v-if="isLoading" class="history-loading" role="status">Consultando operaciones…</p>
        <template v-else>
          <OperationTable :operations="paginatedOperations" />
          <HistoryPagination
            :current-page="currentPage"
            :range-end="rangeEnd"
            :range-start="rangeStart"
            :total-items="totalItems"
            :total-pages="totalPages"
            @page="goToPage"
          />
        </template>
      </section>
    </main>
  </div>
</template>
