import { computed, reactive, ref } from 'vue'
import { getApiErrorMessage } from '~/features/auth/services/api-client'
import { getStoredSession } from '~/features/auth/services/session.service'
import { getTransactionHistory, mapTransactionToOperation } from '../services/transactions.api'
import type { OperationFilters } from '../types/operation'

const PAGE_SIZE = 12

function getDefaultFilters(): OperationFilters {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const lastDay = new Date(year, today.getMonth() + 1, 0).getDate()

  return {
    startDate: `${year}-${month}-01`,
    endDate: `${year}-${month}-${String(lastDay).padStart(2, '0')}`,
  }
}

export function useOperationHistory() {
  const defaultFilters = getDefaultFilters()
  const draftFilters = reactive<OperationFilters>({ ...defaultFilters })
  const appliedFilters = ref<OperationFilters>({ ...defaultFilters })
  const operations = ref<import('../types/operation').Operation[]>([])
  const totalItems = ref(0)
  const totalPages = ref(1)
  const currentPage = ref(1)
  const isLoading = ref(false)
  const error = ref('')
  const isAdmin = computed(() => getStoredSession()?.user.role === 'admin')

  const filteredOperations = computed(() => operations.value)
  const paginatedOperations = computed(() => operations.value)
  const rangeStart = computed(() =>
    totalItems.value === 0 ? 0 : (currentPage.value - 1) * PAGE_SIZE + 1,
  )
  const rangeEnd = computed(() => Math.min(currentPage.value * PAGE_SIZE, totalItems.value))

  async function loadHistory(): Promise<void> {
    isLoading.value = true
    error.value = ''

    try {
      const response = await getTransactionHistory({
        startDate: appliedFilters.value.startDate,
        endDate: appliedFilters.value.endDate,
        page: currentPage.value,
        pageSize: PAGE_SIZE,
      })

      operations.value = response.data.map(mapTransactionToOperation)
      totalItems.value = response.meta.total
      totalPages.value = Math.max(1, response.meta.totalPages)
    } catch (requestError) {
      operations.value = []
      totalItems.value = 0
      totalPages.value = 1
      error.value = getApiErrorMessage(
        requestError,
        'No se pudo cargar el historial. Intenta nuevamente.',
      )
    } finally {
      isLoading.value = false
    }
  }

  async function applyFilters(): Promise<void> {
    appliedFilters.value = { ...draftFilters }
    currentPage.value = 1
    await loadHistory()
  }

  async function clearFilters(): Promise<void> {
    Object.assign(draftFilters, defaultFilters)
    await applyFilters()
  }

  async function goToPage(page: number): Promise<void> {
    const nextPage = Math.min(Math.max(page, 1), totalPages.value)

    if (nextPage === currentPage.value) {
      return
    }

    currentPage.value = nextPage
    await loadHistory()
  }

  return {
    applyFilters,
    clearFilters,
    currentPage,
    draftFilters,
    error,
    filteredOperations,
    goToPage,
    isAdmin,
    isLoading,
    loadHistory,
    paginatedOperations,
    rangeEnd,
    rangeStart,
    totalItems,
    totalPages,
  }
}
