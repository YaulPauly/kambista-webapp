<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'

const props = defineProps<{
  currentPage: number
  rangeEnd: number
  rangeStart: number
  totalItems: number
  totalPages: number
}>()

const emit = defineEmits<{
  page: [page: number]
}>()

function pageNumbers(): number[] {
  return Array.from({ length: props.totalPages }, (_, index) => index + 1).slice(0, 5)
}
</script>

<template>
  <div class="history-pagination">
    <p>
      Mostrando <strong>{{ rangeStart }} - {{ rangeEnd }}</strong> de
      <strong>{{ totalItems }}</strong> operaciones
    </p>

    <nav aria-label="Paginación del historial">
      <button
        class="history-page-button history-page-previous"
        type="button"
        :disabled="currentPage === 1"
        @click="emit('page', currentPage - 1)"
      >
        <AppIcon name="chevron-left" :size="18" />
        Anterior
      </button>
      <button
        v-for="page in pageNumbers()"
        :key="page"
        class="history-page-button history-page-number"
        :class="{ 'is-current': page === currentPage }"
        type="button"
        :aria-current="page === currentPage ? 'page' : undefined"
        @click="emit('page', page)"
      >
        {{ page }}
      </button>
      <button
        class="history-page-button history-page-next"
        type="button"
        :disabled="currentPage === totalPages"
        @click="emit('page', currentPage + 1)"
      >
        Siguiente
        <AppIcon name="chevron-right" :size="18" />
      </button>
    </nav>
  </div>
</template>
