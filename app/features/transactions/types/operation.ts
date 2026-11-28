import type { CurrencyCode } from '~/features/currencies/types/currency'

export interface OperationMoney {
  amount: string
  currency: CurrencyCode
}

export interface Operation {
  id: string
  userId: string
  date: string
  dateLabel: string
  timeLabel: string
  sent: OperationMoney
  received: OperationMoney
  appliedRate: string
}

export interface OperationFilters {
  startDate: string
  endDate: string
}
