import { apiRequest } from '~/features/auth/services/api-client'
import { formatExchangeRate } from '~/features/exchange-rates/utils/format-exchange-rate'
import { getStoredSession } from '~/features/auth/services/session.service'
import type { CurrencyCode } from '~/features/currencies/types/currency'
import type { Operation } from '../types/operation'

export interface CreateTransactionRequest {
  monedaOrigen: Extract<CurrencyCode, 'USD' | 'PEN'>
  monedaDestino: Extract<CurrencyCode, 'USD' | 'PEN'>
  monto: number
}

export interface TransactionApiResponse {
  id: string
  monedaOrigen: Extract<CurrencyCode, 'USD' | 'PEN'>
  monedaDestino: Extract<CurrencyCode, 'USD' | 'PEN'>
  monto: number
  montoCambiado: number
  tipoCambio: number
  fecha: string
}

export interface TransactionHistoryMeta {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export interface TransactionHistoryResponse {
  data: TransactionApiResponse[]
  meta: TransactionHistoryMeta
}

export interface TransactionHistoryParams {
  startDate: string
  endDate: string
  page: number
  pageSize: number
  userId?: string
}

function formatAmount(value: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

function formatDateParts(value: string): { dateLabel: string; timeLabel: string } {
  const date = new Date(value)
  const dateLabel = new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'America/Lima',
  })
    .format(date)
    .replace('.', '')

  const timeLabel = `${new Intl.DateTimeFormat('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'America/Lima',
  }).format(date)} hrs`

  return { dateLabel, timeLabel }
}

export function mapTransactionToOperation(transaction: TransactionApiResponse): Operation {
  const session = getStoredSession()
  const { dateLabel, timeLabel } = formatDateParts(transaction.fecha)

  return {
    id: transaction.id,
    userId: session?.user.id || '',
    date: transaction.fecha.slice(0, 10),
    dateLabel,
    timeLabel,
    sent: {
      amount: formatAmount(transaction.monto),
      currency: transaction.monedaOrigen,
    },
    received: {
      amount: formatAmount(transaction.montoCambiado),
      currency: transaction.monedaDestino,
    },
    appliedRate: formatExchangeRate(transaction.tipoCambio),
  }
}

export function createTransaction(
  request: CreateTransactionRequest,
): Promise<TransactionApiResponse> {
  return apiRequest<TransactionApiResponse>('/v1/transactions', {
    method: 'POST',
    body: request,
  })
}

export function getTransactionHistory(
  params: TransactionHistoryParams,
): Promise<TransactionHistoryResponse> {
  const query = new URLSearchParams({
    startDate: params.startDate,
    endDate: params.endDate,
    page: String(params.page),
    pageSize: String(params.pageSize),
  })
  const session = getStoredSession()

  if (params.userId && session?.user.role === 'admin') {
    query.set('userId', params.userId)
  }

  return apiRequest<TransactionHistoryResponse>(`/v1/transactions/history?${query.toString()}`)
}
